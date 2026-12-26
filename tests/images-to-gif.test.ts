import assert from 'node:assert/strict';
import { encodeImagesToGif, GIF_LIMITS, type RgbaGifFrame } from '../client/src/lib/images-to-gif';

type DecodedGif = { width: number; height: number; delays: number[]; frames: number[][]; loopCount: number | undefined };

function readSubBlocks(bytes: Uint8Array, cursor: { value: number }): Uint8Array {
  const parts: number[] = [];
  while (true) {
    const size = bytes[cursor.value++];
    if (size === 0) break;
    for (let i = 0; i < size; i += 1) parts.push(bytes[cursor.value++]);
  }
  return Uint8Array.from(parts);
}

function lzwDecode(data: Uint8Array, minCodeSize: number, expectedLength: number): number[] {
  const clear = 1 << minCodeSize;
  const end = clear + 1;
  let codeSize = minCodeSize + 1;
  let nextCode = end + 1;
  let bitOffset = 0;
  const readCode = () => {
    let code = 0;
    for (let bit = 0; bit < codeSize; bit += 1) {
      code |= ((data[bitOffset >> 3] >> (bitOffset & 7)) & 1) << bit;
      bitOffset += 1;
    }
    return code;
  };
  let dictionary: number[][] = [];
  const reset = () => {
    dictionary = Array.from({ length: clear }, (_, i) => [i]);
    dictionary.push([], []);
    codeSize = minCodeSize + 1;
    nextCode = end + 1;
  };
  reset();
  const output: number[] = [];
  let previous: number[] | undefined;
  while (output.length < expectedLength && bitOffset + codeSize <= data.length * 8) {
    const code = readCode();
    if (code === clear) { reset(); previous = undefined; continue; }
    if (code === end) break;
    const entry = code < dictionary.length && dictionary[code].length
      ? dictionary[code]
      : previous ? [...previous, previous[0]] : [];
    if (!entry.length) throw new Error(`Invalid LZW code ${code}`);
    output.push(...entry);
    if (previous) dictionary.push([...previous, entry[0]]);
    previous = entry;
    nextCode += previous && previous.length ? 0 : 0;
    if (dictionary.length === (1 << codeSize) && codeSize < 12) codeSize += 1;
  }
  return output.slice(0, expectedLength);
}

function decodeGif(bytes: Uint8Array): DecodedGif {
  assert.equal(new TextDecoder().decode(bytes.subarray(0, 6)), 'GIF89a');
  const width = bytes[6] | (bytes[7] << 8);
  const height = bytes[8] | (bytes[9] << 8);
  const packed = bytes[10];
  const globalTable: number[][] = [];
  let cursor = 13;
  if (packed & 0x80) {
    const size = 2 ** ((packed & 7) + 1);
    for (let i = 0; i < size; i += 1) globalTable.push([bytes[cursor++], bytes[cursor++], bytes[cursor++]]);
  }
  const delays: number[] = [];
  const frames: number[][] = [];
  let pendingDelay = 0;
  let loopCount: number | undefined;
  while (bytes[cursor] !== 0x3b) {
    const marker = bytes[cursor++];
    if (marker === 0x21) {
      const label = bytes[cursor++];
      if (label === 0xf9) {
        assert.equal(bytes[cursor++], 4);
        cursor += 1;
        pendingDelay = (bytes[cursor] | (bytes[cursor + 1] << 8)) * 10;
        cursor += 2;
        cursor += 1;
        assert.equal(bytes[cursor++], 0);
      } else if (label === 0xff) {
        const size = bytes[cursor++];
        const app = new TextDecoder().decode(bytes.subarray(cursor, cursor + size));
        cursor += size;
        const blockCursor = { value: cursor };
        const body = readSubBlocks(bytes, blockCursor);
        cursor = blockCursor.value;
        if (app === 'NETSCAPE2.0' && body.length >= 3) loopCount = body[1] | (body[2] << 8);
      } else {
        const blockCursor = { value: cursor };
        readSubBlocks(bytes, blockCursor);
        cursor = blockCursor.value;
      }
    } else if (marker === 0x2c) {
      cursor += 8;
      const imagePacked = bytes[cursor++];
      const localTable: number[][] = [];
      if (imagePacked & 0x80) {
        const size = 2 ** ((imagePacked & 7) + 1);
        for (let i = 0; i < size; i += 1) localTable.push([bytes[cursor++], bytes[cursor++], bytes[cursor++]]);
      }
      const table = localTable.length ? localTable : globalTable;
      const minCodeSize = bytes[cursor++];
      const blockCursor = { value: cursor };
      const compressed = readSubBlocks(bytes, blockCursor);
      cursor = blockCursor.value;
      const indexes = lzwDecode(compressed, minCodeSize, width * height);
      const rgb: number[] = [];
      for (const index of indexes) rgb.push(...table[index]);
      frames.push(rgb);
      delays.push(pendingDelay);
      pendingDelay = 0;
    } else {
      throw new Error(`Unexpected GIF marker 0x${marker.toString(16)}`);
    }
  }
  return { width, height, delays, frames, loopCount };
}

