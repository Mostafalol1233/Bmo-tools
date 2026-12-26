export type CsvMergeDelimiter = ',' | ';' | '\t' | '|' | 'comma' | 'semicolon' | 'tab' | 'pipe';

export interface CsvMergeColumnsOptions {
  delimiter: CsvMergeDelimiter;
  firstColumn: string;
  secondColumn: string;
  newColumn: string;
  separator: string;
}

export const csvMergeColumnsLimits = Object.freeze({
  maxInputCharacters: 1_000_000,
  maxOutputCharacters: 1_000_000,
  maxDataRecords: 20_000,
  maxColumns: 200,
  maxSeparatorCharacters: 100,
});

const delimiterNames: Record<string, string> = {
  ',': ',', ';': ';', '\t': '\t', '|': '|',
  comma: ',', semicolon: ';', tab: '\t', pipe: '|',
};

function fail(message: string): never {
  throw new Error(message);
}

function resolveDelimiter(value: CsvMergeDelimiter): string {
  const delimiter = delimiterNames[value];
  if (!Object.prototype.hasOwnProperty.call(delimiterNames, value) || typeof delimiter !== 'string') return fail('Unsupported delimiter; use comma, semicolon, tab, or pipe / الفاصل غير مدعوم؛ استخدم الفاصلة أو الفاصلة المنقوطة أو الجدولة أو الخط العمودي');
  return delimiter;
}

function parseCsv(source: string, delimiter: string): string[][] {
  source = source.replace(/^\uFEFF/, '');
  const rows: string[][] = [];
  let row: string[] = [];
  let cell = '';
  let quoted = false;
  let afterQuote = false;

  const pushRow = () => {
    row.push(cell);
    rows.push(row);
    row = [];
    cell = '';
    afterQuote = false;
  };

  for (let index = 0; index < source.length; index += 1) {
    const character = source[index];
    if (quoted) {
      if (character === '"') {
        if (source[index + 1] === '"') {
          cell += '"';
          index += 1;
        } else {
          quoted = false;
          afterQuote = true;
        }
      } else {
        cell += character;
      }
      continue;
    }

    if (afterQuote) {
      if (character === delimiter) {
        row.push(cell);
        cell = '';
        afterQuote = false;
      } else if (character === '\r' || character === '\n') {
        if (character === '\r' && source[index + 1] === '\n') index += 1;
        pushRow();
      } else {
        fail('Unexpected characters after a quoted CSV field / محارف غير متوقعة بعد خانة CSV مقتبسة');
      }
      continue;
    }

    if (character === '"') {
      if (cell !== '') fail('Unexpected quote in CSV field / اقتباس غير متوقع داخل حقل CSV');
      quoted = true;
    } else if (character === delimiter) {
      row.push(cell);
      cell = '';
    } else if (character === '\r' || character === '\n') {
      if (character === '\r' && source[index + 1] === '\n') index += 1;
      pushRow();
    } else {
      cell += character;
    }
  }

  if (quoted) fail('Unclosed quoted CSV field / خانة CSV مقتبسة غير مغلقة');
  if (afterQuote || cell !== '' || row.length > 0 || rows.length === 0) {
    row.push(cell);
    rows.push(row);
  }
  return rows;
}

function quoteCsvCell(value: string, delimiter: string): string {
  return value.includes('"') || value.includes('\r') || value.includes('\n') || value.includes(delimiter)
    ? `"${value.replace(/"/g, '""')}"`
    : value;
}

function stringifyCsv(rows: string[][], delimiter: string): string {
  const records = rows.map((row) => row.map((value) => quoteCsvCell(value, delimiter)).join(delimiter));
  // An unterminated one-cell empty final record needs quotes to remain a record.
  if (records.length && records[records.length - 1] === '') records[records.length - 1] = '""';
  return records.join('\r\n');
}

export function mergeCsvColumns(input: string, options: CsvMergeColumnsOptions): string {
  if (input.length > csvMergeColumnsLimits.maxInputCharacters) {
    fail('CSV input exceeds 1,000,000 characters / يتجاوز إدخال CSV مليون محرف');
  }
  const delimiter = resolveDelimiter(options.delimiter);
  if (options.firstColumn === options.secondColumn) {
    fail('The two columns must be different / يجب أن يكون العمودان مختلفين');
  }
  if (options.newColumn.trim().length === 0) {
    fail('The new column name must not be empty / يجب ألا يكون اسم العمود الجديد فارغًا');
  }
  if (options.separator.length > csvMergeColumnsLimits.maxSeparatorCharacters) {
    fail('The separator may contain at most 100 characters / يجب ألا يتجاوز الفاصل 100 محرف');
  }

  const rows = parseCsv(input, delimiter);
  const headers = rows[0];
  if (headers.length === 0 || headers.some((header) => header.trim().length === 0)) {
    fail('CSV headers must be non-empty / يجب ألا تكون عناوين CSV فارغة');
  }
  if (headers.length > csvMergeColumnsLimits.maxColumns) {
    fail('CSV may contain at most 200 columns / الحد الأقصى لأعمدة CSV هو 200');
  }
  const seen = new Set<string>();
  for (const header of headers) {
    if (seen.has(header)) fail(`Duplicate CSV header ${JSON.stringify(header)} / عنوان CSV مكرر ${JSON.stringify(header)}`);
    seen.add(header);
  }
  if (rows.length - 1 > csvMergeColumnsLimits.maxDataRecords) {
    fail('CSV may contain at most 20,000 data records / الحد الأقصى لسجلات CSV هو 20000');
  }
  for (let rowIndex = 1; rowIndex < rows.length; rowIndex += 1) {
    if (rows[rowIndex].length !== headers.length) {
      fail(`Non-rectangular CSV row ${rowIndex + 1}: expected ${headers.length} cells / صف CSV غير مستطيل ${rowIndex + 1}: العدد المتوقع ${headers.length} خانات`);
    }
  }

  const firstIndex = headers.indexOf(options.firstColumn);
  const secondIndex = headers.indexOf(options.secondColumn);
  if (firstIndex < 0 || secondIndex < 0) {
    fail('Requested CSV column was not found / العمود المطلوب غير موجود في CSV');
  }
  if (seen.has(options.newColumn)) {
    fail('The new column name conflicts with an existing header / اسم العمود الجديد يتعارض مع عنوان موجود');
  }

  const outputHeaders = headers.slice();
  outputHeaders[firstIndex] = options.newColumn;
  outputHeaders.splice(secondIndex, 1);
  const output = [outputHeaders];
  for (const row of rows.slice(1)) {
    const merged = row[firstIndex] + options.separator + row[secondIndex];
    const outputRow = row.slice();
    outputRow[firstIndex] = merged;
    outputRow.splice(secondIndex, 1);
    output.push(outputRow);
  }
  const result = stringifyCsv(output, delimiter);
  if (result.length > csvMergeColumnsLimits.maxOutputCharacters) {
    fail('CSV output exceeds 1,000,000 characters / يتجاوز إخراج CSV مليون محرف');
  }
  return result;
}
