import assert from 'node:assert/strict';
import { calculateImageStitchLayout } from '../client/src/lib/image-stitch';

assert.deepEqual(calculateImageStitchLayout([{ width: 100, height: 50 }, { width: 80, height: 60 }], 'vertical', 10), {
  width: 100,
  height: 120,
  placements: [{ x: 0, y: 0, width: 100, height: 50 }, { x: 10, y: 60, width: 80, height: 60 }],
});
assert.deepEqual(calculateImageStitchLayout([{ width: 100, height: 50 }, { width: 80, height: 60 }], 'horizontal', 10), {
  width: 190,
  height: 60,
  placements: [{ x: 0, y: 5, width: 100, height: 50 }, { x: 110, y: 0, width: 80, height: 60 }],
});
assert.throws(() => calculateImageStitchLayout([{ width: 10, height: 10 }], 'vertical', 0), /between 2/);
assert.throws(() => calculateImageStitchLayout([{ width: 10, height: 10 }, { width: 10, height: 10 }], 'diagonal' as never, 0), /vertical or horizontal/);
assert.throws(() => calculateImageStitchLayout([{ width: 10, height: 10 }, { width: 10, height: 10 }], 'vertical', 201), /0 to 200/);
assert.throws(() => calculateImageStitchLayout([{ width: 20_001, height: 10 }, { width: 10, height: 10 }], 'vertical', 0), /20000/);
assert.throws(() => calculateImageStitchLayout(Array.from({ length: 2 }, () => ({ width: 5_000, height: 5_000 })), 'vertical', 0), /40 megapixels/);
console.log('image-stitch: layouts, natural dimensions, centering, and safety limits passed');
