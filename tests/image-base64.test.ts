import assert from 'node:assert/strict';
import test from 'node:test';
import { Buffer } from 'node:buffer';
import { encodeBase64, formatImageBase64, IMAGE_BASE64_LIMITS } from '../client/src/lib/image-base64';

test('encodes binary bytes as Base64 and emits the selected image format', () => {
  const bytes = new TextEncoder().encode('BMO');
  assert.equal(encodeBase64(bytes), 'Qk1P');
  assert.equal(formatImageBase64(bytes, 'image/png', 'data-url'), 'data:image/png;base64,Qk1P');
  assert.match(formatImageBase64(bytes, 'image/png', 'html-img'), /<img alt="" src="data:image\/png;base64,Qk1P">/);
  assert.equal(formatImageBase64(bytes, 'not-a-mime" onload="x', 'data-url'), 'data:application/octet-stream;base64,Qk1P');
});

test('preserves Base64 padding across chunk boundaries', () => {
  const bytes = Uint8Array.from({ length: IMAGE_BASE64_LIMITS.bytesPerChunk + 7 }, (_, index) => index % 251);
  assert.equal(encodeBase64(bytes), Buffer.from(bytes).toString('base64'));
});

test('rejects empty or oversized input and an unknown output mode', () => {
  assert.throws(() => encodeBase64(new Uint8Array()), /non-empty image/);
  assert.throws(() => encodeBase64(new Uint8Array(IMAGE_BASE64_LIMITS.maxInputBytes + 1)), /8 MiB/);
  assert.throws(() => formatImageBase64(new Uint8Array([1]), 'image/png', 'unexpected' as never), /Choose Base64/);
});
