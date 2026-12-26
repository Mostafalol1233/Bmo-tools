import assert from 'node:assert/strict';
import {
  MAX_RECORDING_BYTES, MAX_RECORDING_MS, classifyScreenMediaError, formatScreenDuration,
  revokeScreenObjectUrl, selectScreenWebmMimeType, stopScreenMediaStreamTracks,
} from '../client/src/components/screen-recorder-tool';

assert.equal(selectScreenWebmMimeType({ isTypeSupported: (type) => type === 'video/webm' }), 'video/webm');
assert.equal(selectScreenWebmMimeType({ isTypeSupported: () => false }), undefined);
assert.equal(MAX_RECORDING_MS, 60_000);
assert.equal(MAX_RECORDING_BYTES, 100 * 1024 * 1024);
assert.equal(formatScreenDuration(-1), '00:00');
assert.equal(formatScreenDuration(61_234), '01:01');
assert.match(classifyScreenMediaError(new DOMException('denied', 'NotAllowedError'), 'en'), /permission|screen-sharing/i);
assert.match(classifyScreenMediaError(new DOMException('cancelled', 'AbortError'), 'ar'), /إذن|مشاركة/);
assert.match(classifyScreenMediaError(new DOMException('missing', 'NotFoundError'), 'ar'), /مصدر|شاشة/);
let stopped = 0;
stopScreenMediaStreamTracks({ getTracks: () => [{ stop: () => stopped++ }, { stop: () => stopped++ }] } as unknown as MediaStream);
assert.equal(stopped, 2);
const originalRevoke = URL.revokeObjectURL;
let revoked = '';
URL.revokeObjectURL = (url) => { revoked = url; };
try {
  revokeScreenObjectUrl('blob:screen-test');
  revokeScreenObjectUrl('');
  assert.equal(revoked, 'blob:screen-test');
} finally { URL.revokeObjectURL = originalRevoke; }
console.log('screen recorder helper checks passed');
