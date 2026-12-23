import { fileStem, makeOutput, requireFile, type RunResult } from '../second-tools/common';

const MP3_MIME = 'audio/mpeg';
const MAX_AUDIO_BYTES = 150 * 1024 * 1024;
const MAX_VIDEO_BYTES = 150 * 1024 * 1024;
const MAX_VIDEO_SECONDS = 3 * 60;
const LAME_FRAME_SIZE = 1152;
const LAME_SAMPLE_RATES = [8_000, 11_025, 12_000, 16_000, 22_050, 24_000, 32_000, 44_100, 48_000];

type Mp3Tool = { id: string; op: string };
type Progress = (value: number) => void;
type AudioBufferLike = {
  readonly numberOfChannels: number;
  readonly length: number;
  readonly sampleRate: number;
  readonly duration: number;
  getChannelData(channel: number): Float32Array;
};
type LameEncoder = {
  encodeBuffer(left: Int16Array, right?: Int16Array): Int8Array | Uint8Array;
  flush(): Int8Array | Uint8Array;
};
type LameEncoderConstructor = new (channels: number, sampleRate: number, kbps: number) => LameEncoder;
type LameGlobal = { Mp3Encoder?: LameEncoderConstructor };

const report = (progress: Progress | undefined, value: number) => progress?.(Math.max(0, Math.min(100, Math.round(value))));
let lameEncoderPromise: Promise<LameEncoderConstructor> | undefined;

function audioContextConstructor(): typeof AudioContext {
  const root = globalThis as typeof globalThis & { webkitAudioContext?: typeof AudioContext };
  const Constructor = root.AudioContext ?? root.webkitAudioContext;
  if (!Constructor) throw new Error('This browser does not support Web Audio decoding.');
  return Constructor;
}

function browserGuard() {
  if (typeof window === 'undefined' || typeof document === 'undefined' || typeof URL?.createObjectURL !== 'function') {
    throw new Error('MP3 conversion requires a browser with Web Audio and object URL support.');
  }
}

function validateAudio(buffer: AudioBufferLike, maxDuration?: number) {
  if (buffer.numberOfChannels < 1 || buffer.numberOfChannels > 2) throw new Error('Only mono and stereo audio are supported.');
  if (!Number.isFinite(buffer.duration) || buffer.duration <= 0) throw new Error('The audio has no usable duration.');
  if (maxDuration !== undefined && buffer.duration > maxDuration) throw new Error(`Video audio is limited to ${maxDuration / 60} minutes.`);
  if (!Number.isInteger(buffer.sampleRate) || buffer.sampleRate < 8_000 || buffer.sampleRate > 192_000) throw new Error('The decoded audio sample rate is outside the supported 8–192 kHz range.');
  if (!buffer.length || buffer.length > 60 * 60 * 192_000) throw new Error('The decoded audio is too large for browser conversion.');
}

async function loadLame(): Promise<LameEncoderConstructor> {
  const root = globalThis as typeof globalThis & { lamejs?: LameGlobal };
  if (root.lamejs?.Mp3Encoder) return root.lamejs.Mp3Encoder;
  try {
    if (!lameEncoderPromise) {
      lameEncoderPromise = (async () => {
        // Load the package's UMD browser build as a classic script. Vite's CommonJS
        // pre-bundle leaves lamejs internal symbols (such as MPEGMode) unbound.
        const asset = await import('lamejs/lame.min.js?url') as { default: string };
        await new Promise<void>((resolve, reject) => {
          const script = document.createElement('script');
          script.src = asset.default;
          script.async = true;
          script.onload = () => resolve();
          script.onerror = () => reject(new Error('Could not load the lamejs browser bundle.'));
          document.head.append(script);
        });
        const Encoder = root.lamejs?.Mp3Encoder;
        if (!Encoder) throw new Error('The lamejs MP3 encoder was not found.');
        return Encoder;
      })();
    }
    return await lameEncoderPromise;
  } catch (error) {
    lameEncoderPromise = undefined;
    const detail = error instanceof Error ? error.message : 'unknown encoder error';
    throw new Error(`MP3 encoding is unavailable. Install the lamejs dependency. ${detail}`);
  }
}

