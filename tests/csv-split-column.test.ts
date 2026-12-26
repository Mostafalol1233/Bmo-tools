import assert from 'node:assert/strict';
import { splitCsvColumn, csvSplitColumnLimits } from '../client/src/lib/csv-split-column.ts';

const split = (input: string, extra: Partial<Parameters<typeof splitCsvColumn>[1]> = {}) => splitCsvColumn(input, {
  delimiter: 'comma',
  columnName: 'full',
  separator: '|',
  outputColumnNames: ['first', 'last'],
  ...extra,
});

assert.equal(
  split('\uFEFFfull,note\r\n"Ada|Lovelace","line 1\nline 2"\r\n|,\r\n'),
  'first,last,note\r\nAda,Lovelace,"line 1\nline 2"\r\n,,\r\n',
  'BOM, quoted embedded newlines, and a final record are preserved',
);

assert.equal(
  split('full;keep\n"A;B|C";=SUM(A1:A2)\n', { delimiter: 'semicolon', separator: '|' }),
  'first;last;keep\r\n"A;B";C;=SUM(A1:A2)\r\n',
  'semicolon delimiters and formula-like values remain literal',
);

assert.equal(
  split('full\tkeep\n"A\tB|C"\t"x"\n', { delimiter: 'tab', separator: '|' }),
  'first\tlast\tkeep\r\n"A\tB"\tC\tx\r\n',
  'tab delimiter and quoting are handled strictly',
);

assert.equal(
  split('full|keep\n"A||B"|tail\n', { delimiter: 'pipe', separator: '||' }),
  'first|last|keep\r\nA|B|tail\r\n',
  'the split separator is literal and may contain the CSV delimiter',
);

assert.throws(() => split('full,keep\nA,B\n'), /exactly two parts/);
assert.throws(() => split('full,keep\nA|B|C,B\n'), /exactly two parts/);
assert.throws(() => split('full,keep\n"unterminated|x,B\n'), /malformed|Unclosed/i);
assert.throws(() => split('full,keep\nA|B" ,B\n'), /malformed/i);
assert.throws(() => split('full,keep\nA|B,B\n', { separator: '' }), /non-empty/);
assert.throws(() => split('full,keep\nA|B,B\n', { outputColumnNames: ['keep', 'last'] }), /conflict/i);
assert.throws(() => split('full,keep\nA|B,B\n', { outputColumnNames: ['same', 'same'] }), /unique/i);
assert.throws(() => split('full,keep\nA|B,B\n', { outputColumnNames: ['', 'last'] }), /non-empty/i);
assert.throws(() => split('full,full\nA|B,C\n'), /Duplicate/);
assert.throws(() => split('full,keep\nA|B\n'), /Non-rectangular/);
assert.throws(() => split('keep\nA\n'), /not found/);
assert.throws(() => split('full,keep\nA|B\n', { delimiter: 'bogus' as never }), /supported delimiter/);
assert.throws(() => split('full,keep\nA|B\n' + 'x'.repeat(csvSplitColumnLimits.maxInputCharacters)), /exceeds|too large/i);

const tooManyColumns = `${Array.from({ length: csvSplitColumnLimits.maxColumns + 1 }, (_, i) => `h${i}`).join(',')}\n`;
assert.throws(() => split(tooManyColumns), /200 columns|too large/i);

console.log('csv-split-column tests passed');
