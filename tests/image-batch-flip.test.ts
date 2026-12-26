import assert from 'node:assert/strict';
import { flipImagesInBatch, uniquePngName } from '../client/src/lib/image-batch-flip';

const globals = globalThis as typeof globalThis & {
  createImageBitmap?: (file: Blob) => Promise<{ width: number; height: number; close: () => void }>;
  document?: Document;
};

const originalBitmap = globals.createImageBitmap;
const originalDocument = globals.document;

let closeCount = 0;
let canvasCount = 0;
let drawCount = 0;
let clearCount = 0;
let transformCalls: string[] = [];
let exportType = 'image/png';
let outputSize = 12;
let activeImages = 0;

class FakeCanvas {
  width = 0;
  height = 0;
  readonly context = {
    clearRect: (_x: number, _y: number, _width: number, _height: number) => { clearCount += 1; },
    save: () => undefined,
    restore: () => undefined,
    translate: (x: number, y: number) => { transformCalls.push(`translate:${x},${y}`); },
    scale: (x: number, y: number) => { transformCalls.push(`scale:${x},${y}`); },
    drawImage: (..._args: unknown[]) => { drawCount += 1; },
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

function installBrowser(width = 4, height = 3) {
  closeCount = 0;
  canvasCount = 0;
  drawCount = 0;
  clearCount = 0;
  transformCalls = [];
  exportType = 'image/png';
  outputSize = 12;
  activeImages = 0;
  globals.createImageBitmap = async () => {
    activeImages += 1;
    return { width, height, close: () => { closeCount += 1; activeImages -= 1; } };
  };
  globals.document = {
    createElement: (tag: string) => {
      assert.equal(tag, 'canvas');
      canvasCount += 1;
      return new FakeCanvas() as unknown as HTMLCanvasElement;
    },
  } as unknown as Document;
}

try {
  installBrowser();
  const result = await flipImagesInBatch([namedImage('photos/sunset.jpg'), namedImage('sunset.png')], 'horizontal');
  assert.equal(result.count, 2);
  assert.deepEqual(result.items.map((item) => [item.name, item.width, item.height, item.direction, item.blob.type]), [
    ['sunset-flipped.png', 4, 3, 'horizontal', 'image/png'],
    ['sunset-flipped-2.png', 4, 3, 'horizontal', 'image/png'],
  ]);
  assert.equal(closeCount, 2);
  assert.equal(activeImages, 0, 'images are closed before the next image is processed');
  assert.equal(canvasCount, 2);
  assert.equal(drawCount, 2);
  assert.equal(clearCount, 2, 'transparent canvas is cleared before drawing');
  assert.ok(transformCalls.includes('translate:4,0'));
  assert.ok(transformCalls.includes('scale:-1,1'));

  installBrowser(5, 2);
  await flipImagesInBatch([namedImage('wide.png')], 'vertical');
  assert.ok(transformCalls.includes('translate:0,2'));
  assert.ok(transformCalls.includes('scale:1,-1'));

  installBrowser();
  exportType = 'image/jpeg';
  await assert.rejects(() => flipImagesInBatch([namedImage('bad.png')], 'horizontal'), /PNG export/i);
  assert.equal(closeCount, 1, 'bitmap is closed when encoding fails');
  assert.equal(activeImages, 0);

  installBrowser(100, 100);
  await assert.rejects(() => flipImagesInBatch([namedImage('large.png')], 'horizontal', { maxPixels: 9_999 }), /pixel limit/i);
  assert.equal(closeCount, 1, 'bitmap is closed when limits reject the image');

  installBrowser();
  await assert.rejects(() => flipImagesInBatch([new Blob([], { type: 'image/png' })], 'horizontal'), /must not be empty/i);
  await assert.rejects(() => flipImagesInBatch([namedImage('too-large.png', 11)], 'horizontal', { maxInputBytesPerFile: 10 }), /per-file input size limit/i);
  await assert.rejects(() => flipImagesInBatch([namedImage('total-a.png', 6), namedImage('total-b.png', 5)], 'horizontal', { maxInputBytes: 10 }), /total input size limit/i);

  installBrowser();
  outputSize = 6;
  await flipImagesInBatch([namedImage('input-a.png'), namedImage('input-b.png')], 'horizontal', { maxTotalOutputBytes: 12 });
  await assert.rejects(() => flipImagesInBatch([namedImage('output-a.png'), namedImage('output-b.png'), namedImage('output-c.png')], 'horizontal', { maxTotalOutputBytes: 12 }), /total PNG output size limit/i);
  await assert.rejects(() => flipImagesInBatch([namedImage('output-too-large.png')], 'horizontal', { maxOutputBytes: 5 }), /PNG size limit/i);

  installBrowser();
  await flipImagesInBatch([], 'horizontal');
  await assert.rejects(() => flipImagesInBatch([namedImage('a.png'), namedImage('b.png')], 'horizontal', { maxImages: 1 }), /Too many images/i);
  await assert.rejects(() => flipImagesInBatch([namedImage('a.png')], 'diagonal' as never), /horizontal or vertical/i);
  await assert.rejects(() => flipImagesInBatch([new Blob([new Uint8Array(1)], { type: 'text/plain' })], 'horizontal'), /supported image/i);

  const used = new Set<string>();
  assert.equal(uniquePngName(namedImage('../report?.jpg'), 0, used), 'report-flipped.png');
  assert.equal(uniquePngName(namedImage('report.jpg'), 1, used), 'report-flipped-2.png');
  assert.equal(uniquePngName(namedImage('report.jpg'), 2, used), 'report-flipped-3.png');

  console.log('image-batch-flip: passed (Node Canvas/ImageBitmap mocks; no real browser execution)');
} finally {
  if (originalBitmap) globals.createImageBitmap = originalBitmap;
  else delete globals.createImageBitmap;
  if (originalDocument) globals.document = originalDocument;
  else delete globals.document;
}
