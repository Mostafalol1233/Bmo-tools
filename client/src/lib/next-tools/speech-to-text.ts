import { fileStem, makeOutput, requireFile, type RunResult } from '../second-tools/common';

const MAX_INPUT_BYTES = 30 * 1024 * 1024;
const MAX_DURATION_SECONDS = 120;
const TARGET_SAMPLE_RATE = 16_000;
const MODEL_ID = 'Xenova/whisper-tiny';

type SpeechTool = { id: string; op?: string };
type Progress = (value: number) => void;

type TranscriptSegment = { start: number; end: number; text: string };
type WorkerRequest = { type: 'transcribe'; audio: Float32Array; sampleRate: number };
type WorkerMessage =
  | { type: 'progress'; value: number }
  | { type: 'result'; text: string; chunks?: unknown[] }
  | { type: 'error'; message: string };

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
  if (!Constructor) throw new Error('This browser does not support audio decoding.');
  return Constructor;
}

function getOfflineContextConstructor(): typeof OfflineAudioContext {
  const root = globalThis as typeof globalThis & { webkitOfflineAudioContext?: typeof OfflineAudioContext };
  const Constructor = root.OfflineAudioContext ?? root.webkitOfflineAudioContext;
  if (!Constructor) throw new Error('This browser does not support audio resampling.');
  return Constructor;
}

async function decodeAndResample(file: File, progress?: Progress): Promise<{ samples: Float32Array; duration: number }> {
  if (file.size > MAX_INPUT_BYTES) throw new Error('Audio files are limited to 30 MB.');
  report(progress, 2);
  const context = new (getAudioContextConstructor())();
  let source: AudioBufferLike;
  try {
    source = await context.decodeAudioData(await file.arrayBuffer());
  } catch {
    throw new Error('This browser could not decode the selected audio file.');
  } finally {
    await context.close().catch(() => undefined);
  }
  if (!Number.isFinite(source.duration) || source.duration <= 0 || source.duration > MAX_DURATION_SECONDS) {
    throw new Error('Audio duration must be greater than 0 and no more than 120 seconds.');
  }
  if (source.numberOfChannels < 1) throw new Error('The decoded audio has no channels.');
  report(progress, 15);

  const outputLength = Math.max(1, Math.ceil(source.duration * TARGET_SAMPLE_RATE));
  const offline = new (getOfflineContextConstructor())(1, outputLength, TARGET_SAMPLE_RATE);
  const buffer = offline.createBuffer(source.numberOfChannels, source.length, source.sampleRate);
  for (let channel = 0; channel < source.numberOfChannels; channel += 1) {
    buffer.copyToChannel(source.getChannelData(channel), channel);
  }
  const input = offline.createBufferSource();
  input.buffer = buffer;
  const merger = offline.createGain();
  input.connect(merger).connect(offline.destination);
  input.start();
  const rendered = await offline.startRendering();
  const mono = rendered.getChannelData(0).slice();
  report(progress, 30);
  return { samples: mono, duration: source.duration };
}

function secondsToTimestamp(seconds: number, separator: ',' | '.') {
  const safe = Math.max(0, Number.isFinite(seconds) ? seconds : 0);
  const totalMilliseconds = Math.round(safe * 1000);
  const hours = Math.floor(totalMilliseconds / 3_600_000);
  const minutes = Math.floor((totalMilliseconds % 3_600_000) / 60_000);
  const secs = Math.floor((totalMilliseconds % 60_000) / 1000);
  const milliseconds = totalMilliseconds % 1000;
  return `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${String(secs).padStart(2, '0')}${separator}${String(milliseconds).padStart(3, '0')}`;
}

function cleanText(value: unknown): string {
  return typeof value === 'string' ? value.replace(/\s+/g, ' ').trim() : '';
}

