import assert from 'node:assert/strict';
import { convertDelimited, parseDelimited, stringifyDelimited } from '../client/src/lib/delimited.ts';

const csv = 'name,note,empty\r\n"ليلى, Ali","سطر أول\nسطر ثانٍ",\r\n"اقتباس ""داخلي""",x,y';
const rows = parseDelimited(csv, ',');
assert.deepEqual(rows, [
  ['name', 'note', 'empty'],
  ['ليلى, Ali', 'سطر أول\nسطر ثانٍ', ''],
  ['اقتباس "داخلي"', 'x', 'y'],
]);
assert.equal(parseDelimited('a\tb\n\t\n', '\t')[1][0], '');
assert.equal(convertDelimited('a,b\n"=SUM(1,2)",@cmd\n', 'csv', 'tsv', true), "a\tb\r\n'=SUM(1,2)\t'@cmd\r\n");
assert.equal(convertDelimited('a\n"  =1+1"\n', 'csv', 'tsv', true), "a\r\n'  =1+1\r\n");
assert.equal(convertDelimited('a,b\n"=SUM(1,2)",@cmd\n', 'csv', 'tsv', false), 'a\tb\r\n=SUM(1,2)\t@cmd\r\n');
assert.equal(stringifyDelimited([['a', 'x\ty'], ['']], 'tsv'), 'a\t"x\ty"\r\n\r\n');
assert.throws(() => parseDelimited('"unterminated', ','), /Unclosed quoted field/);
console.log('csv-tsv-tools: all assertions passed');
