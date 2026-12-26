import assert from 'node:assert/strict';
import test from 'node:test';
import { compositeLuminance, halftoneDotRadius, IMAGE_HALFTONE_LIMITS, validateHalftoneSource } from '../client/src/lib/image-halftone';

test('dot radius scales with image darkness and stays inside each cell', () => {
  assert.equal(halftoneDotRadius(255, 10, 14), 0);
  assert.equal(halftoneDotRadius(0, 10, 14), 5);
  assert.equal(halftoneDotRadius(191.25, 10, 10), 2.5);
  assert.throws(() => halftoneDotRadius(0, 0, 10), /invalid/);
});

test('transparent source pixels composite against the selected paper color', () => {
  const white = [255, 255, 255] as const;
  assert.ok(Math.abs(compositeLuminance(0, 0, 0, 0, white) - 255) < 1e-9);
  assert.equal(compositeLuminance(0, 0, 0, 255, white), 0);
  assert.ok(Math.abs(compositeLuminance(0, 0, 0, 128, white) - 127) < 1e-9);
});

test('enforces a bounded source size, file size and dot-spacing range', () => {
  assert.doesNotThrow(() => validateHalftoneSource(1600, 900, 1_000_000, 10));
  assert.throws(() => validateHalftoneSource(4000, 3000, 100, 10), /8 megapixels/);
  assert.throws(() => validateHalftoneSource(20_001, 10, 100, 10), /20,000 px/);
  assert.throws(() => validateHalftoneSource(10, 10, 0, 10), /64 MiB/);
  assert.throws(() => validateHalftoneSource(10, 10, 100, IMAGE_HALFTONE_LIMITS.minCellSize - 1), /Dot spacing/);
});
