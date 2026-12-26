import assert from 'node:assert/strict';
import { extractVideoFrames, VIDEO_FRAME_LIMITS } from '../client/src/lib/video-frames';

class FakeVideo {
  duration = 5.2;
  videoWidth = 5000;
  videoHeight = 2500;
  private _currentTime = 0;
  readyState = 2;
  preload = '';
  muted = false;
  playsInline = false;
  src = '';
  private listeners = new Map<string, Set<(...args: unknown[]) => void>>();
  addEventListener(name: string, listener: (...args: unknown[]) => void) {
    const listeners = this.listeners.get(name) ?? new Set();
    listeners.add(listener);
    this.listeners.set(name, listeners);
  }
  removeEventListener(name: string, listener: (...args: unknown[]) => void) { this.listeners.get(name)?.delete(listener); }
  dispatch(name: string) { for (const listener of this.listeners.get(name) ?? []) listener(); }
  load() { queueMicrotask(() => this.dispatch('loadedmetadata')); }
  pause() {}
  removeAttribute(name: string) { if (name === 'src') this.src = ''; }
  remove() {}
  get currentTimeForTest() { return this._currentTime; }
  set currentTimeForTest(value: number) { this._currentTime = value; this.dispatch('seeked'); }
}

class FakeCanvas {
  width = 0;
  height = 0;
  getContext() {
    return { clearRect() {}, drawImage() {} } as unknown as CanvasRenderingContext2D;
  }
  toBlob(callback: (blob: Blob | null) => void) { callback(new Blob(['png'], { type: 'image/png' })); }
}

const originalDocument = globalThis.document;
const originalUrl = globalThis.URL;
const originalCreateElement = originalDocument?.createElement;
let createdUrls = 0;
let revokedUrls = 0;

Object.defineProperty(globalThis, 'URL', {
  configurable: true,
  value: {
    createObjectURL: () => { createdUrls += 1; return `blob:test-${createdUrls}`; },
    revokeObjectURL: () => { revokedUrls += 1; },
  },
});
Object.defineProperty(globalThis, 'document', {
  configurable: true,
  value: {
    createElement: (tag: string) => {
      if (tag === 'video') {
        const video = new FakeVideo();
        Object.defineProperty(video, 'currentTime', {
          get: () => video.currentTimeForTest,
          set: (value: number) => { video.currentTimeForTest = value; },
        });
        return video;
      }
      if (tag === 'canvas') return new FakeCanvas();
      throw new Error(`unexpected element ${tag}`);
    },
  },
});

try {
  const file = new File(['video'], 'my holiday video.mp4', { type: 'video/mp4' });
  const frames = await extractVideoFrames(file, 2, 4);
  assert.equal(frames.length, 3);
  assert.deepEqual(frames.map((frame) => frame.name), [
    'my-holiday-video-frame-0001-at-0-00s.png',
    'my-holiday-video-frame-0002-at-2-00s.png',
    'my-holiday-video-frame-0003-at-4-00s.png',
  ]);
  assert.deepEqual(frames.map((frame) => frame.timeSeconds), [0, 2, 4]);
  assert.deepEqual(frames.map((frame) => [frame.width, frame.height]), [[4096, 2048], [4096, 2048], [4096, 2048]]);
  assert.equal(frames.every((frame) => frame.blob.type === 'image/png'), true);
  assert.equal(createdUrls, 1);
  assert.equal(revokedUrls, 1);

  await assert.rejects(() => extractVideoFrames(file, 0.01, 2), /between 0.1 and/);
  await assert.rejects(() => extractVideoFrames(file, 1, VIDEO_FRAME_LIMITS.maxFrames + 1), /between 1 and 120/);
  await assert.rejects(() => extractVideoFrames(file, 1, 1.5), /integer/);

  const oversized = { name: 'large.mp4', size: VIDEO_FRAME_LIMITS.maxInputBytes + 1 } as File;
  await assert.rejects(() => extractVideoFrames(oversized, 1, 1), /512 MB/);

  console.log('video-frames: passed (local extraction, interval cap, PNG names/timestamps, scaling, limits, and cleanup)');
} finally {
  Object.defineProperty(globalThis, 'document', { configurable: true, value: originalDocument });
  Object.defineProperty(globalThis, 'URL', { configurable: true, value: originalUrl });
  if (originalDocument && originalCreateElement) originalDocument.createElement = originalCreateElement;
}