function normalizeSegments(result: { text?: unknown; chunks?: unknown[] }, duration: number): TranscriptSegment[] {
  const chunks = Array.isArray(result.chunks) ? result.chunks : [];
  const normalized = chunks.map((chunk): TranscriptSegment | null => {
    if (!chunk || typeof chunk !== 'object') return null;
    const item = chunk as { text?: unknown; timestamp?: unknown };
    const timestamp = Array.isArray(item.timestamp) ? item.timestamp : [];
    const start = Number(timestamp[0]);
    const rawEnd = Number(timestamp[1]);
    const text = cleanText(item.text);
    if (!text || !Number.isFinite(start)) return null;
    const end = Number.isFinite(rawEnd) && rawEnd > start ? rawEnd : Math.min(duration, start + 1);
    return { start: Math.max(0, start), end: Math.min(duration, Math.max(start, end)), text };
  }).filter((segment): segment is TranscriptSegment => segment !== null && segment.end > segment.start);
  if (normalized.length) return normalized;
  const text = cleanText(result.text);
  return text ? [{ start: 0, end: duration, text }] : [];
}

function makeSrt(segments: TranscriptSegment[]): string {
  return segments.map((segment, index) => `${index + 1}\n${secondsToTimestamp(segment.start, ',')} --> ${secondsToTimestamp(segment.end, ',')}\n${segment.text}`).join('\n\n') + (segments.length ? '\n' : '');
}

function makeVtt(segments: TranscriptSegment[]): string {
  return `WEBVTT\n\n${segments.map((segment) => `${secondsToTimestamp(segment.start, '.')} --> ${secondsToTimestamp(segment.end, '.')}\n${segment.text}`).join('\n\n')}${segments.length ? '\n' : ''}`;
}

function runWorker(samples: Float32Array, progress?: Progress): Promise<{ text?: string; chunks?: unknown[] }> {
  return new Promise((resolve, reject) => {
    const worker = new Worker(new URL('./speech-to-text.worker.ts', import.meta.url), { type: 'module' });
    const finish = (error?: Error, result?: { text?: string; chunks?: unknown[] }) => {
      worker.terminate();
      if (error) reject(error); else resolve(result ?? {});
    };
    worker.onmessage = (event: MessageEvent<WorkerMessage>) => {
      const message = event.data;
      if (message.type === 'progress') report(progress, 30 + message.value * 0.65);
      else if (message.type === 'result') finish(undefined, message);
      else if (message.type === 'error') finish(new Error(message.message));
    };
    worker.onerror = () => finish(new Error('The speech recognition worker stopped unexpectedly.'));
    const request: WorkerRequest = { type: 'transcribe', audio: samples, sampleRate: TARGET_SAMPLE_RATE };
    worker.postMessage(request, [samples.buffer]);
  });
}

export async function runNextSpeechToTextTool(tool: SpeechTool, files: File[], _values: Record<string, string>, progress?: Progress): Promise<RunResult> {
  if ((tool.op || tool.id) !== 'speechToText') throw new Error(`Unsupported speech-to-text operation: ${tool.op || tool.id}`);
  const file = requireFile(files);
  const decoded = await decodeAndResample(file, progress);
  const result = await runWorker(decoded.samples, progress);
  const segments = normalizeSegments(result, decoded.duration);
  if (!segments.length) throw new Error('No speech was recognized in the decoded audio.');
  const stem = fileStem(file);
  report(progress, 100);
  return {
    files: [
      makeOutput(`${stem}.srt`, makeSrt(segments), 'application/x-subrip;charset=utf-8'),
      makeOutput(`${stem}.vtt`, makeVtt(segments), 'text/vtt;charset=utf-8'),
    ],
    summary: 'SRT and VTT captions are ready. Automatic transcription is not guaranteed to be accurate; review the text and timings before use.',
    detail: `The first use downloads the public ${MODEL_ID} model to this browser for local processing. Audio is not uploaded to a server. Language is detected automatically when supported.`,
  };
}

/** Compatibility entry point for the existing tool runner; it still uses the same local Worker pipeline. */
export function runSpeechToTextTool(file: File, progress?: Progress): Promise<RunResult> {
  return runNextSpeechToTextTool({ id: 'speechToText' }, [file], {}, progress);
}

export { makeSrt, makeVtt, normalizeSegments, secondsToTimestamp };
