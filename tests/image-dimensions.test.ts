import assert from 'node:assert/strict';
import { inspectImageDimensions, runImageTool } from '../client/src/lib/second-tools/images';

type BitmapMock = { width: number; height: number; close: () => void };
const globals = globalThis as typeof globalThis & {
  createImageBitmap?: (file: Blob) => Promise<BitmapMock>;
};
const originalCreateImageBitmap = globals.createImageBitmap;
let closeCount = 0;
let decodeCount = 0;
let dimensions: [number, number] = [1920, 1080];

globals.createImageBitmap = async () => {
  decodeCount += 1;
  return {
    width: dimensions[0],
    height: dimensions[1],
    close: () => { closeCount += 1; },
  };
};

try {
  closeCount = 0;
  const result = await inspectImageDimensions(new Blob([new Uint8Array(2048)], { type: 'image/png' }));
  assert.deepEqual(result, {
    width: 1920,
    height: 1080,
    aspectRatio: 1920 / 1080,
    aspectRatioLabel: '16:9',
    megapixels: 2.0736,
    fileBytes: 2048,
    mimeType: 'image/png',
  });
  assert.equal(closeCount, 1, 'decoded bitmap must be released after a successful report');

  closeCount = 0;
  const noMime = await inspectImageDimensions(new Blob([new Uint8Array(16)]));
  assert.equal(noMime.mimeType, 'unknown', 'empty MIME type should still be attempted through browser decoding');
  assert.equal(closeCount, 1);

  const beforeOversize = decodeCount;
  const oversized = { size: 64 * 1024 * 1024 + 1, type: 'image/png' } as unknown as Blob;
  await assert.rejects(
    () => inspectImageDimensions(oversized),
    /up to 64 MiB/,
  );
  assert.equal(decodeCount, beforeOversize, 'oversize input must be rejected before browser decoding');
  await assert.rejects(
    () => inspectImageDimensions(new Blob([], { type: 'image/png' })),
    /nonempty image/,
  );

  const namedFile = Object.assign(new Blob([new Uint8Array(12)], { type: 'image/png' }), { name: 'sample.png' }) as File;
  const operation = await runImageTool({ op: 'imageDimensions' } as never, [namedFile], {});
  assert.equal(operation?.files[0].name, 'sample-dimensions.txt');
  assert.match(await operation!.files[0].blob.text(), /Dimensions: 1920 × 1080 px/);

  dimensions = [10000, 10001];
  closeCount = 0;
  await assert.rejects(
    () => inspectImageDimensions(new Blob([new Uint8Array(1)], { type: 'image/jpeg' })),
    /100-megapixel safety limit/,
  );
  assert.equal(closeCount, 1, 'decoded bitmap must be released when the safety limit rejects');

  await assert.rejects(
    () => inspectImageDimensions(new Blob([new Uint8Array(1)], { type: 'text/plain' })),
    /supported image/,
  );

  delete globals.createImageBitmap;
  await assert.rejects(
    () => inspectImageDimensions(new Blob([new Uint8Array(1)], { type: 'image/png' })),
    /ImageBitmap support/,
  );
  console.log('image-dimensions: passed (Node mocks; browser decode path and limits covered)');
} finally {
  if (originalCreateImageBitmap) globals.createImageBitmap = originalCreateImageBitmap;
  else delete globals.createImageBitmap;
}
