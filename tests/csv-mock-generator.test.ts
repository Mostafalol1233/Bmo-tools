import assert from 'node:assert/strict';
import { parseCsvDelimiter } from '../client/src/lib/csv-delimiter-converter.ts';
import {
  csvMockGeneratorLimits,
  generateCsvMock,
  parseCsvMockSchema,
} from '../client/src/lib/csv-mock-generator.ts';
import { additionalToolSpecs } from '../client/src/lib/additional-tool-specs.ts';

const schema = [
  'اسم,الفاصل:text',
  'count:integer',
  'price:decimal',
  'enabled:boolean',
  'created:date',
  'contact:email',
  'id:uuid',
].join('\n');

const first = generateCsvMock(schema, 20, 123456);
assert.equal(first, generateCsvMock(schema, 20, 123456), 'same schema/count/seed is deterministic');
assert.notEqual(first, generateCsvMock(schema, 20, 123457), 'different seeds vary output');

const rows = parseCsvDelimiter(first, 'comma');
assert.equal(rows.length, 21);
assert.deepEqual(rows[0], ['اسم,الفاصل', 'count', 'price', 'enabled', 'created', 'contact', 'id']);
for (const row of rows.slice(1)) {
  assert.match(row[0], /^(sample|mock|demo|fixture|value)-\d+-[A-Za-z0-9]+$/);
  assert.match(row[1], /^\d+$/);
  assert.match(row[2], /^\d+\.\d{2}$/);
  assert.match(row[3], /^(true|false)$/);
  assert.match(row[4], /^20(?:2\d|30)-\d{2}-\d{2}$/);
  assert.match(row[5], /^user\d+-\d+@example\.invalid$/);
  assert.match(row[6], /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/);
}

const parsed = parseCsvMockSchema('  header, with Unicode  :text\nvalue:integer');
assert.deepEqual(parsed, [
  { name: '  header, with Unicode  ', type: 'text' },
  { name: 'value', type: 'integer' },
]);
assert.deepEqual(parseCsvMockSchema('name:text\r\nemail:email\n'), [
  { name: 'name', type: 'text' },
  { name: 'email', type: 'email' },
], 'a trailing newline is accepted');
assert.equal(generateCsvMock('x:text', 1, 0).split('\r\n').length, 3);
assert.equal(generateCsvMock('x:text', 1, 0xFFFF_FFFF), generateCsvMock('x:text', 1, 0xFFFF_FFFF));

const invalidSchemas = [
  '',
  '   ',
  'missing-type',
  ':text',
  'name:',
  'name:unknown',
  'same:text\nsame:integer',
  'bad\0name:text',
  'name:text\n\n',
];
for (const invalid of invalidSchemas) assert.throws(() => parseCsvMockSchema(invalid), /Invalid CSV mock schema/);
assert.throws(() => parseCsvMockSchema('x:text'.repeat(4_001)), /too large/);
assert.throws(() => parseCsvMockSchema(Array.from({ length: 101 }, (_, i) => `c${i}:text`).join('\n')), /too many columns/);

assert.throws(() => generateCsvMock('x:text', 0, 1), /count must be/);
assert.throws(() => generateCsvMock('x:text', 5_001, 1), /count must be/);
assert.throws(() => generateCsvMock('x:text', 1, -1), /seed must be/);
assert.throws(() => generateCsvMock('x:text', 1, 4_294_967_296), /seed must be/);
assert.throws(() => generateCsvMock(Array.from({ length: 100 }, (_, i) => `column-${i}:text`).join('\n'), 5_000, 1), /generated CSV is too large/);

assert.equal(csvMockGeneratorLimits.maxSchemaCharacters, 20_000);
assert.equal(csvMockGeneratorLimits.maxColumns, 100);
assert.equal(csvMockGeneratorLimits.maxOutputCharacters, 1_000_000);
const mockSpec = additionalToolSpecs['mock-csv'];
assert.ok(mockSpec, 'mock CSV tool is registered');
const toolResult = mockSpec.run({ schema: 'id:integer\nemail:email', count: '2', seed: '42' }, 'en');
assert.ok(!(toolResult instanceof Promise));
assert.equal(toolResult.rows[0].value, generateCsvMock('id:integer\nemail:email', 2, 42));
assert.match(toolResult.note?.en ?? '', /example\.invalid/);
console.log('csv-mock-generator: all assertions passed');
