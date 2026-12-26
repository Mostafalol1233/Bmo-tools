import assert from 'node:assert/strict';
import { extractImagePalette, paletteToCss } from '../client/src/lib/image-palette';
import { normalizeRedactionRect, validateRedactionRects } from '../client/src/lib/image-redact';

const palette = extractImagePalette(4, 1, Uint8Array.from([
  255, 0, 0, 255, 250, 2, 1, 255, 0, 0, 255, 255, 0, 0, 0, 0,
]), 4);
assert.equal(palette[0].hex, '#fd0101', 'nearby reds are grouped into a representative bucket');
assert.equal(palette[0].pixels, 2);
assert.equal(palette.find((color) => color.hex === '#ffffff')?.pixels, 1, 'transparent pixels composite over white');
assert.equal(palette.find((color) => color.hex === '#0000ff')?.pixels, 1);
assert.match(paletteToCss(palette), /--palette-1: #fd0101/);
assert.throws(() => extractImagePalette(2, 2, new Uint8Array(12)), /RGBA data length/);
assert.throws(() => extractImagePalette(1, 1, new Uint8Array(4), 17), /1 and 16/);
assert.throws(() => extractImagePalette(1001, 1000, new Uint8Array(0)), /1,000,000/);

assert.deepEqual(normalizeRedactionRect({ x: 9, y: 8 }, { x: 2, y: 3 }, 10, 10), { x: 2, y: 3, width: 7, height: 5 });
assert.equal(normalizeRedactionRect({ x: 1, y: 1 }, { x: 1.5, y: 1.5 }, 10, 10), null);
assert.deepEqual(normalizeRedactionRect({ x: -4, y: 2 }, { x: 5, y: 8 }, 10, 10), { x: 0, y: 2, width: 5, height: 6 });
validateRedactionRects([{ x: 0, y: 0, width: 2, height: 2 }], 2, 2);
assert.throws(() => validateRedactionRects([{ x: 1, y: 1, width: 2, height: 2 }], 2, 2), /outside the image/);
assert.throws(() => validateRedactionRects([], 2, 2), /between 1 and 100/);

console.log('image-palette/redact: passed (quantization, transparency, export text, selection bounds, and validation)');
