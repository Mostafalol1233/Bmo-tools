import assert from 'node:assert/strict';
import { csvMergeColumnsLimits, mergeCsvColumns } from '../client/src/lib/csv-merge-columns.ts';
import { parseCsvDelimiter } from '../client/src/lib/csv-delimiter-converter.ts';

const merge = (input: string, delimiter: ',' | ';' | '\t' | '|' = ',', separator = ' + ', firstColumn = 'left', secondColumn = 'right', newColumn = 'combined') =>
  mergeCsvColumns(input, { delimiter, firstColumn, secondColumn, newColumn, separator });

// Quoted names, Unicode, embedded newlines, quotes, empty cells, and formula-like values remain text.
const rich = '"left name","右列",keep\r\n" café ","東京\r\n駅","=SUM(1,2)"\r\n,"say ""hi""",+2\r\n';
assert.equal(
  mergeCsvColumns(rich, { delimiter: ',', firstColumn: 'left name', secondColumn: '右列', newColumn: 'résultat', separator: ' ⇢ ' }),
  'résultat,keep\r\n" café  ⇢ 東京\r\n駅","=SUM(1,2)"\r\n" ⇢ say ""hi""",+2',
);

// The merged column occupies the first selected column's position; all other columns and rows stay ordered.
assert.equal(
  mergeCsvColumns('a,b,c,d\n1,2,3,4\n5,6,7,8', { delimiter: ',', firstColumn: 'b', secondColumn: 'd', newColumn: 'bd', separator: '/' }),
  'a,bd,c\r\n1,2/4,3\r\n5,6/8,7',
);
assert.equal(merge('a,b\n,\n', ',', '', 'a', 'b', 'x'), 'x\r\n""');
assert.deepEqual(parseCsvDelimiter(merge('a,b\n,\n,\n', ',', '', 'a', 'b', 'x'), 'comma'), [['x'], [''], ['']]);
assert.equal(merge('\uFEFFa,b\n1,2', ',', '/', 'a', 'b', 'x'), 'x\r\n1/2');

// Every supported delimiter is preserved and only CRLF is emitted.
assert.equal(merge('a;b;c\n1;2;3', ';', '|', 'a', 'c', 'x'), 'x;b\r\n1|3;2');
assert.equal(merge('a\tb\tc\n1\t2\t3', '\t', ':', 'a', 'c', 'x'), 'x\tb\r\n1:3\t2');
assert.equal(merge('a|b|c\n1|2|3', '|', ':', 'a', 'c', 'x'), 'x|b\r\n1:3|2');

// Delimiters inside values, empty cells, NUL, and formula-shaped text are not interpreted.
assert.equal(
  merge('a,b,c\n"x,y",,"@cmd"\n\u0000,=1,-2', ',', '::', 'a', 'b', 'joined'),
  'joined,c\r\n"x,y::",@cmd\r\n\u0000::=1,-2',
);

// Validation errors are bilingual and reject malformed structure or unsafe options.
assert.throws(() => merge('a,a\n1,2'), /Duplicate CSV header|عنوان CSV مكرر/);
assert.throws(() => merge('a,b\n1'), /Non-rectangular|غير مستطيل/);
assert.throws(() => merge('a,b\n1,2', ',', 'x', 'a', 'missing'), /not found|غير موجود/);
assert.throws(() => merge('a,b\n1,2', ',', 'x', 'a', 'a'), /different|مختلفين/);
assert.throws(() => merge('a,b\n1,2', ',', 'x', 'a', 'b', 'a'), /conflicts|يتعارض/);
assert.throws(() => merge('a,b\n1,2', ',', 'x'.repeat(101)), /100 characters|100 محرف/);
assert.throws(() => merge('a,\n1,2'), /non-empty|فارغة/);
assert.throws(() => merge('a,b\n"unterminated,2'), /Unclosed|غير مغلقة/);
assert.throws(() => merge('a,b\n"x"oops,2'), /Unexpected|غير متوقعة/);
assert.throws(() => merge('a,b\nx"bad,2', ',', '', 'a', 'b', 'x'), /Unexpected quote|اقتباس غير متوقع/);
assert.throws(() => merge('a,b\n1,2', '__proto__' as never, '', 'a', 'b', 'x'), /Unsupported delimiter|غير مدعوم/);
assert.throws(() => merge('a, \n1,2', ',', '', 'a', ' ', 'x'), /non-empty|فارغة/);

// Limits are enforced for input, records, columns, and output.
assert.throws(
  () => mergeCsvColumns('x'.repeat(csvMergeColumnsLimits.maxInputCharacters + 1), { delimiter: ',', firstColumn: 'a', secondColumn: 'b', newColumn: 'c', separator: '' }),
  /1,000,000|مليون/,
);
const tooManyRecords = ['a,b', ...Array.from({ length: csvMergeColumnsLimits.maxDataRecords + 1 }, () => '1,2')].join('\n');
assert.throws(() => merge(tooManyRecords), /20,000|20000/);
const tooManyColumns = Array.from({ length: csvMergeColumnsLimits.maxColumns + 1 }, (_, index) => `h${index}`).join(',') + '\n' + Array(csvMergeColumnsLimits.maxColumns + 1).fill('v').join(',');
assert.throws(() => merge(tooManyColumns), /200 columns|200/);
assert.throws(
  () => mergeCsvColumns(['a,b', ...Array.from({ length: 10_000 }, () => `${'x'.repeat(40)},${'y'.repeat(40)}`)].join('\n'), { delimiter: ',', firstColumn: 'a', secondColumn: 'b', newColumn: 'joined', separator: 'z'.repeat(100) }),
  /output|إخراج/,
);

console.log('csv-merge-columns: all assertions passed');
