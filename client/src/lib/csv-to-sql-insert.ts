import {
  delimiterCharacter,
  parseCsvDelimiter,
  type CsvDelimiter,
} from './csv-delimiter-converter.ts';

/** Public safety limits for this converter. The CSV parser also enforces its own limits. */
export const csvToSqlInsertLimits = {
  maxInputCharacters: 1_000_000,
  maxOutputCharacters: 10_000_000,
  maxRows: 19_999,
  maxColumns: 200,
  maxTableNameCharacters: 256,
} as const;

export interface CsvToSqlInsertOptions {
  input: string;
  delimiter: CsvDelimiter;
  tableName: string;
}

function error(message: string): never {
  throw new Error(message);
}

function rejectNul(value: string, label: string): void {
  if (value.includes('\0')) error(`${label} must not contain NUL characters / يجب ألا يحتوي ${label} على محارف NUL`);
}

function quoteIdentifier(identifier: string, label: string): string {
  if (identifier.length === 0) error(`${label} must not be empty / يجب ألا يكون ${label} فارغًا`);
  if (identifier.length > csvToSqlInsertLimits.maxTableNameCharacters) {
    error(`${label} exceeds the maximum length of ${csvToSqlInsertLimits.maxTableNameCharacters} characters / يتجاوز ${label} الحد الأقصى البالغ ${csvToSqlInsertLimits.maxTableNameCharacters} محرفًا`);
  }
  rejectNul(identifier, label);
  return `"${identifier.replaceAll('"', '""')}"`;
}

function quoteText(value: string): string {
  rejectNul(value, 'CSV values / قيم CSV');
  return `'${value.replaceAll("'", "''")}'`;
}

/** SQLite NOCASE folds only ASCII A-Z; non-ASCII characters remain unchanged. */
function sqliteAsciiNoCaseKey(value: string): string {
  let key = '';
  for (const character of value) {
    const code = character.charCodeAt(0);
    key += code >= 0x41 && code <= 0x5a ? String.fromCharCode(code + 0x20) : character;
  }
  return key;
}

/**
 * Converts a delimited CSV document into SQLite INSERT statements.
 * The first CSV record supplies column names; every cell is emitted as a SQL text literal.
 * Empty input and a header-only document produce an empty string (no rows to insert).
 */
export function convertCsvToSqlInsert({ input, delimiter, tableName }: CsvToSqlInsertOptions): string {
  if (typeof input !== 'string') error('CSV input must be text / يجب أن يكون إدخال CSV نصًا');
  if (input.length > csvToSqlInsertLimits.maxInputCharacters) {
    error(`CSV input exceeds the maximum of ${csvToSqlInsertLimits.maxInputCharacters} characters / يتجاوز إدخال CSV الحد الأقصى البالغ ${csvToSqlInsertLimits.maxInputCharacters} محرف`);
  }
  if (typeof tableName !== 'string') error('Table name must be text / يجب أن يكون اسم الجدول نصًا');
  const quotedTable = quoteIdentifier(tableName, 'Table name / اسم الجدول');
  const rows = parseCsvDelimiter(input, delimiter);
  if (rows.length === 0) return '';
  if (rows.length > csvToSqlInsertLimits.maxRows + 1) {
    error(`CSV has more than ${csvToSqlInsertLimits.maxRows} data rows / يحتوي CSV على أكثر من ${csvToSqlInsertLimits.maxRows} صف بيانات`);
  }

  const headers = rows[0];
  if (headers.length === 0 || headers.length > csvToSqlInsertLimits.maxColumns) {
    error(`CSV must contain between 1 and ${csvToSqlInsertLimits.maxColumns} columns / يجب أن يحتوي CSV على عدد أعمدة بين 1 و${csvToSqlInsertLimits.maxColumns}`);
  }
  const quotedHeaders = headers.map((header, index) => {
    if (header.length === 0) error(`Column ${index + 1} name must not be empty / يجب ألا يكون اسم العمود ${index + 1} فارغًا`);
    return quoteIdentifier(header, `Column ${index + 1} name / اسم العمود ${index + 1}`);
  });
  const uniqueHeaders = new Set(headers.map(sqliteAsciiNoCaseKey));
  if (uniqueHeaders.size !== headers.length) error('Column names must be unique under SQLite ASCII case-insensitive comparison / يجب أن تكون أسماء الأعمدة فريدة وفق مقارنة SQLite غير الحساسة لحالة أحرف ASCII');
  if (rows.length === 1) return '';

  const expectedColumns = headers.length;
  let output = '';
  for (let rowIndex = 1; rowIndex < rows.length; rowIndex += 1) {
    const row = rows[rowIndex];
    if (row.length !== expectedColumns) {
      error(`CSV row ${rowIndex + 1} is not rectangular: expected ${expectedColumns} columns, got ${row.length} / صف CSV ${rowIndex + 1} غير مستطيل: المتوقع ${expectedColumns} أعمدة، والموجود ${row.length}`);
    }
    const statement = `INSERT INTO ${quotedTable} (${quotedHeaders.join(', ')}) VALUES (${row.map(quoteText).join(', ')});`;
    const separatorLength = output.length === 0 ? 0 : 1;
    if (output.length + separatorLength + statement.length > csvToSqlInsertLimits.maxOutputCharacters) {
      error(`SQL output exceeds the maximum of ${csvToSqlInsertLimits.maxOutputCharacters} characters / يتجاوز ناتج SQL الحد الأقصى البالغ ${csvToSqlInsertLimits.maxOutputCharacters} محرف`);
    }
    output += `${output.length === 0 ? '' : '\n'}${statement}`;
  }
  return output;
}

export function convertCsvToSqlInsertFromOptions(options: CsvToSqlInsertOptions): string {
  return convertCsvToSqlInsert(options);
}

export const csvToSqlInsert = convertCsvToSqlInsert;
export { delimiterCharacter };
