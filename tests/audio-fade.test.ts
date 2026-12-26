import assert from 'node:assert/strict';
import { applyAudioFades } from '../client/src/lib/next-tools/audio';

const original = new Float32Array([1, 1, 1, 1, 1, 1, 1, 1, 1, 1]);
const output = applyAudioFades([original], 48_000, 3 / 48_000, 3 / 48_000)[0];
assert.equal(original[0], 1, 'source samples are not modified');
assert.deepEqual([...output], [0, 0.5, 1, 1, 1, 1, 1, 1, 0.5, 0]);
assert.deepEqual([...applyAudioFades([new Float32Array([0.5, -0.5])], 48_000, 0, 0)[0]], [0.5, -0.5]);
assert.throws(() => applyAudioFades([new Float32Array(10)], 48_000, -0.1, 0), /non-negative/);
assert.throws(() => applyAudioFades([new Float32Array(10)], 48_000, 6 / 48_000, 6 / 48_000), /longer than the audio/);
assert.throws(() => applyAudioFades([], 48_000, 0, 0), /mono or stereo/);
console.log('audio-fade: passed sample envelope and validation tests');
