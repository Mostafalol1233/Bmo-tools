import {
  parseCsvDelimiter,
  stringifyCsvDelimiter,
  type CsvDelimiter,
} from './csv-delimiter-converter';

export interface CsvGroupSummaryOptions {
  delimiter: CsvDelimiter;
  groupColumn: string;
  valueColumn: string;
}

export interface CsvGroupSummary {
  group: string;
  count: number;
  sum: number;
  average: number;
  min: number;
  max: number;
}

export const csvGroupSummaryLimits = Object.freeze({
  maxInputCharacters: 1_000_000,
  maxOutputCharacters: 1_000_000,
  maxDataRows: 20_000,
  maxColumns: 200,
  maxGroups: 20_000,
});

function fail(message: string): never {
  throw new Error(message);
}

function finiteNumber(value: string, rowNumber: number, column: string): number {
  if (value.trim() === '') {
    return fail(`CSV row ${rowNumber} has a blank value in ${JSON.stringify(column)} / يحتوي صف CSV ${rowNumber} على قيمة فارغة في ${JSON.stringify(column)}`);
  }
  const raw = value.trim();
  const match = raw.match(/^[+-]?(?:(\d+)(?:\.(\d*))?|\.(\d+))(?:e[+-]?\d+)?$/i);
  if (!match) return fail(`CSV row ${rowNumber} has an invalid decimal number in ${JSON.stringify(column)} / يحتوي صف CSV ${rowNumber} على رقم عشري غير صالح في ${JSON.stringify(column)}`);
  const digits = `${match[1] ?? ''}${match[2] ?? ''}${match[3] ?? ''}`;
  const significantDigits = digits.replace(/^0+/, '').replace(/0+$/, '').length;
  const number = Number(raw);
  if (!Number.isFinite(number) || (number === 0 && /[1-9]/.test(digits)) || (Number.isInteger(number) && !Number.isSafeInteger(number)) || significantDigits > 15) {
    return fail(`CSV row ${rowNumber} exceeds the supported numeric range or 15 significant digits in ${JSON.stringify(column)} / يتجاوز رقم صف CSV ${rowNumber} النطاق المدعوم أو 15 رقمًا مهمًا في ${JSON.stringify(column)}`);
  }
  return number;
}

/** Summarize a rectangular CSV by an exact, case-sensitive group value. */
export function summarizeCsvGroups(input: string, options: CsvGroupSummaryOptions): {
  csv: string;
  groups: CsvGroupSummary[];
  dataRows: number;
} {
  if (typeof input !== 'string') fail('CSV input must be text / يجب أن يكون إدخال CSV نصًا');
  if (input.length > csvGroupSummaryLimits.maxInputCharacters) {
    fail('CSV input exceeds 1,000,000 characters / يتجاوز إدخال CSV مليون محرف');
  }
  const groupColumn = typeof options.groupColumn === 'string' ? options.groupColumn : '';
  const valueColumn = typeof options.valueColumn === 'string' ? options.valueColumn : '';
  if (!groupColumn.trim() || !valueColumn.trim()) {
    fail('Group and value columns are required / يجب تحديد عمود التجميع وعمود القيمة');
  }
  if (groupColumn === valueColumn) {
    fail('Group and value columns must differ / يجب أن يختلف عمود التجميع عن عمود القيمة');
  }
  let rows: string[][];
  try {
    rows = parseCsvDelimiter(input, options.delimiter);
  } catch {
    fail('Malformed CSV input / إدخال CSV غير صالح');
  }
  if (!rows.length) fail('CSV must include a header row / يجب أن يحتوي CSV على صف عناوين');
  const headers = rows[0];
  if (headers.length === 0 || headers.length > csvGroupSummaryLimits.maxColumns) {
    fail('CSV must contain between 1 and 200 columns / يجب أن يحتوي CSV على عدد أعمدة بين 1 و200');
  }
  const seenHeaders = new Set<string>();
  for (const header of headers) {
    if (!header.trim() || seenHeaders.has(header)) {
      fail('CSV headers must be non-empty and unique / يجب أن تكون عناوين CSV غير فارغة وفريدة');
    }
    seenHeaders.add(header);
  }
  const groupIndex = headers.indexOf(groupColumn);
  const valueIndex = headers.indexOf(valueColumn);
  if (groupIndex < 0 || valueIndex < 0) {
    fail('Requested CSV column was not found / العمود المطلوب غير موجود في CSV');
  }
  if (rows.length - 1 > csvGroupSummaryLimits.maxDataRows) {
    fail('CSV may contain at most 20,000 data rows / الحد الأقصى لصفوف بيانات CSV هو 20000');
  }
  const aggregates = new Map<string, CsvGroupSummary>();
  for (let index = 1; index < rows.length; index += 1) {
    const row = rows[index];
    if (row.length !== headers.length) {
      fail(`Non-rectangular CSV row ${index + 1} / صف CSV غير مستطيل ${index + 1}`);
    }
    const group = row[groupIndex];
    const value = finiteNumber(row[valueIndex], index + 1, valueColumn);
    const current = aggregates.get(group);
    if (current) {
      current.count += 1;
      current.sum += value;
      if (!Number.isFinite(current.sum) || (Number.isInteger(current.sum) && !Number.isSafeInteger(current.sum))) {
        fail('Group sum exceeds the supported numeric range / يتجاوز مجموع المجموعة النطاق الرقمي المدعوم');
      }
      current.average = current.sum / current.count;
      current.min = Math.min(current.min, value);
      current.max = Math.max(current.max, value);
    } else {
      if (aggregates.size >= csvGroupSummaryLimits.maxGroups) {
        fail('CSV contains more than 20,000 groups / يحتوي CSV على أكثر من 20000 مجموعة');
      }
      aggregates.set(group, { group, count: 1, sum: value, average: value, min: value, max: value });
    }
  }
  const groups = [...aggregates.values()];
  const outputRows = [
    ['group', 'count', 'sum', 'average', 'min', 'max'],
    ...groups.map((item) => [item.group, String(item.count), String(item.sum), String(item.average), String(item.min), String(item.max)]),
  ];
  const csv = stringifyCsvDelimiter(outputRows, options.delimiter);
  if (csv.length > csvGroupSummaryLimits.maxOutputCharacters) {
    fail('CSV output exceeds 1,000,000 characters / يتجاوز إخراج CSV مليون محرف');
  }
  return { csv, groups, dataRows: rows.length - 1 };
}
