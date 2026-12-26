import {
  parseCsvDelimiter,
  type CsvDelimiter,
} from './csv-delimiter-converter.ts';

export const csvMissingValueLimits = {
  maxInputCharacters: 1_000_000,
  maxTokenLength: 100,
  maxTokens: 100,
  maxSamplesPerColumn: 10,
} as const;

export type CsvMissingValuesOptions = {
  /** Additional exact, case-sensitive tokens; matching is performed after trim(). */
  missingTokens?: readonly string[];
};

export type CsvMissingValueSample = {
  /** CSV record number: header is row 1; quoted newlines do not create records. */
  rowNumber: number;
  value: string;
};

export type CsvMissingValueColumn = {
  name: string;
  count: number;
  percentage: number;
  /** Aliases kept explicit for consumers that prefer descriptive names. */
  missingCount: number;
  missingPercentage: number;
  samples: CsvMissingValueSample[];
  missingSamples: CsvMissingValueSample[];
};

export type CsvMissingValuesResult = {
  columns: CsvMissingValueColumn[];
  columnResults: CsvMissingValueColumn[];
  dataRowCount: number;
  totalDataRows: number;
  totalRows: number;
  /** Number of missing cells across all data rows and columns. */
  totalMissingCount: number;
  /** True when the CSV contains only its header record. */
  headerOnly: boolean;
  /** Percentages are 0 for header-only input; no division by zero occurs. */
  percentageBasis: 'data rows';
};

function error(en: string, ar: string): never {
  throw new Error(`${en} / ${ar}`);
}

function validateTokens(tokens: readonly string[] | undefined): string[] {
  if (tokens === undefined) return [];
  if (!Array.isArray(tokens)) error('Missing tokens must be an array', 'يجب أن تكون رموز القيم الناقصة مصفوفة');
  if (tokens.length > csvMissingValueLimits.maxTokens) {
    error('Too many missing tokens', 'عدد رموز القيم الناقصة يتجاوز الحد المسموح');
  }
  const seen = new Set<string>();
  return tokens.map((token) => {
    if (typeof token !== 'string') error('Missing tokens must be text', 'يجب أن تكون رموز القيم الناقصة نصوصًا');
    if (token.length > csvMissingValueLimits.maxTokenLength) {
      error('A missing token is too long', 'أحد رموز القيم الناقصة يتجاوز الطول المسموح');
    }
    if (seen.has(token)) error('Missing tokens must be unique', 'يجب أن تكون رموز القيم الناقصة فريدة');
    seen.add(token);
    return token;
  });
}

function isMissing(value: string, tokens: ReadonlySet<string>): boolean {
  const trimmed = value.trim();
  return trimmed.length === 0 || tokens.has(trimmed);
}

/** Analyze missing cells without rewriting or normalizing any CSV value. */
export function analyzeCsvMissingValues(
  input: string,
  delimiter: CsvDelimiter,
  options: CsvMissingValuesOptions = {},
): CsvMissingValuesResult {
  if (typeof input !== 'string') error('CSV input must be text', 'يجب أن يكون إدخال CSV نصًا');
  if (input.length > csvMissingValueLimits.maxInputCharacters) {
    error('CSV input is too large', 'إدخال CSV يتجاوز الحجم المسموح');
  }
  const tokens = new Set(validateTokens(options.missingTokens));
  const rows = parseCsvDelimiter(input, delimiter);
  if (rows.length === 0) error('CSV input must contain a header row', 'يجب أن يحتوي إدخال CSV على صف عناوين');

  const header = rows[0];
  const names = new Set<string>();
  header.forEach((name) => {
    if (name.trim().length === 0) error('Column names must not be empty', 'يجب ألا تكون أسماء الأعمدة فارغة');
    if (names.has(name)) error('Column names must be unique', 'يجب أن تكون أسماء الأعمدة فريدة');
    names.add(name);
  });

  const width = header.length;
  for (let index = 1; index < rows.length; index += 1) {
    if (rows[index].length !== width) {
      error('CSV rows must have the same number of columns', 'يجب أن تحتوي صفوف CSV على العدد نفسه من الأعمدة');
    }
  }

  const dataRowCount = rows.length - 1;
  const results: CsvMissingValueColumn[] = header.map((name, columnIndex) => {
    let count = 0;
    const samples: CsvMissingValueSample[] = [];
    for (let rowIndex = 1; rowIndex < rows.length; rowIndex += 1) {
      const value = rows[rowIndex][columnIndex];
      if (isMissing(value, tokens)) {
        count += 1;
        if (samples.length < csvMissingValueLimits.maxSamplesPerColumn) {
          samples.push({ rowNumber: rowIndex + 1, value });
        }
      }
    }
    const percentage = dataRowCount === 0 ? 0 : (count / dataRowCount) * 100;
    return {
      name,
      count,
      percentage,
      missingCount: count,
      missingPercentage: percentage,
      samples,
      missingSamples: samples,
    };
  });

  return {
    columns: results,
    columnResults: results,
    dataRowCount,
    totalDataRows: dataRowCount,
    totalRows: rows.length,
    totalMissingCount: results.reduce((sum, column) => sum + column.count, 0),
    headerOnly: dataRowCount === 0,
    percentageBasis: 'data rows',
  };
}

export const analyzeMissingValues = analyzeCsvMissingValues;
export const analyzeCsvMissingValue = analyzeCsvMissingValues;
