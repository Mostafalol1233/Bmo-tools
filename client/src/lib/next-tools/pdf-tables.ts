import { fileStem, makeOutput, outputText, requireFile, toCsv, type OutputFile, type RunResult } from '@/lib/second-tools/common';

const XLSX_MIME = 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet';
const CSV_MIME = 'text/csv;charset=utf-8';
const DEFAULT_MAX_PAGES = 50;
const HARD_MAX_PAGES = 100;
const DEFAULT_ROW_Y_TOLERANCE = 3.5;
const DEFAULT_COLUMN_X_TOLERANCE = 14;
const MAX_TEXT_ITEMS_PER_PAGE = 20_000;

type PdfTextItem = { str?: string; transform?: number[]; width?: number; height?: number; hasEOL?: boolean };
type PositionedText = { text: string; x: number; y: number; width: number; page: number };
type TableRow = string[];
type ExtractionStats = {
  totalPages: number;
  processedPages: number;
  skippedPages: number;
  textItemsSeen: number;
  textItemsSkipped: number;
  emptyTextPages: number;
};
type Extraction = { rows: TableRow[]; rowsByPage: Map<number, TableRow[]>; stats: ExtractionStats };

let workerUrl: string | undefined;

async function loadPdfJs() {
  const pdfjs: any = await import('pdfjs-dist/legacy/build/pdf.mjs');
  if (!workerUrl) {
    const worker = await import('pdfjs-dist/legacy/build/pdf.worker.min.mjs?url');
    workerUrl = worker.default;
    pdfjs.GlobalWorkerOptions.workerSrc = workerUrl;
  }
  return pdfjs;
}

async function openPdf(file: File) {
  try {
    const pdfjs = await loadPdfJs();
    return await pdfjs.getDocument({ data: new Uint8Array(await file.arrayBuffer()) }).promise;
  } catch {
    throw new Error('This PDF could not be opened. It may be damaged, password-protected, or unsupported. / تعذّر فتح ملف PDF؛ قد يكون تالفاً أو محميّاً بكلمة مرور أو غير مدعوم.');
  }
}

function positionedItems(items: PdfTextItem[], page: number) {
  const bounded = items.slice(0, MAX_TEXT_ITEMS_PER_PAGE);
  return {
    items: bounded.flatMap((item) => {
      const text = String(item.str ?? '').replace(/\s+/g, ' ').trim();
      const transform = item.transform ?? [];
      const x = Number(transform[4]);
      const y = Number(transform[5]);
      if (!text || !Number.isFinite(x) || !Number.isFinite(y)) return [];
      return [{ text, x, y, width: Number.isFinite(item.width) ? Number(item.width) : 0, page }];
    }),
    skipped: Math.max(0, items.length - bounded.length),
  };
}

function groupRows(items: PositionedText[], rowTolerance: number): PositionedText[][] {
  const rows: PositionedText[][] = [];
  for (const item of [...items].sort((a, b) => b.y - a.y || a.x - b.x)) {
    const row = rows.find((candidate) => Math.abs(candidate[0].y - item.y) <= rowTolerance && candidate[0].page === item.page);
    if (row) row.push(item);
    else rows.push([item]);
  }
  return rows.map((row) => row.sort((a, b) => a.x - b.x));
}

function inferColumnAnchors(rows: PositionedText[][], columnTolerance: number): number[] {
  const points = rows.flatMap((row) => row.map((item) => item.x)).sort((a, b) => a - b);
  const clusters: Array<{ x: number; count: number }> = [];
  for (const x of points) {
    const cluster = clusters[clusters.length - 1];
    if (cluster && x - cluster.x <= columnTolerance) {
      cluster.x = (cluster.x * cluster.count + x) / (cluster.count + 1);
      cluster.count += 1;
    } else clusters.push({ x, count: 1 });
  }
  const recurring = clusters.filter((cluster) => cluster.count >= 2).map((cluster) => cluster.x);
  return recurring.length ? recurring : clusters.map((cluster) => cluster.x);
}

