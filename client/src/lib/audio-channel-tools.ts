export type SilenceRegion = { startSeconds: number; endSeconds: number; durationSeconds: number; quietestWindowDbFs: number };

export type ChannelStatistics = { peak: number; peakDbFs: number; sampledRms: number; sampledRmsDbFs: number; sampledFrames: number; sampleStride: number };

function validateChannels(channels: readonly Float32Array[]) {
  if (channels.length < 1 || channels.length > 2) throw new Error('Audio channel tools support mono or stereo input.');
  const frames = channels[0].length;
  if (!frames || channels.some((channel) => channel.length !== frames)) throw new Error('Audio channels must have the same non-empty length.');
  return frames;
}

export function mixAudioToMono(channels: readonly Float32Array[]): Float32Array {
  const frames = validateChannels(channels);
  if (channels.length === 1) return channels[0].slice();
  const [left, right] = channels; const mono = new Float32Array(frames);
  for (let frame = 0; frame < frames; frame += 1) mono[frame] = (left[frame] + right[frame]) * 0.5;
  return mono;
}

export function splitStereoAudio(channels: readonly Float32Array[]): [Float32Array, Float32Array] {
  validateChannels(channels);
  if (channels.length !== 2) throw new Error('Choose a stereo audio file with exactly two channels.');
  return [channels[0].slice(), channels[1].slice()];
}

export function analyzeAudioChannels(channels: readonly Float32Array[], maximumSamplesPerChannel = 1_000_000): ChannelStatistics[] {
  const frames = validateChannels(channels);
  if (!Number.isInteger(maximumSamplesPerChannel) || maximumSamplesPerChannel < 1 || maximumSamplesPerChannel > 5_000_000) throw new Error('Analysis sample limit must be from 1 to 5,000,000.');
  const stride = Math.max(1, Math.ceil(frames / maximumSamplesPerChannel));
  return channels.map((channel) => {
    let peak = 0; let sumSquares = 0; let sampledFrames = 0;
    for (let frame = 0; frame < frames; frame += stride) {
      const sample = channel[frame];
      if (!Number.isFinite(sample)) throw new Error('Audio contains a non-finite sample.');
      const absolute = Math.abs(sample); peak = Math.max(peak, absolute); sumSquares += sample * sample; sampledFrames += 1;
    }
    const rms = Math.sqrt(sumSquares / sampledFrames);
    const db = (value: number) => value === 0 ? -Infinity : 20 * Math.log10(value);
    return { peak, peakDbFs: db(peak), sampledRms: rms, sampledRmsDbFs: db(rms), sampledFrames, sampleStride: stride };
  });
}

export function createWaveformSvg(channels: readonly Float32Array[], width = 1_600, height = 480): string {
  const frames = validateChannels(channels);
  if (!Number.isInteger(width) || width < 200 || width > 2_000 || !Number.isInteger(height) || height < 160 || height > 1_000) throw new Error('Waveform dimensions must be 200–2,000 px wide and 160–1,000 px high.');
  const margin = 24; const plotHeight = (height - margin * 2) / channels.length;
  const paths = channels.map((channel, channelIndex) => {
    const center = margin + plotHeight * (channelIndex + 0.5); const half = plotHeight * 0.43;
    const commands: string[] = [];
    for (let x = 0; x < width; x += 1) {
      const start = Math.min(frames - 1, Math.floor(x * frames / width));
      const end = Math.max(start + 1, Math.min(frames, Math.floor((x + 1) * frames / width)));
      let low = 1; let high = -1;
      for (let frame = start; frame < end; frame += 1) {
        const sample = channel[frame];
        if (!Number.isFinite(sample)) throw new Error('Audio contains a non-finite sample.');
        low = Math.min(low, sample); high = Math.max(high, sample);
      }
      commands.push(`M${x},${(center - high * half).toFixed(2)}v${((high - low) * half).toFixed(2)}`);
    }
    return `<path d="${commands.join('')}" fill="none" stroke="#2563eb" stroke-width="1"/>`;
  });
  const dividers = channels.length === 2 ? `<path d="M0 ${height / 2}H${width}" stroke="#cbd5e1" stroke-dasharray="4 6"/>` : '';
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" role="img" aria-label="Audio waveform"><rect width="100%" height="100%" fill="#f8fafc"/><path d="M0 ${height / 2}H${width}" stroke="#cbd5e1" stroke-dasharray="4 6"/>${dividers}${paths.join('')}</svg>`;
}

export function applyAudioGain(channels: readonly Float32Array[], gainDb: number): { channels: Float32Array[]; clippedSampleCount: number; gainFactor: number } {
  const frames = validateChannels(channels);
  if (!Number.isFinite(gainDb) || gainDb < -40 || gainDb > 20) throw new Error('Gain must be from -40 to +20 dB.');
  const gainFactor = 10 ** (gainDb / 20); let clippedSampleCount = 0;
  const output = channels.map((channel) => {
    const result = new Float32Array(frames);
    for (let frame = 0; frame < frames; frame += 1) {
      const sample = channel[frame];
      if (!Number.isFinite(sample)) throw new Error('Audio contains a non-finite sample.');
      const amplified = sample * gainFactor;
      if (Math.abs(amplified) > 1) clippedSampleCount += 1;
      result[frame] = Math.max(-1, Math.min(1, amplified));
    }
    return result;
  });
  return { channels: output, clippedSampleCount, gainFactor };
}

export function reverseAudioChannels(channels: readonly Float32Array[]): Float32Array[] {
  validateChannels(channels);
  return channels.map((channel) => {
    const reversed = new Float32Array(channel.length);
    for (let frame = 0; frame < channel.length; frame += 1) {
      const sample = channel[channel.length - frame - 1];
      if (!Number.isFinite(sample)) throw new Error('Audio contains a non-finite sample.');
      reversed[frame] = sample;
    }
    return reversed;
  });
}

