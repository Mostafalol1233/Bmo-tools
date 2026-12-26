import assert from 'node:assert/strict';
import { degrees, PDFDocument } from 'pdf-lib';
import { interleavePdfPages } from '../client/src/lib/pdf-interleave';
import { runPdfTool } from '../client/src/lib/second-tools/pdf';

async function makePdf(widths: number[], rotated = false) {
  const doc = await PDFDocument.create();
  for (const width of widths) {
    const page = doc.addPage([width, 200]);
    if (rotated && width === widths[0]) page.setRotation(degrees(90));
  }
  return doc.save();
}
async function properties(bytes: Uint8Array) {
  const output = await PDFDocument.load(bytes);
  return output.getPages().map((page) => [page.getWidth(), page.getRotation().angle]);
}
const fronts = await makePdf([101, 103, 105], true);
const backs = await makePdf([102, 104]);
const reverseBacks = await makePdf([104, 102]);
assert.deepEqual(await properties(await interleavePdfPages(fronts, backs, 'forward')), [[101, 90], [102, 0], [103, 0], [104, 0], [105, 0]]);
assert.deepEqual(await properties(await interleavePdfPages(fronts, reverseBacks, 'reverse')), [[101, 90], [102, 0], [103, 0], [104, 0], [105, 0]]);
const sameCountFronts = await makePdf([101, 103]);
assert.deepEqual(await properties(await interleavePdfPages(sameCountFronts, backs, 'forward')), [[101, 0], [102, 0], [103, 0], [104, 0]]);

await assert.rejects(() => interleavePdfPages(new Uint8Array(), backs, 'forward'), /empty/);
await assert.rejects(() => interleavePdfPages(fronts, new Uint8Array([1, 2, 3]), 'forward'), /could not be opened/);
await assert.rejects(() => interleavePdfPages(fronts, backs, 'wrong' as 'forward'), /valid back-page order/);
await assert.rejects(() => interleavePdfPages(fronts, backs, 'forward', { maxInputBytesPerFile: 1 }), /size limit/);
await assert.rejects(() => interleavePdfPages(fronts, backs, 'forward', { maxTotalPages: 4 }), /page count/);
await assert.rejects(() => interleavePdfPages(fronts, backs, 'forward', { maxOutputBytes: 1 }), /Output PDF/);
const tooManyBacks = await makePdf([102, 104, 106]);
await assert.rejects(() => interleavePdfPages(sameCountFronts, tooManyBacks, 'forward'), /Front pages must equal/);
const tooManyFronts = await makePdf([101, 103, 105, 107]);
await assert.rejects(() => interleavePdfPages(tooManyFronts, backs, 'forward'), /Front pages must equal/);
const asFile = (bytes: Uint8Array, name: string) => Object.assign(new Blob([bytes], { type: 'application/pdf' }), { name }) as File;
const frontFile = asFile(fronts, 'front.pdf');
const backFile = asFile(reverseBacks, 'back.pdf');
const operation = await runPdfTool({ op: 'pdfInterleaveScans' } as never, [frontFile, backFile], { backOrder: 'reverse' });
assert.equal(operation?.files[0].name, 'front-interleaved.pdf');
assert.deepEqual(await properties(new Uint8Array(await operation!.files[0].blob.arrayBuffer())), [[101, 90], [102, 0], [103, 0], [104, 0], [105, 0]]);
await assert.rejects(() => runPdfTool({ op: 'pdfInterleaveScans' } as never, [frontFile, backFile, backFile], {}), /exactly one front-side/);
await assert.rejects(() => runPdfTool({ op: 'pdfInterleaveScans' } as never, [frontFile, backFile], { backOrder: 'invalid' }), /valid back-page order/);
const oversized = { name: 'oversized.pdf', size: 64 * 1024 * 1024 + 1, arrayBuffer: () => { throw new Error('input must not be read'); } } as unknown as File;
await assert.rejects(() => runPdfTool({ op: 'pdfInterleaveScans' } as never, [oversized, backFile], {}), /at most 64 MiB/);
console.log('PDF interleave tests passed: ordering, orientation, unequal pages, invalid inputs and limits.');
