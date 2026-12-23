import { fileStem, finite, makeOutput, requireFile, type RunResult } from '../second-tools/common';

const MAX_INPUT_BYTES = 100 * 1024 * 1024;
const MAX_DECODED_FRAMES = 120 * 60 * 60 * 48_000;
const MAX_DURATION_SECONDS = 60 * 60;
const WAV_MIME = 'audio/wav';

type AudioTool = { id: string; op: string };
type Progress = (n: number) => void;

type AudioBufferLike = {
  readonly numberOfChannels: number;
  readonly length: number;
  readonly sampleRate: number;
  readonly duration: number;
  getChannelData(channel: number): Float32Array;
};

const report = (progress: Progress | undefined, value: number) => progress?.(Math.max(0, Math.min(100, Math.round(value))));

function getAudioContextConstructor(): typeof AudioContext {
  const root = globalThis as typeof globalThis & { webkitAudioContext?: typeof AudioContext };
  const Constructor = root.AudioContext ?? root.webkitAudioContext;
  if (!Constructor) throw new Error('This browser does not support Web Audio decoding.');
  return Constructor;
}

function getOfflineContextConstructor(): typeof OfflineAudioContext {
  const root = globalThis as typeof globalThis & { webkitOfflineAudioContext?: typeof OfflineAudioContext };
  const Constructor = root.OfflineAudioContext ?? root.webkitOfflineAudioContext;
  if (!Constructor) throw new Error('This browser does not support offline audio processing.');
  return Constructor;
}

function validateAudioBuffer(buffer: AudioBufferLike) {
  if (buffer.numberOfChannels < 1 || buffer.numberOfChannels > 2) {
    throw new Error('Only mono and stereo audio are supported.');
  }
  if (!Number.isFinite(buffer.sampleRate) || buffer.sampleRate < 8_000 || buffer.sampleRate > 192_000) {
    throw new Error('The audio sample rate is outside the supported range (8–192 kHz).');
  }
  if (buffer.length < 1 || buffer.length > MAX_DECODED_FRAMES) {
    throw new Error('The decoded audio is too large. Use a file shorter than 60 minutes.');
  }
  if (!Number.isFinite(buffer.duration) || buffer.duration > MAX_DURATION_SECONDS) {
    throw new Error('The audio is too long. The maximum supported duration is 60 minutes.');
  }
}

function readNumber(values: Record<string, string>, keys: string[], fallback: number, label: string) {
  const raw = keys.map((key) => values[key]).find((value) => value !== undefined && value.trim() !== '');
  return finite(raw, fallback, label);
}

/** Encode mono or stereo floating-point PCM samples as a 16-bit little-endian WAV. */
export function encodeWav(samples: Float32Array | readonly Float32Array[], sampleRate: number): Uint8Array {
  const channels = Array.isArray(samples) ? samples : [samples];
  if (channels.length < 1 || channels.length > 2) throw new Error('WAV output must be mono or stereo.');
  if (!Number.isInteger(sampleRate) || sampleRate < 8_000 || sampleRate > 192_000) {
    throw new Error('WAV sample rate must be an integer from 8–192 kHz.');
  }
  const frames = channels[0].length;
  if (!frames || channels.some((channel) => channel.length !== frames)) throw new Error('WAV channel lengths must match.');
  const dataBytes = frames * channels.length * 2;
  const view = new DataView(new ArrayBuffer(44 + dataBytes));
  const text = (offset: number, value: string) => [...value].forEach((char, index) => view.setUint8(offset + index, char.charCodeAt(0)));
  text(0, 'RIFF');
  view.setUint32(4, 36 + dataBytes, true);
  text(8, 'WAVE');
  text(12, 'fmt ');
  view.setUint32(16, 16, true);
  view.setUint16(20, 1, true);
  view.setUint16(22, channels.length, true);
  view.setUint32(24, sampleRate, true);
  view.setUint32(28, sampleRate * channels.length * 2, true);
  view.setUint16(32, channels.length * 2, true);
  view.setUint16(34, 16, true);
  text(36, 'data');
  view.setUint32(40, dataBytes, true);
  let offset = 44;
  for (let frame = 0; frame < frames; frame += 1) {
    for (const channel of channels) {
      const sample = Math.max(-1, Math.min(1, channel[frame] ?? 0));
      view.setInt16(offset, sample < 0 ? Math.round(sample * 0x8000) : Math.round(sample * 0x7fff), true);
      offset += 2;
    }
  }
  return new Uint8Array(view.buffer);
}

async function decode(file: File, progress: Progress | undefined): Promise<AudioBufferLike> {
  if (file.size > MAX_INPUT_BYTES) throw new Error('Audio files are limited to 100 MB.');
  report(progress, 5);
  const context = new (getAudioContextConstructor())();
  try {
    const buffer = await context.decodeAudioData(await file.arrayBuffer());
    validateAudioBuffer(buffer);
    report(progress, 35);
    return buffer;
  } catch (error) {
    const message = error instanceof Error ? error.message : 'The audio could not be decoded.';
    throw new Error(`Could not decode audio: ${message}`);
  } finally {
    await context.close().catch(() => undefined);
  }
}

