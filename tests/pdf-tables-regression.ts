import assert from 'node:assert/strict';
import { buildPdfTableDetail, normalizePdfTableOptions, smokePdfTableRows, pdfTableWarning, safeCsvRows } from '../client/src/lib/next-tools/pdf-tables';

const defaults = normalizePdfTableOptions({});
assert.deepEqual(defaults, { maxPages: 50, rowTolerance: 3.5, columnTolerance: 14, outputMode: 'single' });

const clamped = normalizePdfTableOptions({ maxPages: '999', rowTolerance: '-4', columnTolerance: '999', outputMode: 'per-page' });
assert.deepEqual(clamped, { maxPages: 100, rowTolerance: 0.5, columnTolerance: 50, outputMode: 'per-page' });

const grouped = smokePdfTableRows([
  { text: '2026-01-01', x: 10, y: 100 },
  { text: '10.00', x: 100, y: 100.8 },
  { text: '2026-01-02', x: 10, y: 90 },
  { text: '20.00', x: 100, y: 90.8 },
]);
assert.deepEqual(grouped, [['2026-01-01', '10.00'], ['2026-01-02', '20.00']], 'nearby baselines should form rows and recurring starts should form columns');

const splitRows = smokePdfTableRows([
  { text: 'A', x: 10, y: 100 },
  { text: 'B', x: 40, y: 96 },
], 1);
assert.equal(splitRows.length, 2, 'a stricter row tolerance should preserve separate baselines');

const detail = buildPdfTableDetail(
  { totalPages: 12, processedPages: 10, skippedPages: 2, textItemsSeen: 25_000, textItemsSkipped: 5, emptyTextPages: 1 },
  20,
  4,
  clamped,
);
assert.match(detail, /WARNING: 2 page\(s\) were not processed/);
assert.match(detail, /WARNING: 5 text item\(s\)/);
assert.match(detail, /تحذير: لم تتم معالجة 2 صفحة/);
assert.match(detail, /لا تُرفع بيانات PDF/);

assert.match(pdfTableWarning({ totalPages: 12, processedPages: 10, skippedPages: 2, textItemsSeen: 25, textItemsSkipped: 0, emptyTextPages: 0 }), /output may be incomplete/);
assert.equal(pdfTableWarning({ totalPages: 1, processedPages: 1, skippedPages: 0, textItemsSeen: 2, textItemsSkipped: 0, emptyTextPages: 0 }), '');
assert.deepEqual(safeCsvRows([['-12.50', '-1+2', ' =1+2', '+cmd', '@cmd', 'ordinary']]), [['-12.50', "'-1+2", "' =1+2", "'+cmd", "'@cmd", 'ordinary']]);
console.log('PDF table extraction regression checks passed');
