import assert from 'node:assert/strict';
import {
  PEAK_NORMALIZER_LIMITS,
  encodePeakNormalizedWav,
  normalizePeakChannels,
} from '../client/src/lib/linear-peak-normalizer-browser';

const left = new Float32Array([0.25, -0.5, 0]);
const right = new Float32Array([0.1, 0.2, -0.25]);
const normalized = normalizePeakChannels([left, right], 48_000, -6);
assert.equal(normalized.channels.length, 2);
assert.equal(normalized.channels[0]!.length, left.length);
assert.equal(normalized.channels[1]!.length, right.length);
assert.equal(normalized.sampleRate, 48_000);
assert.equal(normalized.durationSeconds, left.length / 48_000);
assert.equal(normalized.peakBeforeDbFs, 20 * Math.log10(0.5));
assert.ok(Math.abs(normalized.channels[0]![1]! + 0.5011872) < 1e-6);
assert.ok(Math.abs(Math.max(...normalized.channels.flatMap((channel) => [...channel].map(Math.abs))) - 10 ** (-6 / 20)) < 1e-6);
assert.equal(left[1], -0.5, 'normalization must not mutate input');

const silence = normalizePeakChannels([new Float32Array([0, Number.NaN, 0])], 8_000, -1);
assert.equal(silence.silent, true);
assert.equal(silence.gainDb, 0);
assert.deepEqual([...silence.channels[0]!], [0, 0, 0]);

assert.throws(() => normalizePeakChannels([new Float32Array([1])], 8_000, 0), /between/);
assert.throws(() => normalizePeakChannels([new Float32Array([1])], 8_000, -61), /between/);
assert.throws(() => normalizePeakChannels([new Float32Array([1])], 8_000, Number.NaN), /between/);
assert.throws(() => normalizePeakChannels([new Float32Array([1]), new Float32Array([])], 8_000), /lengths/);
assert.throws(() => normalizePeakChannels([new Float32Array([1])], 7_999), /sample rate/);

const wav = encodePeakNormalizedWav([new Float32Array([-1, 0, 1])], 8_000);
assert.equal(wav.length, 50);
assert.equal(new TextDecoder().decode(wav.slice(0, 4)), 'RIFF');
assert.equal(new TextDecoder().decode(wav.slice(8, 12)), 'WAVE');
const wavView = new DataView(wav.buffer);
assert.equal(wavView.getUint16(22, true), 1);
assert.equal(wavView.getUint32(24, true), 8_000);
assert.equal(wavView.getInt16(44, true), -32_768);
assert.equal(wavView.getInt16(48, true), 32_767);
assert.ok(PEAK_NORMALIZER_LIMITS.maxInputBytes > 0);

console.log('linear peak normalizer focused checks passed');
