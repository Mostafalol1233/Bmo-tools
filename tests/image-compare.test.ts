import assert from 'node:assert/strict';
import {
  compareRgbaImages,
  DEFAULT_MAX_PIXELS,
  type RgbaImage,
} from '../client/src/lib/image-compare';

const image = (width: number, height: number, data: number[]): RgbaImage => ({
  width,
  height,
  data: Uint8Array.from(data),
});

{
  const result = compareRgbaImages(
    image(2, 1, [10, 20, 30, 255, 1, 2, 3, 4]),
    image(2, 1, [10, 20, 30, 255, 1, 2, 3, 4]),
  );
  assert.equal(result.differentPixels, 0);
  assert.equal(result.differenceRatio, 0);
  assert.equal(result.averageDifference, 0);
  assert.deepEqual([...result.mask], [0, 0, 0, 0, 0, 0, 0, 0]);
}

{
  const result = compareRgbaImages(
    image(2, 1, [0, 0, 0, 255, 10, 20, 30, 100]),
    image(2, 1, [8, 0, 0, 254, 10, 20, 30, 110]),
  );
  assert.equal(result.differentPixels, 2, 'colour and alpha changes both count');
  assert.equal(result.differenceRatio, 1);
  assert.equal(result.averageDifference, (8 + 1 + 10) / 8);
  assert.deepEqual([...result.mask], [255, 0, 0, 255, 255, 0, 0, 255]);
}

{
  const result = compareRgbaImages(
    image(1, 1, [255, 0, 0, 0]),
    image(1, 1, [0, 0, 0, 0]),
    { threshold: 255 },
  );
  assert.equal(result.differentPixels, 0, '255 is the inclusive equality boundary');
  assert.equal(result.averageDifference, 255 / 4);
  assert.deepEqual([...result.mask], [0, 0, 0, 0]);

  const justOver = compareRgbaImages(
    image(1, 1, [255, 0, 0, 0]),
    image(1, 1, [0, 0, 0, 0]),
    { threshold: 254 },
  );
  assert.equal(justOver.differentPixels, 1);
}

{
  assert.throws(
    () => compareRgbaImages(image(1, 1, [0, 0, 0, 0]), image(2, 1, new Array(8).fill(0))),
    /identical width and height/,
  );
  assert.throws(
    () => compareRgbaImages(image(1, 1, [0, 0, 0, 0]), image(1, 1, [0, 0, 0, 0]), { threshold: 256 }),
    /threshold.*0 to 255/,
  );
  assert.throws(
    () => compareRgbaImages(image(1, 1, [0, 0, 0, 0]), image(1, 1, [0, 0, 0, 0]), { maxPixels: 0 }),
    /maxPixels must be a positive safe integer/,
  );
  assert.throws(
    () => compareRgbaImages(image(2, 1, new Array(8).fill(0)), image(2, 1, new Array(8).fill(0)), { maxOutputBytes: 7 }),
    /output mask exceeds/,
  );
  assert.throws(
    () => compareRgbaImages(
      { width: DEFAULT_MAX_PIXELS + 1, height: 1, data: new Uint8Array(0) },
      { width: DEFAULT_MAX_PIXELS + 1, height: 1, data: new Uint8Array(0) },
    ),
    /safety limit/,
  );
  assert.throws(
    () => compareRgbaImages(
      { width: 1, height: 1, data: new Uint8Array(3) },
      { width: 1, height: 1, data: new Uint8Array(3) },
    ),
    /exactly 4 RGBA bytes/,
  );
}

console.log('image-compare: passed (match, RGBA differences, threshold, and safety limits covered)');
