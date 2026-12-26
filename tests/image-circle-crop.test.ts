import assert from 'node:assert/strict';
import { calculateCircleCropLayout, runImageTool } from '../client/src/lib/second-tools/images';

type DrawCall = { args: unknown[] };
const globals = globalThis as typeof globalThis & {
  createImageBitmap?: (file: Blob) => Promise<{ width: number; height: number; close: () => void }>;
  document?: Document;
};
const originalBitmap = globals.createImageBitmap;
const originalDocument = globals.document;

let drawCalls: DrawCall[] = [];
let clipped = false;
let filled = false;
let closeCount = 0;
class FakeCanvas {
  width = 0;
  height = 0;
  readonly context = {
    beginPath: () => undefined,
    arc: (..._args: number[]) => undefined,
    closePath: () => undefined,
    clip: () => { clipped = true; },
    fillRect: () => { filled = true; },
    drawImage: (...args: unknown[]) => { drawCalls.push({ args }); },
  };
  getContext(kind: string) { return kind === '2d' ? this.context : null; }
  toBlob(callback: (blob: Blob | null) => void, type: string) { callback(new Blob(['png'], { type })); }
}

try {
  assert.deepEqual(calculateCircleCropLayout(1200, 800), { sourceX: 200, sourceY: 0, sourceSize: 800, outputSize: 800 });
  assert.deepEqual(calculateCircleCropLayout(801, 1200), { sourceX: 0, sourceY: 199, sourceSize: 801, outputSize: 801 });
  assert.throws(() => calculateCircleCropLayout(0, 100), /dimensions/i);
  assert.throws(() => calculateCircleCropLayout(20_001, 100), /20,000|100-megapixel/i);
  assert.throws(() => calculateCircleCropLayout(10_000, 10_001), /100-megapixel|20,000/i);

  drawCalls = []; clipped = false; filled = false; closeCount = 0;
  globals.createImageBitmap = async () => ({ width: 1200, height: 800, close: () => { closeCount += 1; } });
  globals.document = {
    createElement: (tag: string) => { assert.equal(tag, 'canvas'); return new FakeCanvas() as unknown as HTMLCanvasElement; },
  } as unknown as Document;
  const result = await runImageTool(
    { op: 'imageCircleCrop', id: 'image-circle-crop', group: 'image-editing', form: 'none', accept: 'image/*', files: 1, title: { en: '', ar: '' }, description: { en: '', ar: '' }, fields: [], icon: (() => null) as never, category: 'image-editing', titleKey: '', descKey: '', searchTerms: [] },
    [new File([new Uint8Array([1, 2, 3])], 'wide-transparent.png', { type: 'image/png' })],
    {},
  );
  assert.equal(result?.files[0].name, 'wide-transparent-circle-crop.png');
  assert.equal(result?.files[0].type, 'image/png');
  assert.equal(clipped, true, 'output must use a circular clip');
  assert.equal(filled, false, 'output must not fill an opaque background');
  assert.equal(closeCount, 1, 'decoded bitmap must be released');
  assert.deepEqual(drawCalls[0].args.slice(1), [200, 0, 800, 800, 0, 0, 800, 800]);
  assert.match(result?.detail ?? '', /alpha|شفافية/i);

  await assert.rejects(() => runImageTool(
    { op: 'imageCircleCrop', id: 'image-circle-crop', group: 'image-editing', form: 'none', accept: 'image/*', files: 1, title: { en: '', ar: '' }, description: { en: '', ar: '' }, fields: [], icon: (() => null) as never, category: 'image-editing', titleKey: '', descKey: '', searchTerms: [] },
    [new File([new Uint8Array([1])], 'not-image.txt', { type: 'text/plain' })], {},
  ), /image up to 64 MiB/i);

  console.log('image-circle-crop: passed (geometry and mocked Canvas contract; Chromium smoke test is separate)');
} finally {
  if (originalBitmap) globals.createImageBitmap = originalBitmap;
  else delete globals.createImageBitmap;
  if (originalDocument) globals.document = originalDocument;
  else delete globals.document;
}
