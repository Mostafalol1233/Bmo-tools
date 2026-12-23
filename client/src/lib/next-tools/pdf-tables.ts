import { fileStem, makeOutput, outputText, requireFile, toCsv, type OutputFile, type RunResult } from '@/lib/second-tools/common';

const XLSX_MIME = 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet';
const CSV_MIME = 'text/csv;charset=utf-8';
const DEFAULT_MAX_PAGES = 50;
const HARD_MAX_PAGES = 100;
const ROW_Y_TOLERANCE = 3.5;
const COLUMN_X_TOLERANCE = 14;
const MAX_TEXT_ITEMS_PER_PAGE = 20_000;

type PdfTextItem = {
  str?: string;
  transform?: number[];
  width?: number;
  height?: number;
  hasEOL?: boolean;
};

type PositionedText = {
  text: string;
  x: number;
  y: number;
  width: number;
  page: number;
};

type TableRow = string[];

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

function positionedItems(items: PdfTextItem[], page: number): PositionedText[] {
  return items.slice(0, MAX_TEXT_ITEMS_PER_PAGE).flatMap((item) => {
    const text = String(item.str ?? '').replace(/\s+/g, ' ').trim();
    const transform = item.transform ?? [];
    const x = Number(transform[4]);
    const y = Number(transform[5]);
    if (!text || !Number.isFinite(x) || !Number.isFinite(y)) return [];
    return [{ text, x, y, width: Number.isFinite(item.width) ? Number(item.width) : 0, page }];
  });
}

function groupRows(items: PositionedText[]): PositionedText[][] {
  const rows: PositionedText[][] = [];
  for (const item of [...items].sort((a, b) => b.y - a.y || a.x - b.x)) {
    const row = rows.find((candidate) => Math.abs(candidate[0].y - item.y) <= ROW_Y_TOLERANCE && candidate[0].page === item.page);
    if (row) row.push(item);
    else rows.push([item]);
  }
  return rows.map((row) => row.sort((a, b) => a.x - b.x));
}

function inferColumnAnchors(rows: PositionedText[][]): number[] {
  const points = rows.flatMap((row) => row.map((item) => item.x)).sort((a, b) => a - b);
  const clusters: Array<{ x: number; count: number }> = [];
  for (const x of points) {
    const cluster = clusters[clusters.length - 1];
    if (cluster && x - cluster.x <= COLUMN_X_TOLERANCE) {
      cluster.x = (cluster.x * cluster.count + x) / (cluster.count + 1);
      cluster.count += 1;
    } else clusters.push({ x, count: 1 });
  }
  // Keep recurring starts as columns, but retain a lone start when it is the only
  // sensible position in a row. This avoids turning ordinary word spacing into columns.
  const recurring = clusters.filter((cluster) => cluster.count >= 2).map((cluster) => cluster.x);
  return recurring.length ? recurring : clusters.map((cluster) => cluster.x);
}

function rowsToTable(rows: PositionedText[][]): TableRow[] {
  const anchors = inferColumnAnchors(rows);
  const result: TableRow[] = [];
  for (const row of rows) {
    const cells: string[] = [];
    for (const item of row) {
      let column = anchors.reduce((best, anchor, index) => Math.abs(anchor - item.x) < Math.abs(anchors[best] - item.x) ? index : best, 0);
      if (!anchors.length || Math.abs(anchors[column] - item.x) > COLUMN_X_TOLERANCE * 1.75) column = cells.length;
      while (cells.length <= column) cells.push('');
      cells[column] = cells[column] ? `${cells[column]} ${item.text}` : item.text;
    }
    while (result.length && cells.length < result[0].length) cells.push('');
    result.push(cells);
  }
  const width = Math.max(0, ...result.map((row) => row.length));
  return result.map((row) => [...row, ...Array(Math.max(0, width - row.length)).fill('')]);
}

function cleanTable(rows: TableRow[]): TableRow[] {
  const nonEmpty = rows.filter((row) => row.some((cell) => cell.trim() !== ''));
  const width = Math.max(0, ...nonEmpty.map((row) => row.length));
  return nonEmpty.map((row) => row.map((cell) => cell.trim()).concat(Array(Math.max(0, width - row.length)).fill('')));
}

