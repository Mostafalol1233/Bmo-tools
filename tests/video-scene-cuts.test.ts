import assert from 'node:assert/strict';
import {
  detectSceneCuts,
  frameDifference,
  sceneCutsCsv,
  validateSceneCutRequest,
  validateSceneCutSampleCount,
  VIDEO_SCENE_CUT_LIMITS,
} from '../client/src/lib/video-scene-cuts';

const black = new Uint8Array([0, 0, 0, 0, 0, 0]);
const white = new Uint8Array([255, 255, 255, 255, 255, 255]);
const half = new Uint8Array([255, 255, 255, 0, 0, 0]);

assert.equal(frameDifference(black, black), 0);
assert.equal(frameDifference(black, white), 1);
assert.equal(frameDifference(black, half), 0.5);
assert.equal(frameDifference(new Uint8Array([0, 0, 0, 0, 0, 0, 0, 255]), new Uint8Array([255, 255, 255, 255, 0, 0, 0, 0]), 4), 0.5);
assert.throws(() => frameDifference(black, new Uint8Array([1, 2])), /equally sized/);
assert.throws(() => frameDifference(new Uint8Array([0, 0, 0, 0]), new Uint8Array([0, 0, 0, 0]), 2), /RGB or RGBA/);

const cuts = detectSceneCuts([
  { timeSeconds: 1, score: 0.24 },
  { timeSeconds: 1.25, score: 0.71 },
  { timeSeconds: 2, score: 0.4 },
  { timeSeconds: 3, score: 0.5 },
], 0.2, 0.5);
assert.deepEqual(cuts.map((cut) => [cut.timeSeconds, cut.score, cut.confidence]), [
  [1.25, 0.71, 'high'],
  [2, 0.4, 'high'],
  [3, 0.5, 'high'],
]);
assert.deepEqual(detectSceneCuts([{ timeSeconds: 1, score: 0.19 }], 0.2), []);
assert.throws(() => detectSceneCuts([], 0.01), /between 0.02 and/);
assert.throws(() => detectSceneCuts([], 0.2, -1), /zero or greater/);

const csv = sceneCutsCsv('clip,"take".mp4', 4, 0.5, 0.2, cuts);
assert.match(csv, /"clip ""take""\.mp4"/);
assert.match(sceneCutsCsv('=HYPERLINK("https://bad")', 1, 0.5, 0.2, []).split('\r\n')[0], /^"video","'=HYPERLINK/);
assert.match(csv, /"cut_time_seconds","difference_score","confidence"/);
assert.match(csv, /"1\.250","0\.7100","high"/);

validateSceneCutRequest({ size: 100 }, 0.5, 0.22, VIDEO_SCENE_CUT_LIMITS.maxSamples);
assert.throws(() => validateSceneCutRequest({ size: VIDEO_SCENE_CUT_LIMITS.maxInputBytes + 1 }, 0.5, 0.22, 10), /512 MB/);
assert.throws(() => validateSceneCutRequest({ size: 100 }, 0.01, 0.22, 10), /sample interval/);
assert.throws(() => validateSceneCutRequest({ size: 100 }, 0.5, 1.1, 10), /threshold/);
assert.equal(validateSceneCutSampleCount(5, 0.5), 11);
assert.equal(validateSceneCutSampleCount(59.9, 0.1), VIDEO_SCENE_CUT_LIMITS.maxSamples);
assert.throws(() => validateSceneCutSampleCount(60, 0.1), /more than 600 samples/);
assert.equal(validateSceneCutSampleCount(1000, 2), 501);
assert.equal(validateSceneCutSampleCount(1000.5, 2), 502);
assert.throws(() => validateSceneCutSampleCount(VIDEO_SCENE_CUT_LIMITS.maxDurationSeconds + 1, 1), /30 minutes/);

console.log('video-scene-cuts: passed (RGB/RGBA scoring, threshold/gap suppression, CSV escaping, and full-coverage boundaries)');
