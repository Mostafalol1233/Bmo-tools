/**
 * Standalone browser-side linear peak normalizer.
 *
 * This is peak normalization, not LUFS/loudness normalization: it applies one
 * linear gain to every sample so the largest absolute sample reaches target dBFS.
 * Channels, sample rate, and frame count are preserved.
 */

export const PEAK_NORMALIZER_LIMITS = {
  maxInputBytes: 100 * 1024 * 1024,
  maxDurationSeconds: 30 * 60,
  maxDecodedFrames: 30 * 60 * 48_000,
  maxOutputBytes: 256 * 1024 * 1024,
  minSampleRate: 8_000,
  maxSampleRate: 192_000,
  maxChannels: 2,
  minTargetDbFs: -60,
  maxTargetDbFs: -0.1,
} as const;

export type AudioBufferLikeForPeakNormalization = {
  readonly numberOfChannels: number;
  readonly length: number;
  readonly sampleRate: number;
  readonly duration: number;
  getChannelData(channel: number): Float32Array;
};

export type PeakNormalizationResult = {
  channels: Float32Array[];
  sampleRate: number;
  durationSeconds: number;
  peakBeforeDbFs: number;
  gainDb: number;
  silent: boolean;
};

export type PeakNormalizationOptions = {
  targetDbFs?: number;
};

function validateTarget(targetDbFs: number): void {
  if (!Number.isFinite(targetDbFs) || targetDbFs < PEAK_NORMALIZER_LIMITS.minTargetDbFs || targetDbFs > PEAK_NORMALIZER_LIMITS.maxTargetDbFs) {
    throw new Error(`Peak target must be between ${PEAK_NORMALIZER_LIMITS.minTargetDbFs} and ${PEAK_NORMALIZER_LIMITS.maxTargetDbFs} dBFS.`);
  }
}

function validateChannels(channels: readonly Float32Array[], sampleRate: number): number {
  if (channels.length < 1 || channels.length > PEAK_NORMALIZER_LIMITS.maxChannels) {
    throw new Error('Only mono and stereo audio are supported.');
  }
  if (!Number.isInteger(sampleRate) || sampleRate < PEAK_NORMALIZER_LIMITS.minSampleRate || sampleRate > PEAK_NORMALIZER_LIMITS.maxSampleRate) {
    throw new Error('The audio sample rate is outside the supported range (8–192 kHz).');
  }
  const frames = channels[0]?.length ?? 0;
  if (!frames || frames > PEAK_NORMALIZER_LIMITS.maxDecodedFrames) {
    throw new Error('The decoded audio is too large for safe browser processing.');
  }
  if (channels.some((channel) => channel.length !== frames)) {
    throw new Error('Audio channel lengths must match.');
  }
  if (frames / sampleRate > PEAK_NORMALIZER_LIMITS.maxDurationSeconds) {
    throw new Error(`The audio is too long. The maximum supported duration is ${PEAK_NORMALIZER_LIMITS.maxDurationSeconds / 60} minutes.`);
  }
  return frames;
}

/** Normalize copied channel arrays without changing channel count, rate, or duration. */
export function normalizePeakChannels(
  channels: readonly Float32Array[],
  sampleRate: number,
  targetDbFs = -1,
): PeakNormalizationResult {
  validateTarget(targetDbFs);
  const frames = validateChannels(channels, sampleRate);
  let peak = 0;
  for (const channel of channels) {
    for (const sample of channel) {
      if (Number.isFinite(sample)) peak = Math.max(peak, Math.abs(sample));
    }
  }

  const output = channels.map((channel) => new Float32Array(frames));
  if (peak === 0) {
    for (let channelIndex = 0; channelIndex < channels.length; channelIndex += 1) {
      const input = channels[channelIndex]!;
      const destination = output[channelIndex]!;
      for (let frame = 0; frame < frames; frame += 1) destination[frame] = Number.isFinite(input[frame]) ? input[frame]! : 0;
    }
    return { channels: output, sampleRate, durationSeconds: frames / sampleRate, peakBeforeDbFs: -Infinity, gainDb: 0, silent: true };
  }

  const targetLinear = 10 ** (targetDbFs / 20);
  const gain = targetLinear / peak;
  for (let channelIndex = 0; channelIndex < channels.length; channelIndex += 1) {
    const input = channels[channelIndex]!;
    const destination = output[channelIndex]!;
    for (let frame = 0; frame < frames; frame += 1) {
      const sample = Number.isFinite(input[frame]) ? input[frame]! : 0;
      destination[frame] = Math.max(-1, Math.min(1, sample * gain));
    }
  }
  return {
    channels: output,
    sampleRate,
    durationSeconds: frames / sampleRate,
    peakBeforeDbFs: 20 * Math.log10(peak),
    gainDb: 20 * Math.log10(gain),
    silent: false,
  };
}

