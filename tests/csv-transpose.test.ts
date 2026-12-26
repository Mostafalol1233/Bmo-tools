import assert from 'node:assert/strict';
import { parseCsvDelimiter } from '../client/src/lib/csv-delimiter-converter.ts';
import { transposeCsvDelimiter, transposeCsvRows, csvTransposeLimits } from '../client/src/lib/csv-transpose.ts';
import { additionalToolSpecs } from '../client/src/lib/additional-tool-specs.ts';

const input = 'a,b,c\r\n"x,y","line 1\r\nline 2","say ""hi"""\r\nlast,,"=SUM(1,2)"\r\n';
const output = transposeCsvDelimiter(input, 'comma');
assert.deepEqual(parseCsvDelimiter(output, 'comma'), [
  ['a', 'x,y', 'last'],
  ['b', 'line 1\r\nline 2', ''],
  ['c', 'say "hi"', '=SUM(1,2)'],
]);
assert.equal(transposeCsvDelimiter('', 'comma'), '', 'empty input remains empty');
assert.deepEqual(transposeCsvRows([[''], ['x']]), [['', 'x']], 'empty cells are retained');
assert.deepEqual(parseCsvDelimiter(transposeCsvDelimiter('\n\n', 'comma'), 'comma'), [['', '']], 'blank records transpose as cells');
assert.throws(() => transposeCsvRows([['a', 'b'], ['c']]), /rectangular|مستطيلة/);
assert.throws(() => transposeCsvRows(Array.from({ length: csvTransposeLimits.maxInputRows + 1 }, () => ['x'])), /dimensions|أبعاد/);
assert.throws(() => transposeCsvRows(Array.from({ length: 2 }, () => Array(csvTransposeLimits.maxInputColumns + 1).fill('x'))), /dimensions|أبعاد/);
assert.equal(parseCsvDelimiter(transposeCsvDelimiter(Array(csvTransposeLimits.maxInputRows).fill('x').join('\n'), 'comma'), 'comma')[0].length, csvTransposeLimits.maxOutputColumns);
assert.equal(parseCsvDelimiter(transposeCsvDelimiter(Array(csvTransposeLimits.maxInputColumns).fill('x').join(','), 'comma'), 'comma').length, csvTransposeLimits.maxOutputRows);
assert.equal(transposeCsvDelimiter('1,2\n3,4', 'comma'), '1,3\r\n2,4\r\n');
const formula = transposeCsvDelimiter('=1,+2\n-3,@4', 'comma');
assert.deepEqual(parseCsvDelimiter(formula, 'comma'), [['=1', '-3'], ['+2', '@4']], 'formula-like values are unchanged');
const spec = additionalToolSpecs['csv-transpose'];
assert.ok(spec, 'tool spec is registered');
const result = spec.run({ text: 'a,b\n1,2', delimiter: 'comma' }, 'en');
assert.ok(!(result instanceof Promise));
assert.equal(result.rows[0].value, 'a,1\r\nb,2\r\n');
assert.match(result.note?.en ?? '', /spreadsheets|formula-like/i);
assert.match(result.note?.ar ?? '', /جداول البيانات|المعادلات/);
console.log('csv-transpose: all assertions passed');
