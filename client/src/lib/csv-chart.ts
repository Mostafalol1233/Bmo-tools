import { parseCsvDelimiter, type CsvDelimiter } from './csv-delimiter-converter';

export type CsvChartKind = 'bar' | 'line' | 'scatter' | 'histogram' | 'pie';
export const CSV_CHART_MAX_CHARACTERS = 1_000_000;
export const CSV_CHART_MAX_RECORDS = 20_000;
export const CSV_CHART_MAX_COLUMNS = 200;
export const CSV_CHART_MAX_POINTS = 1_000;
export const CSV_CHART_MAX_BINS = 20;
const CSV_CHART_MAX_ABSOLUTE_VALUE = Number.MAX_SAFE_INTEGER;
const CSV_CHART_MAX_SIGNIFICANT_DIGITS = 15;

export type CsvChartPoint = { name: string; value: number; x?: number };
export type CsvChartData = {
  kind: CsvChartKind;
  headers: string[];
  points: CsvChartPoint[];
  excluded: { missing: number; nonNumeric: number; malformed: number; overPointLimit: number };
  limits: { maxCharacters: number; maxRecords: number; maxColumns: number; maxPoints: number; maxBins: number };
};

const error = (en: string, ar: string): never => { throw new Error(`${en} / ${ar}`); };
const requireKind = (value: string): CsvChartKind => {
  if (!['bar', 'line', 'scatter', 'histogram', 'pie'].includes(value)) error('Choose a supported chart type', 'اختر نوع رسم مدعومًا');
  return value as CsvChartKind;
};
/** Accept only ordinary decimal notation with at most 15 significant digits. */
const finiteNumber = (value: string): number | undefined => {
  const text = value.trim();
  if (!text || !/^[+-]?(?:(?:\d+(?:\.\d*)?)|(?:\.\d+))$/.test(text)) return undefined;
  const digits = text.replace(/^[+-]/, '').replace('.', '').replace(/^0+/, '');
  if (digits.length > CSV_CHART_MAX_SIGNIFICANT_DIGITS) return undefined;
  const number = Number(text);
  if (!Number.isFinite(number) || Math.abs(number) > CSV_CHART_MAX_ABSOLUTE_VALUE) return undefined;
  if (number === 0 && /[1-9]/.test(text)) return undefined;
  return number;
};
const chartLimits = () => ({ maxCharacters: CSV_CHART_MAX_CHARACTERS, maxRecords: CSV_CHART_MAX_RECORDS, maxColumns: CSV_CHART_MAX_COLUMNS, maxPoints: CSV_CHART_MAX_POINTS, maxBins: CSV_CHART_MAX_BINS });

