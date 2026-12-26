import assert from 'node:assert/strict';
import {
  IMAGE_WATERMARK_LIMITS,
  uniqueWatermarkPngName,
  watermarkImagesInBatch,
  type WatermarkPosition,
} from '../client/src/lib/image-batch-watermark';

const globals = globalThis as typeof globalThis & {
  createImageBitmap?: (file: Blob) => Promise<{ width: number; height: number; close: () => void }>;
  document?: Document;
};
const originalBitmap = globals.createImageBitmap;
const originalDocument = globals.document;
let closeCount = 0;
let canvasCount = 0;
let drawCount = 0;
let exportType = 'image/png';
let outputSize = 20;
let alpha = -1;
let font = '';
let fillTextCalls: unknown[][] = [];

class FakeCanvas {
  width = 0;
  height = 0;
  readonly context = {
    clearRect: (_x: number, _y: number, _w: number, _h: number) => undefined,
    save: () => undefined,
    restore: () => undefined,
    drawImage: (..._args: unknown[]) => { drawCount += 1; },
    fillText: (...args: unknown[]) => { fillTextCalls.push(args); },
    set globalAlpha(value: number) { alpha = value; },
    get globalAlpha() { return alpha; },
    set font(value: string) { font = value; },
    get font() { return font; },
    fillStyle: '',
    textAlign: 'center',
    textBaseline: 'middle',
  };
  getContext(kind: string) { return kind === '2d' ? this.context : null; }
  toBlob(callback: (blob: Blob | null) => void, type: string) {
    callback(exportType === type ? new Blob([new Uint8Array(outputSize)], { type }) : new Blob([new Uint8Array(outputSize)], { type: exportType }));
  }
}

function namedImage(name: string, size = 20): Blob {
  const image = new Blob([new Uint8Array(size)], { type: 'image/png' }) as Blob & { name: string };
  image.name = name;
  return image;
}

function installBrowser(width = 400, height = 200) {
  closeCount = 0; canvasCount = 0; drawCount = 0; exportType = 'image/png'; outputSize = 20; alpha = -1; font = ''; fillTextCalls = [];
  globals.createImageBitmap = async () => ({ width, height, close: () => { closeCount += 1; } });
  globals.document = { createElement: (tag: string) => { assert.equal(tag, 'canvas'); canvasCount += 1; return new FakeCanvas() as unknown as HTMLCanvasElement; } } as unknown as Document;
}

try {
  installBrowser();
  const result = await watermarkImagesInBatch([namedImage('photos/logo.jpg'), namedImage('logo.png')], {
    text: '© BMO', position: 'bottom-right', opacity: 0.42, relativeSize: 10,
  });
  assert.equal(result.count, 2);
  assert.deepEqual(result.items.map((item) => [item.name, item.width, item.height, item.blob.type]), [
    ['logo-watermarked.png', 400, 200, 'image/png'],
    ['logo-watermarked-2.png', 400, 200, 'image/png'],
  ]);
  assert.equal(closeCount, 2);
  assert.equal(canvasCount, 2);
  assert.equal(drawCount, 2);
  assert.equal(alpha, 0.42);
  assert.match(font, /20px/);
  assert.equal(fillTextCalls.length, 2);

  for (const position of ['top-left', 'top-center', 'top-right', 'middle-left', 'center', 'middle-right', 'bottom-left', 'bottom-center', 'bottom-right'] as WatermarkPosition[]) {
    installBrowser();
    await watermarkImagesInBatch([namedImage(`${position}.png`)], { text: 'x', position, opacity: 1, relativeSize: 1 });
  }

  installBrowser();
  exportType = 'image/jpeg';
  await assert.rejects(() => watermarkImagesInBatch([namedImage('bad.png')], { text: 'x', position: 'center', opacity: 1, relativeSize: 5 }), /PNG/i);
  assert.equal(closeCount, 1, 'bitmap is closed when encoding fails');

  installBrowser(100, 100);
  await assert.rejects(() => watermarkImagesInBatch([namedImage('large.png')], { text: 'x', position: 'center', opacity: 1, relativeSize: 5 }, { maxPixels: 9_999 }), /pixel limit/i);
  assert.equal(closeCount, 1, 'bitmap is closed when limits reject the image');

  installBrowser();
  await assert.rejects(() => watermarkImagesInBatch([namedImage('empty.png', 0)], { text: 'x', position: 'center', opacity: 1, relativeSize: 5 }), /must not be empty/i);
  await assert.rejects(() => watermarkImagesInBatch([namedImage('large-input.png', 11)], { text: 'x', position: 'center', opacity: 1, relativeSize: 5 }, { maxInputBytesPerFile: 10 }), /per-file input size limit/i);
  await assert.rejects(() => watermarkImagesInBatch([namedImage('a.png', 6), namedImage('b.png', 5)], { text: 'x', position: 'center', opacity: 1, relativeSize: 5 }, { maxInputBytes: 10 }), /total input size limit/i);
  await assert.rejects(() => watermarkImagesInBatch([namedImage('a.png'), namedImage('b.png')], { text: 'x', position: 'center', opacity: 1, relativeSize: 5 }, { maxImages: 1 }), /Too many images/i);
  await assert.rejects(() => watermarkImagesInBatch([namedImage('a.png')], { text: 'x', position: 'center', opacity: 2, relativeSize: 5 }), /opacity/i);
  await assert.rejects(() => watermarkImagesInBatch([namedImage('a.png')], { text: 'x', position: 'center', opacity: 1, relativeSize: 0 }), /relativeSize/i);
  await assert.rejects(() => watermarkImagesInBatch([namedImage('a.png')], { text: ' ', position: 'center', opacity: 1, relativeSize: 5 }), /non-empty/i);
  await assert.rejects(() => watermarkImagesInBatch([namedImage('a.png')], { text: 'x', position: 'invalid' as WatermarkPosition, opacity: 1, relativeSize: 5 }), /position/i);
  await assert.rejects(() => watermarkImagesInBatch([namedImage('a.png')], { text: 'x', position: 'center', opacity: 1, relativeSize: 5 }, { maxMemoryBytes: 1 }), /memory/i);

  assert.equal(IMAGE_WATERMARK_LIMITS.maxImages, 100);
  const used = new Set<string>();
  assert.equal(uniqueWatermarkPngName(namedImage('../report?.jpg'), 0, used), 'report-watermarked.png');
  assert.equal(uniqueWatermarkPngName(namedImage('report.jpg'), 1, used), 'report-watermarked-2.png');
  assert.deepEqual(await watermarkImagesInBatch([], { text: 'x', position: 'center', opacity: 0, relativeSize: 1 }), { items: [], count: 0 });
  console.log('image-batch-watermark: passed (Node Canvas/ImageBitmap mocks; no real browser execution)');
} finally {
  if (originalBitmap) globals.createImageBitmap = originalBitmap; else delete globals.createImageBitmap;
  if (originalDocument) globals.document = originalDocument; else delete globals.document;
}
