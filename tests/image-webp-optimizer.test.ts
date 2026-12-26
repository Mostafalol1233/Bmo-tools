import assert from 'node:assert/strict';
import { optimizeImageToWebp } from '../client/src/lib/image-webp-optimizer';

const globals = globalThis as typeof globalThis & {
  createImageBitmap?: (file: Blob) => Promise<{ width: number; height: number; close: () => void }>;
  document?: Document;
};

const originalBitmap = globals.createImageBitmap;
const originalDocument = globals.document;

let lastCanvas: FakeCanvas | undefined;
let closeCount = 0;
let requestedQuality = -1;
let exportType: string = 'image/webp';
let outputSize = 120;

class FakeCanvas {
  width = 0;
  height = 0;
  readonly context = {
    clearRect: (_x: number, _y: number, _width: number, _height: number) => undefined,
    drawImage: (..._args: unknown[]) => undefined,
  };

  getContext(kind: string) {
    return kind === '2d' ? this.context : null;
  }

  toBlob(callback: (blob: Blob | null) => void, type: string, quality?: number) {
    requestedQuality = quality ?? -1;
    callback(exportType === type ? new Blob([new Uint8Array(outputSize)], { type }) : new Blob([new Uint8Array(outputSize)], { type: exportType }));
  }
}

function installBrowser(width = 4000, height = 2000) {
  closeCount = 0;
  requestedQuality = -1;
  exportType = 'image/webp';
  outputSize = 120;
  globals.createImageBitmap = async () => ({ width, height, close: () => { closeCount += 1; } });
  lastCanvas = undefined;
  globals.document = {
    createElement: (tag: string) => {
      assert.equal(tag, 'canvas');
      lastCanvas = new FakeCanvas();
      return lastCanvas as unknown as HTMLCanvasElement;
    },
  } as unknown as Document;
}

try {
  installBrowser();
  const input = new Blob([new Uint8Array(1000)], { type: 'image/png' });
  const result = await optimizeImageToWebp(input, { maxWidth: 1000, maxHeight: 1000, quality: 0.63 });
  assert.equal(result.width, 1000);
  assert.equal(result.height, 500);
  assert.equal(result.blob.type, 'image/webp');
  assert.equal(result.originalBytes, 1000);
  assert.equal(result.outputBytes, 120);
  assert.equal(result.sizeDifferenceBytes, 880);
  assert.equal(result.sizeDifferencePercent, 88);
  assert.equal(requestedQuality, 0.63);
  assert.equal(closeCount, 1);
  assert.equal(lastCanvas?.width, 0);
  assert.equal(lastCanvas?.height, 0);

  installBrowser(100, 100);
  await assert.rejects(() => optimizeImageToWebp(new Blob([new Uint8Array(10)], { type: 'image/png' }), { maxMemoryBytes: 40_001 }), /memory/i);
  assert.equal(closeCount, 1, 'decoded bitmap must be released when memory validation fails');

  installBrowser(100, 100);
  exportType = 'image/png';
  await assert.rejects(() => optimizeImageToWebp(new Blob([new Uint8Array(10)], { type: 'image/png' })), /WebP export/i);
  assert.equal(closeCount, 1);
  assert.equal(lastCanvas?.width, 0);

  installBrowser(3, 2);
  outputSize = 600;
  const grew = await optimizeImageToWebp(new Blob([new Uint8Array(500)], { type: 'image/jpeg' }));
  assert.equal(grew.sizeDifferenceBytes, -100);
  assert.equal(grew.sizeDifferencePercent, -20);

  await assert.rejects(() => optimizeImageToWebp(new Blob([new Uint8Array(2)], { type: 'text/plain' })), /supported image/i);
  await assert.rejects(() => optimizeImageToWebp(new Blob([new Uint8Array(2)], { type: 'image/png' }), { quality: 1.1 }), /quality/i);

  console.log('image-webp-optimizer: passed (Node mocks; no real browser execution)');
} finally {
  if (originalBitmap) globals.createImageBitmap = originalBitmap;
  else delete globals.createImageBitmap;
  if (originalDocument) globals.document = originalDocument;
  else delete globals.document;
}
