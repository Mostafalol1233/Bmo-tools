/** Browser-local scene-cut detection primitives for sampled video frames. */

export const VIDEO_SCENE_CUT_LIMITS = {
  maxInputBytes: 512 * 1024 * 1024,
  maxDurationSeconds: 30 * 60,
  maxSamples: 600,
  minIntervalSeconds: 0.1,
  maxIntervalSeconds: 60,
  minThreshold: 0.02,
  maxThreshold: 1,
  maxAnalysisPixels: 32 * 18,
} as const;

export type SceneCutSample = {
  timeSeconds: number;
  score: number;
};

export type SceneCut = SceneCutSample & {
  confidence: 'high' | 'medium';
};

/**
 * Returns normalized mean absolute RGB distance between two equally-sized
 * samples. Inputs may be RGB or RGBA byte arrays; alpha is ignored.
 */
export function frameDifference(previous: Uint8Array, current: Uint8Array, channels = 3): number {
  if ((channels !== 3 && channels !== 4) || previous.length === 0 || previous.length !== current.length || previous.length % channels !== 0) {
    throw new Error('Scene samples must be equally sized RGB or RGBA byte arrays.');
  }
  let total = 0;
  const pixels = previous.length / channels;
  for (let pixel = 0; pixel < pixels; pixel += 1) {
    for (let channel = 0; channel < 3; channel += 1) {
      const index = pixel * channels + channel;
      total += Math.abs(previous[index] - current[index]);
    }
  }
  return total / (pixels * 3 * 255);
}

function validateOptions(intervalSeconds: number, threshold: number, maxSamples: number): void {
  if (!Number.isFinite(intervalSeconds) || intervalSeconds < VIDEO_SCENE_CUT_LIMITS.minIntervalSeconds || intervalSeconds > VIDEO_SCENE_CUT_LIMITS.maxIntervalSeconds) {
    throw new Error(`Scene sample interval must be between ${VIDEO_SCENE_CUT_LIMITS.minIntervalSeconds} and ${VIDEO_SCENE_CUT_LIMITS.maxIntervalSeconds} seconds.`);
  }
  if (!Number.isFinite(threshold) || threshold < VIDEO_SCENE_CUT_LIMITS.minThreshold || threshold > VIDEO_SCENE_CUT_LIMITS.maxThreshold) {
    throw new Error(`Scene threshold must be between ${VIDEO_SCENE_CUT_LIMITS.minThreshold} and ${VIDEO_SCENE_CUT_LIMITS.maxThreshold}.`);
  }
  if (!Number.isInteger(maxSamples) || maxSamples < 2 || maxSamples > VIDEO_SCENE_CUT_LIMITS.maxSamples) {
    throw new Error(`Scene analysis is limited to 2–${VIDEO_SCENE_CUT_LIMITS.maxSamples} samples.`);
  }
}

/** Detects abrupt visual changes while suppressing repeated hits in one transition. */
export function detectSceneCuts(samples: SceneCutSample[], threshold: number, minGapSeconds = 0.5): SceneCut[] {
  if (!Number.isFinite(threshold) || threshold < VIDEO_SCENE_CUT_LIMITS.minThreshold || threshold > VIDEO_SCENE_CUT_LIMITS.maxThreshold) {
    throw new Error(`Scene threshold must be between ${VIDEO_SCENE_CUT_LIMITS.minThreshold} and ${VIDEO_SCENE_CUT_LIMITS.maxThreshold}.`);
  }
  if (!Number.isFinite(minGapSeconds) || minGapSeconds < 0) throw new Error('Minimum scene gap must be zero or greater.');
  const cuts: SceneCut[] = [];
  for (const sample of samples) {
    if (!Number.isFinite(sample.timeSeconds) || !Number.isFinite(sample.score) || sample.score < threshold) continue;
    const previous = cuts[cuts.length - 1];
    if (previous && sample.timeSeconds - previous.timeSeconds < minGapSeconds) {
      if (sample.score > previous.score) cuts[cuts.length - 1] = { ...sample, confidence: sample.score >= threshold * 1.75 ? 'high' : 'medium' };
      continue;
    }
    cuts.push({ ...sample, confidence: sample.score >= threshold * 1.75 ? 'high' : 'medium' });
  }
  return cuts;
}

export function validateSceneCutRequest(file: { size: number }, intervalSeconds: number, threshold: number, maxSamples: number): void {
  if (!file || !Number.isFinite(file.size) || file.size < 1 || file.size > VIDEO_SCENE_CUT_LIMITS.maxInputBytes) {
    throw new Error(`Video input must be between 1 byte and ${VIDEO_SCENE_CUT_LIMITS.maxInputBytes / 1024 / 1024} MB.`);
  }
  validateOptions(intervalSeconds, threshold, maxSamples);
}

export function sceneCutsCsv(fileName: string, durationSeconds: number, intervalSeconds: number, threshold: number, cuts: SceneCut[]): string {
  const normalizedName = fileName.replace(/[\r\n,]/g, ' ');
  const safeName = /^[\s\u0000-\u001f]*[=+\-@]/.test(normalizedName) ? `'${normalizedName}` : normalizedName;
  const rows = [
    ['video', safeName],
    ['duration_seconds', durationSeconds.toFixed(3)],
    ['sample_interval_seconds', intervalSeconds.toFixed(3)],
    ['threshold', threshold.toFixed(3)],
    [],
    ['cut_time_seconds', 'difference_score', 'confidence'],
    ...cuts.map((cut) => [cut.timeSeconds.toFixed(3), cut.score.toFixed(4), cut.confidence]),
  ];
  return `${rows.map((row) => row.map((value) => value === undefined ? '' : `"${String(value).replace(/"/g, '""')}"`).join(',')).join('\r\n')}\r\n`;
}

export function validateSceneCutSampleCount(durationSeconds: number, intervalSeconds: number): number {
  if (!Number.isFinite(durationSeconds) || durationSeconds < 0 || durationSeconds > VIDEO_SCENE_CUT_LIMITS.maxDurationSeconds) {
    throw new Error(`Scene analysis supports videos up to ${VIDEO_SCENE_CUT_LIMITS.maxDurationSeconds / 60} minutes.`);
  }
  if (!Number.isFinite(intervalSeconds) || intervalSeconds < VIDEO_SCENE_CUT_LIMITS.minIntervalSeconds || intervalSeconds > VIDEO_SCENE_CUT_LIMITS.maxIntervalSeconds) {
    throw new Error('Choose a valid scene sampling interval.');
  }
  const count = Math.max(2, Math.ceil(durationSeconds / intervalSeconds) + 1);
  if (count > VIDEO_SCENE_CUT_LIMITS.maxSamples) throw new Error('This interval requires more than 600 samples. Increase the interval to cover the entire video.');
  return count;
}