function wavResult(file: File, buffer: AudioBufferLike, suffix: string): RunResult {
  const channels = Array.from({ length: buffer.numberOfChannels }, (_, channel) => buffer.getChannelData(channel));
  const wav = encodeWav(channels, buffer.sampleRate);
  return {
    files: [makeOutput(`${fileStem(file)}${suffix}.wav`, wav, WAV_MIME)],
    summary: 'PCM WAV audio is ready for download.',
  };
}

async function renderWithNode(source: AudioBufferLike, values: Record<string, string>, mode: 'compress' | 'filter', progress: Progress | undefined): Promise<AudioBufferLike> {
  const Constructor = getOfflineContextConstructor();
  const context = new Constructor(source.numberOfChannels, source.length, source.sampleRate);
  const input = context.createBufferSource();
  input.buffer = source as AudioBuffer;
  let node: DynamicsCompressorNode | BiquadFilterNode;
  if (mode === 'compress') {
    const compressor = context.createDynamicsCompressor();
    compressor.threshold.value = readNumber(values, ['threshold', 'thresholdDb'], -24, 'Threshold');
    compressor.knee.value = readNumber(values, ['knee', 'kneeDb'], 30, 'Knee');
    compressor.ratio.value = readNumber(values, ['ratio'], 12, 'Ratio');
    compressor.attack.value = readNumber(values, ['attack'], 0.003, 'Attack');
    compressor.release.value = readNumber(values, ['release'], 0.25, 'Release');
    if (compressor.threshold.value < -100 || compressor.threshold.value > 0 || compressor.knee.value < 0 || compressor.knee.value > 40 || compressor.ratio.value < 1 || compressor.ratio.value > 20 || compressor.attack.value < 0 || compressor.attack.value > 1 || compressor.release.value < 0 || compressor.release.value > 1) {
      throw new Error('Compression settings are out of range.');
    }
    node = compressor;
  } else {
    const filter = context.createBiquadFilter();
    const lowCut = readNumber(values, ['lowCut', 'highpass'], 80, 'Low cut');
    const highCut = readNumber(values, ['highCut', 'lowpass'], Math.min(16_000, source.sampleRate / 2 - 1), 'High cut');
    if (lowCut < 0 || highCut <= lowCut || highCut >= source.sampleRate / 2) throw new Error('Filter cutoffs must be valid and low cut must be below high cut.');
    filter.type = 'highpass';
    filter.frequency.value = lowCut;
    filter.Q.value = 0.707;
    const lowPass = context.createBiquadFilter();
    lowPass.type = 'lowpass';
    lowPass.frequency.value = highCut;
    lowPass.Q.value = 0.707;
    input.connect(filter).connect(lowPass).connect(context.destination);
    input.start();
    report(progress, 50);
    const rendered = await context.startRendering();
    report(progress, 82);
    return rendered;
  }
  input.connect(node).connect(context.destination);
  input.start();
  report(progress, 50);
  const rendered = await context.startRendering();
  report(progress, 82);
  return rendered;
}

export async function runNextAudioTool(tool: AudioTool, files: File[], values: Record<string, string>, progress?: Progress): Promise<RunResult> {
  const file = requireFile(files);
  const op = tool.op || tool.id;
  if (!['mp3ToWav', 'audioCutter', 'audioCompressor', 'audioNoiseFilter'].includes(op)) {
    throw new Error(`Unsupported audio operation: ${op}`);
  }
  const buffer = await decode(file, progress);
  if (op === 'mp3ToWav') {
    report(progress, 90);
    return wavResult(file, buffer, '-converted');
  }
  if (op === 'audioCutter') {
    const start = readNumber(values, ['start', 'startSeconds'], 0, 'Start time');
    const end = readNumber(values, ['end', 'endSeconds'], buffer.duration, 'End time');
    if (start < 0 || end <= start || end > buffer.duration) throw new Error(`Start and end must satisfy 0 ≤ start < end ≤ ${buffer.duration.toFixed(3)} seconds.`);
    const startFrame = Math.floor(start * buffer.sampleRate);
    const endFrame = Math.min(buffer.length, Math.ceil(end * buffer.sampleRate));
    const channels = Array.from({ length: buffer.numberOfChannels }, (_, channel) => buffer.getChannelData(channel).slice(startFrame, endFrame));
    report(progress, 90);
    return { files: [makeOutput(`${fileStem(file)}-cut.wav`, encodeWav(channels, buffer.sampleRate), WAV_MIME)], summary: 'The selected audio segment is ready as a PCM WAV.' };
  }
  const rendered = await renderWithNode(buffer, values, op === 'audioCompressor' ? 'compress' : 'filter', progress);
  report(progress, 95);
  return wavResult(file, rendered, op === 'audioCompressor' ? '-compressed' : '-filtered');
}
