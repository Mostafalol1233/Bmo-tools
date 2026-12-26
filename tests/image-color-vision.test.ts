import assert from 'node:assert/strict';
import { simulateColorVisionPixels, type ColorVisionSimulation } from '../client/src/lib/image-color-vision.ts';

const red = new Uint8ClampedArray([255, 0, 0, 255]);
assert.deepEqual([...simulateColorVisionPixels(red, 'protanopia')], [39, 29, 0, 255]);
assert.deepEqual([...simulateColorVisionPixels(red, 'deuteranopia')], [94, 71, 0, 255]);
assert.deepEqual([...simulateColorVisionPixels(red, 'tritanopia')], [255, 0, 1, 255]);

const mixed = new Uint8ClampedArray([120, 180, 40, 128, 0, 0, 0, 0]);
assert.deepEqual([...simulateColorVisionPixels(mixed, 'protanopia')], [200, 159, 33, 128, 0, 0, 0, 0]);
assert.equal(mixed[0], 120, 'the source array remains unchanged');
assert.throws(() => simulateColorVisionPixels(new Uint8ClampedArray(0), 'protanopia'), /RGBA/);
assert.throws(() => simulateColorVisionPixels(new Uint8ClampedArray([1, 2, 3]), 'protanopia'), /RGBA/);
assert.throws(() => simulateColorVisionPixels(red, 'invalid' as ColorVisionSimulation), /Choose/);

console.log('image-color-vision: all assertions passed');
