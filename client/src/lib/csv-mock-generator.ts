import { stringifyCsvDelimiter } from './csv-delimiter-converter.ts';

export type CsvMockType = 'text' | 'integer' | 'decimal' | 'boolean' | 'date' | 'email' | 'uuid';

export type CsvMockColumn = {
  name: string;
  type: CsvMockType;
};

export const csvMockGeneratorLimits = {
  maxSchemaCharacters: 20_000,
  maxColumns: 100,
  minCount: 1,
  maxCount: 5_000,
  minSeed: 0,
  maxSeed: 0xFFFF_FFFF,
  maxOutputCharacters: 1_000_000,
} as const;

const supportedTypes = new Set<CsvMockType>([
  'text', 'integer', 'decimal', 'boolean', 'date', 'email', 'uuid',
]);

function invalidSchema(message: string): never {
  throw new Error(`Invalid CSV mock schema: ${message} / مخطط CSV التجريبي غير صالح؛ استخدم اسم:نوع لكل سطر وأسماء أعمدة فريدة وأنواعًا مدعومة`);
}

/**
 * Parse the deliberately small schema language: one `name:type` declaration
 * per line. Names are retained verbatim (apart from checking surrounding
 * whitespace for emptiness), while type names are case-sensitive and trimmed.
 */
export function parseCsvMockSchema(schema: string): CsvMockColumn[] {
  if (typeof schema !== 'string') invalidSchema('schema must be text');
  if (schema.length === 0 || schema.trim().length === 0) invalidSchema('schema must not be empty');
  if (schema.length > csvMockGeneratorLimits.maxSchemaCharacters) invalidSchema('schema is too large');
  if (schema.includes('\0')) invalidSchema('NUL is not allowed');

  const columns: CsvMockColumn[] = [];
  const names = new Set<string>();
  const lines = schema.split(/\r\n|\n|\r/u);
  if (lines.at(-1) === '') lines.pop(); // Accept a normal final newline, but not blank lines between declarations.
  for (const rawLine of lines) {
    const separator = rawLine.lastIndexOf(':');
    if (separator < 0) invalidSchema('each line must be name:type');
    const name = rawLine.slice(0, separator);
    const type = rawLine.slice(separator + 1).trim();
    if (name.trim().length === 0) invalidSchema('column names must not be empty');
    if (type.length === 0 || !supportedTypes.has(type as CsvMockType)) {
      invalidSchema(`unknown type: ${type || '(empty)'}`);
    }
    if (names.has(name)) invalidSchema(`duplicate column name: ${name}`);
    names.add(name);
    columns.push({ name, type: type as CsvMockType });
    if (columns.length > csvMockGeneratorLimits.maxColumns) invalidSchema('too many columns');
  }
  if (columns.length === 0) invalidSchema('schema must contain a column');
  return columns;
}

/** A small, deterministic xorshift32 PRNG: identical uint32 seeds produce identical sequences. */
class XorShift32 {
  private state: number;

  constructor(seed: number) {
    // xorshift32 has an absorbing zero state; use a fixed non-zero state for seed 0.
    this.state = seed >>> 0 || 0x6D2B79F5;
  }

  nextUint32(): number {
    let value = this.state;
    value ^= value << 13;
    value ^= value >>> 17;
    value ^= value << 5;
    this.state = value >>> 0;
    return this.state;
  }

  nextInt(maxExclusive: number): number {
    return Math.floor((this.nextUint32() / 0x1_0000_0000) * maxExclusive);
  }
}

const textAlphabet = 'sampleABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
const textWords = ['sample', 'mock', 'demo', 'fixture', 'value'];
const startDate = Date.UTC(2020, 0, 1);
const dateSpanDays = 365 * 11;

function randomText(random: XorShift32, row: number): string {
  const word = textWords[random.nextInt(textWords.length)];
  const suffixLength = 4 + random.nextInt(8);
  let suffix = '';
  for (let index = 0; index < suffixLength; index += 1) suffix += textAlphabet[random.nextInt(textAlphabet.length)];
  return `${word}-${row + 1}-${suffix}`;
}

function randomUuid(random: XorShift32): string {
  const parts = [8, 4, 4, 4, 12].map((length) => {
    let part = '';
    for (let index = 0; index < length; index += 1) part += random.nextUint32().toString(16).padStart(8, '0')[0];
    return part;
  });
  parts[2] = `4${parts[2].slice(1)}`;
  parts[3] = `${['8', '9', 'a', 'b'][random.nextInt(4)]}${parts[3].slice(1)}`;
  return parts.join('-');
}

function valueFor(type: CsvMockType, random: XorShift32, row: number): string {
  switch (type) {
    case 'text': return randomText(random, row);
    case 'integer': return String(random.nextInt(1_000_001));
    case 'decimal': return (random.nextInt(1_000_000) / 100).toFixed(2);
    case 'boolean': return random.nextInt(2) === 1 ? 'true' : 'false';
    case 'date': return new Date(startDate + random.nextInt(dateSpanDays) * 86_400_000).toISOString().slice(0, 10);
    case 'email': return `user${row + 1}-${random.nextInt(1_000_000)}@example.invalid`;
    case 'uuid': return randomUuid(random);
  }
}

function validateNumber(value: number, name: string, min: number, max: number): void {
  if (!Number.isInteger(value) || value < min || value > max) {
    throw new Error(`${name} must be an integer from ${min} to ${max} / يجب أن يكون ${name === 'count' ? 'عدد الصفوف' : 'البذرة'} عددًا صحيحًا من ${min} إلى ${max}`);
  }
}

/** Generate RFC-style comma CSV with deterministic, synthetic, bounded values. */
export function generateCsvMock(schema: string, count: number, seed: number): string {
  const columns = parseCsvMockSchema(schema);
  validateNumber(count, 'count', csvMockGeneratorLimits.minCount, csvMockGeneratorLimits.maxCount);
  validateNumber(seed, 'seed', csvMockGeneratorLimits.minSeed, csvMockGeneratorLimits.maxSeed);

  const random = new XorShift32(seed);
  let output = stringifyCsvDelimiter([columns.map((column) => column.name)], 'comma');
  if (output.length > csvMockGeneratorLimits.maxOutputCharacters) throw new Error('generated CSV is too large / ناتج CSV كبير جدًا');
  for (let row = 0; row < count; row += 1) {
    const values = columns.map((column) => valueFor(column.type, random, row));
    const encoded = stringifyCsvDelimiter([values], 'comma');
    if (output.length + encoded.length > csvMockGeneratorLimits.maxOutputCharacters) {
      throw new Error('generated CSV is too large / ناتج CSV كبير جدًا');
    }
    output += encoded;
  }
  return output;
}
