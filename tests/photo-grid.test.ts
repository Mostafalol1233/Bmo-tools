import assert from 'node:assert/strict';
import test from 'node:test';
import { calculatePhotoGridLayout, PHOTO_GRID_LIMITS } from '../client/src/lib/photo-grid';

const inch = 25.4;

test('2-inch square photos pack six on a borderless 4×6-inch sheet when spacing is reduced', () => {
  const layout = calculatePhotoGridLayout(2 * inch, 2 * inch, 4 * inch, 6 * inch, 6, 2);
  assert.equal(layout.gapMm, 0);
  assert.equal(layout.marginMm, 0);
  assert.equal(layout.columns, 2);
  assert.equal(layout.rowsPerPage, 3);
  assert.deepEqual(layout.copiesPerPage, [6]);
});

test('35×45 mm prints six copies on a 4×6 sheet with spacing', () => {
  const layout = calculatePhotoGridLayout(35, 45, 4 * inch, 6 * inch, 6, 2);
  assert.ok(layout.gapMm > 0);
  assert.equal(layout.copiesPerPage.length, 1);
  assert.equal(layout.copiesPerPage[0], 6);
});

test('larger 50×70 mm prints paginate at zero spacing while preserving selected physical dimensions', () => {
  const layout = calculatePhotoGridLayout(50, 70, 4 * inch, 6 * inch, 6, 2);
  assert.equal(layout.copiesPerPage.length, 2);
  assert.deepEqual(layout.copiesPerPage, [4, 2]);
  assert.equal(layout.photoWidthMm, 50);
  assert.equal(layout.photoHeightMm, 70);
});

test('exactly 50 copies fit within the 50-page cap when one copy fits per sheet', () => {
  const layout = calculatePhotoGridLayout(90, 140, 100, 150, 50, 2);
  assert.equal(layout.copiesPerPage.length, PHOTO_GRID_LIMITS.maxPages);
  assert.ok(layout.copiesPerPage.every((count) => count === 1));
});

test('invalid sizes, copy counts, spacing, and excessive page counts are rejected', () => {
  assert.throws(() => calculatePhotoGridLayout(0, 45, 100, 150, 1), /dimensions/);
  assert.throws(() => calculatePhotoGridLayout(35, 45, 100, 150, PHOTO_GRID_LIMITS.maxCopies + 1), /Copies/);
  assert.throws(() => calculatePhotoGridLayout(35, 45, 100, 150, 1, PHOTO_GRID_LIMITS.maxGapMm + 1), /Spacing/);
  assert.throws(() => calculatePhotoGridLayout(300, 300, 100, 150, 1), /larger than the chosen paper/);
  assert.throws(() => calculatePhotoGridLayout(90, 140, 100, 150, 51, 2), /limit is 50/);
});
