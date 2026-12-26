import assert from 'node:assert/strict';
import test from 'node:test';
import { choosePdfTargetCandidate, PDF_TARGET_COMPRESS_LIMITS } from '../client/src/lib/second-tools/pdf';

const attempt = (bytes: number, scale: number, quality: number) => ({ bytes: new Uint8Array(bytes), scale, quality });

test('selects the highest-fidelity sampled output that stays under the target', () => {
  const highButTooLarge = attempt(400_000, 1.2, 0.82);
  const balanced = attempt(280_000, 1, 0.72);
  const smallerLowQuality = attempt(190_000, 0.7, 0.52);
  const result = choosePdfTargetCandidate([highButTooLarge, balanced, smallerLowQuality], 300_000);
  assert.equal(result.reachedTarget, true);
  assert.equal(result.candidate, balanced);
});

test('when no sample meets target, selects the smallest valid PDF and reports the miss', () => {
  const result = choosePdfTargetCandidate([attempt(500_000, 1.2, 0.82), attempt(320_000, 0.7, 0.52)], 250_000);
  assert.equal(result.reachedTarget, false);
  assert.equal(result.candidate.bytes.byteLength, 320_000);
});

test('rejects invalid targets and an empty attempt list', () => {
  assert.throws(() => choosePdfTargetCandidate([], PDF_TARGET_COMPRESS_LIMITS.minTargetBytes), /No valid/);
  assert.throws(() => choosePdfTargetCandidate([attempt(10, 1, 0.8)], PDF_TARGET_COMPRESS_LIMITS.minTargetBytes - 1), /Target size/);
  assert.throws(() => choosePdfTargetCandidate([attempt(10, 1, 0.8)], PDF_TARGET_COMPRESS_LIMITS.maxOutputBytes + 1), /Target size/);
});
