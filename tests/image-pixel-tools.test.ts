import assert from 'node:assert/strict';
import { createAlphaMask, findVisibleImageBounds, replaceImageColor } from '../client/src/lib/image-pixel-tools';

const rgba = new Uint8Array([
  0, 0, 0, 0,   0, 0, 0, 0,   0, 0, 0, 0,
  0, 0, 0, 0,  10, 20, 30, 255,  20, 20, 20, 64,
  0, 0, 0, 0,   0, 0, 0, 0,   0, 0, 0, 0,
]);
assert.deepEqual(findVisibleImageBounds(rgba, 3, 3), { x: 1, y: 1, width: 2, height: 1, visiblePixels: 2 });
assert.deepEqual(findVisibleImageBounds(rgba, 3, 3, 100), { x: 1, y: 1, width: 1, height: 1, visiblePixels: 1 });
assert.equal(findVisibleImageBounds(new Uint8Array(16), 2, 2), null);
assert.throws(() => findVisibleImageBounds(rgba, 2, 2), /do not match/);
assert.deepEqual([...createAlphaMask(new Uint8Array([1, 2, 3, 0, 4, 5, 6, 128]))], [0, 0, 0, 255, 128, 128, 128, 255]);
const replaced = replaceImageColor(new Uint8Array([250, 10, 10, 255, 240, 20, 10, 128, 250, 10, 10, 0]), [255, 0, 0], [0, 0, 255], 27);
assert.equal(replaced.replacedPixels, 2);
assert.deepEqual([...replaced.data], [0, 0, 255, 255, 0, 0, 255, 128, 250, 10, 10, 0]);
assert.throws(() => replaceImageColor(new Uint8Array([0, 0, 0, 255]), [0, 0, 0], [1, 1, 1], 443), /0 to 442/);
console.log('image-pixel-tools: passed trim bounds, alpha masks, and color replacement tests');
