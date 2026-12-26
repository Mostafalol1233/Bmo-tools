import assert from 'node:assert/strict';
import { secondToolById } from '../client/src/lib/second-tool-catalog';
import { runImageTool } from '../client/src/lib/second-tools/images';

let encodedType = '';
let encodedQuality = 0;
let fallbackType: string | null = null;
const canvasCalls: string[] = [];

function fakeCanvas(): HTMLCanvasElement {
  const context = {
    fillStyle: '',
    fillRect: () => canvasCalls.push('fillRect'),
    drawImage: () => canvasCalls.push('drawImage'),
  };
  return {
    width: 0,
    height: 0,
    getContext: () => context,
    toBlob: (callback: BlobCallback, type?: string, quality?: number) => {
      encodedType = type || '';
      encodedQuality = quality ?? 0;
      callback(new Blob(['encoded'], { type: fallbackType ?? type ?? 'image/png' }));
    },
  } as unknown as HTMLCanvasElement;
}

const originalDocument = Object.getOwnPropertyDescriptor(globalThis, 'document');
const originalCreateImageBitmap = globalThis.createImageBitmap;
Object.defineProperty(globalThis, 'document', { configurable: true, writable: true, value: { createElement: () => fakeCanvas() } });
Object.defineProperty(globalThis, 'createImageBitmap', {
  configurable: true,
  writable: true,
  value: async () => ({ width: 2, height: 1, close: () => undefined }) as ImageBitmap,
});

try {
  const png = await runImageTool(secondToolById['image-to-png'], [new File(['source'], 'source.png', { type: 'image/png' })], {});
  assert.equal(png?.files[0].name, 'source-converted.png');
  assert.equal(png?.files[0].type, 'image/png');
  assert.equal(encodedType, 'image/png');
  assert.deepEqual(canvasCalls, ['drawImage'], 'PNG conversion preserves alpha without painting an opaque background');

  canvasCalls.length = 0;
  const jpg = await runImageTool(secondToolById['image-to-jpg'], [new File(['source'], 'source.png', { type: 'image/png' })], { quality: '0.75' });
  assert.equal(jpg?.files[0].name, 'source-converted.jpg');
  assert.equal(jpg?.files[0].type, 'image/jpeg');
  assert.equal(encodedType, 'image/jpeg');
  assert.equal(encodedQuality, 0.75);
  assert.deepEqual(canvasCalls, ['fillRect', 'drawImage'], 'JPEG conversion paints a white background before drawing transparency');

  fallbackType = null;
  const webp = await runImageTool(secondToolById['image-to-webp'], [new File(['source'], 'source.png', { type: 'image/png' })], { quality: '0.8' });
  assert.equal(webp?.files[0].name, 'source-converted.webp');
  assert.equal(webp?.files[0].type, 'image/webp');
  assert.equal(encodedQuality, 0.8);

  const ico = await runImageTool(secondToolById['image-to-ico'], [new File(['source'], 'source.png', { type: 'image/png' })], {});
  assert.equal(ico?.files[0].name, 'source-favicon.ico');
  assert.equal(ico?.files[0].type, 'image/x-icon');
  const icoBytes = new DataView(await ico!.files[0].blob.arrayBuffer());
  assert.equal(icoBytes.getUint16(2, true), 1, 'ICO container type');
  assert.equal(icoBytes.getUint16(4, true), 1, 'one ICO image entry');
  assert.equal(icoBytes.getUint16(10, true), 1, 'ICO color planes');
  assert.equal(icoBytes.getUint16(12, true), 32, 'ICO bit depth');
  assert.equal(icoBytes.getUint32(14, true), 7, 'embedded PNG byte length');
  assert.equal(icoBytes.getUint32(18, true), 22, 'embedded PNG offset');

  fallbackType = 'image/png';
  await assert.rejects(
    () => runImageTool(secondToolById['image-to-webp'], [new File(['source'], 'source.png', { type: 'image/png' })], { quality: '0.8' }),
    /does not support WebP output/,
  );
  fallbackType = null;
  await assert.rejects(
    () => runImageTool(secondToolById['image-to-jpg'], [new File(['source'], 'source.png', { type: 'image/png' })], { quality: '1.2' }),
    /between 0.1 and 1/,
  );

  const restrictedCases = [
    { id: 'jpg-to-png', file: new File(['source'], 'source.jpg', { type: 'image/jpeg' }), output: 'source-converted.png', type: 'image/png', whiteBackground: false },
    { id: 'png-to-jpg', file: new File(['source'], 'source.png', { type: 'image/png' }), output: 'source-converted.jpg', type: 'image/jpeg', whiteBackground: true },
    { id: 'jpg-to-webp', file: new File(['source'], 'source.jpg', { type: 'image/jpeg' }), output: 'source-converted.webp', type: 'image/webp', whiteBackground: false },
    { id: 'png-to-webp', file: new File(['source'], 'source.png', { type: 'image/png' }), output: 'source-converted.webp', type: 'image/webp', whiteBackground: false },
    { id: 'webp-to-jpg', file: new File(['source'], 'source.webp', { type: 'image/webp' }), output: 'source-converted.jpg', type: 'image/jpeg', whiteBackground: true },
    { id: 'webp-to-png', file: new File(['source'], 'source.webp', { type: 'image/webp' }), output: 'source-converted.png', type: 'image/png', whiteBackground: false },
    { id: 'avif-to-jpg', file: new File(['source'], 'source.avif', { type: 'image/avif' }), output: 'source-converted.jpg', type: 'image/jpeg', whiteBackground: true },
    { id: 'avif-to-png', file: new File(['source'], 'source.avif', { type: 'image/avif' }), output: 'source-converted.png', type: 'image/png', whiteBackground: false },
    { id: 'bmp-to-png', file: new File(['source'], 'source.bmp', { type: 'image/bmp' }), output: 'source-converted.png', type: 'image/png', whiteBackground: false },
    { id: 'gif-to-png', file: new File(['source'], 'source.gif', { type: 'image/gif' }), output: 'source-converted.png', type: 'image/png', whiteBackground: false },
  ] as const;
  for (const testCase of restrictedCases) {
    canvasCalls.length = 0;
    const converted = await runImageTool(secondToolById[testCase.id], [testCase.file], { quality: '0.85' });
    assert.equal(converted?.files[0].name, testCase.output, `${testCase.id} output filename`);
    assert.equal(converted?.files[0].type, testCase.type, `${testCase.id} output MIME type`);
    assert.equal(encodedType, testCase.type, `${testCase.id} canvas target type`);
    assert.equal(canvasCalls.includes('fillRect'), testCase.whiteBackground, `${testCase.id} background handling`);
  }
  await assert.rejects(
    () => runImageTool(secondToolById['jpg-to-png'], [new File(['source'], 'wrong.png', { type: 'image/png' })], {}),
    /Choose a JPEG image/,
  );
} finally {
  if (originalDocument) Object.defineProperty(globalThis, 'document', originalDocument);
  else delete (globalThis as typeof globalThis & { document?: Document }).document;
  Object.defineProperty(globalThis, 'createImageBitmap', { configurable: true, writable: true, value: originalCreateImageBitmap });
}

console.log('image format conversion: PNG alpha, JPEG white background/quality, WebP capability handling, and quality validation passed');