function targetSampleRate(sampleRate: number): number {
  return LAME_SAMPLE_RATES.reduce((best, candidate) => Math.abs(candidate - sampleRate) < Math.abs(best - sampleRate) ? candidate : best, LAME_SAMPLE_RATES[0]!);
}

function resampleChannel(input: Float32Array, fromRate: number, toRate: number): Float32Array {
  if (fromRate === toRate) return input.slice();
  const outputLength = Math.max(1, Math.round(input.length * toRate / fromRate));
  const output = new Float32Array(outputLength);
  const ratio = fromRate / toRate;
  for (let i = 0; i < outputLength; i += 1) {
    const position = i * ratio;
    const lower = Math.min(input.length - 1, Math.floor(position));
    const upper = Math.min(input.length - 1, lower + 1);
    const fraction = position - lower;
    output[i] = input[lower]! + (input[upper]! - input[lower]!) * fraction;
  }
  return output;
}

function pcm16(channel: Float32Array, start: number, length: number): Int16Array {
  const result = new Int16Array(length);
  for (let i = 0; i < length; i += 1) {
    const sample = Math.max(-1, Math.min(1, channel[start + i] ?? 0));
    result[i] = sample < 0 ? Math.round(sample * 0x8000) : Math.round(sample * 0x7fff);
  }
  return result;
}

async function encodeMp3(buffer: AudioBufferLike, progress: Progress | undefined): Promise<Uint8Array> {
  validateAudio(buffer);
  const sampleRate = targetSampleRate(buffer.sampleRate);
  const channels = buffer.numberOfChannels;
  const source = Array.from({ length: channels }, (_, index) => resampleChannel(buffer.getChannelData(index), buffer.sampleRate, sampleRate));
  const frames = source[0]!.length;
  const Encoder = await loadLame();
  const encoder = new Encoder(channels, sampleRate, 128);
  const chunks: Uint8Array[] = [];
  for (let start = 0; start < frames; start += LAME_FRAME_SIZE) {
    const length = Math.min(LAME_FRAME_SIZE, frames - start);
    const left = pcm16(source[0]!, start, length);
    const encoded = channels === 2 ? encoder.encodeBuffer(left, pcm16(source[1]!, start, length)) : encoder.encodeBuffer(left);
    if (encoded.length) chunks.push(new Uint8Array(encoded));
    report(progress, 65 + ((Math.min(frames, start + length) / frames) * 30));
  }
  const tail = encoder.flush();
  if (tail.length) chunks.push(new Uint8Array(tail));
  const total = chunks.reduce((sum, chunk) => sum + chunk.length, 0);
  if (!total) throw new Error('The MP3 encoder produced no output.');
  const output = new Uint8Array(total);
  let offset = 0;
  for (const chunk of chunks) { output.set(chunk, offset); offset += chunk.length; }
  return output;
}

async function decodeFile(file: File, progress: Progress | undefined): Promise<AudioBufferLike> {
  if (file.size > MAX_AUDIO_BYTES) throw new Error('Audio files are limited to 150 MB.');
  browserGuard();
  const context = new (audioContextConstructor())();
  try {
    report(progress, 5);
    const buffer = await context.decodeAudioData(await file.arrayBuffer());
    validateAudio(buffer);
    report(progress, 35);
    return buffer;
  } catch (error) {
    const detail = error instanceof Error ? error.message : 'the browser decoder rejected the file';
    throw new Error(`Could not decode audio: ${detail}`);
  } finally {
    await context.close().catch(() => undefined);
  }
}

function loadVideo(video: HTMLVideoElement, url: string): Promise<void> {
  return new Promise((resolve, reject) => {
    const timeout = window.setTimeout(() => finish(new Error('Timed out while loading the MP4.')), 15_000);
    const finish = (error?: Error) => {
      window.clearTimeout(timeout);
      video.removeEventListener('loadedmetadata', loaded);
      video.removeEventListener('error', failed);
      error ? reject(error) : resolve();
    };
    const loaded = () => finish();
    const failed = () => finish(new Error('This browser does not support decoding this MP4 video/audio format.'));
    video.addEventListener('loadedmetadata', loaded, { once: true });
    video.addEventListener('error', failed, { once: true });
    video.src = url;
    video.load();
  });
}

