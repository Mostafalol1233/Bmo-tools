import assert from 'node:assert/strict';
import { computeRgbaHistogram } from '../client/src/lib/image-histogram';

const histogram = computeRgbaHistogram(new Uint8Array([
  255, 0, 0, 255,
  0, 255, 0, 255,
  0, 0, 255, 0,
  0, 0, 255, 128,
]));
assert.equal(histogram.totalPixels, 4);
assert.equal(histogram.analyzedPixels, 3);
assert.equal(histogram.transparentPixels, 1);
assert.equal(histogram.bins.red[255], 1);
assert.equal(histogram.bins.green[255], 1);
assert.equal(histogram.bins.red[127], 1, 'half-transparent blue should be composited over white');
assert.equal(histogram.bins.green[127], 1);
assert.equal(histogram.bins.blue[255], 1);
assert.equal(histogram.stats.red.min, 0);
assert.equal(histogram.stats.red.max, 255);
assert.equal(histogram.stats.red.p50, 127);
assert.ok(Math.abs((histogram.stats.red.mean ?? 0) - 127.3333333333) < 0.001);
assert.throws(() => computeRgbaHistogram(new Uint8Array([1, 2, 3])), /complete four-byte pixels/);
assert.throws(() => computeRgbaHistogram([256, 0, 0, 255]), /finite bytes/);
assert.equal(computeRgbaHistogram(new Uint8Array([1, 2, 3, 0])).stats.luminance.mean, null);
console.log('image-histogram: passed RGB/luminance bins, alpha compositing, and validation tests');
