import { pipeline } from '@huggingface/transformers';

const MODEL_ID = 'Xenova/whisper-tiny';

type WorkerRequest = { type: 'transcribe'; audio: Float32Array; sampleRate: number };
type ProgressInfo = { progress?: number; status?: string; file?: string };

type SpeechPipeline = (audio: Float32Array, options: Record<string, unknown>) => Promise<unknown>;
let recognizerPromise: Promise<SpeechPipeline> | undefined;

const post = (message: unknown) => globalThis.postMessage(message);

function report(value: number) {
  post({ type: 'progress', value: Math.max(0, Math.min(100, Math.round(value))) });
}

function modelProgress(info: ProgressInfo) {
  if (typeof info.progress === 'number' && Number.isFinite(info.progress)) {
    report(info.progress);
  } else if (info.status === 'ready') {
    report(100);
  }
}

async function getRecognizer(): Promise<SpeechPipeline> {
  if (!recognizerPromise) {
    recognizerPromise = pipeline('automatic-speech-recognition', MODEL_ID, {
      progress_callback: modelProgress,
    }) as unknown as Promise<SpeechPipeline>;
  }
  return recognizerPromise;
}

async function transcribe(request: WorkerRequest) {
  if (!(request.audio instanceof Float32Array) || request.audio.length === 0) throw new Error('The decoded audio buffer is empty.');
  if (request.sampleRate !== 16_000) throw new Error('The worker requires 16 kHz audio.');
  report(0);
  const recognizer = await getRecognizer();
  const output = await recognizer(request.audio, {
    return_timestamps: true,
    chunk_length_s: 30,
    stride_length_s: 5,
  }) as { text?: unknown; chunks?: unknown[] };
  // Return only the model result; never log or print transcript text in the worker.
  post({ type: 'result', text: typeof output?.text === 'string' ? output.text : '', chunks: Array.isArray(output?.chunks) ? output.chunks : [] });
}

globalThis.onmessage = (event: MessageEvent<WorkerRequest>) => {
  if (event.data?.type !== 'transcribe') return;
  transcribe(event.data).catch((error: unknown) => {
    post({ type: 'error', message: error instanceof Error ? error.message : 'Speech recognition failed.' });
  });
};
