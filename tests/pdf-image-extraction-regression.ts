import assert from 'node:assert/strict';
import { decodePdfJsImage, resolvePdfObject } from '../client/src/lib/second-tools/pdf';

const kinds = { GRAYSCALE_1BPP: 1, RGB_24BPP: 2, RGBA_32BPP: 3 };
const gray = decodePdfJsImage({ width: 3, height: 1, kind: 1, data: new Uint8Array([0b10100000]) }, kinds);
assert.deepEqual([...gray], [255,255,255,255, 0,0,0,255, 255,255,255,255], '1-bit grayscale must expand MSB-first to opaque RGBA');
const grayRows = decodePdfJsImage({ width: 3, height: 2, kind: 1, data: new Uint8Array([0b10100000, 0b01000000]) }, kinds);
assert.deepEqual([...grayRows], [255,255,255,255, 0,0,0,255, 255,255,255,255, 0,0,0,255, 255,255,255,255, 0,0,0,255], 'packed grayscale rows must advance independently');
const rgb = decodePdfJsImage({ width: 1, height: 1, kind: 2, data: new Uint8Array([12,34,56]) }, kinds);
assert.deepEqual([...rgb], [12,34,56,255], 'RGB PDF.js pixels must gain opaque alpha');
const rgba = decodePdfJsImage({ width: 1, height: 1, kind: 3, data: new Uint8Array([12,34,56,78]) }, kinds);
assert.deepEqual([...rgba], [12,34,56,78], 'RGBA PDF.js pixels must preserve transparency');
assert.throws(() => decodePdfJsImage({ width: 1, height: 1, kind: 9, data: new Uint8Array([1]) }, kinds), /unsupported/);
assert.throws(() => decodePdfJsImage({ width: 5000, height: 5000, kind: 3, data: new Uint8Array(1) }, kinds), /safety limit/);

const resolved = await resolvePdfObject({
  get(_id, callback) { setTimeout(() => callback({ width: 1, height: 1, kind: 2, data: new Uint8Array([1, 2, 3]) }), 0); },
}, 'img_p0_1', 100);
assert.deepEqual([...resolved.data!], [1, 2, 3], 'PDF.js image objects must be read through the asynchronous callback API');
await assert.rejects(() => resolvePdfObject({ get() { /* never resolves */ } }, 'missing', 5), /timed out/);
console.log('PDF embedded-image decoder regression passed: grayscale, RGB, RGBA, async object resolution, timeout, unsupported kind, and pixel limit.');
