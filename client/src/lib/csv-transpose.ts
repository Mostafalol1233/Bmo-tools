import {
  csvDelimiterLimits,
  parseCsvDelimiter,
  stringifyCsvDelimiter,
  type CsvDelimiter,
} from './csv-delimiter-converter';

const transposeError = (en: string, ar: string): never => {
  throw new Error(`${en} / ${ar}`);
};

/**
 * Transposes a rectangular CSV matrix without changing parsed cell values.
 * CSV quoting is regenerated canonically; embedded newlines and quotes remain cell data.
 */
export function transposeCsvRows(rows: readonly (readonly string[])[]): string[][] {
  if (rows.length === 0) return [];
  const width = rows[0].length;
  if (width === 0) transposeError('CSV rows must contain at least one cell', 'يجب أن تحتوي صفوف CSV على خانة واحدة على الأقل');
  if (rows.some((row) => row.length !== width)) {
    transposeError('CSV rows must be rectangular; uneven rows are rejected', 'يجب أن تكون صفوف CSV مستطيلة؛ تُرفض الصفوف غير المتساوية');
  }
  if (rows.length > csvDelimiterLimits.maxColumns || width > csvDelimiterLimits.maxColumns) {
    transposeError('The transposed dimensions exceed the supported limits', 'تتجاوز أبعاد الناتج بعد التبديل الحدود المدعومة');
  }
  return Array.from({ length: width }, (_, column) => rows.map((row) => row[column]));
}

export function transposeCsvDelimiter(input: string, delimiter: CsvDelimiter): string {
  const rows = parseCsvDelimiter(input, delimiter);
  if (rows.length === 0) return '';
  const transposed = transposeCsvRows(rows);
  const output = stringifyCsvDelimiter(transposed, delimiter);
  if (output.length > csvDelimiterLimits.maxCharacters) {
    transposeError('The transposed CSV output is too large', 'ناتج CSV بعد التبديل كبير جدًا');
  }
  return output;
}

export const csvTransposeLimits = {
  maxCharacters: csvDelimiterLimits.maxCharacters,
  maxInputRows: csvDelimiterLimits.maxColumns,
  maxInputColumns: csvDelimiterLimits.maxColumns,
  maxOutputRows: csvDelimiterLimits.maxColumns,
  maxOutputColumns: csvDelimiterLimits.maxColumns,
} as const;
