export type CsvCleanerDelimiter = ',' | ';' | '\t' | '|' | 'comma' | 'semicolon' | 'tab' | 'pipe';

export interface CsvCleanerOptions {
  delimiter?: CsvCleanerDelimiter;
  trimCells?: boolean;
  removeBlankRows?: boolean;
  removeDuplicateRows?: boolean;
}

export interface CsvCleanerLimits {
  maxInputCharacters: number;
  maxOutputCharacters: number;
  maxDataRows: number;
  maxColumns: number;
}

export interface CsvCleanerResult {
  csv: string;
  rows: string[][];
  delimiter: ',' | ';' | '\t' | '|';
  removedBlankRows: number;
  removedDuplicateRows: number;
  removedRows: number;
  changedCells: number;
  changedRows: number;
  dataRowsBefore: number;
  dataRowsAfter: number;
  changed: boolean;
}

export const csvCleanerLimits: Readonly<CsvCleanerLimits> = Object.freeze({
  maxInputCharacters: 1_000_000,
  maxOutputCharacters: 1_000_000,
  maxDataRows: 20_000,
  maxColumns: 200,
});

const delimiters: Record<string, ',' | ';' | '\t' | '|'> = {
  ',': ',', ';': ';', '\t': '\t', '|': '|',
  comma: ',', semicolon: ';', tab: '\t', pipe: '|',
};

function fail(message: string): never {
  throw new Error(message);
}

function resolveDelimiter(value: CsvCleanerDelimiter | undefined): ',' | ';' | '\t' | '|' {
  const name = String(value ?? ',');
  const delimiter = delimiters[name];
  if (!Object.prototype.hasOwnProperty.call(delimiters, name) || typeof delimiter !== 'string') {
    return fail('Unsupported delimiter; use comma, semicolon, tab, or pipe / الفاصل غير مدعوم؛ استخدم الفاصلة أو الفاصلة المنقوطة أو الجدولة أو الخط العمودي');
  }
  return delimiter;
}

/** RFC 4180-style strict parser. A final line ending is not an extra record. */
function parseStrictCsv(input: string, delimiter: ',' | ';' | '\t' | '|'): string[][] {
  const text = input.replace(/^\uFEFF/, '');
  if (text.length === 0) return [];
  const rows: string[][] = [];
  let row: string[] = [];
  let cell = '';
  let quoted = false;
  let closedQuote = false;

  const endRow = () => {
    row.push(cell);
    rows.push(row);
    row = [];
    cell = '';
    closedQuote = false;
  };

  for (let index = 0; index < text.length; index += 1) {
    const character = text[index];
    if (quoted) {
      if (character === '"') {
        if (text[index + 1] === '"') { cell += '"'; index += 1; }
        else { quoted = false; closedQuote = true; }
      } else cell += character;
      continue;
    }
    if (closedQuote) {
      if (character === delimiter) { row.push(cell); cell = ''; closedQuote = false; }
      else if (character === '\r' || character === '\n') {
        if (character === '\r' && text[index + 1] === '\n') index += 1;
        endRow();
      } else fail('Unexpected characters after a quoted CSV field / محارف غير متوقعة بعد خانة CSV مقتبسة');
      continue;
    }
    if (character === '"') {
      if (cell.length !== 0) fail('Unexpected quote in CSV field / اقتباس غير متوقع داخل حقل CSV');
      quoted = true;
    } else if (character === delimiter) {
      row.push(cell); cell = '';
    } else if (character === '\r' || character === '\n') {
      if (character === '\r' && text[index + 1] === '\n') index += 1;
      endRow();
    } else cell += character;
  }
  if (quoted) fail('Unclosed quoted CSV field / خانة CSV مقتبسة غير مغلقة');
  // Do not manufacture a row for the ordinary final newline, but retain an explicit final record.
  if (closedQuote || cell.length > 0 || row.length > 0) {
    row.push(cell);
    rows.push(row);
  }
  return rows;
}

