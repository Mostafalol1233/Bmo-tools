import assert from 'node:assert/strict';
import { deflateSync } from 'node:zlib';
import { PDFDocument } from 'pdf-lib';
import { createPdfFromImages, getPdfImageDimensions, planPdfImagePages } from '../client/src/lib/second-tools/pdf';

function crc32(bytes: Uint8Array): number {
  let crc = 0xffffffff;
  for (const byte of bytes) {
    crc ^= byte;
    for (let bit = 0; bit < 8; bit += 1) crc = (crc >>> 1) ^ ((crc & 1) ? 0xedb88320 : 0);
  }
  return (crc ^ 0xffffffff) >>> 0;
}

function pngChunk(name: string, data: Uint8Array): Buffer {
  const type = Buffer.from(name, 'ascii');
  const crcInput = Buffer.concat([type, Buffer.from(data)]);
  const crc = Buffer.alloc(4);
  crc.writeUInt32BE(crc32(crcInput));
  const length = Buffer.alloc(4);
  length.writeUInt32BE(data.byteLength);
  return Buffer.concat([length, type, Buffer.from(data), crc]);
}

function tinyPng(width: number, height: number): Buffer {
  const header = Buffer.alloc(13);
  header.writeUInt32BE(width, 0);
  header.writeUInt32BE(height, 4);
  header[8] = 8;
  header[9] = 6;
  const row = Buffer.alloc(1 + width * 4);
  row[0] = 0;
  row.fill(255, 1);
  const pixels = Buffer.concat(Array.from({ length: height }, () => row));
  return Buffer.concat([
    Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]),
    pngChunk('IHDR', header),
    pngChunk('IDAT', deflateSync(pixels)),
    pngChunk('IEND', Buffer.alloc(0)),
  ]);
}

assert.deepEqual(getPdfImageDimensions(new Uint8Array(tinyPng(2, 3)), 'image/png'), { width: 2, height: 3 });
const jpegHeader = new Uint8Array([0xff, 0xd8, 0xff, 0xc0, 0x00, 0x0b, 8, 0, 2, 0, 3, 1, 1, 0x11, 0, 0xff, 0xd9]);
assert.deepEqual(getPdfImageDimensions(jpegHeader, 'image/jpeg'), { width: 3, height: 2 });
assert.throws(() => getPdfImageDimensions(new Uint8Array([1, 2, 3]), 'image/png'), /valid PNG/);

const pagePlan = planPdfImagePages([{ width: 2000, height: 1000 }, { width: 400, height: 800 }]);
assert.deepEqual(pagePlan.map(({ width, height }) => [width, height]), [[1440, 720], [400, 800]]);
assert.throws(() => planPdfImagePages([{ width: 20_000, height: 2000 }]), /limited to 20,000,000 pixels/);
assert.throws(() => planPdfImagePages(Array.from({ length: 3 }, () => ({ width: 4000, height: 4000 }))), /limited to 40,000,000 pixels/);
assert.throws(() => planPdfImagePages([{ width: 20_001, height: 1 }]), /side is limited/);

const files = [
  new File([tinyPng(4, 3)], 'portrait.png', { type: 'image/png' }),
  new File([tinyPng(2, 1)], 'landscape.png', { type: 'image/png' }),
];
const progress: number[] = [];
const pdfBytes = await createPdfFromImages(files, (value) => progress.push(value));
const pdf = await PDFDocument.load(pdfBytes);
assert.equal(pdf.getPageCount(), 2);
assert.deepEqual(pdf.getPages().map((page) => [page.getWidth(), page.getHeight()]), [[4, 3], [2, 1]]);
assert.deepEqual(progress, [50, 100]);
await assert.rejects(() => createPdfFromImages([new File(['bad'], 'wrong.gif', { type: 'image/gif' })]), /PNG or JPEG/);

console.log('PDF image conversion tests passed: PNG output, JPEG dimensions, proportional sizing, and resource limits.');