async function captureVideoAudio(file: File, progress: Progress | undefined): Promise<AudioBufferLike> {
  if (file.size > MAX_VIDEO_BYTES) throw new Error('Video files are limited to 150 MB.');
  browserGuard();
  if (!/\.mp4$/i.test(file.name) && file.type && file.type !== 'video/mp4') throw new Error('Choose an MP4 video with an audio track.');
  if (typeof MediaRecorder === 'undefined') throw new Error('This browser does not support MediaRecorder audio capture.');
  const mime = ['audio/webm;codecs=opus', 'audio/webm'].find((candidate) => MediaRecorder.isTypeSupported(candidate));
  if (!mime) throw new Error('This browser cannot record WebM audio for MP4 extraction.');
  const objectUrl = URL.createObjectURL(file);
  const video = document.createElement('video');
  video.preload = 'auto';
  video.playsInline = true;
  video.controls = false;
  video.style.display = 'none';
  document.body.appendChild(video);
  const context = new (audioContextConstructor())();
  let source: MediaElementAudioSourceNode | undefined;
  let destination: MediaStreamAudioDestinationNode | undefined;
  let recorder: MediaRecorder | undefined;
  const chunks: Blob[] = [];
  try {
    report(progress, 2);
    await loadVideo(video, objectUrl);
    if (!Number.isFinite(video.duration) || video.duration <= 0) throw new Error('The MP4 has no usable duration.');
    if (video.duration > MAX_VIDEO_SECONDS) throw new Error('Video audio is limited to 3 minutes.');
    source = context.createMediaElementSource(video);
    destination = context.createMediaStreamDestination();
    source.connect(destination);
    recorder = new MediaRecorder(destination.stream, { mimeType: mime });
    recorder.ondataavailable = (event) => { if (event.data.size) chunks.push(event.data); };
    const stopped = new Promise<void>((resolve, reject) => {
      recorder!.onstop = () => resolve();
      recorder!.onerror = () => reject(new Error('The browser could not capture the MP4 audio.'));
      video.addEventListener('ended', () => { if (recorder?.state === 'recording') recorder.stop(); }, { once: true });
    });
    recorder.start(250);
    report(progress, 8);
    await video.play().catch(() => { throw new Error('The browser blocked playback. Click Run again to allow local MP4 audio extraction.'); });
    await stopped;
    if (!chunks.length) throw new Error('The MP4 did not provide a capturable audio track.');
    const captured = new Blob(chunks, { type: mime });
    const decoded = await context.decodeAudioData(await captured.arrayBuffer());
    validateAudio(decoded, MAX_VIDEO_SECONDS);
    report(progress, 55);
    return decoded;
  } finally {
    if (recorder?.state === 'recording') recorder.stop();
    video.pause();
    source?.disconnect();
    destination?.stream.getTracks().forEach((track) => track.stop());
    video.removeAttribute('src');
    video.load();
    video.remove();
    URL.revokeObjectURL(objectUrl);
    await context.close().catch(() => undefined);
  }
}

export async function runNextMp3Tool(tool: Mp3Tool, files: File[], _values: Record<string, string>, progress?: Progress): Promise<RunResult> {
  const file = requireFile(files);
  const operation = tool.op || tool.id;
  if (operation !== 'm4aToMp3' && operation !== 'videoToMp3') throw new Error(`Unsupported MP3 conversion operation: ${operation}`);
  const audio = operation === 'videoToMp3' ? await captureVideoAudio(file, progress) : await decodeFile(file, progress);
  report(progress, 60);
  const encoded = await encodeMp3(audio, progress);
  report(progress, 98);
  const suffix = operation === 'videoToMp3' ? '-audio.mp3' : '-converted.mp3';
  report(progress, 100);
  return {
    files: [makeOutput(`${fileStem(file)}${suffix}`, encoded, MP3_MIME)],
    summary: operation === 'videoToMp3'
      ? 'MP4 audio was extracted locally in the browser and encoded as MP3; the video was not transcoded.'
      : 'Audio was decoded locally in the browser and encoded as MP3.',
    detail: 'Conversion runs locally and may take roughly the media duration. Supported mono and stereo audio is encoded in 1152-sample LAME frames.',
  };
}