function rowsToTable(rows: PositionedText[][], columnTolerance: number): TableRow[] {
  const anchors = inferColumnAnchors(rows, columnTolerance);
  const result: TableRow[] = [];
  for (const row of rows) {
    const cells: string[] = [];
    for (const item of row) {
      let column = anchors.reduce((best, anchor, index) => Math.abs(anchor - item.x) < Math.abs(anchors[best] - item.x) ? index : best, 0);
      if (!anchors.length || Math.abs(anchors[column] - item.x) > columnTolerance * 1.75) column = cells.length;
      while (cells.length <= column) cells.push('');
      cells[column] = cells[column] ? `${cells[column]} ${item.text}` : item.text;
    }
    while (result.length && cells.length < result[0].length) cells.push('');
    result.push(cells);
  }
  const width = result.reduce((max, row) => Math.max(max, row.length), 0);
  return result.map((row) => [...row, ...Array(Math.max(0, width - row.length)).fill('')]);
}

function cleanTable(rows: TableRow[]): TableRow[] {
  const nonEmpty = rows.filter((row) => row.some((cell) => cell.trim() !== ''));
  const width = nonEmpty.reduce((max, row) => Math.max(max, row.length), 0);
  return nonEmpty.map((row) => row.map((cell) => cell.trim()).concat(Array(Math.max(0, width - row.length)).fill('')));
}

export function normalizePdfTableOptions(values: Record<string, string>) {
  const requested = Number(values.maxPages || DEFAULT_MAX_PAGES);
  const rowTolerance = Number(values.rowTolerance || DEFAULT_ROW_Y_TOLERANCE);
  const columnTolerance = Number(values.columnTolerance || DEFAULT_COLUMN_X_TOLERANCE);
  return {
    maxPages: Math.max(1, Math.min(HARD_MAX_PAGES, Number.isFinite(requested) ? Math.floor(requested) : DEFAULT_MAX_PAGES)),
    rowTolerance: Math.max(0.5, Math.min(20, Number.isFinite(rowTolerance) ? rowTolerance : DEFAULT_ROW_Y_TOLERANCE)),
    columnTolerance: Math.max(2, Math.min(50, Number.isFinite(columnTolerance) ? columnTolerance : DEFAULT_COLUMN_X_TOLERANCE)),
    outputMode: values.outputMode === 'per-page' ? 'per-page' as const : 'single' as const,
  };
}

async function extractTable(file: File, values: Record<string, string>, progress?: (n: number) => void): Promise<Extraction> {
  const pdf = await openPdf(file);
  if (!Number.isFinite(pdf.numPages) || pdf.numPages < 1) throw new Error('The PDF has no pages. / لا يحتوي ملف PDF على صفحات.');
  const options = normalizePdfTableOptions(values);
  const pageCount = Math.min(pdf.numPages, options.maxPages);
  const stats: ExtractionStats = { totalPages: pdf.numPages, processedPages: pageCount, skippedPages: Math.max(0, pdf.numPages - pageCount), textItemsSeen: 0, textItemsSkipped: 0, emptyTextPages: 0 };
  const rowsByPage = new Map<number, TableRow[]>();
  progress?.(0);
  for (let pageNumber = 1; pageNumber <= pageCount; pageNumber += 1) {
    const page = await pdf.getPage(pageNumber);
    const content = await page.getTextContent();
    const positioned = positionedItems(content.items as PdfTextItem[], pageNumber);
    stats.textItemsSeen += (content.items as PdfTextItem[]).length;
    stats.textItemsSkipped += positioned.skipped;
    if (!positioned.items.length) stats.emptyTextPages += 1;
    const table = cleanTable(rowsToTable(groupRows(positioned.items, options.rowTolerance), options.columnTolerance));
    if (table.length) rowsByPage.set(pageNumber, table);
    progress?.(Math.round((pageNumber / pageCount) * 100));
  }
  const rows = [...rowsByPage.values()].flat();
  if (!stats.textItemsSeen) throw new Error('No selectable text was found. This may be a scanned/image-only PDF; OCR is not supported by this heuristic extractor. / لم يتم العثور على نص قابل للتحديد؛ قد يكون الملف ممسوحاً ضوئياً أو مكوّناً من صور، ولا يدعم هذا الاستخراج التقريبي OCR.');
  if (!rows.length) throw new Error('The PDF contained no non-empty table rows. / لم يتضمن ملف PDF صفوف جدول غير فارغة.');
  return { rows, rowsByPage, stats };
}

