import assert from 'node:assert/strict';
import { cropImagesInBatch, uniquePngName } from '../client/src/lib/image-batch-crop';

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
let drawArgs: unknown[][] = [];
let exportType = 'image/png';
let outputSize = 12;
let activeImages = 0;

class FakeCanvas {
  width = 0;
  height = 0;
  readonly context = {
    clearRect: (_x: number, _y: number, _width: number, _height: number) => { clearCount += 1; },
    drawImage: (...args: unknown[]) => { drawCount += 1; drawArgs.push(args); },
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

function installBrowser(width = 16, height = 9) {
  closeCount = 0;
  canvasCount = 0;
  drawCount = 0;
  clearCount = 0;
  drawArgs = [];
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
  installBrowser(16, 9);
  const widescreen = await cropImagesInBatch([namedImage('photos/sunset.jpg'), namedImage('sunset.png')], '1:1');
  assert.equal(widescreen.count, 2);
  assert.deepEqual(widescreen.items.map((item) => [item.name, item.width, item.height, item.crop, item.blob.type]), [
    ['sunset-cropped.png', 9, 9, { x: 3, y: 0, width: 9, height: 9 }, 'image/png'],
    ['sunset-cropped-2.png', 9, 9, { x: 3, y: 0, width: 9, height: 9 }, 'image/png'],
  ]);
  assert.equal(widescreen.items[0].aspectRatio, 1);
  assert.equal(closeCount, 2);
  assert.equal(activeImages, 0, 'images are closed before the next image is processed');
  assert.equal(canvasCount, 2);
  assert.equal(drawCount, 2);
  assert.equal(clearCount, 2, 'transparent canvas is cleared before drawing');

  installBrowser(1200, 900);
  const fourThree = await cropImagesInBatch([namedImage('landscape.png')], 4 / 3);
  assert.deepEqual(fourThree.items[0].crop, { x: 0, y: 0, width: 1200, height: 900 });

  installBrowser(900, 1200);
  const portrait = await cropImagesInBatch([namedImage('portrait.png')], '16:9');
  assert.deepEqual(portrait.items[0].crop, { x: 0, y: 347, width: 900, height: 506 });
  assert.equal(portrait.items[0].width / portrait.items[0].height, 900 / 506);

  installBrowser(10, 5);
  const centered = await cropImagesInBatch([namedImage('center.png')], 1);
  assert.deepEqual(centered.items[0].crop, { x: 2, y: 0, width: 5, height: 5 });
  assert.deepEqual(drawArgs[0].slice(1), [2, 0, 5, 5, 0, 0, 5, 5]);

  installBrowser();
  exportType = 'image/jpeg';
  await assert.rejects(() => cropImagesInBatch([namedImage('bad.png')], 1), /PNG export/i);
  assert.equal(closeCount, 1, 'bitmap is closed when encoding fails');
  assert.equal(activeImages, 0);

  installBrowser(100, 100);
  await assert.rejects(() => cropImagesInBatch([namedImage('large.png')], 1, { maxPixels: 9_999 }), /pixel limit/i);
  assert.equal(closeCount, 1, 'bitmap is closed when limits reject the image');

  installBrowser();
  await assert.rejects(() => cropImagesInBatch([new Blob([], { type: 'image/png' })], 1), /must not be empty/i);
  await assert.rejects(() => cropImagesInBatch([namedImage('too-large.png', 11)], 1, { maxInputBytesPerFile: 10 }), /per-file input size limit/i);
  await assert.rejects(() => cropImagesInBatch([namedImage('total-a.png', 6), namedImage('total-b.png', 5)], 1, { maxInputBytes: 10 }), /total input size limit/i);
  await assert.rejects(() => cropImagesInBatch([namedImage('a.png'), namedImage('b.png')], 1, { maxImages: 1 }), /Too many images/i);
  await assert.rejects(() => cropImagesInBatch([namedImage('a.png')], 0), /positive finite ratio/i);
  await assert.rejects(() => cropImagesInBatch([namedImage('a.png')], '16:0'), /positive number or a W:H ratio/i);
  await assert.rejects(() => cropImagesInBatch([namedImage('a.png')], 'bad' as never), /positive number or a W:H ratio/i);
  await assert.rejects(() => cropImagesInBatch([new Blob([new Uint8Array(1)], { type: 'text/plain' })], 1), /supported image/i);
  await assert.rejects(() => cropImagesInBatch([namedImage('a.png')], 1, { maxDimension: 0 }), /maxDimension/i);

  installBrowser();
  outputSize = 6;
  await cropImagesInBatch([namedImage('input-a.png'), namedImage('input-b.png')], 1, { maxTotalOutputBytes: 12 });
  await assert.rejects(() => cropImagesInBatch([namedImage('output-a.png'), namedImage('output-b.png'), namedImage('output-c.png')], 1, { maxTotalOutputBytes: 12 }), /total PNG output size limit/i);
  await assert.rejects(() => cropImagesInBatch([namedImage('output-too-large.png')], 1, { maxOutputBytes: 5 }), /PNG size limit/i);

  installBrowser();
  await cropImagesInBatch([], 16 / 9);
  const used = new Set<string>();
  assert.equal(uniquePngName(namedImage('../report?.jpg'), 0, used), 'report-cropped.png');
  assert.equal(uniquePngName(namedImage('report.jpg'), 1, used), 'report-cropped-2.png');
  assert.equal(uniquePngName(namedImage('REPORT.png'), 2, used), 'REPORT-cropped-3.png');

  console.log('image-batch-crop: passed (Node Canvas/ImageBitmap mocks; no real browser execution)');
} finally {
  if (originalBitmap) globals.createImageBitmap = originalBitmap;
  else delete globals.createImageBitmap;
  if (originalDocument) globals.document = originalDocument;
  else delete globals.document;
}