function quoteCell(value: string, delimiter: string): string {
  return value.includes('"') || value.includes('\r') || value.includes('\n') || value.includes(delimiter)
    ? `"${value.replace(/"/g, '""')}"`
    : value;
}

function stringify(rows: string[][], delimiter: ',' | ';' | '\t' | '|'): string {
  const records = rows.map((row) => row.map((cell) => quoteCell(cell, delimiter)).join(delimiter));
  if (records.length && records[records.length - 1] === '') records[records.length - 1] = '""';
  return records.join('\r\n');
}

export function cleanCsv(input: string, options: CsvCleanerOptions = {}): CsvCleanerResult {
  if (typeof input !== 'string') fail('CSV input must be text / يجب أن يكون إدخال CSV نصًا');
  if (input.length > csvCleanerLimits.maxInputCharacters) fail('CSV input exceeds 1,000,000 characters / يتجاوز إدخال CSV مليون محرف');
  for (const key of ['trimCells', 'removeBlankRows', 'removeDuplicateRows'] as const) {
    if (options[key] !== undefined && typeof options[key] !== 'boolean') fail(`${key} must be boolean / يجب اختيار نعم أو لا`);
  }
  const delimiter = resolveDelimiter(options.delimiter);
  const trimCells = options.trimCells ?? true;
  const removeBlankRows = options.removeBlankRows ?? true;
  const removeDuplicateRows = options.removeDuplicateRows ?? true;
  const parsed = parseStrictCsv(input, delimiter);
  if (parsed.length === 0 || parsed[0].length === 0) fail('CSV must include a header row / يجب أن يحتوي CSV على صف عناوين');
  const columns = parsed[0].length;
  if (columns > csvCleanerLimits.maxColumns) fail('CSV may contain at most 200 columns / الحد الأقصى لأعمدة CSV هو 200');
  for (let index = 0; index < parsed.length; index += 1) {
    if (parsed[index].length !== columns) fail(`Non-rectangular CSV row ${index + 1}: expected ${columns} cells / صف CSV غير مستطيل ${index + 1}: العدد المتوقع ${columns} خانات`);
  }
  if (parsed.length - 1 > csvCleanerLimits.maxDataRows) fail('CSV may contain at most 20,000 data rows / الحد الأقصى لصفوف بيانات CSV هو 20000');

  const transform = (row: string[]) => trimCells ? row.map((cell) => cell.trim()) : row.slice();
  const header = transform(parsed[0]);
  const output: string[][] = [header];
  let removedBlankRows = 0;
  let removedDuplicateRows = 0;
  const seen = new Set<string>();
  let changedCells = header.reduce((count, cell, index) => count + (cell !== parsed[0][index] ? 1 : 0), 0);
  let changedRows = changedCells > 0 ? 1 : 0;

  for (let index = 1; index < parsed.length; index += 1) {
    const original = parsed[index];
    const row = transform(original);
    const rowChanged = row.some((cell, cellIndex) => cell !== original[cellIndex]);
    if (rowChanged) { changedRows += 1; changedCells += row.filter((cell, cellIndex) => cell !== original[cellIndex]).length; }
    if (removeBlankRows && row.every((cell) => cell === '')) { removedBlankRows += 1; continue; }
    const key = JSON.stringify(row);
    if (removeDuplicateRows && seen.has(key)) { removedDuplicateRows += 1; continue; }
    seen.add(key);
    output.push(row);
  }

  const csv = stringify(output, delimiter);
  if (csv.length > csvCleanerLimits.maxOutputCharacters) fail('CSV output exceeds 1,000,000 characters / يتجاوز إخراج CSV مليون محرف');
  const removedRows = removedBlankRows + removedDuplicateRows;
  return {
    csv, rows: output, delimiter, removedBlankRows, removedDuplicateRows, removedRows,
    changedCells, changedRows, dataRowsBefore: parsed.length - 1, dataRowsAfter: output.length - 1,
    changed: removedRows > 0 || changedCells > 0,
  };
}

export const cleanCsvData = cleanCsv;
export const csvCleanLimits = csvCleanerLimits;
