/** Browser-only extraction of timestamped PNG frames from a local video File. */

export const VIDEO_FRAME_LIMITS = {
  maxInputBytes: 512 * 1024 * 1024,
  maxFrames: 120,
  maxDurationSeconds: 30 * 60,
  minIntervalSeconds: 0.1,
  maxIntervalSeconds: 60 * 60,
  maxDimension: 4096,
  maxOutputBytes: 64 * 1024 * 1024,
} as const;

export type VideoFrame = {
  name: string;
  blob: Blob;
  timeSeconds: number;
  width: number;
  height: number;
};

function error(message: string): never {
  throw new Error(message);
}

function validateArguments(file: File, intervalSeconds: number, maxFrames: number): void {
  const fileConstructor = typeof File === 'undefined' ? undefined : File;
  if ((!fileConstructor || !(file instanceof fileConstructor)) && (!file || typeof file.size !== 'number' || typeof file.name !== 'string')) {
    error('A local video File is required.');
  }
  if (file.size > VIDEO_FRAME_LIMITS.maxInputBytes) {
    error(`Video input exceeds the ${VIDEO_FRAME_LIMITS.maxInputBytes / 1024 / 1024} MB limit.`);
  }
  if (!Number.isFinite(intervalSeconds) || intervalSeconds < VIDEO_FRAME_LIMITS.minIntervalSeconds || intervalSeconds > VIDEO_FRAME_LIMITS.maxIntervalSeconds) {
    error(`Frame interval must be between ${VIDEO_FRAME_LIMITS.minIntervalSeconds} and ${VIDEO_FRAME_LIMITS.maxIntervalSeconds} seconds.`);
  }
  if (!Number.isInteger(maxFrames) || maxFrames < 1 || maxFrames > VIDEO_FRAME_LIMITS.maxFrames) {
    error(`Maximum frames must be an integer between 1 and ${VIDEO_FRAME_LIMITS.maxFrames}.`);
  }
}

function safeStem(name: string): string {
  const withoutExtension = name.replace(/\.[^./\\]*$/, '');
  const stem = withoutExtension.replace(/[^a-zA-Z0-9._-]+/g, '-').replace(/^-+|-+$/g, '');
  return stem || 'video';
}

function formatTime(seconds: number): string {
  return seconds.toFixed(2).replace('.', '-');
}

function canvasFor(video: HTMLVideoElement): { element: HTMLCanvasElement; context: CanvasRenderingContext2D } {
  const scale = Math.min(1, VIDEO_FRAME_LIMITS.maxDimension / video.videoWidth, VIDEO_FRAME_LIMITS.maxDimension / video.videoHeight);
  const element = document.createElement('canvas');
  element.width = Math.max(1, Math.round(video.videoWidth * scale));
  element.height = Math.max(1, Math.round(video.videoHeight * scale));
  const context = element.getContext('2d');
  if (!context) error('Canvas 2D is not available in this browser.');
  return { element, context };
}

function canvasPng(canvas: HTMLCanvasElement): Promise<Blob> {
  return new Promise((resolve, reject) => {
    canvas.toBlob((blob) => blob ? resolve(blob) : reject(new Error('The video frame could not be encoded as PNG.')), 'image/png');
  });
}

function loadVideo(file: File): Promise<{ video: HTMLVideoElement; cleanup: () => void }> {
  return new Promise((resolve, reject) => {
    const video = document.createElement('video');
    const objectUrl = URL.createObjectURL(file);
    let settled = false;
    const cleanup = () => {
      video.pause();
      video.removeAttribute('src');
      video.load();
      video.remove();
      URL.revokeObjectURL(objectUrl);
    };
    const fail = () => {
      if (settled) return;
      settled = true;
      cleanup();
      reject(new Error(`This browser cannot decode “${file.name}”. Try a supported MP4 or WebM file.`));
    };
    video.preload = 'metadata';
    video.muted = true;
    video.playsInline = true;
    video.src = objectUrl;
    video.addEventListener('loadedmetadata', () => {
      if (!Number.isFinite(video.duration) || video.duration < 0 || video.videoWidth < 1 || video.videoHeight < 1) {
        fail();
        return;
      }
      if (video.duration > VIDEO_FRAME_LIMITS.maxDurationSeconds) {
        settled = true;
        cleanup();
        reject(new Error(`Video duration exceeds the ${VIDEO_FRAME_LIMITS.maxDurationSeconds / 60}-minute limit.`));
        return;
      }
      settled = true;
      resolve({ video, cleanup });
    }, { once: true });
    video.addEventListener('error', fail, { once: true });
    video.load();
  });
}

function seekTo(video: HTMLVideoElement, seconds: number): Promise<void> {
  const target = Math.max(0, Math.min(seconds, Math.max(0, video.duration - 0.001)));
  if (Math.abs(video.currentTime - target) < 0.01 && video.readyState >= 2) return Promise.resolve();
  return new Promise((resolve, reject) => {
    const onSeeked = () => { removeListeners(); resolve(); };
    const onError = () => { removeListeners(); reject(new Error('Could not seek to the requested video time.')); };
    const removeListeners = () => {
      video.removeEventListener('seeked', onSeeked);
      video.removeEventListener('error', onError);
    };
    video.addEventListener('seeked', onSeeked, { once: true });
    video.addEventListener('error', onError, { once: true });
    try { video.currentTime = target; } catch (cause) { removeListeners(); reject(cause); }
  });
}

/**
 * Extracts PNG frames locally in the browser at `intervalSeconds`, starting at 0.
 * The last requested timestamp is included when it falls on the interval; output
 * is capped by `maxFrames`. No input bytes leave the browser.
 */
export async function extractVideoFrames(file: File, intervalSeconds: number, maxFrames: number): Promise<VideoFrame[]> {
  validateArguments(file, intervalSeconds, maxFrames);
  const loaded = await loadVideo(file);
  const { video, cleanup } = loaded;
  const stem = safeStem(file.name);
  const frames: VideoFrame[] = [];
  let outputBytes = 0;
  try {
    const { element, context } = canvasFor(video);
    for (let index = 0; index < maxFrames; index += 1) {
      const requestedTime = index * intervalSeconds;
      if (requestedTime > video.duration + 0.001) break;
      await seekTo(video, requestedTime);
      context.clearRect(0, 0, element.width, element.height);
      context.drawImage(video, 0, 0, element.width, element.height);
      const blob = await canvasPng(element);
      outputBytes += blob.size;
      if (outputBytes > VIDEO_FRAME_LIMITS.maxOutputBytes) {
        error(`Extracted PNG output exceeds the ${VIDEO_FRAME_LIMITS.maxOutputBytes / 1024 / 1024} MB limit.`);
      }
      const timeSeconds = Math.max(0, Math.min(video.currentTime, video.duration));
      frames.push({
        name: `${stem}-frame-${String(index + 1).padStart(4, '0')}-at-${formatTime(timeSeconds)}s.png`,
        blob,
        timeSeconds,
        width: element.width,
        height: element.height,
      });
    }
    return frames;
  } finally {
    cleanup();
  }
}
