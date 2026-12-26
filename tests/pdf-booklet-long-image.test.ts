import assert from 'node:assert/strict';
import { PDFDocument } from 'pdf-lib';
import { createPdfBooklet, getBookletImposition, planPdfLongImage } from '../client/src/lib/second-tools/pdf';

assert.deepEqual(getBookletImposition(1), [[null, 0], [null, null]]);
assert.deepEqual(getBookletImposition(4), [[3, 0], [1, 2]]);
assert.deepEqual(getBookletImposition(5), [[null, 0], [1, null], [null, 2], [3, 4]]);
assert.deepEqual(getBookletImposition(8), [[7, 0], [1, 6], [5, 2], [3, 4]]);
assert.throws(() => getBookletImposition(0), /between 1 and 1000/);
assert.throws(() => getBookletImposition(1001), /between 1 and 1000/);

const plan = planPdfLongImage([{ width: 200, height: 300 }, { width: 300, height: 150 }], 600);
assert.equal(plan.width, 600);
assert.equal(plan.height, 1200);
assert.deepEqual(plan.pages.map((page) => [page.y, page.height]), [[0, 900], [900, 300]]);
assert.equal(plan.pixels, 720_000);
assert.throws(() => planPdfLongImage([{ width: 1, height: 1 }], 100), /320 to 2400/);
assert.throws(() => planPdfLongImage(Array.from({ length: 31 }, () => ({ width: 1, height: 1 })), 320), /1 to 30/);
assert.throws(() => planPdfLongImage([{ width: 100, height: 100_000 }], 1000), /32,767 px height/);
assert.throws(() => planPdfLongImage([{ width: 100, height: 4000 }], 2400), /30-megapixel/);

const source = await PDFDocument.create();
for (let index = 0; index < 5; index += 1) {
  const page = source.addPage([240, 320]);
  if (index !== 2) page.drawRectangle({ x: 20, y: 20, width: 30, height: 30 });
}
const sourceBytes = await source.save({ useObjectStreams: false });
const bookletBytes = await createPdfBooklet(sourceBytes, { paper: 'a4', gap: 12 });
const booklet = await PDFDocument.load(bookletBytes);
assert.equal(booklet.getPageCount(), 4, 'five source pages are padded and imposed as four printed sides');
assert.deepEqual([booklet.getPage(0).getWidth(), booklet.getPage(0).getHeight()], [841.89, 595.28]);
await assert.rejects(() => createPdfBooklet(sourceBytes, { paper: 'a4', gap: 73 }), /Gap must be between 0 and 72/);
await assert.rejects(() => createPdfBooklet(sourceBytes, { paper: 'legal' as 'a4', gap: 0 }), /Choose A4 or Letter/);

console.log('pdf booklet/long-image: passed (imposition, page plans, generated PDF dimensions, and limits)');
