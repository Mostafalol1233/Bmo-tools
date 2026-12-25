import assert from 'node:assert/strict';
import { batchOutputName, parseBatchOptions } from '../client/src/lib/second-tools/image-batch';

const defaults = parseBatchOptions({});
assert.deepEqual(defaults, {
  format: 'jpg', mimeType: 'image/jpeg', extension: 'jpg', quality: 90, maxWidth: 1600, maxHeight: 1600,
});

const transparent = parseBatchOptions({ format: 'webp', quality: '73.6', maxWidth: '1200.8', maxHeight: '800' });
assert.equal(transparent.format, 'webp');
assert.equal(transparent.mimeType, 'image/webp');
assert.equal(transparent.quality, 74);
assert.equal(transparent.maxWidth, 1201);
assert.equal(transparent.maxHeight, 800);

const bounded = parseBatchOptions({ format: 'png', quality: '1', maxWidth: '999999', maxHeight: '-20' });
assert.equal(bounded.quality, 10);
assert.equal(bounded.maxWidth, 10000);
assert.equal(bounded.maxHeight, 1);

assert.throws(() => parseBatchOptions({ format: 'gif' }), /JPG, PNG, or WebP/);
assert.throws(() => parseBatchOptions({ quality: 'not-a-number' }), /valid numbers/);

const used = new Set<string>();
assert.equal(batchOutputName('holiday', 'png', used), 'holiday-resized.png');
assert.equal(batchOutputName('holiday', 'png', used), 'holiday-resized-2.png');
assert.equal(batchOutputName('holiday', 'jpg', used), 'holiday-resized.jpg');
assert.equal(batchOutputName('holiday', 'jpg', used), 'holiday-resized-2.jpg');
assert.equal(batchOutputName('holiday', 'png', new Set(['holiday-resized.png'])), 'holiday-resized-2.png');

console.log('image-batch-regression: passed');
