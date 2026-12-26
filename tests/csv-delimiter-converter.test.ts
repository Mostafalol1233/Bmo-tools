import assert from 'node:assert/strict';
import {
  convertCsvDelimiter,
  csvDelimiterLimits,
  parseCsvDelimiter,
  stringifyCsvDelimiter,
  type CsvDelimiter,
} from '../client/src/lib/csv-delimiter-converter.ts';
import { additionalToolSpecs } from '../client/src/lib/additional-tool-specs.ts';

const delimiters: CsvDelimiter[] = ['comma', 'semicolon', 'tab', 'pipe'];
const character: Record<CsvDelimiter, string> = { comma: ',', semicolon: ';', tab: '\t', pipe: '|' };

for (const source of delimiters) {
  for (const target of delimiters) {
    if (source === target) continue;
    const input = `head${character[source]}quoted${character[source]}tail\r\n"a${character[source]}b"${character[source]}"line 1\r\nline 2"${character[source]}"say ""hi"""\r\nlast${character[source]}${character[source]}`;
    const converted = convertCsvDelimiter(input, source, target);
    assert.deepEqual(parseCsvDelimiter(converted, target), [
      ['head', 'quoted', 'tail'],
      [`a${character[source]}b`, 'line 1\r\nline 2', 'say "hi"'],
      ['last', '', ''],
    ], `${source} -> ${target}`);
  }
}

assert.deepEqual(parseCsvDelimiter('\uFEFFα,中文\n"  keep  ",x', 'comma'), [['α', '中文'], ['  keep  ', 'x']]);
assert.equal(stringifyCsvDelimiter([['a,b', 'a"b', 'a\nb', 'plain']], 'semicolon'), 'a,b;"a""b";"a\nb";plain\r\n');
assert.equal(stringifyCsvDelimiter([['']], 'comma'), '\r\n', 'a single-cell blank record remains a record');
assert.equal(stringifyCsvDelimiter([], 'comma'), '', 'no records remain distinct from one blank record');
assert.deepEqual(parseCsvDelimiter('\n\n', 'comma'), [[''], ['']], 'blank records are not discarded');
assert.deepEqual(parseCsvDelimiter('value,\r\n', 'comma'), [['value', '']], 'empty trailing column is preserved');

const formulaValues = ['=SUM(1,2)', '+1', '-2', '@cmd', '\t=still exact'];
const formulaCsv = stringifyCsvDelimiter([formulaValues], 'comma');
assert.deepEqual(parseCsvDelimiter(formulaCsv, 'comma'), [formulaValues], 'formula-like values are not rewritten or interpreted');

for (const malformed of ['"unclosed', 'a,"bad"tail', 'a,"bad" x', 'a"quoted",b']) {
  assert.throws(() => parseCsvDelimiter(malformed, 'comma'), /CSV input is malformed|إدخال CSV غير صالح/);
}
assert.throws(() => convertCsvDelimiter('a,b', 'comma', 'comma'), /must differ/);
assert.throws(() => parseCsvDelimiter('a,b', 'not-a-delimiter' as CsvDelimiter), /supported delimiter/);
assert.throws(() => convertCsvDelimiter('a,b', 'comma', '__proto__' as CsvDelimiter), /supported delimiter/);
assert.throws(() => parseCsvDelimiter('a,b', 'toString' as CsvDelimiter), /supported delimiter/);

assert.throws(() => parseCsvDelimiter('x'.repeat(csvDelimiterLimits.maxCharacters + 1), 'comma'), /too large/);
assert.throws(() => parseCsvDelimiter(Array.from({ length: csvDelimiterLimits.maxRows + 1 }, () => 'x').join('\n'), 'comma'), /too large/);
assert.throws(() => parseCsvDelimiter(Array.from({ length: csvDelimiterLimits.maxColumns + 1 }, () => 'x').join(','), 'comma'), /too large/);

const spec = additionalToolSpecs['csv-delimiter-converter'];
assert.ok(spec, 'tool spec is registered');
const result = spec.run({
  text: 'a;b\n"x;y";z',
  sourceDelimiter: 'semicolon',
  targetDelimiter: 'pipe',
}, 'en');
assert.ok(!(result instanceof Promise));
assert.equal(result.rows[0].value, 'a|b\r\nx;y|z\r\n');
assert.match(result.note?.en ?? '', /formula-like|spreadsheets/i);

console.log('csv-delimiter-converter: all assertions passed');
