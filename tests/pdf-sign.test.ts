import assert from 'node:assert/strict';
import { PDFDocument, PDFName, PDFRawStream } from 'pdf-lib';
import {
  applyVisualSignature,
  loadPdfForSigning,
  MAX_PDF_BYTES,
  normalizePlacement,
  validateSignatureText,
} from '../client/src/lib/pdf-sign.ts';

const onePixelPng = Uint8Array.from(Buffer.from(
  'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNk+A8AAQUBAScY42YAAAAASUVORK5CYII=',
  'base64',
));

const source = await PDFDocument.create();
source.addPage([600, 800]);
source.addPage([400, 400]);
const sourceBytes = await source.save();

assert.equal(validateSignatureText('  Lina  '), 'Lina');
assert.throws(() => validateSignatureText(''), /Enter a signature/);
assert.throws(() => validateSignatureText('x'.repeat(121)), /maximum 120/);
assert.throws(() => normalizePlacement({ pageIndex: 2, xPercent: 0, yPercent: 0, widthPercent: 20 }, 2), /Page must be between/);
assert.throws(() => normalizePlacement({ pageIndex: 0, xPercent: 0, yPercent: 0, widthPercent: 5 }, 2), /Signature size must be between/);
await assert.rejects(() => loadPdfForSigning(new Uint8Array(MAX_PDF_BYTES + 1)), /25 MB/);
assert.rejects(() => loadPdfForSigning(new Uint8Array([1, 2, 3])), /invalid or password-protected/);

const outputBytes = await applyVisualSignature(sourceBytes, { bytes: onePixelPng, width: 1, height: 1 }, {
  signature: 'Lina',
  pageIndex: 1,
  xPercent: 50,
  yPercent: 25,
  widthPercent: 20,
});
assert.ok(outputBytes.length > sourceBytes.length);
const output = await PDFDocument.load(outputBytes);
assert.equal(output.getPageCount(), 2);
const untouchedPage = output.getPage(0);
const signedPage = output.getPage(1);
const signedResources = signedPage.node.Resources();
const xObjectName = PDFName.of('XObject');
const xObjects = signedResources?.get(xObjectName);
assert.ok(xObjects, 'signed page should have an XObject resources dictionary');
assert.ok(xObjects instanceof PDFRawStream === false);
assert.equal(untouchedPage.node.Resources()?.get(xObjectName), undefined);

console.log('pdf-sign: all assertions passed');