function frame(width: number, height: number, data: number[]): RgbaGifFrame {
  return { width, height, data: Uint8Array.from(data) };
}

const redAndGreen = encodeImagesToGif([
  frame(2, 1, [255, 0, 0, 255, 255, 0, 0, 255]),
  frame(2, 1, [0, 255, 0, 255, 0, 255, 0, 255]),
], { frameDurationMs: 47 });
const decoded = decodeGif(redAndGreen.data);
assert.equal(redAndGreen.mimeType, 'image/gif');
assert.equal(decoded.width, 2);
assert.equal(decoded.height, 1);
assert.deepEqual(decoded.delays, [50, 50]);
assert.deepEqual(decoded.frames, [[255, 0, 0, 255, 0, 0], [0, 255, 0, 0, 255, 0]]);
assert.equal(decoded.loopCount, 0);
assert.equal(redAndGreen.actualFrameDurationMs, 50);
assert.equal(redAndGreen.totalDurationMs, 100);
assert.equal(redAndGreen.loopCount, 0);

const transparent = encodeImagesToGif([
  frame(1, 1, [0, 0, 255, 0]),
  frame(1, 1, [0, 0, 255, 128]),
], { frameDurationMs: 40 });
const transparentDecoded = decodeGif(transparent.data);
assert.deepEqual(transparentDecoded.frames[0], [255, 255, 255]);
assert.deepEqual(transparentDecoded.frames[1], [127, 127, 255]);
assert.deepEqual(transparentDecoded.delays, [40, 40]);

assert.equal(GIF_LIMITS.maxOutputBytes, 32 * 1024 * 1024);
await assert.rejects(
  async () => encodeImagesToGif([frame(1, 1, [0, 0, 0, 255])], { frameDurationMs: 40 }),
  /2–50/,
);
await assert.rejects(
  async () => encodeImagesToGif([frame(1, 1, [0, 0, 0, 255]), frame(2, 1, [0, 0, 0, 255, 0, 0, 0, 255])], { frameDurationMs: 40 }),
  /dimensions/,
);
await assert.rejects(
  async () => encodeImagesToGif([frame(1, 1, [0, 0, 0, 255]), frame(1, 1, [0, 0, 0])], { frameDurationMs: 40 }),
  /exactly 4/,
);
await assert.rejects(
  async () => encodeImagesToGif([frame(1, 1, [0, 0, 0, 255]), frame(1, 1, [0, 0, 0, 255])], { frameDurationMs: 39 }),
  /between 40 and 5000/,
);

console.log('images-to-gif: passed (encoded GIF decoded for frames, RGB order, delays, white alpha compositing, and loop count)');
