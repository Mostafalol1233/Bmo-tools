import assert from 'node:assert/strict';
import test from 'node:test';
import { calculateHeicPdfPageSize, HEIC_PDF_LIMITS } from '../client/src/lib/heic-pdf';

test('converts decoded pixels to physical PDF points at the selected DPI', () => {
  const page = calculateHeicPdfPageSize(4032, 3024, 300);
  assert.equal(page.widthPoints, 4032 * 72 / 300);
  assert.equal(page.heightPoints, 3024 * 72 / 300);
  assert.equal(page.widthPoints / page.heightPoints, 4 / 3);
});

test('rejects unsupported resolution, decoded dimensions and oversized PDF pages', () => {
  assert.throws(() => calculateHeicPdfPageSize(4032, 3024, 71), /72 to 600 DPI/);
  assert.throws(() => calculateHeicPdfPageSize(4032, 3024, 601), /72 to 600 DPI/);
  assert.throws(() => calculateHeicPdfPageSize(7000, 6000, 300), /40 megapixels/);
  assert.throws(() => calculateHeicPdfPageSize(20_001, 100, 300), /20,000 px/);
  assert.throws(() => calculateHeicPdfPageSize(15_000, 100, 72), /200-inch/);
  assert.ok(HEIC_PDF_LIMITS.maxOutputBytes === 64 * 1024 * 1024);
});
