import assert from 'node:assert/strict';
import { cleanCsv, csvCleanerLimits } from '../client/src/lib/csv-cleaner.ts';
import { parseCsvDelimiter } from '../client/src/lib/csv-delimiter-converter.ts';

// BOM, quoted delimiters, embedded newlines, and empty cells are parsed locally and retained.
const quoted = cleanCsv('\uFEFFname,note,empty\r\n Alice ,"line 1\nline 2",\r\nBob,"a,b",value\r\n', {
  delimiter: 'comma', trimCells: true, removeBlankRows: false, removeDuplicateRows: false,
});
assert.deepEqual(quoted.rows, [
  ['name', 'note', 'empty'],
  ['Alice', 'line 1\nline 2', ''],
  ['Bob', 'a,b', 'value'],
]);
assert.equal(quoted.changedCells, 1);
assert.equal(quoted.removedRows, 0);
assert.match(quoted.csv, /"line 1\nline 2"/);

// Every supported delimiter uses the same strict parser and round-trips quoted values.
for (const [delimiter, source] of [
  ['semicolon', 'a;b\n1;"two;2"'],
  ['tab', 'a\tb\n1\t"two\tb"'],
  ['pipe', 'a|b\n1|"two|2"'],
] as const) {
  const result = cleanCsv(source, { delimiter, trimCells: false, removeBlankRows: false, removeDuplicateRows: false });
  assert.deepEqual(result.rows[1], ['1', result.delimiter === '\t' ? 'two\tb' : result.delimiter === ';' ? 'two;2' : 'two|2']);
}

// Options are independent: trimming, blank-row removal, and deduplication each report their own changes.
const independent = cleanCsv('h1,h2\n x ,y\n,\n x ,y\n z ,q', {
  delimiter: ',', trimCells: true, removeBlankRows: false, removeDuplicateRows: false,
});
assert.deepEqual(independent.rows, [['h1', 'h2'], ['x', 'y'], ['', ''], ['x', 'y'], ['z', 'q']]);
assert.equal(independent.removedBlankRows, 0);
assert.equal(independent.removedDuplicateRows, 0);
assert.equal(independent.changedCells, 3);

const filtered = cleanCsv('h1,h2\n x ,y\n,\n x ,y\n z ,q', {
  delimiter: ',', trimCells: true, removeBlankRows: true, removeDuplicateRows: true,
});
assert.deepEqual(filtered.rows, [['h1', 'h2'], ['x', 'y'], ['z', 'q']]);
assert.equal(filtered.removedBlankRows, 1);
assert.equal(filtered.removedDuplicateRows, 1);
assert.equal(filtered.removedRows, 2);
assert.equal(filtered.dataRowsBefore, 4);
assert.equal(filtered.dataRowsAfter, 2);
assert.equal(filtered.changed, true);

// First occurrence wins; header is never removed or deduplicated.
const firstWins = cleanCsv('id,name\n1,A\n1,A\n2,B\n1,A', { trimCells: false });
assert.deepEqual(firstWins.rows, [['id', 'name'], ['1', 'A'], ['2', 'B']]);
assert.equal(firstWins.removedDuplicateRows, 2);

// An ordinary final line ending must not create an accidental empty data record.
const finalLine = cleanCsv('a,b\n1,2\n', { trimCells: false, removeBlankRows: false, removeDuplicateRows: false });
assert.equal(finalLine.dataRowsBefore, 1);
assert.deepEqual(finalLine.rows, [['a', 'b'], ['1', '2']]);
const explicitEmpty = cleanCsv('a,b\n1,2\n,', { trimCells: false, removeBlankRows: false, removeDuplicateRows: false });
assert.equal(explicitEmpty.dataRowsBefore, 2);
assert.deepEqual(explicitEmpty.rows[2], ['', '']);
const oneColumnEmpty = cleanCsv('a\n""', { trimCells: false, removeBlankRows: false, removeDuplicateRows: false });
assert.equal(oneColumnEmpty.csv, 'a\r\n""');
assert.deepEqual(parseCsvDelimiter(oneColumnEmpty.csv, 'comma'), [['a'], ['']]);

// Data is never evaluated as a spreadsheet formula; it remains literal text.
const formula = cleanCsv('value\n"=SUM(1,2)"', { trimCells: false, removeBlankRows: false, removeDuplicateRows: false });
assert.equal(formula.rows[1][0], '=SUM(1,2)');
assert.equal(formula.csv, 'value\r\n"=SUM(1,2)"');

// Strict malformed quoting and non-rectangular records are rejected.
assert.throws(() => cleanCsv('a,b\n"unterminated,2'), /Unclosed|غير مغلقة/);
assert.throws(() => cleanCsv('a,b\n"ok"oops,2'), /Unexpected|غير متوقعة/);
assert.throws(() => cleanCsv('a,b\n1'), /Non-rectangular|غير مستطيل/);
assert.throws(() => cleanCsv('a,b\n1,2,3'), /Non-rectangular|غير مستطيل/);
assert.throws(() => cleanCsv('a,b\n1,2', { delimiter: '__proto__' as never }), /Unsupported|غير مدعوم/);
assert.throws(() => cleanCsv('a,b\n1,2', { trimCells: 'yes' as never }), /boolean|نعم أو لا/);

// Input, output, row, and column limits are enforced.
assert.throws(() => cleanCsv('a\n' + 'x'.repeat(csvCleanerLimits.maxInputCharacters)), /1,000,000|مليون/);

const tooManyColumns = Array.from({ length: csvCleanerLimits.maxColumns + 1 }, (_, i) => `c${i}`).join(',');
assert.throws(() => cleanCsv(tooManyColumns), /200|أعمدة/);
const tooManyRows = ['a', ...Array.from({ length: csvCleanerLimits.maxDataRows + 1 }, (_, i) => String(i))].join('\n');
assert.throws(() => cleanCsv(tooManyRows), /20,000|20000|صفوف/);

console.log('csv-cleaner: all assertions passed');
