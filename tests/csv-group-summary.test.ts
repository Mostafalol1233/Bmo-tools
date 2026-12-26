import assert from 'node:assert/strict';
import { parseCsvDelimiter } from '../client/src/lib/csv-delimiter-converter.ts';
import { summarizeCsvGroups, csvGroupSummaryLimits } from '../client/src/lib/csv-group-summary.ts';

const result = summarizeCsvGroups('\uFEFFteam;amount;note\r\nA;2;first\r\nB;4;ok\r\nA;6;second\r\nA;"1.5";quoted', {
  delimiter: 'semicolon', groupColumn: 'team', valueColumn: 'amount',
});
assert.equal(result.dataRows, 4);
assert.deepEqual(result.groups.map(({ group, count, sum, average, min, max }) => ({ group, count, sum, average, min, max })), [
  { group: 'A', count: 3, sum: 9.5, average: 9.5 / 3, min: 1.5, max: 6 },
  { group: 'B', count: 1, sum: 4, average: 4, min: 4, max: 4 },
]);
assert.deepEqual(parseCsvDelimiter(result.csv, 'semicolon'), [
  ['group', 'count', 'sum', 'average', 'min', 'max'],
  ['A', '3', '9.5', String(9.5 / 3), '1.5', '6'],
  ['B', '1', '4', '4', '4', '4'],
]);
// Group values are exact and case-sensitive; quoted delimiters and embedded line breaks stay data.
const exact = summarizeCsvGroups('group,value\n"A, west",1\nA,2\na,3\n"A\nwest",4', { delimiter: 'comma', groupColumn: 'group', valueColumn: 'value' });
assert.equal(exact.groups.length, 4);
assert.equal(exact.groups[0].group, 'A, west');
assert.equal(exact.groups[3].group, 'A\nwest');
for (const bad of [
  ['group,value\nA,', /blank value|قيمة فارغة/],
  ['group,value\nA,nope', /invalid decimal|غير صالح/],
  ['group,value\nA,1\nB', /Non-rectangular|غير مستطيل/],
  ['group,group\nA,1', /differ|يختلف/],
  ['group,value\nA,1', /not found|غير موجود/],
] as const) assert.throws(() => summarizeCsvGroups(bad[0], { delimiter: 'comma', groupColumn: bad[0] === 'group,value\nA,1' ? 'missing' : 'group', valueColumn: bad[0].startsWith('group,group') ? 'group' : 'value' }), bad[1]);
for (const value of ['0x10', 'Infinity', '1e999', '1e-999', '9007199254740993', '0.1234567890123456789']) {
  assert.throws(() => summarizeCsvGroups(`group,value\nA,${value}`, { delimiter: 'comma', groupColumn: 'group', valueColumn: 'value' }), /invalid decimal|supported numeric range|غير صالح|النطاق المدعوم/);
}
assert.throws(() => summarizeCsvGroups('group,value\nA,9e15\nA,1e15', { delimiter: 'comma', groupColumn: 'group', valueColumn: 'value' }), /Group sum exceeds/);
assert.equal(summarizeCsvGroups('group,value\nA,.5\nA,1e2', { delimiter: 'comma', groupColumn: 'group', valueColumn: 'value' }).groups[0].sum, 100.5);
assert.throws(() => summarizeCsvGroups('x'.repeat(csvGroupSummaryLimits.maxInputCharacters + 1), { delimiter: 'comma', groupColumn: 'group', valueColumn: 'value' }), /1,000,000|مليون/);
console.log('csv-group-summary: all assertions passed');