async function extractTable(file: File, progress?: (n: number) => void, requestedMaxPages?: string): Promise<TableRow[]> {
  const pdf = await openPdf(file);
  if (!Number.isFinite(pdf.numPages) || pdf.numPages < 1) throw new Error('The PDF has no pages. / لا يحتوي ملف PDF على صفحات.');
  const requested = Number(requestedMaxPages || DEFAULT_MAX_PAGES);
  const maxPages = Math.max(1, Math.min(HARD_MAX_PAGES, Number.isFinite(requested) ? Math.floor(requested) : DEFAULT_MAX_PAGES));
  if (pdf.numPages > HARD_MAX_PAGES && maxPages === HARD_MAX_PAGES) {
    // A hard cap prevents an unexpectedly large browser-side extraction job.
  }
  const pageCount = Math.min(pdf.numPages, maxPages);
  const allRows: PositionedText[][] = [];
  let textItemCount = 0;
  progress?.(0);
  for (let pageNumber = 1; pageNumber <= pageCount; pageNumber += 1) {
    const page = await pdf.getPage(pageNumber);
    const content = await page.getTextContent();
    const items = positionedItems(content.items as PdfTextItem[], pageNumber);
    textItemCount += items.length;
    allRows.push(...groupRows(items));
    progress?.(Math.round((pageNumber / pageCount) * 100));
  }
  if (!textItemCount) throw new Error('No selectable text was found. This may be a scanned/image-only PDF; OCR is not supported by this heuristic extractor. / لم يتم العثور على نص قابل للتحديد؛ قد يكون الملف ممسوحاً ضوئياً أو مكوّناً من صور، ولا يدعم هذا الاستخراج التقريبي OCR.');
  const table = cleanTable(rowsToTable(allRows));
  if (!table.length) throw new Error('The PDF contained no non-empty table rows. / لم يتضمن ملف PDF صفوف جدول غير فارغة.');
  return table;
}

async function xlsxLib(): Promise<any> {
  return import('xlsx');
}

function worksheetFile(lib: any, rows: TableRow[], name: string): OutputFile {
  const workbook = lib.utils.book_new();
  const worksheet = lib.utils.aoa_to_sheet(rows);
  lib.utils.book_append_sheet(workbook, worksheet, 'Extracted table');
  const bytes = lib.write(workbook, { bookType: 'xlsx', type: 'array', compression: true });
  return makeOutput(name, bytes, XLSX_MIME);
}

function safeCsvRows(rows: TableRow[]): TableRow[] {
  return rows.map((row) => row.map((value) => /^[\s]*[=+@]/.test(value) || /^[\s]*-[^\d]/.test(value) ? `'${value}` : value));
}

/**
 * Extracts selectable PDF text into heuristic rows and columns.
 * This intentionally does not OCR scanned or image-only PDFs.
 */
export async function runNextPdfTableTool(
  tool: { id: string; op: string },
  files: File[],
  values: Record<string, string>,
  progress?: (n: number) => void,
): Promise<RunResult | null> {
  if (tool.op !== 'pdfToExcel' && tool.op !== 'bankStatementToCsv') return null;
  const file = requireFile(files);
  if (file.type && file.type !== 'application/pdf' && !file.name.toLowerCase().endsWith('.pdf')) {
    throw new Error('Choose a PDF file. / اختر ملف PDF.');
  }
  const rows = await extractTable(file, progress, values.maxPages);
  const stem = fileStem(file);
  const detail = `Heuristic extraction from selectable text only; ${rows.length} rows and ${Math.max(0, ...rows.map((row) => row.length))} columns. Scanned/image-only PDFs and OCR are not supported. / استخراج تقريبي من نص قابل للتحديد فقط؛ لا يدعم الملفات الممسوحة ضوئياً أو OCR.`;
  if (tool.op === 'pdfToExcel') {
    const output = worksheetFile(await xlsxLib(), rows, `${stem}-table.xlsx`);
    return { files: [output], summary: `Extracted ${rows.length} table rows into an XLSX workbook. / تم استخراج ${rows.length} صفوف جدول إلى مصنف XLSX.`, detail };
  }
  const csv = `\ufeff${toCsv(safeCsvRows(rows))}`;
  return { files: [outputText(`${stem}-bank-statement.csv`, csv, CSV_MIME)], summary: `Extracted ${rows.length} bank-statement rows into CSV. / تم استخراج ${rows.length} صفوف من كشف الحساب إلى CSV.`, detail };
}

/** Small module-local smoke helper for validating row clustering without loading PDF.js. */
export function smokePdfTableRows(items: Array<{ text: string; x: number; y: number }>): string[][] {
  return cleanTable(rowsToTable(groupRows(items.map((item) => ({ ...item, width: 0, page: 1 })))));
}
