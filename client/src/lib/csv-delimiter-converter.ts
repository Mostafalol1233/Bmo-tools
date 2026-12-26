export type CsvDelimiter = 'comma' | 'semicolon' | 'tab' | 'pipe';

const delimiterCharacters: Record<CsvDelimiter, string> = {
  comma: ',',
  semicolon: ';',
  tab: '\t',
  pipe: '|',
};

export const CSV_DELIMITER_OPTIONS: ReadonlyArray<{ value: CsvDelimiter; en: string; ar: string }> = [
  { value: 'comma', en: 'Comma (,)', ar: 'فاصلة (,)' },
  { value: 'semicolon', en: 'Semicolon (;)', ar: 'فاصلة منقوطة (;)' },
  { value: 'tab', en: 'Tab', ar: 'علامة تبويب' },
  { value: 'pipe', en: 'Pipe (|)', ar: 'خط عمودي (|)' },
];

const MAX_CHARACTERS = 1_000_000;
const MAX_ROWS = 20_000;
const MAX_COLUMNS = 200;

function fail(message: string): never {
  throw new Error(`${message} / ${message === 'CSV input is malformed' ? 'إدخال CSV غير صالح' : 'المدخل يتجاوز الحدود المسموح بها'}`);
}

export function delimiterCharacter(delimiter: CsvDelimiter): string {
  const character = delimiterCharacters[delimiter];
  if (!Object.prototype.hasOwnProperty.call(delimiterCharacters, delimiter) || typeof character !== 'string') throw new Error('Choose a supported delimiter / اختر فاصلًا مدعومًا');
  return character;
}

/** Strict RFC-style CSV parser. It preserves cell text, including CR/LF inside quoted fields. */
export function parseCsvDelimiter(input: string, delimiter: CsvDelimiter): string[][] {
  if (typeof input !== 'string') throw new Error('CSV input must be text / يجب أن يكون إدخال CSV نصًا');
  if (input.length > MAX_CHARACTERS) fail('CSV input is too large');
  const separator = delimiterCharacter(delimiter);
  const text = input.replace(/^\uFEFF/, '');
  if (text.length === 0) return [];

  const rows: string[][] = [];
  let row: string[] = [];
  let cell = '';
  let inQuotes = false;
  let afterClosingQuote = false;

  const addCell = () => {
    row.push(cell);
    if (row.length > MAX_COLUMNS) fail('CSV input is too large');
    cell = '';
  };
  const addRecord = () => {
    addCell();
    rows.push(row);
    if (rows.length > MAX_ROWS) fail('CSV input is too large');
    row = [];
  };

  for (let index = 0; index < text.length; index += 1) {
    const character = text[index];
    if (inQuotes) {
      if (character === '"') {
        if (text[index + 1] === '"') {
          cell += '"';
          index += 1;
        } else {
          inQuotes = false;
          afterClosingQuote = true;
        }
      } else {
        cell += character;
      }
      continue;
    }

    if (afterClosingQuote) {
      if (character === separator) {
        addCell();
        afterClosingQuote = false;
      } else if (character === '\r' || character === '\n') {
        if (character === '\r' && text[index + 1] === '\n') index += 1;
        addRecord();
        afterClosingQuote = false;
      } else {
        throw new Error('CSV input is malformed / إدخال CSV غير صالح');
      }
      continue;
    }

    if (character === '"') {
      if (cell.length !== 0) throw new Error('CSV input is malformed / إدخال CSV غير صالح');
      inQuotes = true;
    } else if (character === separator) {
      addCell();
    } else if (character === '\r' || character === '\n') {
      if (character === '\r' && text[index + 1] === '\n') index += 1;
      addRecord();
    } else {
      cell += character;
    }
  }

  if (inQuotes) throw new Error('CSV input is malformed / إدخال CSV غير صالح');
  if (afterClosingQuote || row.length > 0 || cell.length > 0) addRecord();
  return rows;
}

/** RFC-style output quoting; values are never changed, including formula-like text. */
export function stringifyCsvDelimiter(rows: readonly (readonly string[])[], delimiter: CsvDelimiter): string {
  const separator = delimiterCharacter(delimiter);
  if (rows.length > MAX_ROWS || rows.some((row) => row.length > MAX_COLUMNS)) fail('CSV input is too large');
  return rows.map((row) => row.map((value) => {
    if (typeof value !== 'string') throw new Error('CSV cells must be text / يجب أن تكون خلايا CSV نصية');
    return value.includes('"') || value.includes(separator) || value.includes('\r') || value.includes('\n')
      ? `"${value.replaceAll('"', '""')}"`
      : value;
  }).join(separator)).join('\r\n') + (rows.length ? '\r\n' : '');
}

export function convertCsvDelimiter(input: string, source: CsvDelimiter, target: CsvDelimiter): string {
  if (source === target) throw new Error('Source and output delimiters must differ / يجب أن يختلف فاصلا المصدر والإخراج');
  return stringifyCsvDelimiter(parseCsvDelimiter(input, source), target);
}

export const csvDelimiterLimits = { maxCharacters: MAX_CHARACTERS, maxRows: MAX_ROWS, maxColumns: MAX_COLUMNS } as const;
