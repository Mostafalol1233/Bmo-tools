import {
  delimiterCharacter,
  parseCsvDelimiter,
  stringifyCsvDelimiter,
  type CsvDelimiter,
} from './csv-delimiter-converter';

export type CsvSplitDelimiter = CsvDelimiter;

export interface CsvSplitColumnOptions {
  /** Input delimiter: comma, semicolon, tab, or pipe. */
  delimiter: CsvSplitDelimiter;
  /** Exact header text of the column to split. */
  columnName: string;
  /** Literal, non-empty separator used inside the selected cell. */
  separator: string;
  /** Exactly two explicit output header names, in left-to-right split order. */
  outputColumnNames: readonly [string, string];
}

export const csvSplitColumnLimits = Object.freeze({
  maxInputCharacters: 1_000_000,
  maxRows: 20_000,
  maxColumns: 200,
});

function fail(message: string): never {
  throw new Error(message);
}

function validateHeaderNames(names: readonly [string, string]): void {
  if (!Array.isArray(names) || names.length !== 2 || names.some((name) => typeof name !== 'string' || name.trim().length === 0)) {
    fail('Output column names must be exactly two non-empty names / يجب تحديد اسمي عمود إخراج غير فارغين تمامًا');
  }
  if (names[0] === names[1]) {
    fail('Output column names must be unique / يجب أن تكون أسماء أعمدة الإخراج فريدة');
  }
}

/**
 * Splits one CSV column into exactly two columns without changing any other
 * cell. Parsing and output use the shared strict CSV implementation; formula-
 * like text is intentionally preserved rather than prefixed or evaluated.
 */
export function splitCsvColumn(input: string, options: CsvSplitColumnOptions): string {
  if (typeof input !== 'string') fail('CSV input must be text / يجب أن يكون إدخال CSV نصيًا');
  if (input.length > csvSplitColumnLimits.maxInputCharacters) {
    fail('CSV input exceeds 1,000,000 characters / يتجاوز إدخال CSV مليون محرف');
  }
  if (typeof options?.columnName !== 'string' || options.columnName.length === 0) {
    fail('The column name must not be empty / يجب ألا يكون اسم العمود فارغًا');
  }
  if (typeof options?.separator !== 'string' || options.separator.length === 0) {
    fail('The split separator must be non-empty / يجب ألا يكون فاصل التقسيم فارغًا');
  }
  validateHeaderNames(options.outputColumnNames);

  // Resolve first so unsupported delimiters fail before any transformation.
  delimiterCharacter(options.delimiter);
  const rows = parseCsvDelimiter(input, options.delimiter);
  if (rows.length === 0) fail('CSV must contain a header row / يجب أن يحتوي CSV على صف عناوين');
  if (rows.length > csvSplitColumnLimits.maxRows) {
    fail('CSV may contain at most 20,000 rows / الحد الأقصى لسجلات CSV هو 20000');
  }

  const headers = rows[0];
  if (headers.length === 0 || headers.length > csvSplitColumnLimits.maxColumns) {
    fail('CSV may contain at most 200 columns / الحد الأقصى لأعمدة CSV هو 200');
  }
  if (headers.some((header) => header.trim().length === 0)) {
    fail('CSV headers must be non-empty / يجب ألا تكون عناوين CSV فارغة');
  }
  const seen = new Set<string>();
  for (const header of headers) {
    if (seen.has(header)) fail(`Duplicate CSV header ${JSON.stringify(header)} / عنوان CSV مكرر ${JSON.stringify(header)}`);
    seen.add(header);
  }

  const columnIndex = headers.indexOf(options.columnName);
  if (columnIndex < 0) fail('Requested CSV column was not found / العمود المطلوب غير موجود في CSV');
  for (let rowIndex = 1; rowIndex < rows.length; rowIndex += 1) {
    if (rows[rowIndex].length !== headers.length) {
      fail(`Non-rectangular CSV row ${rowIndex + 1} / صف CSV غير مستطيل ${rowIndex + 1}`);
    }
  }

  const [leftName, rightName] = options.outputColumnNames;
  if (seen.has(leftName) || seen.has(rightName)) {
    fail('Output column names conflict with existing headers / أسماء أعمدة الإخراج تتعارض مع عناوين موجودة');
  }
  const outputHeaders = headers.slice();
  outputHeaders.splice(columnIndex, 1, leftName, rightName);
  const outputRows: string[][] = [outputHeaders];

  for (const row of rows.slice(1)) {
    const parts = row[columnIndex].split(options.separator);
    if (parts.length !== 2) {
      fail(`Selected cell must contain exactly two parts / يجب أن تحتوي الخلية المحددة على جزأين تمامًا`);
    }
    const outputRow = row.slice();
    outputRow.splice(columnIndex, 1, parts[0], parts[1]);
    outputRows.push(outputRow);
  }

  const output = stringifyCsvDelimiter(outputRows, options.delimiter);
  if (output.length > csvSplitColumnLimits.maxInputCharacters) {
    fail('CSV output exceeds 1,000,000 characters / يتجاوز إخراج CSV مليون محرف');
  }
  return output;
}

export const splitColumnCsv = splitCsvColumn;
