import assert from 'node:assert/strict';
import test from 'node:test';
import { calculateAsciiRowCount, IMAGE_ASCII_LIMITS, renderAsciiArt } from '../client/src/lib/image-ascii';

const rgba = (...values: number[]) => new Uint8ClampedArray(values);

test('renders luminance into a deterministic classic character ramp', () => {
  const pixels = rgba(
    ...Array.from({ length: 19 }, () => [0, 0, 0, 255]).flat(),
    255, 255, 255, 255,
  );
  assert.equal(renderAsciiArt(pixels, 20, 1), ' '.repeat(19) + '@');
});

test('inversion flips brightness and transparent pixels composite as white', () => {
  const pixels = rgba(
    ...Array.from({ length: 19 }, () => [0, 0, 0, 255]).flat(),
    0, 0, 0, 0,
  );
  assert.equal(renderAsciiArt(pixels, 20, 1, 'dots', true), '@'.repeat(19) + ' ');
  assert.equal(renderAsciiArt(pixels, 20, 1, 'dots'), ' '.repeat(19) + '@');
});

test('preserves row ordering and supports the block ramp', () => {
  const pixels = rgba(
    ...Array.from({ length: 20 }, () => [0, 0, 0, 255]).flat(),
    ...Array.from({ length: 20 }, () => [255, 255, 255, 255]).flat(),
  );
  const art = renderAsciiArt(pixels, 20, 2, 'blocks');
  assert.equal(art.split('\n').length, 2);
  assert.equal(art.split('\n')[0], ' '.repeat(20));
  assert.equal(art.split('\n')[1], '█'.repeat(20));
});

test('calculates a character-cell-corrected aspect ratio and enforces row limits', () => {
  assert.equal(calculateAsciiRowCount(100, 200, 100), 110);
  assert.equal(calculateAsciiRowCount(100, 1, 20), 1);
  assert.throws(() => calculateAsciiRowCount(10, 20_000, 240), /text rows/);
  assert.throws(() => calculateAsciiRowCount(100, 50, 19), /Output width/);
  assert.throws(() => calculateAsciiRowCount(100, 50, IMAGE_ASCII_LIMITS.maxColumns + 1), /Output width/);
});

test('rejects unsupported ramps and malformed pixel buffers', () => {
  assert.throws(() => renderAsciiArt(rgba(1, 2, 3, 255), 20, 1), /does not match/);
  assert.throws(() => renderAsciiArt(rgba(...new Array(20 * 4).fill(255)), 20, 1, 'unknown'), /character set/);
});