/** Normalize an AudioBuffer-like object while retaining its original metadata. */
export function normalizePeakAudioBuffer(
  buffer: AudioBufferLikeForPeakNormalization,
  options: PeakNormalizationOptions = {},
): PeakNormalizationResult {
  if (!Number.isFinite(buffer.duration) || buffer.duration <= 0) throw new Error('The audio has no usable duration.');
  if (buffer.length > PEAK_NORMALIZER_LIMITS.maxDecodedFrames) throw new Error('The decoded audio is too large for safe browser processing.');
  const channels = Array.from({ length: buffer.numberOfChannels }, (_, index) => buffer.getChannelData(index));
  return normalizePeakChannels(channels, buffer.sampleRate, options.targetDbFs ?? -1);
}

function audioContextConstructor(): typeof AudioContext {
  const root = globalThis as typeof globalThis & { webkitAudioContext?: typeof AudioContext };
  const Constructor = root.AudioContext ?? root.webkitAudioContext;
  if (!Constructor) throw new Error('This browser does not support Web Audio decoding.');
  return Constructor;
}

/** Encode normalized floating-point PCM as deterministic 16-bit little-endian WAV. */
export function encodePeakNormalizedWav(channels: readonly Float32Array[], sampleRate: number): Uint8Array {
  const frames = validateChannels(channels, sampleRate);
  const dataBytes = frames * channels.length * 2;
  const totalBytes = 44 + dataBytes;
  if (totalBytes > PEAK_NORMALIZER_LIMITS.maxOutputBytes || totalBytes > 0xffffffff) {
    throw new Error('The PCM WAV output would exceed the safe output limit.');
  }
  const view = new DataView(new ArrayBuffer(totalBytes));
  const text = (offset: number, value: string) => [...value].forEach((character, index) => view.setUint8(offset + index, character.charCodeAt(0)));
  text(0, 'RIFF'); view.setUint32(4, 36 + dataBytes, true); text(8, 'WAVE');
  text(12, 'fmt '); view.setUint32(16, 16, true); view.setUint16(20, 1, true); view.setUint16(22, channels.length, true);
  view.setUint32(24, sampleRate, true); view.setUint32(28, sampleRate * channels.length * 2, true); view.setUint16(32, channels.length * 2, true); view.setUint16(34, 16, true);
  text(36, 'data'); view.setUint32(40, dataBytes, true);
  let offset = 44;
  for (let frame = 0; frame < frames; frame += 1) {
    for (const channel of channels) {
      const sample = Math.max(-1, Math.min(1, Number.isFinite(channel[frame]) ? channel[frame]! : 0));
      view.setInt16(offset, sample < 0 ? Math.round(sample * 0x8000) : Math.round(sample * 0x7fff), true);
      offset += 2;
    }
  }
  return new Uint8Array(view.buffer);
}

/** Decode a browser-supported file, peak-normalize it, and return a PCM WAV Blob. */
export async function normalizeAudioFileToWav(file: File, options: PeakNormalizationOptions = {}): Promise<{
  blob: Blob;
  result: PeakNormalizationResult;
}> {
  if (!file || file.size < 1 || file.size > PEAK_NORMALIZER_LIMITS.maxInputBytes) {
    throw new Error(`Audio files must be between 1 byte and ${PEAK_NORMALIZER_LIMITS.maxInputBytes / 1024 / 1024} MiB.`);
  }
  const context = new (audioContextConstructor())();
  try {
    const decoded = await context.decodeAudioData(await file.arrayBuffer());
    const result = normalizePeakAudioBuffer(decoded, options);
    const wav = encodePeakNormalizedWav(result.channels, result.sampleRate);
    return { blob: new Blob([wav], { type: 'audio/wav' }), result };
  } catch (error) {
    const detail = error instanceof Error ? error.message : 'the browser decoder rejected the file';
    throw new Error(`Could not decode or normalize audio: ${detail}`);
  } finally {
    await context.close().catch(() => undefined);
  }
}
