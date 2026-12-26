import assert from 'node:assert/strict';
import { detectFileSignature, formatBytePreview } from '../client/src/lib/next-tools/file-inspector';

assert.deepEqual(detectFileSignature(new Uint8Array([0x25, 0x50, 0x44, 0x46, 0x2d, 0x31, 0x2e, 0x37])), { format: 'PDF document', mime: 'application/pdf' });
assert.deepEqual(detectFileSignature(new Uint8Array([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a])), { format: 'PNG image', mime: 'image/png' });
assert.deepEqual(detectFileSignature(new Uint8Array([0x50, 0x4b, 0x03, 0x04])), { format: 'ZIP archive', mime: 'application/zip' });
assert.deepEqual(detectFileSignature(new TextEncoder().encode('RIFF0000WEBP')), { format: 'WebP image', mime: 'image/webp' });
assert.deepEqual(detectFileSignature(new TextEncoder().encode('????ftypisom')), { format: 'ISO Base Media container (MP4/MOV family)', mime: 'video/mp4' });
assert.equal(detectFileSignature(new TextEncoder().encode('ordinary text')), null);
assert.deepEqual(formatBytePreview(new Uint8Array([0x41, 0, 0x7e, 0xff])), { hex: '41 00 7E FF', ascii: 'A.~.' });
console.log('file-inspector: passed signature detection and bounded byte-preview tests');
