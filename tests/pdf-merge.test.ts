import assert from 'node:assert/strict';
import { PDFDocument } from 'pdf-lib';
import { runPdfTool } from '../client/src/lib/second-tools/pdf';

async function makePdf(sizes: Array<[number, number]>) {
  const document = await PDFDocument.create();
  for (const size of sizes) document.addPage(size);
  return document.save();
}

const asFile = (bytes: Uint8Array, name: string, type = 'application/pdf') =>
  Object.assign(new Blob([bytes], { type }), { name }) as File;
const first = asFile(await makePdf([[101, 201], [102, 202]]), 'first.pdf');
const second = asFile(await makePdf([[203, 303]]), 'second.pdf');
const progress: number[] = [];
const result = await runPdfTool({ op: 'pdfMerge' } as never, [first, second], {}, (value) => progress.push(value));

assert.ok(result);
assert.equal(result.files.length, 1);
assert.equal(result.files[0].name, 'merged.pdf');
assert.equal(result.files[0].type, 'application/pdf');
assert.match(result.summary, /2 PDFs in selected order \(3 pages\)/);
assert.match(result.detail ?? '', /signatures/);
const merged = await PDFDocument.load(await result.files[0].blob.arrayBuffer());
assert.deepEqual(merged.getPages().map((page) => [page.getWidth(), page.getHeight()]), [
  [101, 201],
  [102, 202],
  [203, 303],
]);
assert.deepEqual(progress, [45, 90, 100]);

await assert.rejects(() => runPdfTool({ op: 'pdfMerge' } as never, [first], {}), /between 2 and 50/);
await assert.rejects(() => runPdfTool({ op: 'pdfMerge' } as never, Array(51).fill(first), {}), /between 2 and 50/);
await assert.rejects(() => runPdfTool({ op: 'pdfMerge' } as never, [first, asFile(new Uint8Array([1, 2, 3]), 'notes.txt', 'text/plain')], {}), /Choose non-empty PDF files/);
await assert.rejects(() => runPdfTool({ op: 'pdfMerge' } as never, [first, asFile(new Uint8Array([1, 2, 3]), 'broken.pdf')], {}), /could not be opened/);

const oversized = { name: 'large.pdf', type: 'application/pdf', size: 64 * 1024 * 1024 + 1 } as File;
await assert.rejects(() => runPdfTool({ op: 'pdfMerge' } as never, [oversized, second], {}), /up to 64 MiB each/);
const atPerFileLimit = (name: string) => ({ name, type: 'application/pdf', size: 64 * 1024 * 1024 } as File);
await assert.rejects(() => runPdfTool({ op: 'pdfMerge' } as never, [atPerFileLimit('large-a.pdf'), atPerFileLimit('large-b.pdf'), atPerFileLimit('large-c.pdf')], {}), /Combined PDFs are limited to 128 MiB/);

console.log('PDF merge tests passed: order, page dimensions, output, progress, malformed inputs and limits.');
