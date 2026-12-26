import assert from 'node:assert/strict';
import {
  analyzeCsvMissingValues,
  csvMissingValueLimits,
} from '../client/src/lib/csv-missing-values.ts';

const basic = analyzeCsvMissingValues(
  'Name,Age,Active\nAlice, ,false\nBob,NA,0\nCara,"line 1\nline 2",N/A\nDan,,true',
  'comma',
  { missingTokens: ['NA', 'N/A'] },
);
assert.equal(basic.dataRowCount, 4);
assert.equal(basic.totalRows, 5);
assert.equal(basic.totalMissingCount, 4);
assert.deepEqual(basic.columns.map((column) => [column.name, column.count, column.percentage]), [
  ['Name', 0, 0],
  ['Age', 3, 75],
  ['Active', 1, 25],
]);
assert.deepEqual(basic.columns[1].samples, [
  { rowNumber: 2, value: ' ' },
  { rowNumber: 3, value: 'NA' },
  { rowNumber: 5, value: '' },
]);
assert.equal(basic.columns[2].samples[0].rowNumber, 4);
assert.equal(basic.columns[2].samples[0].value, 'N/A');

// Whitespace-only cells are missing, but zero and false are real values.
const whitespace = analyzeCsvMissingValues('a,b,c,d\n\t,0,false,  x  ', 'comma');
assert.deepEqual(whitespace.columns.map((column) => column.count), [1, 0, 0, 0]);
assert.equal(whitespace.columns[3].samples.length, 0);

// Tokens are trimmed for matching, case-sensitive, and the original cell is preserved.
const sensitive = analyzeCsvMissingValues('a,b,c\n NA ,na, N/A ', 'comma', { missingTokens: ['NA', 'N/A'] });
assert.deepEqual(sensitive.columns.map((column) => column.count), [1, 0, 1]);
assert.equal(sensitive.columns[0].samples[0].value, ' NA ');
assert.equal(analyzeCsvMissingValues('a\nna', 'comma', { missingTokens: ['NA'] }).columns[0].count, 0);

// Semicolon, tab, pipe, Unicode, and quoted delimiters/newlines retain parsed values.
assert.equal(analyzeCsvMissingValues('اسم;ملاحظة\nعلي;"سطر 1\nسطر 2"', 'semicolon').columns[0].name, 'اسم');
assert.equal(analyzeCsvMissingValues('α\tβ\n\tvalue', 'tab').columns[0].count, 1);
assert.equal(analyzeCsvMissingValues('a|b\nvalue|', 'pipe').columns[1].count, 1);
assert.equal(analyzeCsvMissingValues('a,b\n"x,y",z', 'comma').columns[0].count, 0);

// Header-only: explicit zero data rows, zero percentages, and no division by zero.
const headerOnly = analyzeCsvMissingValues('a,b,c\n', 'comma');
assert.equal(headerOnly.headerOnly, true);
assert.equal(headerOnly.dataRowCount, 0);
assert.equal(headerOnly.totalMissingCount, 0);
assert.deepEqual(headerOnly.columns.map((column) => column.percentage), [0, 0, 0]);

// Samples are capped at ten and row numbers refer to CSV records, not physical quoted lines.
const manyMissing = ['a', ...Array.from({ length: 13 }, () => '')].join('\n');
const sampleResult = analyzeCsvMissingValues(manyMissing, 'comma');
assert.equal(sampleResult.columns[0].count, 12);
assert.equal(sampleResult.columns[0].samples.length, csvMissingValueLimits.maxSamplesPerColumn);
assert.deepEqual(sampleResult.columns[0].samples.map((sample) => sample.rowNumber), [2, 3, 4, 5, 6, 7, 8, 9, 10, 11]);

// Rectangularity and header constraints.
assert.throws(() => analyzeCsvMissingValues('a,b\n1', 'comma'), /same number of columns|العدد نفسه/);
assert.throws(() => analyzeCsvMissingValues('a,a\n1,2', 'comma'), /unique|فريدة/);
assert.throws(() => analyzeCsvMissingValues('a, \n1,2', 'comma'), /empty|فارغة/);
assert.throws(() => analyzeCsvMissingValues('', 'comma'), /header|عناوين/);

// Parser failures and limits are surfaced as bilingual errors.
assert.throws(() => analyzeCsvMissingValues('a\n"unclosed', 'comma'), /malformed|غير صالح/);
assert.throws(() => analyzeCsvMissingValues('a\n1', 'comma', { missingTokens: Array.from({ length: csvMissingValueLimits.maxTokens + 1 }, String) }), /tokens|رموز/);
assert.throws(() => analyzeCsvMissingValues('a\n1', 'comma', { missingTokens: ['x'.repeat(csvMissingValueLimits.maxTokenLength + 1)] }), /long|الطول/);
assert.throws(() => analyzeCsvMissingValues('a\n1', 'comma', { missingTokens: ['NA', 'NA'] }), /unique|فريدة/);
assert.throws(() => analyzeCsvMissingValues('x'.repeat(csvMissingValueLimits.maxInputCharacters + 1), 'comma'), /large|الحجم/);

console.log('csv-missing-values: all assertions passed');