export function removeSilenceFromChannels(channels: readonly Float32Array[], sampleRate: number, regions: readonly SilenceRegion[], edgeFadeSeconds = 0.005): { channels: Float32Array[]; removedFrames: number } {
  const frames = validateChannels(channels);
  if (!Number.isInteger(sampleRate) || sampleRate < 8_000 || sampleRate > 192_000) throw new Error('Sample rate must be from 8–192 kHz.');
  if (!Number.isFinite(edgeFadeSeconds) || edgeFadeSeconds < 0 || edgeFadeSeconds > 0.05) throw new Error('Cut-edge fade must be from 0 to 50 ms.');
  const cuts = regions.map((region) => {
    if (!Number.isFinite(region.startSeconds) || !Number.isFinite(region.endSeconds) || region.startSeconds < 0 || region.endSeconds <= region.startSeconds) throw new Error('Silence intervals are invalid.');
    return [Math.max(0, Math.min(frames, Math.floor(region.startSeconds * sampleRate))), Math.max(0, Math.min(frames, Math.ceil(region.endSeconds * sampleRate)))] as const;
  }).sort((a, b) => a[0] - b[0]);
  const segments: Array<{ start: number; end: number }> = []; let cursor = 0;
  for (const [start, end] of cuts) {
    if (start < cursor) throw new Error('Silence intervals must not overlap.');
    if (start > cursor) segments.push({ start: cursor, end: start });
    cursor = end;
  }
  if (cursor < frames) segments.push({ start: cursor, end: frames });
  const keptFrames = segments.reduce((sum, segment) => sum + segment.end - segment.start, 0);
  if (keptFrames < 1) throw new Error('No audio remains after removing the detected silence.');
  const fadeFrames = Math.round(edgeFadeSeconds * sampleRate);
  const output = channels.map((channel) => {
    const result = new Float32Array(keptFrames); let destination = 0;
    for (const segment of segments) {
      const length = segment.end - segment.start;
      result.set(channel.subarray(segment.start, segment.end), destination);
      if (segment.start > 0 && fadeFrames > 0) {
        const fade = Math.min(fadeFrames, length);
        for (let frame = 0; frame < fade; frame += 1) result[destination + frame] *= frame / Math.max(1, fade - 1);
      }
      if (segment.end < frames && fadeFrames > 0) {
        const fade = Math.min(fadeFrames, length);
        for (let frame = 0; frame < fade; frame += 1) result[destination + length - fade + frame] *= (fade - 1 - frame) / Math.max(1, fade - 1);
      }
      destination += length;
    }
    return result;
  });
  return { channels: output, removedFrames: frames - keptFrames };
}

/** Detect low-RMS windows; region edges are approximate to the 100 ms analysis window. */
export function findSilenceRegions(channels: readonly Float32Array[], sampleRate: number, thresholdDbFs: number, minimumDurationSeconds: number, windowSeconds = 0.1): SilenceRegion[] {
  const frames = validateChannels(channels);
  if (!Number.isInteger(sampleRate) || sampleRate < 1 || sampleRate > 384_000) throw new Error('Sample rate must be a positive integer up to 384 kHz.');
  if (!Number.isFinite(thresholdDbFs) || thresholdDbFs < -100 || thresholdDbFs > 0) throw new Error('Silence threshold must be from -100 to 0 dBFS.');
  if (!Number.isFinite(minimumDurationSeconds) || minimumDurationSeconds <= 0 || minimumDurationSeconds > frames / sampleRate) throw new Error('Minimum silence duration must be positive and no longer than the clip.');
  if (!Number.isFinite(windowSeconds) || windowSeconds <= 0 || windowSeconds > 1) throw new Error('Analysis window must be greater than 0 and no more than 1 second.');
  const windowFrames = Math.max(1, Math.round(sampleRate * windowSeconds));
  const minFrames = Math.ceil(minimumDurationSeconds * sampleRate);
  const regions: SilenceRegion[] = [];
  let regionStart = -1; let quietestDb = Infinity;
  const finish = (endFrame: number) => {
    if (regionStart < 0) return;
    if (endFrame - regionStart >= minFrames) {
      const startSeconds = regionStart / sampleRate; const endSeconds = endFrame / sampleRate;
      regions.push({ startSeconds: Math.round(startSeconds * 1000) / 1000, endSeconds: Math.round(endSeconds * 1000) / 1000, durationSeconds: Math.round((endSeconds - startSeconds) * 1000) / 1000, quietestWindowDbFs: Number.isFinite(quietestDb) ? Math.round(quietestDb * 10) / 10 : -Infinity });
    }
    regionStart = -1; quietestDb = Infinity;
  };
  for (let start = 0; start < frames; start += windowFrames) {
    const end = Math.min(frames, start + windowFrames); let sumSquares = 0; let sampleCount = 0;
    for (const channel of channels) for (let frame = start; frame < end; frame += 1) {
      const sample = channel[frame];
      if (!Number.isFinite(sample)) throw new Error('Audio contains a non-finite sample.');
      sumSquares += sample * sample; sampleCount += 1;
    }
    const rms = Math.sqrt(sumSquares / sampleCount);
    const dbFs = rms === 0 ? -Infinity : 20 * Math.log10(rms);
    if (dbFs <= thresholdDbFs) {
      if (regionStart < 0) regionStart = start;
      quietestDb = Math.min(quietestDb, dbFs);
    } else finish(start);
  }
  finish(frames);
  return regions;
}
