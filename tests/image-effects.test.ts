import assert from 'node:assert/strict';
import {
  applyDuotone,
  applyEdgeDetection,
  applyEmboss,
  applyFilmGrain,
  applyGammaCorrection,
  applyPencilSketch,
  applyPhotoFilter,
  applyPosterize,
  applySolarize,
  applyThreshold,
  applyVignette,
  shiftImageHue,
} from '../client/src/lib/image-effects';

const threshold = new Uint8ClampedArray([0, 0, 0, 255, 128, 128, 128, 64, 255, 255, 255, 0]);
applyThreshold(threshold, 3, 1, 128);
assert.deepEqual([...threshold], [0, 0, 0, 255, 255, 255, 255, 64, 255, 255, 255, 0]);

const duo = new Uint8ClampedArray([0, 0, 0, 255, 255, 255, 255, 128, 128, 128, 128, 77]);
applyDuotone(duo, 3, 1, '#0000ff', '#ffff00');
assert.deepEqual([...duo.slice(0, 4)], [0, 0, 255, 255]);
assert.deepEqual([...duo.slice(4, 8)], [255, 255, 0, 128]);
assert.deepEqual([...duo.slice(8, 12)], [128, 128, 127, 77]);

const hue = new Uint8ClampedArray([255, 0, 0, 123, 120, 120, 120, 255]);
shiftImageHue(hue, 2, 1, 120);
assert.deepEqual([...hue], [0, 255, 0, 123, 120, 120, 120, 255], 'hue rotation maps red toward green and preserves neutral gray and alpha');

const vignette = new Uint8ClampedArray(Array.from({ length: 3 * 3 }, () => [200, 160, 120, 91]).flat());
applyVignette(vignette, 3, 3, 1);
assert.deepEqual([...vignette.slice((1 * 3 + 1) * 4, (1 * 3 + 1) * 4 + 4)], [200, 160, 120, 91]);
assert.ok(vignette[0] < vignette[(1 * 3 + 1) * 4], 'vignette darkens corners more than the center');
assert.equal(vignette[3], 91, 'vignette preserves alpha');

const posterized = new Uint8ClampedArray([0, 80, 255, 77]);
applyPosterize(posterized, 1, 1, 4);
assert.deepEqual([...posterized], [0, 85, 255, 77]);
const solarized = new Uint8ClampedArray([20, 100, 200, 61]);
applySolarize(solarized, 1, 1, 128);
assert.deepEqual([...solarized], [20, 100, 55, 61]);
const embossed = new Uint8ClampedArray(Array.from({ length: 3 * 3 }, () => [100, 100, 100, 33]).flat());
applyEmboss(embossed, 3, 3);
assert.deepEqual([...embossed.slice(0, 4)], [128, 128, 128, 33]);
const edges = new Uint8ClampedArray(Array.from([0, 127, 255], (value) => Array.from({ length: 3 }, () => [value, value, value, 88])).flat(2));
applyEdgeDetection(edges, 3, 3, 0);
assert.ok(edges[(1 * 3 + 1) * 4] > 100, 'edge detector finds a strong vertical luminance gradient');
assert.equal(edges[3], 88, 'edge detector preserves alpha');
const grain = new Uint8ClampedArray([128, 128, 128, 45]);
applyFilmGrain(grain, 1, 1, 30);
assert.equal(grain[3], 45, 'film grain preserves alpha');
assert.notDeepEqual([...grain.slice(0, 3)], [128, 128, 128]);
const warm = new Uint8ClampedArray([100, 100, 100, 99]);
applyPhotoFilter(warm, 1, 1, 'warm');
assert.deepEqual([...warm], [116, 106, 86, 99]);
const gamma = new Uint8ClampedArray([64, 128, 255, 72]);
applyGammaCorrection(gamma, 1, 1, 2);
assert.ok(gamma[0] > 64 && gamma[1] > 128 && gamma[2] === 255);
assert.equal(gamma[3], 72, 'gamma correction preserves alpha');
const sketch = new Uint8ClampedArray(Array.from([0, 127, 255], (value) => Array.from({ length: 3 }, () => [value, value, value, 66])).flat(2));
applyPencilSketch(sketch, 3, 3, 0);
assert.ok(sketch[(1 * 3 + 1) * 4] < 155, 'sketch creates dark outlines on a light grayscale canvas');
assert.equal(sketch[3], 66, 'pencil sketch preserves alpha');

assert.throws(() => applyThreshold(new Uint8ClampedArray(4), 1, 1, 256), /0 to 255/);
assert.throws(() => applyDuotone(new Uint8ClampedArray(4), 1, 1, 'red', '#ffffff'), /valid.*color/i);
assert.throws(() => shiftImageHue(new Uint8ClampedArray(4), 1, 1, 181), /−180 to 180/);
assert.throws(() => applyVignette(new Uint8ClampedArray(4), 1, 1, 1.1), /0 to 1/);
assert.throws(() => applyPosterize(new Uint8ClampedArray(4), 1, 1, 17), /2 to 16/);
assert.throws(() => applySolarize(new Uint8ClampedArray(4), 1, 1, 256), /0 to 255/);
assert.throws(() => applyEdgeDetection(new Uint8ClampedArray(4), 1, 1, -1), /0 to 255/);
assert.throws(() => applyFilmGrain(new Uint8ClampedArray(4), 1, 1, 101), /0 to 100/);
assert.throws(() => applyPhotoFilter(new Uint8ClampedArray(4), 1, 1, 'unsupported'), /supported.*preset/i);
assert.throws(() => applyGammaCorrection(new Uint8ClampedArray(4), 1, 1, 0), /0.1 to 4/);
assert.throws(() => applyThreshold(new Uint8ClampedArray(4), 2, 1, 100), /dimensions/);
assert.throws(() => applyVignette(new Uint8ClampedArray(8), 1, 1, 0.5), /dimensions/);

console.log('image-effects: threshold, duotone, hue, vignette, posterize, solarize, emboss, edges, grain, filters, gamma, sketch, alpha, and validation passed');
