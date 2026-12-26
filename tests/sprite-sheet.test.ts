import assert from 'node:assert/strict';
import test from 'node:test';
import { calculateSpriteSheetLayout, SPRITE_SHEET_LIMITS } from '../client/src/lib/sprite-sheet';

test('lays out images in row-major order with fixed cells and spacing', () => {
  const layout = calculateSpriteSheetLayout(5, 32, 16, 2, 4);
  assert.equal(layout.columns, 2);
  assert.equal(layout.rows, 3);
  assert.equal(layout.width, 68);
  assert.equal(layout.height, 56);
  assert.deepEqual(layout.slots, [
    { index: 0, x: 0, y: 0 }, { index: 1, x: 36, y: 0 },
    { index: 2, x: 0, y: 20 }, { index: 3, x: 36, y: 20 },
    { index: 4, x: 0, y: 40 },
  ]);
});

test('uses no more columns than selected images and supports the maximum image count', () => {
  const small = calculateSpriteSheetLayout(2, 128, 64, 8, 0);
  assert.equal(small.columns, 2);
  assert.equal(small.width, 256);
  const largest = calculateSpriteSheetLayout(SPRITE_SHEET_LIMITS.maxImages, 64, 64, 10, 2);
  assert.equal(largest.rows, 5);
  assert.equal(largest.slots.length, 50);
});

test('rejects invalid counts, cell sizes, columns, spacing and oversized canvases', () => {
  assert.throws(() => calculateSpriteSheetLayout(1, 64, 64, 1), /between 2 and 50/);
  assert.throws(() => calculateSpriteSheetLayout(51, 64, 64, 8), /between 2 and 50/);
  assert.throws(() => calculateSpriteSheetLayout(2, 15, 64, 1), /Cell width/);
  assert.throws(() => calculateSpriteSheetLayout(2, 64, 64, 17), /Columns/);
  assert.throws(() => calculateSpriteSheetLayout(2, 64, 64, 2, 33), /Spacing/);
  assert.throws(() => calculateSpriteSheetLayout(50, 512, 512, 1), /canvas limit/);
});
