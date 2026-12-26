import type { SecondTool } from '@/lib/second-tool-catalog';
import { escapeHtml, escapeXml, fileStem, makeOutput, outputText, parseCsv, requireFile, toCsv, zipOutputs, type OutputFile } from './common';

const XLSX_MIME = 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet';
const textFile = (name: string, text: string, mime = 'text/plain;charset=utf-8') => outputText(name, text, mime);

async function xlsxLib(): Promise<any> { return import('xlsx'); }
async function readWorkbook(file: File): Promise<{ lib: any; workbook: any }> {
  const lib = await xlsxLib();
  const workbook = lib.read(await file.arrayBuffer(), { type: 'array', cellDates: true, raw: false });
  if (!workbook.SheetNames?.length) throw new Error('No worksheets were found in this workbook.');
  return { lib, workbook };
}
function getSheet(workbook: any, name: string) {
  const target = name?.trim() || workbook.SheetNames[0];
  if (!workbook.Sheets[target]) throw new Error(`Worksheet “${target}” was not found. Available sheets: ${workbook.SheetNames.join(', ')}`);
  return workbook.Sheets[target];
}
function rowsOf(lib: any, sheet: any): unknown[][] { return lib.utils.sheet_to_json(sheet, { header: 1, defval: '', raw: false, blankrows: false }) as unknown[][]; }
function sanitizeCsvRows(rows: unknown[][]) {
  return rows.map((row) => row.map((cell) => {
    const text = String(cell ?? '');
    return /^[\s]*[=+@]/.test(text) || /^[\s]*-[^\d]/.test(text) ? `'${text}` : text;
  }));
}
function safeCsv(rows: unknown[][], delimiter = ',') { return toCsv(sanitizeCsvRows(rows), delimiter); }
function parseDelimited(source: string) {
  const delimiter = source.includes('\t') && (!source.includes(',') || source.split('\t').length > source.split(',').length) ? '\t' : ',';
  return { delimiter, rows: parseCsv(source, delimiter) };
}
function rowWidth(rows: unknown[][]) {
  let width = 0;
  for (const row of rows) width = Math.max(width, row.length);
  return width;
}
function normalizeRows(rows: unknown[][]) {
  const width = rowWidth(rows);
  return rows.map((row) => [...row, ...Array(Math.max(0, width - row.length)).fill('')]);
}
function rowsToMarkdown(rows: unknown[][]) {
  if (!rows.length) return '';
  const normalized = normalizeRows(rows.slice(0, 5000));
  const quote = (value: unknown) => escapeHtml(value).replace(/\\/g, '\\\\').replace(/\|/g, '\\|').replace(/\r?\n/g, ' ');
  return [`| ${normalized[0].map(quote).join(' | ')} |`, `| ${normalized[0].map(() => '---').join(' | ')} |`, ...normalized.slice(1).map((row) => `| ${row.map(quote).join(' | ')} |`)].join('\n');
}
function parseMarkdownPipeTable(source: string): string[][] {
  const lines = source.replace(/\r/g, '').split('\n');
  const parseRow = (line: string): string[] | null => {
    const trimmed = line.trim();
    if (!trimmed.startsWith('|') || !trimmed.endsWith('|')) return null;
    const body = trimmed.slice(1, -1);
    const cells: string[] = [];
    let cell = '';
    for (let index = 0; index < body.length; index += 1) {
      const character = body[index];
      if (character === '\\' && index + 1 < body.length && (body[index + 1] === '\\' || body[index + 1] === '|')) {
        cell += body[index + 1];
        index += 1;
      } else if (character === '|') {
        cells.push(cell.trim());
        cell = '';
      } else cell += character;
    }
    cells.push(cell.trim());
    return cells.map((value) => value.replace(/&(amp|lt|gt|quot|apos);|&#39;/gi, (entity) => ({ '&amp;': '&', '&lt;': '<', '&gt;': '>', '&quot;': '"', '&apos;': "'", '&#39;': "'" })[entity.toLowerCase()] ?? entity));
  };
  for (let index = 0; index < lines.length - 1; index += 1) {
    const headers = parseRow(lines[index]);
    const separator = parseRow(lines[index + 1]);
    if (!headers?.length || !separator || separator.length !== headers.length || !separator.every((cell) => /^:?-{3,}:?$/.test(cell))) continue;
    const rows = [headers];
    for (let rowIndex = index + 2; rowIndex < lines.length && lines[rowIndex].trim(); rowIndex += 1) {
      const row = parseRow(lines[rowIndex]);
      if (!row) break;
      if (row.length !== headers.length) throw new Error('Every Markdown table row must have the same number of cells as its header.');
      rows.push(row);
      if (rows.length > 5000) throw new Error('Markdown table conversion is limited to 5,000 rows.');
    }
    return rows;
  }
  throw new Error('Markdown must contain a pipe table with a header and a separator row.');
}
function rowsToHtml(rows: unknown[][]) {
  const normalized = normalizeRows(rows.slice(0, 5000));
  if (!normalized.length) return '<table></table>';
  return `<table><thead><tr>${normalized[0].map((cell) => `<th>${escapeHtml(cell)}</th>`).join('')}</tr></thead><tbody>${normalized.slice(1).map((row) => `<tr>${row.map((cell) => `<td>${escapeHtml(cell)}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
}
function xmlName(value: unknown, index: number) {
  const name = String(value || `column_${index + 1}`).trim().replace(/[^\p{L}\p{N}_.-]/gu, '_');
  return /^[\p{L}_]/u.test(name) ? name : `col_${name}`;
}
function csvRowsToXml(rows: unknown[][]) {
  if (!rows.length) throw new Error('No CSV rows were found.');
  const headers = rows[0].map(xmlName);
  const records = rows.slice(1).map((row) => `  <record>${headers.map((key, index) => `<${key}>${escapeXml(row[index] ?? '')}</${key}>`).join('')}</record>`).join('\n');
  return `<?xml version="1.0" encoding="UTF-8"?>\n<records>\n${records}\n</records>`;
}
function xmlToRows(xml: string) {
  const parsed = new DOMParser().parseFromString(xml, 'application/xml');
  if (parsed.querySelector('parsererror')) throw new Error('The XML file is not well formed.');
  const records = Array.from(parsed.documentElement.children);
  if (!records.length) throw new Error('The XML root must contain repeated record elements.');
  const headers = [...new Set(records.flatMap((record) => Array.from(record.children).map((child) => child.tagName)))];
  return [headers, ...records.map((record) => headers.map((name) => record.querySelector(`:scope > ${CSS.escape(name)}`)?.textContent || ''))];
}
function worksheetFile(lib: any, rows: unknown[][], name: string): OutputFile {
  const workbook = lib.utils.book_new();
  const sheet = lib.utils.aoa_to_sheet(rows);
  lib.utils.book_append_sheet(workbook, sheet, 'Sheet1');
  const bytes = lib.write(workbook, { bookType: 'xlsx', type: 'array', compression: true });
  return makeOutput(name, bytes, XLSX_MIME);
}
function outputCsv(name: string, rows: unknown[][], delimiter = ',') { return textFile(name, safeCsv(rows, delimiter), 'text/csv;charset=utf-8'); }

const WORKBOOK_LIMITS = { maxInputBytes: 64 * 1024 * 1024, maxOutputBytes: 64 * 1024 * 1024, maxRows: 100_000, maxColumns: 512 } as const;
function checkWorkbookInput(file: File) {
  if (!file.size || file.size > WORKBOOK_LIMITS.maxInputBytes) throw new Error('Choose a non-empty workbook up to 64 MiB.');
}
function uniqueHeaders(cells: unknown[], width = cells.length): string[] {
  const used = new Set<string>();
  return Array.from({ length: width }, (_, index) => {
    const base = String(cells[index] ?? '').trim() || `column_${index + 1}`;
    let candidate = base;
    let suffix = 2;
    while (used.has(candidate)) candidate = `${base}_${suffix++}`;
    used.add(candidate);
    return candidate;
  });
}
function rowsWithHeaders(rows: unknown[][], label = 'Workbook'): { headers: string[]; data: unknown[][] } {
  if (rows.length < 2) throw new Error(`${label} needs a header row and at least one data row.`);
  if (rows.length - 1 > WORKBOOK_LIMITS.maxRows) throw new Error(`${label} conversion is limited to ${WORKBOOK_LIMITS.maxRows.toLocaleString()} data rows.`);
  const width = rowWidth(rows);
  if (!width || width > WORKBOOK_LIMITS.maxColumns) throw new Error(`${label} conversion supports 1–${WORKBOOK_LIMITS.maxColumns} columns.`);
  const normalized = normalizeRows(rows);
  return { headers: uniqueHeaders(normalized[0], width), data: normalized.slice(1) };
}
function checkDelimitedInput(file: File) {
  if (!file.size || file.size > WORKBOOK_LIMITS.maxInputBytes) throw new Error('Choose a non-empty CSV or TSV file up to 64 MiB.');
}
function strictDelimitedRecords(rows: unknown[][], label: string): { headers: string[]; data: unknown[][] } {
  if (rows.length < 2) throw new Error(`${label} needs a header row and at least one data row.`);
  if (rows.length - 1 > WORKBOOK_LIMITS.maxRows) throw new Error(`${label} is limited to ${WORKBOOK_LIMITS.maxRows.toLocaleString()} data rows.`);
  const width = rowWidth(rows);
  if (!width || width > WORKBOOK_LIMITS.maxColumns) throw new Error(`${label} supports 1–${WORKBOOK_LIMITS.maxColumns} columns.`);
  const headers = Array.from({ length: width }, (_, index) => String(rows[0]?.[index] ?? '').trim());
  if (headers.some((header) => !header)) throw new Error(`${label} needs non-empty column headings.`);
  if (new Set(headers).size !== headers.length) throw new Error(`${label} column headings must be unique.`);
  return { headers, data: normalizeRows(rows).slice(1) };
}
function boundedCsvFile(name: string, rows: unknown[][]): OutputFile {
  const csv = safeCsv(rows);
  if (new TextEncoder().encode(csv).byteLength > WORKBOOK_LIMITS.maxOutputBytes) throw new Error('CSV output exceeds the 64 MiB limit.');
  return textFile(name, csv, 'text/csv;charset=utf-8');
}
function dataRowsToRecords(rows: unknown[][], label: string): { headers: string[]; records: Record<string, unknown>[] } {
  const { headers, data } = rowsWithHeaders(rows, label);
  return { headers, records: data.map((row) => Object.fromEntries(headers.map((header, index) => [header, row[index] ?? '']))) };
}
function recordsToRows(records: Record<string, unknown>[], label: string): unknown[][] {
  if (!records.length) throw new Error(`${label} contains no object records.`);
  if (records.length > 50_000) throw new Error(`${label} conversion is limited to 50,000 records.`);
  const headers = [...new Set(records.flatMap((record) => Object.keys(record)))];
  if (!headers.length || headers.length > WORKBOOK_LIMITS.maxColumns) throw new Error(`${label} conversion supports 1–${WORKBOOK_LIMITS.maxColumns} fields.`);
  return [headers, ...records.map((record) => headers.map((key) => {
    const value = record[key];
    if (value === null || value === undefined) return '';
    if (typeof value === 'number' && !Number.isFinite(value)) throw new Error(`${label} numbers must be finite.`);
    if (typeof value === 'string' || typeof value === 'number' || typeof value === 'boolean') return value;
    return JSON.stringify(value);
  }))];
}
function parseJsonlRecords(source: string, label = 'JSONL'): Record<string, unknown>[] {
  const lines = source.replace(/^\uFEFF/, '').split(/\r\n?|\n/);
  const records: Record<string, unknown>[] = [];
  for (let index = 0; index < lines.length; index += 1) {
    const line = lines[index];
    if (!line.trim()) continue;
    if (line.length > 1024 * 1024) throw new Error(`${label} line ${index + 1} exceeds the 1 MiB limit.`);
    let value: unknown;
    try { value = JSON.parse(line); } catch { throw new Error(`${label} line ${index + 1} is not valid JSON.`); }
    if (!value || typeof value !== 'object' || Array.isArray(value)) throw new Error(`${label} line ${index + 1} must contain a JSON object.`);
    records.push(value as Record<string, unknown>);
    if (records.length > 50_000) throw new Error(`${label} conversion is limited to 50,000 records.`);
  }
  if (!records.length) throw new Error(`${label} contains no object records.`);
  return records;
}
function safeSpreadsheetText(value: string): string {
  return /^[\s]*[=+\-@]/.test(value) ? `'${value}` : value;
}
function quoteSqlText(value: string): string {
  if (value.includes('\0')) throw new Error('SQL export cannot include NUL characters.');
  return `'${value.replace(/'/g, "''")}'`;
}

function workbookRecords(rows: unknown[][]): { headers: string[]; records: Record<string, unknown>[] } {
  const { headers, data } = rowsWithHeaders(rows);
  const records = data.map((row) => Object.fromEntries(headers.map((header, index) => [header, row[index] ?? ''])));
  return { headers, records };
}

export async function runSpreadsheetTool(tool: SecondTool, files: File[], values: Record<string, string>): Promise<{ files: OutputFile[]; summary: string; detail?: string } | null> {
  const op = tool.op;
  const first = files[0];
  if (op.startsWith('xlsx')) {
    const file = requireFile(files);
    checkWorkbookInput(file);
    const { lib, workbook } = await readWorkbook(file);
    const stem = fileStem(file);
    if (op === 'xlsxSheetInventory') {
      const rows: unknown[][] = [['Worksheet', 'Visibility', 'Range', 'Rows', 'Columns', 'Populated cells', 'Formula cells', 'Merged ranges']];
      for (const [index, name] of workbook.SheetNames.entries()) {
        const current = workbook.Sheets[name];
        const range = current['!ref'] ? lib.utils.decode_range(current['!ref']) : null;
        const cells = Object.keys(current).filter((key) => !key.startsWith('!'));
        const hidden = workbook.Workbook?.Sheets?.[index]?.Hidden;
        rows.push([name, hidden === 2 ? 'very hidden' : hidden === 1 ? 'hidden' : 'visible', current['!ref'] || '', range ? range.e.r - range.s.r + 1 : 0, range ? range.e.c - range.s.c + 1 : 0, cells.length, cells.filter((address) => typeof current[address]?.f === 'string' && current[address].f.trim()).length, current['!merges']?.length || 0]);
      }
      return { files: [boundedCsvFile(`${stem}-sheet-inventory.csv`, rows)], summary: `Reported dimensions and contents for ${workbook.SheetNames.length} worksheets.`, detail: 'Counts are based on stored cell entries and formula metadata; this report does not evaluate formulas. Limits: 64 MiB workbook input and 64 MiB CSV output.' };
    }
    if (op === 'xlsxFormulaAudit' || op === 'xlsxHyperlinkAudit') {
      const formulas = op === 'xlsxFormulaAudit';
      const rows: unknown[][] = [formulas ? ['Worksheet', 'Cell', 'Formula', 'Cached value'] : ['Worksheet', 'Cell', 'Display text', 'Target', 'Tooltip']];
      for (const name of workbook.SheetNames) {
        const current = workbook.Sheets[name];
        for (const address of Object.keys(current).filter((key) => !key.startsWith('!'))) {
          const cell = current[address];
          if (formulas && typeof cell?.f === 'string' && cell.f.trim()) rows.push([name, address, `=${cell.f}`, cell.v ?? '']);
          if (!formulas && typeof cell?.l?.Target === 'string' && cell.l.Target) rows.push([name, address, cell.v ?? '', cell.l.Target, cell.l.Tooltip ?? '']);
          if (rows.length - 1 > WORKBOOK_LIMITS.maxRows) throw new Error('Audit report exceeds 100,000 findings.');
        }
      }
      const label = formulas ? 'formula' : 'hyperlink';
      const findings = rows.length - 1;
      return { files: [boundedCsvFile(`${stem}-${label}-audit.csv`, rows)], summary: `Found ${findings} ${label}${findings === 1 ? '' : 's'} across ${workbook.SheetNames.length} worksheets.`, detail: formulas ? 'Formulas and cached values are listed as stored; formulas are not evaluated. Formula-like CSV output is prefixed to reduce spreadsheet formula injection risk. Limits: 64 MiB input, 100,000 findings and 64 MiB output.' : 'Only stored hyperlink targets are listed; links are not opened. CSV output is escaped and formula-like cells are prefixed. Limits: 64 MiB input, 100,000 findings and 64 MiB output.' };
    }
    if (op === 'xlsxAllSheetsToCsv') {
      const JSZip = (await import('jszip')).default;
      const zip = new JSZip();
      let totalBytes = 0;
      let exported = 0;
      for (const [index, name] of workbook.SheetNames.entries()) {
        const rows = rowsOf(lib, workbook.Sheets[name]);
        if (!rows.length) continue;
        if (rows.length > WORKBOOK_LIMITS.maxRows) throw new Error(`Each worksheet is limited to ${WORKBOOK_LIMITS.maxRows.toLocaleString()} rows.`);
        if (rowWidth(rows) > WORKBOOK_LIMITS.maxColumns) throw new Error(`Each worksheet supports up to ${WORKBOOK_LIMITS.maxColumns} columns.`);
        const csv = safeCsv(rows);
        totalBytes += new TextEncoder().encode(csv).byteLength;
        if (totalBytes > 128 * 1024 * 1024) throw new Error('Combined CSV output exceeds the 128 MiB limit.');
        const safeName = name.replace(/[^\p{L}\p{N}._-]+/gu, '-').replace(/^[._-]+|[._-]+$/g, '').slice(0, 60) || 'worksheet';
        zip.file(`${String(index + 1).padStart(3, '0')}-${safeName}.csv`, csv);
        exported += 1;
      }
      if (!exported) throw new Error('No non-empty worksheets were found.');
      const archive = await zip.generateAsync({ type: 'blob', compression: 'DEFLATE', compressionOptions: { level: 6 } });
      if (archive.size > 128 * 1024 * 1024) throw new Error('The ZIP output exceeds the 128 MiB limit.');
      return { files: [makeOutput(`${stem}-worksheets-csv.zip`, archive, 'application/zip')], summary: `Exported ${exported} worksheets as separate CSV files.`, detail: 'Worksheet names are prefixed with their original order in the ZIP. Formula-like values receive a leading apostrophe to reduce spreadsheet formula injection risk. Workbook formatting and formulas are not preserved; cached cell values are exported. Limits: 64 MiB input, 100,000 rows and 512 columns per worksheet, and 128 MiB combined CSV/ZIP output.' };
    }
    const sheetName = values.sheet || workbook.SheetNames[0];
    const sheet = getSheet(workbook, sheetName);
    if (op === 'xlsxToJsonl') {
      const { records } = workbookRecords(rowsOf(lib, sheet));
      const output = `${records.map((record) => JSON.stringify(record)).join('\n')}\n`;
      if (new TextEncoder().encode(output).byteLength > WORKBOOK_LIMITS.maxOutputBytes) throw new Error('JSONL output exceeds the 64 MiB limit.');
      return { files: [textFile(`${stem}-${sheetName}.jsonl`, output, 'application/x-ndjson;charset=utf-8')], summary: `Converted ${records.length} worksheet rows to JSONL.`, detail: 'The first row becomes unique field names; blank and repeated headings are assigned column_N names or numeric suffixes. Cell values are exported as displayed text. Limits: 64 MiB input, 100,000 rows, 512 columns and 64 MiB output.' };
    }
    if (op === 'xlsxToSql') {
      const tableName = (values.tableName || 'data').trim();
      if (!/^[A-Za-z_][A-Za-z0-9_]{0,62}$/.test(tableName)) throw new Error('Table name must start with a letter or underscore and contain only letters, digits, and underscores (up to 63 characters).');
      const { headers, data } = rowsWithHeaders(rowsOf(lib, sheet));
      const quoteIdentifier = (identifier: string) => `"${identifier.replace(/"/g, '""')}"`;
      const columns = headers.map((header) => `${quoteIdentifier(header)} TEXT`).join(', ');
      const statements = [`CREATE TABLE ${quoteIdentifier(tableName)} (${columns});`, ...data.map((row) => {
        const valuesSql = headers.map((_, index) => {
          const value = String(row[index] ?? '');
          return value === '' ? 'NULL' : quoteSqlText(value);
        }).join(', ');
        return `INSERT INTO ${quoteIdentifier(tableName)} (${headers.map(quoteIdentifier).join(', ')}) VALUES (${valuesSql});`;
      })];
      const output = `${statements.join('\n')}\n`;
      if (new TextEncoder().encode(output).byteLength > WORKBOOK_LIMITS.maxOutputBytes) throw new Error('SQL output exceeds the 64 MiB limit.');
      return { files: [textFile(`${stem}-${tableName}.sql`, output, 'application/sql;charset=utf-8')], summary: `Created a SQL table definition and ${data.length} INSERT statements.`, detail: 'Column headings are made unique and quoted as ANSI SQL identifiers. Non-empty values are emitted as escaped SQL text, blank cells become NULL, and formulas are not evaluated. The table name accepts only letters, digits, and underscores. Limits: 64 MiB input, 100,000 rows, 512 columns and 64 MiB output.' };
    }
    if (op === 'xlsxDeduplicateRows') {
      const sourceRows = rowsOf(lib, sheet);
      if (!sourceRows.length) throw new Error('The selected worksheet is empty.');
      if (sourceRows.length - 1 > WORKBOOK_LIMITS.maxRows) throw new Error(`Workbook cleanup is limited to ${WORKBOOK_LIMITS.maxRows.toLocaleString()} data rows.`);
      if (rowWidth(sourceRows) > WORKBOOK_LIMITS.maxColumns) throw new Error(`Workbook cleanup supports up to ${WORKBOOK_LIMITS.maxColumns} columns.`);
      const rows = normalizeRows(sourceRows);
      const seen = new Set<string>();
      const unique = [rows[0], ...rows.slice(1).filter((row) => {
        const key = JSON.stringify(row.map((cell) => String(cell ?? '')));
        if (seen.has(key)) return false;
        seen.add(key);
        return true;
      })];
      const output = worksheetFile(lib, unique, `${stem}-deduplicated.xlsx`);
      if (output.blob.size > WORKBOOK_LIMITS.maxOutputBytes) throw new Error('Excel output exceeds the 64 MiB limit.');
      return { files: [output], summary: `Removed ${rows.length - unique.length} duplicate rows; ${unique.length - 1} remain.`, detail: 'Rows are considered duplicates only when all displayed cell values match exactly; the first occurrence is kept. Blank rows are omitted. This rebuilds one worksheet from displayed cell values, so original formatting, formulas and other sheets are not preserved. Limits: 64 MiB input, 100,000 data rows, 512 columns and 64 MiB output.' };
    }
    if (op === 'xlsxToCsv' || op === 'xlsxToTsv') {
      const rows = rowsOf(lib, sheet);
      const delimiter = op === 'xlsxToTsv' ? '\t' : ',';
      const ext = op === 'xlsxToTsv' ? 'tsv' : 'csv';
      return { files: [outputCsv(`${stem}-${sheetName}.${ext}`, rows, delimiter)], summary: `${sheetName} exported as ${ext.toUpperCase()}. Formula-like cells are prefixed to reduce spreadsheet formula injection risk.` };
    }
    if (op === 'xlsxToJson') {
      const records = lib.utils.sheet_to_json(sheet, { defval: null, raw: false });
      return { files: [textFile(`${stem}-${sheetName}.json`, JSON.stringify(records, null, 2), 'application/json;charset=utf-8')], summary: `${records.length} worksheet records exported as JSON.` };
    }
    if (op === 'xlsxToHtml') return { files: [textFile(`${stem}-${sheetName}.html`, `<!doctype html><html><head><meta charset="utf-8"></head><body>${lib.utils.sheet_to_html(sheet)}</body></html>`, 'text/html;charset=utf-8')], summary: 'Worksheet converted to HTML.' };
    if (op === 'xlsxToMarkdown') return { files: [textFile(`${stem}-${sheetName}.md`, rowsToMarkdown(rowsOf(lib, sheet)), 'text/markdown;charset=utf-8')], summary: 'Worksheet converted to Markdown.' };
    if (op === 'xlsxCleanRows') {
      const rows = rowsOf(lib, sheet).filter((row) => row.some((cell) => String(cell ?? '').trim() !== ''));
      if (!rows.length) throw new Error('The selected worksheet is empty.');
      const width = Math.max(...rows.map((row) => row.length));
      const nonEmptyColumns = Array.from({ length: width }, (_, index) => index).filter((index) => rows.some((row) => String(row[index] ?? '').trim() !== ''));
      const cleaned = rows.map((row) => nonEmptyColumns.map((index) => row[index] ?? ''));
      const output = worksheetFile(lib, cleaned, `${stem}-cleaned.xlsx`);
      return { files: [output], summary: `Removed empty rows and columns; ${cleaned.length} rows and ${nonEmptyColumns.length} columns remain.` };
    }
    if (op === 'xlsxMergeSheets') {
      const allRows = workbook.SheetNames.map((name: string) => ({ name, rows: rowsOf(lib, workbook.Sheets[name]) })).filter((item: any) => item.rows.length);
      const headers = [...new Set(allRows.flatMap((item: any) => item.rows[0].map((value: unknown) => String(value))))];
      const merged: unknown[][] = [['source_sheet', ...headers]];
      for (const { name, rows } of allRows as Array<{ name: string; rows: unknown[][] }>) {
        const positions = rows[0].map((header) => headers.indexOf(String(header)));
        rows.slice(1).forEach((row) => {
          const record = Array(headers.length).fill('');
          row.forEach((cell, index) => { if (positions[index] >= 0) record[positions[index]] = cell; });
          merged.push([name, ...record]);
        });
      }
      return { files: [worksheetFile(lib, merged, `${stem}-merged.xlsx`)], summary: `Merged ${allRows.length} worksheets into ${merged.length - 1} data rows.` };
    }
    if (op === 'xlsxSplitSheets') {
      const JSZip = (await import('jszip')).default;
      const zip = new JSZip();
      for (const name of workbook.SheetNames) {
        const single = lib.utils.book_new();
        lib.utils.book_append_sheet(single, workbook.Sheets[name], name.slice(0, 31) || 'Sheet1');
        zip.file(`${name.replace(/[^\p{L}\p{N}._-]+/gu, '-')}.xlsx`, lib.write(single, { bookType: 'xlsx', type: 'array', compression: true }));
      }
      return { files: [makeOutput(`${stem}-worksheets.zip`, await zip.generateAsync({ type: 'blob' }), 'application/zip')], summary: `${workbook.SheetNames.length} worksheets exported as individual workbooks.` };
    }
    if (op === 'xlsxToPdf') {
      const rows = rowsOf(lib, sheet).slice(0, 1000);
      const html = `<div dir="auto"><h2>${escapeHtml(sheetName)}</h2>${rowsToHtml(rows)}</div>`;
      const module: any = await import('html2pdf.js');
      const html2pdf = module.default ?? module;
      const container = document.createElement('div');
      container.dir = 'auto'; container.style.cssText = 'position:static;margin-left:-10000px;width:760px;background:white;color:#111;font-family:Arial,"DejaVu Sans",sans-serif;font-size:11px;';
      container.innerHTML = html;
      document.body.appendChild(container);
      try {
        const blob: Blob = await html2pdf().set({ margin: 8, filename: `${stem}.pdf`, image: { type: 'jpeg', quality: 0.94 }, html2canvas: { scale: 1.3, backgroundColor: '#ffffff' }, jsPDF: { unit: 'mm', format: 'a4', orientation: 'landscape' }, pagebreak: { mode: ['css', 'legacy'] } }).from(container).output('blob');
        return { files: [{ name: `${stem}-${sheetName}.pdf`, blob, type: 'application/pdf' }], summary: 'Worksheet rendered as a paginated PDF table.' };
      } finally { container.remove(); }
    }
  }

  if (op === 'csvToXlsx' || op === 'tsvToXlsx') {
    const file = requireFile(files);
    const source = await file.text();
    const delimiter = op === 'tsvToXlsx' ? '\t' : ',';
    const rows = parseCsv(source, delimiter);
    if (!rows.length) throw new Error('The input file contains no rows.');
    const lib = await xlsxLib();
    return { files: [worksheetFile(lib, rows, `${fileStem(file)}.xlsx`)], summary: `Converted ${rows.length} rows into an Excel workbook.` };
  }

  if (op === 'jsonlToXlsx') {
    const file = requireFile(files);
    if (!file.size || file.size > 16 * 1024 * 1024) throw new Error('Choose a non-empty JSONL file up to 16 MiB.');
    const records = parseJsonlRecords(await file.text());
    const [headers, ...recordRows] = recordsToRows(records, 'JSONL');
    const rows = [headers, ...recordRows.map((record) => record.map((value) => {
      if (typeof value === 'string') return safeSpreadsheetText(value);
      if (typeof value === 'number' || typeof value === 'boolean') return value;
      return safeSpreadsheetText(String(value ?? ''));
    }))];
    const output = worksheetFile(await xlsxLib(), rows, `${fileStem(file)}.xlsx`);
    if (output.blob.size > WORKBOOK_LIMITS.maxOutputBytes) throw new Error('Excel output exceeds the 64 MiB limit.');
    return { files: [output], summary: `Converted ${records.length} JSONL objects into an Excel worksheet.`, detail: 'Columns are the union of fields in first-seen order. Missing or null values become blank cells; nested arrays and objects are stored as JSON text. Formula-like strings receive a leading apostrophe to reduce spreadsheet formula injection risk. Limits: 16 MiB input, 50,000 records, 512 fields, 1 MiB per line and 64 MiB output.' };
  }

  if (op === 'jsonToXlsx') {
    let data: any;
    try { data = JSON.parse(values.text || ''); } catch { throw new Error('Enter valid JSON.'); }
    if (!Array.isArray(data) || !data.length || data.some((item) => !item || typeof item !== 'object')) throw new Error('Enter a non-empty array of JSON objects or row arrays.');
    const rows = Array.isArray(data[0]) ? data : [Object.keys(data.reduce((all: any, item: any) => ({ ...all, ...item }), {})), ...data.map((item: any) => Object.values(item))];
    return { files: [worksheetFile(await xlsxLib(), rows, 'bmo-data.xlsx')], summary: `${data.length} JSON records converted into an Excel workbook.` };
  }

  if (op === 'csvToJsonFile') {
    const file = requireFile(files);
    const { rows } = parseDelimited(await file.text());
    if (rows.length < 2) throw new Error('CSV needs a header and at least one data row.');
    const headers = rows[0].map((value, index) => String(value || `column_${index + 1}`));
    const records = rows.slice(1).map((row) => Object.fromEntries(headers.map((key, index) => [key, row[index] ?? ''])));
    return { files: [textFile(`${fileStem(file)}.json`, JSON.stringify(records, null, 2), 'application/json;charset=utf-8')], summary: `${records.length} CSV records converted to JSON.` };
  }

  if (op === 'csvToJsonl') {
    const file = requireFile(files);
    checkDelimitedInput(file);
    const { delimiter, rows } = parseDelimited(await file.text());
    const { records } = dataRowsToRecords(rows, 'CSV');
    const output = `${records.map((record) => JSON.stringify(record)).join('\n')}\n`;
    if (new TextEncoder().encode(output).byteLength > WORKBOOK_LIMITS.maxOutputBytes) throw new Error('JSONL output exceeds the 64 MiB limit.');
    return { files: [textFile(`${fileStem(file)}.jsonl`, output, 'application/x-ndjson;charset=utf-8')], summary: `Converted ${records.length} ${delimiter === '\t' ? 'TSV' : 'CSV'} rows to JSONL.`, detail: 'The first row becomes unique field names; repeated and blank headings are made unique. Cell values are kept as text. Limits: 64 MiB input, 100,000 records, 512 columns and 64 MiB output.' };
  }

  if (op === 'jsonToCsv' || op === 'jsonlToCsv') {
    const file = requireFile(files);
    const isJsonl = op === 'jsonlToCsv';
    const inputLimit = isJsonl ? 16 * 1024 * 1024 : WORKBOOK_LIMITS.maxInputBytes;
    if (!file.size || file.size > inputLimit) throw new Error(`Choose a non-empty ${isJsonl ? 'JSONL' : 'JSON'} file up to ${isJsonl ? '16' : '64'} MiB.`);
    let records: Record<string, unknown>[];
    if (isJsonl) records = parseJsonlRecords(await file.text());
    else {
      let value: unknown;
      try { value = JSON.parse(await file.text()); } catch { throw new Error('The JSON file is not valid JSON.'); }
      if (!Array.isArray(value) || value.some((item) => !item || typeof item !== 'object' || Array.isArray(item))) throw new Error('JSON-to-CSV needs an array of objects.');
      records = value as Record<string, unknown>[];
    }
    const rows = recordsToRows(records, isJsonl ? 'JSONL' : 'JSON');
    const output = safeCsv(rows);
    if (new TextEncoder().encode(output).byteLength > WORKBOOK_LIMITS.maxOutputBytes) throw new Error('CSV output exceeds the 64 MiB limit.');
    return { files: [textFile(`${fileStem(file)}.csv`, output, 'text/csv;charset=utf-8')], summary: `Converted ${records.length} records to CSV.`, detail: 'Columns are the union of object fields in first-seen order. Missing and null values become blank; nested values are JSON text. Spreadsheet formula-like values receive a leading apostrophe. Limits: 50,000 records, 512 fields and 64 MiB output.' };
  }

  if (op === 'csvToSql') {
    const file = requireFile(files);
    checkDelimitedInput(file);
    const { rows } = parseDelimited(await file.text());
    const tableName = (values.tableName || 'data').trim();
    if (!/^[A-Za-z_][A-Za-z0-9_]{0,62}$/.test(tableName)) throw new Error('Table name must start with a letter or underscore and contain only letters, digits, and underscores (up to 63 characters).');
    const { headers, data } = rowsWithHeaders(rows, 'CSV');
    const quoteIdentifier = (identifier: string) => `"${identifier.replace(/"/g, '""')}"`;
    const statements = [`CREATE TABLE ${quoteIdentifier(tableName)} (${headers.map((header) => `${quoteIdentifier(header)} TEXT`).join(', ')});`, ...data.map((row) => {
      const valuesSql = headers.map((_, index) => {
        const value = String(row[index] ?? '');
        return value === '' ? 'NULL' : quoteSqlText(value);
      }).join(', ');
      return `INSERT INTO ${quoteIdentifier(tableName)} (${headers.map(quoteIdentifier).join(', ')}) VALUES (${valuesSql});`;
    })];
    const output = `${statements.join('\n')}\n`;
    if (new TextEncoder().encode(output).byteLength > WORKBOOK_LIMITS.maxOutputBytes) throw new Error('SQL output exceeds the 64 MiB limit.');
    return { files: [textFile(`${fileStem(file)}-${tableName}.sql`, output, 'application/sql;charset=utf-8')], summary: `Created a SQL table definition and ${data.length} INSERT statements.`, detail: 'Column headings are made unique and quoted as SQL identifiers. Non-empty cells are escaped text values; blank cells become NULL. Limits: 64 MiB input, 100,000 records, 512 columns and 64 MiB output.' };
  }

  if (op === 'csvTranspose') {
    const file = requireFile(files);
    checkDelimitedInput(file);
    const { delimiter, rows } = parseDelimited(await file.text());
    if (rows.length === 1 && rows[0].length === 1 && rows[0][0] === '') throw new Error('The delimited file contains no data.');
    const width = rowWidth(rows);
    if (rows.length > WORKBOOK_LIMITS.maxColumns || width > WORKBOOK_LIMITS.maxColumns) throw new Error(`CSV transpose is limited to ${WORKBOOK_LIMITS.maxColumns} rows and columns.`);
    const normalized = normalizeRows(rows);
    const transposed = Array.from({ length: width }, (_, column) => normalized.map((row) => row[column] ?? ''));
    const output = safeCsv(transposed, delimiter);
    if (new TextEncoder().encode(output).byteLength > WORKBOOK_LIMITS.maxOutputBytes) throw new Error('Transposed output exceeds the 64 MiB limit.');
    return { files: [textFile(`${fileStem(file)}-transposed.${delimiter === '\t' ? 'tsv' : 'csv'}`, output, delimiter === '\t' ? 'text/tab-separated-values;charset=utf-8' : 'text/csv;charset=utf-8')], summary: `Transposed ${rows.length} rows and ${width} columns.`, detail: `Rows and columns were swapped; formula-like cells are prefixed to reduce spreadsheet formula injection risk. Limits: 64 MiB input, ${WORKBOOK_LIMITS.maxColumns} rows or columns and 64 MiB output.` };
  }

  if (op === 'markdownTableToCsv' || op === 'markdownTableToTsv') {
    const file = requireFile(files);
    if (file.size > 16 * 1024 * 1024) throw new Error('Markdown input must not exceed 16 MiB.');
    const rows = parseMarkdownPipeTable(await file.text());
    const isTsv = op === 'markdownTableToTsv';
    const extension = isTsv ? 'tsv' : 'csv';
    const delimiter = isTsv ? '\t' : ',';
    const mime = isTsv ? 'text/tab-separated-values;charset=utf-8' : 'text/csv;charset=utf-8';
    return { files: [textFile(`${fileStem(file)}.${extension}`, safeCsv(rows, delimiter), mime)], summary: `The first Markdown pipe table was converted to ${extension.toUpperCase()}.`, detail: `Only a simple pipe table with a header and separator row is read. Inline Markdown formatting is kept as text. Formula-like cells are prefixed to reduce spreadsheet formula injection risk. Limits: 16 MiB and 5,000 rows.` };
  }

  if (op === 'csvDiffByKey') {
    const [left, right] = [requireFile(files, 0), requireFile(files, 1)];
    checkDelimitedInput(left); checkDelimitedInput(right);
    const a = strictDelimitedRecords(parseDelimited(await left.text()).rows, 'First CSV');
    const b = strictDelimitedRecords(parseDelimited(await right.text()).rows, 'Second CSV');
    if (JSON.stringify(a.headers) !== JSON.stringify(b.headers)) throw new Error('Both files must have identical column headings in the same order.');
    const keyName = (values.keyColumn || '').trim();
    const keyIndex = a.headers.indexOf(keyName);
    if (keyIndex < 0) throw new Error(`Key column “${keyName || '(blank)'}” was not found. Available headings: ${a.headers.join(', ')}`);
    const indexByKey = (data: unknown[][], label: string) => {
      const index = new Map<string, unknown[]>();
      for (const row of data) {
        const key = String(row[keyIndex] ?? '');
        if (!key) throw new Error(`${label} has a blank key in column “${keyName}”.`);
        if (index.has(key)) throw new Error(`${label} has duplicate key “${key}” in column “${keyName}”.`);
        index.set(key, row);
      }
      return index;
    };
    const before = indexByKey(a.data, 'First file'); const after = indexByKey(b.data, 'Second file');
    const out: unknown[][] = [['change', keyName, 'changed_columns', 'before_json', 'after_json']];
    const record = (row: unknown[] | undefined) => JSON.stringify(Object.fromEntries(a.headers.map((header, index) => [header, row?.[index] ?? ''])));
    for (const [key, oldRow] of before) {
      const newRow = after.get(key);
      if (!newRow) out.push(['removed', key, '', record(oldRow), '']);
      else {
        const changed = a.headers.filter((_, index) => String(oldRow[index] ?? '') !== String(newRow[index] ?? ''));
        if (changed.length) out.push(['changed', key, changed.join(', '), record(oldRow), record(newRow)]);
      }
    }
    for (const [key, newRow] of after) if (!before.has(key)) out.push(['added', key, '', '', record(newRow)]);
    const counts = { added: 0, removed: 0, changed: 0 };
    for (const row of out.slice(1)) counts[String(row[0]) as keyof typeof counts] += 1;
    return { files: [boundedCsvFile(`${fileStem(left)}-diff.csv`, out)], summary: `Compared ${a.data.length} and ${b.data.length} rows: ${counts.added} added, ${counts.removed} removed, ${counts.changed} changed.` , detail: 'Rows are matched by the selected unique, non-empty key. Unchanged rows are omitted; each change includes before/after JSON. Limits: 64 MiB per input, 100,000 rows, 512 columns and 64 MiB output.' };
  }

  if (op === 'csvJoinByKey') {
    const [left, right] = [requireFile(files, 0), requireFile(files, 1)];
    checkDelimitedInput(left); checkDelimitedInput(right);
    const a = strictDelimitedRecords(parseDelimited(await left.text()).rows, 'First CSV');
    const b = strictDelimitedRecords(parseDelimited(await right.text()).rows, 'Second CSV');
    const leftKey = (values.leftKey || '').trim(); const rightKey = (values.rightKey || '').trim();
    const leftIndex = a.headers.indexOf(leftKey); const rightIndex = b.headers.indexOf(rightKey);
    if (leftIndex < 0) throw new Error(`First-file key “${leftKey || '(blank)'}” was not found. Available headings: ${a.headers.join(', ')}`);
    if (rightIndex < 0) throw new Error(`Second-file key “${rightKey || '(blank)'}” was not found. Available headings: ${b.headers.join(', ')}`);
    const mode = values.joinType || 'left';
    if (!['inner', 'left', 'full'].includes(mode)) throw new Error('Choose an inner, left, or full join.');
    const byKey = new Map<string, unknown[][]>();
    for (const row of b.data) {
      const key = String(row[rightIndex] ?? '');
      if (!key) continue;
      const matches = byKey.get(key) || []; matches.push(row); byKey.set(key, matches);
    }
    const leftFields = a.headers.map((header, index) => ({ header, index })).filter((field) => field.index !== leftIndex);
    const rightFields = b.headers.map((header, index) => ({ header, index })).filter((field) => field.index !== rightIndex);
    const headers = ['key', ...leftFields.map((field) => `left_${field.header}`), ...rightFields.map((field) => `right_${field.header}`)];
    const out: unknown[][] = [headers]; const matchedRightKeys = new Set<string>();
    const emit = (key: string, leftRow?: unknown[], rightRow?: unknown[]) => {
      if (out.length > WORKBOOK_LIMITS.maxRows) throw new Error('Joined output exceeds 100,000 rows.');
      out.push([key, ...leftFields.map((field) => leftRow?.[field.index] ?? ''), ...rightFields.map((field) => rightRow?.[field.index] ?? '')]);
    };
    for (const leftRow of a.data) {
      const key = String(leftRow[leftIndex] ?? ''); const matches = key ? byKey.get(key) || [] : [];
      if (matches.length) {
        for (const rightRow of matches) { emit(key, leftRow, rightRow); matchedRightKeys.add(key); }
      } else if (mode !== 'inner') emit(key, leftRow);
    }
    if (mode === 'full') for (const rightRow of b.data) {
      const key = String(rightRow[rightIndex] ?? '');
      if (!key || !matchedRightKeys.has(key)) emit(key, undefined, rightRow);
    }
    return { files: [boundedCsvFile(`${fileStem(left)}-joined.csv`, out)], summary: `${mode[0].toUpperCase()}${mode.slice(1)} join produced ${out.length - 1} rows.`, detail: 'Matching is exact and case-sensitive. Duplicate key values produce every matching pair; blank keys do not match. Output fields are prefixed by source file to prevent name collisions. Limits: 64 MiB per input, 100,000 rows per input, 512 columns and 100,000 output rows.' };
  }

  if (op === 'csvMerge') {
    const [left, right] = [requireFile(files, 0), requireFile(files, 1)];
    const a = parseDelimited(await left.text()); const b = parseDelimited(await right.text());
    if (a.delimiter !== b.delimiter || JSON.stringify(a.rows[0]) !== JSON.stringify(b.rows[0])) throw new Error('Both CSV files must use the same delimiter and identical header rows.');
    const rows = [...a.rows, ...b.rows.slice(1)];
    return { files: [outputCsv(`${fileStem(left)}-merged.csv`, rows, a.delimiter)], summary: `Combined ${rows.length - 1} data rows under the shared header.` };
  }

  if (op === 'csvSplit') {
    const file = requireFile(files);
    const { delimiter, rows } = parseDelimited(await file.text());
    if (rows.length < 2) throw new Error('CSV needs a header and at least one data row.');
    const limit = Math.max(1, Math.floor(Number(values.rowsPerFile || 500)));
    const outputs: OutputFile[] = [];
    const data = rows.slice(1);
    for (let start = 0; start < data.length; start += limit) {
      const part = [rows[0], ...data.slice(start, start + limit)];
      outputs.push(outputCsv(`${fileStem(file)}-part-${String(outputs.length + 1).padStart(3, '0')}.csv`, part, delimiter));
    }
    return { files: outputs, summary: `CSV split into ${outputs.length} files with repeated headers.` };
  }

  if (op === 'delimitedToMarkdown' || op === 'csvToHtml' || op === 'csvToXml' || op === 'xmlToCsv' || op === 'csvClean' || op === 'csvFilterSort') {
    const file = requireFile(files);
    const stem = fileStem(file);
    if (op === 'xmlToCsv') {
      const rows = xmlToRows(await file.text());
      return { files: [outputCsv(`${stem}.csv`, rows)], summary: `Converted ${rows.length - 1} XML records to CSV.` };
    }
    if (op === 'delimitedToMarkdown' && file.size > 16 * 1024 * 1024) throw new Error('Delimited input must not exceed 16 MiB.');
    const { delimiter, rows: sourceRows } = parseDelimited(await file.text());
    if (!sourceRows.length) throw new Error('No delimited rows were found.');
    if (op === 'delimitedToMarkdown') {
      if (sourceRows.length === 1 && sourceRows[0].length === 1 && sourceRows[0][0] === '') throw new Error('The delimited file contains no data.');
      if (sourceRows.length > 5000) throw new Error('Markdown table export is limited to 5,000 rows.');
      return { files: [textFile(`${stem}.md`, `${rowsToMarkdown(sourceRows)}\n`, 'text/markdown;charset=utf-8')], summary: `Converted ${sourceRows.length} delimited rows into a Markdown table.`, detail: `The first row is used as the table header. Pipe characters are escaped, HTML-sensitive text is escaped, and multiline cells are flattened to one line. Limits: 16 MiB and 5,000 rows.` };
    }
    if (op === 'csvToHtml') {
      const html = `<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width"></head><body>${rowsToHtml(sourceRows)}</body></html>`;
      return { files: [textFile(`${stem}.html`, html, 'text/html;charset=utf-8')], summary: 'Delimited data converted to an escaped HTML table.' };
    }
    if (op === 'csvToXml') return { files: [textFile(`${stem}.xml`, csvRowsToXml(sourceRows), 'application/xml;charset=utf-8')], summary: 'CSV records converted into XML.' };
    if (op === 'csvClean') {
      const seen = new Set<string>();
      const cleaned = sourceRows.map((row) => row.map((cell) => String(cell ?? '').trim())).filter((row) => row.some(Boolean)).filter((row, index) => {
        if (index === 0) return true;
        const key = JSON.stringify(row);
        if (seen.has(key)) return false;
        seen.add(key);
        return true;
      });
      return { files: [outputCsv(`${stem}-cleaned.csv`, cleaned, delimiter)], summary: `Cleaned ${sourceRows.length - cleaned.length} blank or duplicate rows.` };
    }
    const headers = sourceRows[0].map(String);
    let data = sourceRows.slice(1);
    const filterColumn = (values.filterColumn || '').trim();
    const filterIndex = filterColumn ? headers.findIndex((header) => header.toLocaleLowerCase() === filterColumn.toLocaleLowerCase()) : -1;
    if (filterColumn && filterIndex < 0) throw new Error(`Column “${filterColumn}” was not found. Available headings: ${headers.join(', ')}`);
    if (filterIndex >= 0 && (values.contains || '').trim()) {
      const query = values.contains.toLocaleLowerCase();
      data = data.filter((row) => String(row[filterIndex] ?? '').toLocaleLowerCase().includes(query));
    }
    const sortColumn = (values.sortColumn || '').trim();
    const sortIndex = sortColumn ? headers.findIndex((header) => header.toLocaleLowerCase() === sortColumn.toLocaleLowerCase()) : -1;
    if (sortColumn && sortIndex < 0) throw new Error(`Sort column “${sortColumn}” was not found.`);
    if (sortIndex >= 0) data.sort((a, b) => {
      const left = String(a[sortIndex] ?? '').trim(); const right = String(b[sortIndex] ?? '').trim();
      const ln = Number(left); const rn = Number(right);
      const compare = left !== '' && right !== '' && Number.isFinite(ln) && Number.isFinite(rn) ? ln - rn : left.localeCompare(right, undefined, { numeric: true, sensitivity: 'base' });
      return values.sortDirection === 'desc' ? -compare : compare;
    });
    return { files: [outputCsv(`${stem}-filtered.csv`, [sourceRows[0], ...data], delimiter)], summary: `${data.length} rows remain after filtering and sorting.` };
  }

  return null;
}