async function xlsxLib(): Promise<any> { return import('xlsx'); }

function worksheetFile(lib: any, rows: TableRow[], name: string, rowsByPage?: Map<number, TableRow[]>): OutputFile {
  const workbook = lib.utils.book_new();
  if (rowsByPage && rowsByPage.size > 0) {
    for (const [page, pageRows] of rowsByPage) lib.utils.book_append_sheet(workbook, lib.utils.aoa_to_sheet(pageRows), `Page ${page}`.slice(0, 31));
  } else lib.utils.book_append_sheet(workbook, lib.utils.aoa_to_sheet(rows), 'Extracted table');
  const bytes = lib.write(workbook, { bookType: 'xlsx', type: 'array', compression: true });
  return makeOutput(name, bytes, XLSX_MIME);
}

export function safeCsvRows(rows: TableRow[]): TableRow[] {
  return rows.map((row) => row.map((value) => {
    const trimmed = value.trimStart();
    // A genuine negative number remains numeric; other formula-like input is escaped.
    const negativeNumber = /^-(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?$/.test(trimmed);
    return /^[=+@-]/.test(trimmed) && !negativeNumber ? `'${value}` : value;
  }));
}

export function pdfTableWarning(stats: ExtractionStats): string {
  if (!stats.skippedPages && !stats.textItemsSkipped && !stats.emptyTextPages) return '';
  return ` Warning: output may be incomplete (${stats.skippedPages} pages skipped, ${stats.textItemsSkipped} text items skipped, ${stats.emptyTextPages} pages without selectable text). See details. / تحذير: قد تكون النتيجة غير مكتملة (${stats.skippedPages} صفحات لم تُعالج، ${stats.textItemsSkipped} عناصر نصية لم تُعالج، ${stats.emptyTextPages} صفحات بلا نص قابل للتحديد). راجع التفاصيل.`;
}

export function buildPdfTableDetail(stats: ExtractionStats, rowCount: number, columnCount: number, options: ReturnType<typeof normalizePdfTableOptions>) {
  const limitations = [
    `Heuristic selectable-text extraction; grouping tolerances: rows ${options.rowTolerance}, columns ${options.columnTolerance}.`,
    `${rowCount} rows and ${columnCount} columns produced.`,
    stats.skippedPages ? `WARNING: ${stats.skippedPages} page(s) were not processed because the page limit is ${options.maxPages}.` : '',
    stats.textItemsSkipped ? `WARNING: ${stats.textItemsSkipped} text item(s) beyond ${MAX_TEXT_ITEMS_PER_PAGE} per page were not processed.` : '',
    stats.emptyTextPages ? `NOTICE: ${stats.emptyTextPages} processed page(s) had no selectable text; scanned/image-only content is not OCR'd.` : '',
    'No PDF bytes are uploaded; processing happens locally in this browser. Results are heuristic and should be checked against the source.',
  ].filter(Boolean);
  const ar = [
    `استخراج تقريبي من النص القابل للتحديد؛ هوامش التجميع: الصفوف ${options.rowTolerance}، الأعمدة ${options.columnTolerance}.`,
    `تم إنشاء ${rowCount} صف و${columnCount} أعمدة.`,
    stats.skippedPages ? `تحذير: لم تتم معالجة ${stats.skippedPages} صفحة لأن حد الصفحات هو ${options.maxPages}.` : '',
    stats.textItemsSkipped ? `تحذير: لم تتم معالجة ${stats.textItemsSkipped} عنصر نصّي بعد حد ${MAX_TEXT_ITEMS_PER_PAGE} عنصراً لكل صفحة.` : '',
    stats.emptyTextPages ? `ملاحظة: ${stats.emptyTextPages} صفحة معالجة لم تتضمن نصاً قابلاً للتحديد؛ لا تتم معالجة الصور الممسوحة ضوئياً عبر OCR.` : '',
    'لا تُرفع بيانات PDF؛ تتم المعالجة محلياً داخل هذا المتصفح. الاستخراج تقريبي ويجب مراجعته مقابل المصدر.',
  ].filter(Boolean);
  return `${limitations.join(' / ')}\n${ar.join(' / ')}`;
}

/** Extracts selectable PDF text into heuristic rows and columns; it never OCRs or uploads the source. */
export async function runNextPdfTableTool(tool: { id: string; op: string }, files: File[], values: Record<string, string>, progress?: (n: number) => void): Promise<RunResult | null> {
  if (tool.op !== 'pdfToExcel' && tool.op !== 'bankStatementToCsv') return null;
  const file = requireFile(files);
  if (file.type && file.type !== 'application/pdf' && !file.name.toLowerCase().endsWith('.pdf')) throw new Error('Choose a PDF file. / اختر ملف PDF.');
  const options = normalizePdfTableOptions(values);
  const extraction = await extractTable(file, values, progress);
  const columns = extraction.rows.reduce((max, row) => Math.max(max, row.length), 0);
  const detail = buildPdfTableDetail(extraction.stats, extraction.rows.length, columns, options);
  const stem = fileStem(file);
  const warning = pdfTableWarning(extraction.stats);
  if (tool.op === 'pdfToExcel') {
    const output = worksheetFile(await xlsxLib(), extraction.rows, `${stem}-table.xlsx`, options.outputMode === 'per-page' ? extraction.rowsByPage : undefined);
    return { files: [output], summary: `Extracted ${extraction.rows.length} table rows into an XLSX workbook. / تم استخراج ${extraction.rows.length} صفوف جدول إلى مصنف XLSX.${warning}`, detail };
  }
  if (options.outputMode === 'per-page' && extraction.rowsByPage.size > 0) {
    const files = [...extraction.rowsByPage.entries()].map(([page, rows]) => outputText(`${stem}-page-${page}.csv`, `\ufeff${toCsv(safeCsvRows(rows))}`, CSV_MIME));
    return { files, summary: `Extracted ${extraction.rows.length} bank-statement rows into ${files.length} page CSV files. / تم استخراج ${extraction.rows.length} صفوف من كشف الحساب إلى ${files.length} ملفات CSV حسب الصفحة.${warning}`, detail };
  }
  return { files: [outputText(`${stem}-bank-statement.csv`, `\ufeff${toCsv(safeCsvRows(extraction.rows))}`, CSV_MIME)], summary: `Extracted ${extraction.rows.length} bank-statement rows into CSV. / تم استخراج ${extraction.rows.length} صفوف من كشف الحساب إلى CSV.${warning}`, detail };
}

/** Small module-local smoke helper for validating row clustering without loading PDF.js. */
export function smokePdfTableRows(items: Array<{ text: string; x: number; y: number }>, rowTolerance = DEFAULT_ROW_Y_TOLERANCE, columnTolerance = DEFAULT_COLUMN_X_TOLERANCE): string[][] {
  return cleanTable(rowsToTable(groupRows(items.map((item) => ({ ...item, width: 0, page: 1 })), rowTolerance), columnTolerance));
}
