import assert from 'node:assert/strict';
import { CSV_FORMULA_WARNING, formatCsv, csvFormatterLimits, type CsvLineEnding } from '../client/src/lib/csv-formatter.ts';
import { parseCsvDelimiter, type CsvDelimiter } from '../client/src/lib/csv-delimiter-converter.ts';
import { additionalToolSpecs } from '../client/src/lib/additional-tool-specs.ts';

const delimiters: Array<[CsvDelimiter, string]> = [
  ['comma', ','],
  ['semicolon', ';'],
  ['tab', '\t'],
  ['pipe', '|'],
];

for (const [delimiter, separator] of delimiters) {
  const input = `\uFEFFfirst${separator}second\r\n"a${separator}b"${separator}"line 1\r\nline 2"${separator}"say ""hi"""\r\nlast${separator}${separator}`;
  const output = formatCsv(input, delimiter, { lineEnding: 'lf', trailingNewline: false });
  assert.equal(output, `first${separator}second\n"a${separator}b"${separator}"line 1\r\nline 2"${separator}"say ""hi"""\nlast${separator}${separator}`);
  assert.deepEqual(parseCsvDelimiter(output, delimiter), [
    ['first', 'second'],
    [`a${separator}b`, 'line 1\r\nline 2', 'say "hi"'],
    ['last', '', ''],
  ], `${delimiter} round trip`);
}

assert.equal(
  formatCsv('a,b\n"needs,quote","has ""quote""\ninside"', 'comma', { lineEnding: 'crlf', trailingNewline: true }),
  'a,b\r\n"needs,quote","has ""quote""\ninside"\r\n',
);
assert.equal(formatCsv('a,b\nempty,', 'comma', { lineEnding: 'lf', trailingNewline: false }), 'a,b\nempty,');
assert.equal(formatCsv('\n\n', 'comma', { lineEnding: 'lf', trailingNewline: false }), '\n""');
assert.deepEqual(parseCsvDelimiter(formatCsv('\n\n', 'comma', { lineEnding: 'lf', trailingNewline: false }), 'comma'), [[''], ['']]);
assert.equal(formatCsv('\n', 'comma', { lineEnding: 'lf', trailingNewline: false }), '""');
assert.deepEqual(parseCsvDelimiter(formatCsv('a\n\n', 'comma', { lineEnding: 'lf', trailingNewline: false }), 'comma'), [['a'], ['']]);
assert.deepEqual(parseCsvDelimiter(formatCsv('a\n   ', 'comma', { lineEnding: 'lf', trimCells: true, trailingNewline: false }), 'comma'), [['a'], ['']]);
assert.equal(formatCsv('', 'comma', { lineEnding: 'crlf', trailingNewline: true }), '');

const whitespaceInput = '  left  ,"  quoted value  ",  x,y  ';
assert.equal(
  formatCsv(whitespaceInput, 'comma', { lineEnding: 'lf', trailingNewline: false, trimCells: false }),
  '  left  ,  quoted value  ,  x,y  ',
  'trimCells=false preserves cell whitespace and quoted cell contents while normalizing unnecessary quotes',
);
assert.equal(
  formatCsv(whitespaceInput, 'comma', { lineEnding: 'lf', trailingNewline: false, trimCells: true }),
  'left,quoted value,x,y',
  'trimCells=true intentionally changes whitespace at cell edges',
);
assert.deepEqual(parseCsvDelimiter(formatCsv(whitespaceInput, 'comma', { trimCells: true }), 'comma'), [['left', 'quoted value', 'x', 'y']]);

const formulaValues = ['=SUM(A1:A2)', '+1', '-2', '@cmd', 'plain'];
assert.deepEqual(
  parseCsvDelimiter(formatCsv(formulaValues.join(','), 'comma', { lineEnding: 'lf', trailingNewline: false }), 'comma'),
  [formulaValues],
  'formula-like values remain unchanged',
);
assert.match(
  CSV_FORMULA_WARNING,
  /spreadsheets may interpret/i,
  'implementation documents the spreadsheet interpretation warning',
);

for (const lineEnding of ['crlf', 'lf'] as CsvLineEnding[]) {
  for (const trailingNewline of [false, true]) {
    const output = formatCsv('α,中文\n多行,"u\n二"', 'comma', { lineEnding, trailingNewline });
    const ending = lineEnding === 'crlf' ? '\r\n' : '\n';
    assert.equal(output.endsWith(ending), trailingNewline);
    assert.deepEqual(parseCsvDelimiter(output, 'comma'), [['α', '中文'], ['多行', 'u\n二']]);
  }
}

for (const malformed of [
  '"unclosed',
  'a,"bad"tail',
  'a,"bad" x',
  'a"quoted",b',
  '"ok"junk,c',
]) {
  assert.throws(() => formatCsv(malformed, 'comma'), /malformed|غير صالح/i);
}

assert.throws(() => formatCsv('a,b', 'comma', { lineEnding: 'bad' as CsvLineEnding }), /lineEnding/);
assert.throws(() => formatCsv('x'.repeat(csvFormatterLimits.maxInputCharacters + 1), 'comma'), /1,000,000/);
assert.throws(
  () => formatCsv(Array.from({ length: csvFormatterLimits.maxRecords + 1 }, () => 'x').join('\n'), 'comma'),
  /20,000|too large/i,
);
assert.throws(
  () => formatCsv(Array.from({ length: csvFormatterLimits.maxColumns + 1 }, () => 'x').join(','), 'comma'),
  /200|too large/i,
);

const formatterSpec = additionalToolSpecs['csv-formatter'];
assert.ok(formatterSpec, 'CSV formatter is registered');
const toolResult = formatterSpec.run({ text: 'a,b\n  x  ,=1+1', delimiter: 'comma', lineEnding: 'lf', trimCells: 'yes', trailingNewline: 'no' }, 'en');
assert.ok(!(toolResult instanceof Promise));
assert.equal(toolResult.rows[0].value, 'a,b\nx,=1+1');
assert.match(toolResult.note?.en ?? '', /spreadsheets may interpret/i);

console.log('csv-formatter: all assertions passed');
