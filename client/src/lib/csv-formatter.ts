import {
  delimiterCharacter,
  parseCsvDelimiter,
  type CsvDelimiter,
} from './csv-delimiter-converter';

export type CsvLineEnding = 'crlf' | 'lf';

export interface CsvFormatterOptions {
  /** Output record separator. Defaults to CRLF for conventional CSV compatibility. */
  lineEnding?: CsvLineEnding;
  /** Trim every cell's leading and trailing whitespace. This changes cell data. */
  trimCells?: boolean;
  /** Add a record terminator after the final record. Defaults to true. */
  trailingNewline?: boolean;
}

export const csvFormatterLimits = {
  maxInputCharacters: 1_000_000,
  maxOutputCharacters: 1_000_000,
  maxRecords: 20_000,
  maxColumns: 200,
} as const;

/**
 * Formula-like values are deliberately emitted unchanged. Spreadsheets may
 * interpret values beginning with =, +, -, or @ when opening the CSV.
 */
export const CSV_FORMULA_WARNING =
  'Formula-like values are preserved unchanged; spreadsheets may interpret them when opening the CSV.';

function fail(message: string, arabic: string): never {
  throw new Error(`${message} / ${arabic}`);
}

function validateOptions(options: CsvFormatterOptions): Required<CsvFormatterOptions> {
  const lineEnding = options.lineEnding ?? 'crlf';
  if (lineEnding !== 'crlf' && lineEnding !== 'lf') {
    fail('lineEnding must be either crlf or lf', 'يجب اختيار نهاية السطر CRLF أو LF');
  }
  if (options.trimCells !== undefined && typeof options.trimCells !== 'boolean') {
    fail('trimCells must be boolean', 'يجب تحديد خيار تقليم الخلايا');
  }
  if (options.trailingNewline !== undefined && typeof options.trailingNewline !== 'boolean') {
    fail('trailingNewline must be boolean', 'يجب تحديد خيار نهاية السطر الأخيرة');
  }
  return {
    lineEnding,
    trimCells: options.trimCells ?? false,
    trailingNewline: options.trailingNewline ?? true,
  };
}

function quoteCell(value: string, separator: string): string {
  return value.includes('"') || value.includes(separator) || value.includes('\r') || value.includes('\n')
    ? `"${value.replaceAll('"', '""')}"`
    : value;
}

/**
 * Parses strict CSV and serializes it canonically with the requested delimiter
 * and line-ending policy. Cell text is preserved by default; trimCells=true
 * intentionally changes each cell by trimming its Unicode whitespace edges.
 */
export function formatCsv(
  input: string,
  delimiter: CsvDelimiter,
  options: CsvFormatterOptions = {},
): string {
  if (typeof input !== 'string') fail('CSV input must be text', 'يجب أن يكون إدخال CSV نصًا');
  if (input.length > csvFormatterLimits.maxInputCharacters) {
    fail('CSV input exceeds 1,000,000 characters', 'يتجاوز إدخال CSV مليون محرف');
  }
  const settings = validateOptions(options);
  const separator = delimiterCharacter(delimiter);
  const rows = parseCsvDelimiter(input, delimiter);

  if (rows.length > csvFormatterLimits.maxRecords || rows.some((row) => row.length > csvFormatterLimits.maxColumns)) {
    fail('CSV exceeds 20,000 records or 200 columns', 'يتجاوز CSV حد 20000 سجل أو 200 عمود');
  }

  const records = rows.map((row) => row.map((cell) => {
    const value = settings.trimCells ? cell.trim() : cell;
    return quoteCell(value, separator);
  }).join(separator));

  // Without a final terminator, quote a final one-cell empty record so it does
  // not become indistinguishable from the previous line's terminator or an empty file.
  if (!settings.trailingNewline && records.length && records[records.length - 1] === '') {
    records[records.length - 1] = '""';
  }
  const terminator = settings.lineEnding === 'crlf' ? '\r\n' : '\n';
  const output = records.join(terminator) + (settings.trailingNewline && records.length > 0 ? terminator : '');
  if (output.length > csvFormatterLimits.maxOutputCharacters) {
    fail('CSV output exceeds 1,000,000 characters', 'يتجاوز ناتج CSV مليون محرف');
  }
  return output;
}