export function buildCsvChartData(input: { text: string; delimiter: CsvDelimiter; chartType: string; xColumn?: string; yColumn?: string }): CsvChartData {
  if (typeof input.text !== 'string' || input.text.length > CSV_CHART_MAX_CHARACTERS) error('CSV exceeds 1,000,000 characters', 'يتجاوز CSV مليون محرف');
  const kind = requireKind(input.chartType);
  let rows: string[][];
  try { rows = parseCsvDelimiter(input.text, input.delimiter); } catch (cause) { throw new Error(cause instanceof Error ? cause.message : 'Malformed CSV / CSV غير صالح'); }
  if (!rows.length) error('CSV must include a header row', 'يجب أن يحتوي CSV على صف عناوين');
  if (rows.length > CSV_CHART_MAX_RECORDS + 1) error('CSV may contain at most 20,000 data records', 'الحد الأقصى 20000 سجل بيانات');
  const headers = rows[0].map((header) => header.trim());
  if (!headers.length || headers.some((header) => !header)) error('CSV headers must not be blank', 'يجب ألا تكون عناوين CSV فارغة');
  const normalized = new Set<string>();
  for (const header of headers) { const key = header.toLocaleLowerCase('en-US'); if (normalized.has(key)) error('CSV headers must be unique, ignoring case', 'يجب أن تكون عناوين CSV فريدة مع تجاهل حالة الأحرف'); normalized.add(key); }
  if (headers.length > CSV_CHART_MAX_COLUMNS) error('CSV may contain at most 200 columns', 'الحد الأقصى 200 عمود');
  const findColumn = (name: string | undefined, label: string): number => { const value = (name ?? '').trim(); if (!value) error(`${label} is required`, `${label} مطلوب`); const index = headers.findIndex((header) => header.toLocaleLowerCase('en-US') === value.toLocaleLowerCase('en-US')); if (index < 0) error(`${label} “${value}” was not found`, `لم يُعثر على ${label} «${value}»`); return index; };
  const xIndex = findColumn(input.xColumn, kind === 'histogram' ? 'Value column' : 'X/category column');
  const yIndex = kind === 'histogram' ? xIndex : findColumn(input.yColumn, 'Y/value column');
  const excluded = { missing: 0, nonNumeric: 0, malformed: 0, overPointLimit: 0 };
  const points: CsvChartPoint[] = [];
  for (const row of rows.slice(1)) {
    if (row.length !== headers.length) { excluded.malformed++; continue; }
    const xRaw = row[xIndex] ?? '', yRaw = row[yIndex] ?? '';
    if (kind === 'histogram') { const value = finiteNumber(xRaw); if (value === undefined) { if (!xRaw.trim()) excluded.missing++; else excluded.nonNumeric++; continue; } if (points.length >= CSV_CHART_MAX_POINTS) { excluded.overPointLimit++; continue; } points.push({ name: String(value), value }); continue; }
    if (!xRaw.trim() || !yRaw.trim()) { excluded.missing++; continue; }
    const value = finiteNumber(yRaw); if (value === undefined) { excluded.nonNumeric++; continue; }
    if (kind === 'scatter') { const x = finiteNumber(xRaw); if (x === undefined) { excluded.nonNumeric++; continue; } if (points.length >= CSV_CHART_MAX_POINTS) { excluded.overPointLimit++; continue; } points.push({ name: xRaw.trim(), x, value }); }
    else { if (points.length >= CSV_CHART_MAX_POINTS) { excluded.overPointLimit++; continue; } points.push({ name: xRaw.trim(), value }); }
  }
  if (!points.length) error('No plottable rows remain after validation', 'لم تبقَ صفوف قابلة للرسم بعد التحقق');
  if (kind === 'pie') { if (points.some((point) => point.value < 0)) error('Pie chart values cannot be negative', 'لا يمكن أن تكون قيم الرسم الدائري سالبة'); const total = points.reduce((sum, point) => sum + point.value, 0); if (!Number.isFinite(total) || total <= 0) error('Pie chart values must have a finite total greater than zero', 'يجب أن يكون مجموع قيم الرسم الدائري محدودًا وأكبر من الصفر'); }
  const finalPoints = kind === 'histogram' ? makeHistogram(points.map((point) => point.value)) : points;
  return { kind, headers, points: finalPoints, excluded, limits: chartLimits() };
}

function makeHistogram(values: number[]): CsvChartPoint[] {
  const min = Math.min(...values), max = Math.max(...values);
  if (!Number.isFinite(min) || !Number.isFinite(max)) error('Histogram values must be finite', 'يجب أن تكون قيم المدرج التكراري محدودة');
  if (min === max) return [{ name: String(min), value: values.length }];
  const bins = Math.min(CSV_CHART_MAX_BINS, Math.max(2, Math.ceil(Math.sqrt(values.length))));
  const width = (max - min) / bins;
  if (!Number.isFinite(width) || width <= 0) error('Histogram values cannot be represented with a positive finite bin width', 'لا يمكن تمثيل قيم المدرج التكراري بعرض فئة موجب ومحدود');
  const boundaries = Array.from({ length: bins + 1 }, (_, index) => index === bins ? max : min + index * width);
  if (boundaries.some((boundary, index) => !Number.isFinite(boundary) || (index > 0 && boundary <= boundaries[index - 1]))) error('Histogram boundaries are not distinguishable or are reversed', 'حدود فئات المدرج التكراري غير متميزة بما يكفي أو معكوسة');
  const counts = Array.from({ length: bins }, () => 0);
  for (const value of values) { const index = Math.floor((value - min) / width); if (!Number.isInteger(index) || index < 0 || index > bins) error('Histogram bin index is not representable', 'فهرس فئة المدرج التكراري غير قابل للتمثيل'); counts[Math.min(bins - 1, index)]++; }
  if (counts.some((count) => !Number.isSafeInteger(count)) || counts.reduce((sum, count) => sum + count, 0) !== values.length) error('Histogram counts are invalid', 'أعداد المدرج التكراري غير صالحة');
  return counts.map((value, index) => ({ name: `${format(boundaries[index])}–${format(boundaries[index + 1])}`, value }));
}
const format = (value: number) => { if (!Number.isFinite(value)) error('Histogram labels must be finite', 'يجب أن تكون تسميات المدرج التكراري محدودة'); return String(value); };
export const csvChartDelimiterOptions: ReadonlyArray<{ value: CsvDelimiter; en: string; ar: string }> = [
  { value: 'comma', en: 'Comma (,)', ar: 'فاصلة (,)' }, { value: 'semicolon', en: 'Semicolon (;)', ar: 'فاصلة منقوطة (;)' }, { value: 'tab', en: 'Tab', ar: 'علامة تبويب' }, { value: 'pipe', en: 'Pipe (|)', ar: 'خط عمودي (|)' },
];
