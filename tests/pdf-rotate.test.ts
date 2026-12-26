import assert from 'node:assert/strict';
import { PDFDocument, degrees } from 'pdf-lib';
import { PDF_ROTATE_LIMITS, rotatePdfPages } from '../client/src/lib/pdf-rotate';

async function fixture(): Promise<Uint8Array> {
  const pdf = await PDFDocument.create();
  pdf.addPage([300, 400]);
  const rotated = pdf.addPage([400, 300]);
  rotated.setRotation(degrees(90));
  pdf.addPage([500, 500]);
  return pdf.save();
}

async function load(bytes: Uint8Array) {
  return PDFDocument.load(bytes);
}

const source = await fixture();
const selected = await rotatePdfPages(source, [1, 3], 90);
const selectedDoc = await load(selected);
assert.equal(selectedDoc.getPages()[0].getRotation().angle, 90);
assert.equal(selectedDoc.getPages()[1].getRotation().angle, 90, 'unselected page keeps its existing rotation');
assert.equal(selectedDoc.getPages()[2].getRotation().angle, 90);
assert.deepEqual(selectedDoc.getPages().map((page) => page.getSize()), [
  { width: 300, height: 400 },
  { width: 400, height: 300 },
  { width: 500, height: 500 },
]);

const cumulative = await rotatePdfPages(source, [2], 270);
assert.equal((await load(cumulative)).getPages()[1].getRotation().angle, 0, 'rotation composes with an existing page rotation');

const all = await rotatePdfPages(source, undefined, 180);
assert.deepEqual((await load(all)).getPages().map((page) => page.getRotation().angle), [180, 270, 180]);

const ranged = await rotatePdfPages(source, '1,3-end', 270);
assert.deepEqual((await load(ranged)).getPages().map((page) => page.getRotation().angle), [270, 90, 270]);
await assert.rejects(() => rotatePdfPages(source, '1,1', 90), /more than once/);
await assert.rejects(() => rotatePdfPages(source, '9', 90), /between 1 and 3/);
await assert.rejects(() => rotatePdfPages(source, '1'.repeat(100_001), 90), /too long/);

await assert.rejects(() => rotatePdfPages(source, [], 90), /at least one page/);
await assert.rejects(() => rotatePdfPages(source, [0], 90), /between 1 and 3/);
await assert.rejects(() => rotatePdfPages(source, [1, 1], 90), /duplicates/);
await assert.rejects(() => rotatePdfPages(source, [1], 45), /90, 180, or 270/);
await assert.rejects(() => rotatePdfPages(new Uint8Array(), [1], 90), /non-empty/);
assert.equal(PDF_ROTATE_LIMITS.maxPages, 10_000);

console.log('pdf-rotate tests passed');
