import assert from 'node:assert/strict';
import { buildCsvChartData, CSV_CHART_MAX_CHARACTERS, CSV_CHART_MAX_POINTS } from '../client/src/lib/csv-chart';
const base = { delimiter: 'comma' as const, chartType: 'bar', xColumn: 'label', yColumn: 'value' };
const chart = buildCsvChartData({ ...base, text: 'label,value\nA,2\nB,3\nC,nope\nD,' });
assert.deepEqual(chart.points.map((point) => point.value), [2, 3]);
assert.equal(chart.excluded.nonNumeric, 1);
assert.equal(chart.excluded.missing, 1);
const semicolon = buildCsvChartData({ delimiter: 'semicolon', chartType: 'line', xColumn: 'month', yColumn: 'sales', text: 'month;sales\nJan;10\nFeb;12' });
assert.equal(semicolon.points.length, 2);
const scatter = buildCsvChartData({ delimiter: 'comma', chartType: 'scatter', xColumn: 'x', yColumn: 'y', text: 'x,y\n1,2\nnope,3\n4,5' });
assert.deepEqual(scatter.points.map((point) => [point.x, point.value]), [[1, 2], [4, 5]]);
assert.equal(scatter.excluded.nonNumeric, 1);
const histogram = buildCsvChartData({ delimiter: 'comma', chartType: 'histogram', xColumn: 'value', text: 'value\n1\n2\n3\n4' });
assert.ok(histogram.points.length <= 20);
assert.equal(histogram.points.reduce((sum, point) => sum + point.value, 0), 4);
for (const point of histogram.points) assert.match(point.name, /^[-+]?\d/);
const pie = buildCsvChartData({ delimiter: 'pipe', chartType: 'pie', xColumn: 'name', yColumn: 'count', text: 'name|count\nA|2\nB|4' });
assert.equal(pie.points[1].value, 4);
assert.throws(() => buildCsvChartData({ ...base, text: 'label,value\nA,1', xColumn: 'missing' }), /was not found/);
assert.throws(() => buildCsvChartData({ ...base, text: 'label,label\nA,1' }), /unique/);
assert.throws(() => buildCsvChartData({ ...base, text: 'x'.repeat(CSV_CHART_MAX_CHARACTERS + 1) }), /1,000,000/);
const many = `label,value\n${Array.from({ length: CSV_CHART_MAX_POINTS + 3 }, (_, index) => `A${index},${index}`).join('\n')}`;
const capped = buildCsvChartData({ ...base, text: many });
assert.equal(capped.points.length, CSV_CHART_MAX_POINTS);
assert.equal(capped.excluded.overPointLimit, 3);

// Decimal-only, bounded, precision-safe numeric parsing.
const decimal = buildCsvChartData({ ...base, text: 'label,value\nhex,0x10\nexp,1e-999\nvalid,123.456789012345\nzero,0' });
assert.deepEqual(decimal.points.map((point) => point.value), [123.456789012345, 0]);
assert.equal(decimal.excluded.nonNumeric, 2);
assert.throws(() => buildCsvChartData({ ...base, text: 'label,value\nunsafe,9007199254740992' }), /No plottable/);
assert.throws(() => buildCsvChartData({ ...base, text: 'label,value\nprecise,0.1234567890123456' }), /No plottable/);

// Ragged records are excluded and reported, never treated as valid points.
const ragged = buildCsvChartData({ ...base, text: 'label,value\nA,1\nB,2,unexpected\nC,3' });
assert.deepEqual(ragged.points.map((point) => point.value), [1, 3]);
assert.equal(ragged.excluded.malformed, 1);

// Histogram boundaries remain finite and every source value is counted.
const wideHistogram = buildCsvChartData({ delimiter: 'comma', chartType: 'histogram', xColumn: 'value', text: 'value\n-899999999999999\n0\n899999999999999' });
assert.ok(wideHistogram.points.every((point) => Number.isFinite(point.value) && point.name.split('–').every((label) => Number.isFinite(Number(label)))));
assert.equal(wideHistogram.points.reduce((sum, point) => sum + point.value, 0), 3);
const closeHistogram = buildCsvChartData({ delimiter: 'comma', chartType: 'histogram', xColumn: 'value', text: 'value\n0.000000000000001\n0.000000000000002\n0.000000000000003' });
assert.equal(closeHistogram.points.reduce((sum, point) => sum + point.value, 0), 3);
assert.ok(closeHistogram.points.every((point) => !point.name.includes('Infinity')));
const distinctLargeHistogram = buildCsvChartData({ delimiter: 'comma', chartType: 'histogram', xColumn: 'value', text: 'value\n100000000\n100000001\n100000002' });
assert.deepEqual(distinctLargeHistogram.points.map((point) => point.name), ['100000000–100000001', '100000001–100000002']);
assert.equal(distinctLargeHistogram.points.reduce((sum, point) => sum + point.value, 0), 3);
const indistinguishableLargeHistogram = `value\n${Array.from({ length: 359 }, () => '900000000000000').join('\n')}\n900000000000001\n900000000000001`;
assert.throws(() => buildCsvChartData({ delimiter: 'comma', chartType: 'histogram', xColumn: 'value', text: indistinguishableLargeHistogram }), /boundaries|حدود/);

// Pie charts reject negative values and non-positive/non-finite totals.
for (const text of ['name,count\nA,-1\nB,2', 'name,count\nA,0\nB,0', 'name,count\nA,9007199254740991\nB,9007199254740991']) {
  assert.throws(() => buildCsvChartData({ delimiter: 'comma', chartType: 'pie', xColumn: 'name', yColumn: 'count', text }), /Pie chart|No plottable/);
}
const repeatedPie = buildCsvChartData({ delimiter: 'comma', chartType: 'pie', xColumn: 'name', yColumn: 'count', text: 'name,count\nA,1\nA,2' });
assert.equal(repeatedPie.points.length, 2); // repeated categories are intentionally not merged
console.log('csv-chart: all assertions passed');
