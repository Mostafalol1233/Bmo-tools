import assert from 'node:assert/strict';
import {
  MAX_RECORDING_BYTES, MAX_RECORDING_MS, classifyMediaError, formatWebcamDuration,
  revokeObjectUrl, selectWebmMimeType, stopMediaStreamTracks,
} from '../client/src/components/webcam-recorder-tool';

assert.equal(selectWebmMimeType({ isTypeSupported: (type) => type === 'video/webm' }), 'video/webm');
assert.equal(selectWebmMimeType({ isTypeSupported: () => false }), undefined);
assert.equal(MAX_RECORDING_MS, 60_000);
assert.equal(MAX_RECORDING_BYTES, 100 * 1024 * 1024);
assert.equal(formatWebcamDuration(-1), '00:00');
assert.equal(formatWebcamDuration(61_234), '01:01');
assert.match(classifyMediaError(new DOMException('denied', 'NotAllowedError'), 'en'), /permission/i);
assert.match(classifyMediaError(new DOMException('missing', 'NotFoundError'), 'ar'), /كاميرا/);
let stopped = 0;
stopMediaStreamTracks({ getTracks: () => [{ stop: () => stopped++ }, { stop: () => stopped++ }] } as unknown as MediaStream);
assert.equal(stopped, 2);
const originalRevoke = URL.revokeObjectURL;
let revoked = '';
URL.revokeObjectURL = (url) => { revoked = url; };
try {
  revokeObjectUrl('blob:test');
  revokeObjectUrl('');
  assert.equal(revoked, 'blob:test');
} finally { URL.revokeObjectURL = originalRevoke; }
console.log('webcam recorder helper checks passed');
