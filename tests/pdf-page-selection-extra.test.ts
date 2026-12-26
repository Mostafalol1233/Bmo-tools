import assert from 'node:assert/strict';
import { PDFDocument } from 'pdf-lib';
import {
  extractEvenPdfPages,
  extractOddPdfPages,
  PdfPageSelectionError,
  reversePdfPages,
  selectPdfPages,
} from '../client/src/lib/pdf-page-selection-extra';

const source = await PDFDocument.create();
for (const [width, height] of [[101, 201], [202, 302], [303, 403], [404, 504], [505, 605]]) source.addPage([width, height]);
const sourceBytes = await source.save({ useObjectStreams: false });
const dimensions = (bytes: Uint8Array) => PDFDocument.load(bytes).then((pdf) => pdf.getPages().map((page) => [page.getWidth(), page.getHeight()]));

assert.deepEqual(await dimensions(await reversePdfPages(sourceBytes)), [[505, 605], [404, 504], [303, 403], [202, 302], [101, 201]]);
assert.deepEqual(await dimensions(await extractOddPdfPages(sourceBytes)), [[101, 201], [303, 403], [505, 605]]);
assert.deepEqual(await dimensions(await extractEvenPdfPages(sourceBytes)), [[202, 302], [404, 504]]);
assert.deepEqual(await dimensions(await selectPdfPages(sourceBytes, [4, 1, 1])), [[505, 605], [202, 302], [202, 302]]);

const errorCode = async (operation: () => Promise<unknown>, code: PdfPageSelectionError['code']) => {
  await assert.rejects(operation, (error: unknown) => error instanceof PdfPageSelectionError && error.code === code);
};
await errorCode(() => reversePdfPages(new Uint8Array()), 'invalid-input');
await errorCode(() => reversePdfPages(new Uint8Array([1, 2, 3])), 'invalid-pdf');
await errorCode(() => reversePdfPages(sourceBytes, { maxInputBytes: sourceBytes.byteLength - 1 }), 'input-too-large');
await errorCode(() => reversePdfPages(sourceBytes, { maxOutputBytes: 1 }), 'output-too-large');
await errorCode(() => reversePdfPages(sourceBytes, { maxPages: 4 }), 'too-many-pages');
await errorCode(() => selectPdfPages(sourceBytes, []), 'invalid-input');
await errorCode(() => selectPdfPages(sourceBytes, [5]), 'invalid-input');

const onePage = await PDFDocument.create();
onePage.addPage([10, 10]);
const onePageBytes = await onePage.save();
await errorCode(() => extractEvenPdfPages(onePageBytes), 'invalid-input');

console.log('PDF page selection extra tests passed: composite ordering, odd/even extraction, malformed input, and limits.');
