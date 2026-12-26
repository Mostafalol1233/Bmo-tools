// @ts-expect-error gifenc 1.0.3 does not publish TypeScript declarations.
import * as gifencModule from 'gifenc';

const MIN_FRAMES = 2;
const MAX_FRAMES = 50;
const MAX_INPUT_PIXELS = 5_000_000;
const MIN_FRAME_DELAY_MS = 40;
const MAX_FRAME_DELAY_MS = 5_000;
const MAX_OUTPUT_BYTES = 32 * 1024 * 1024;
const GIF_LOOP_COUNT = 0;
const CHANNELS_PER_PIXEL = 4;

type GifEncoder = {
  writeFrame: (
    index: Uint8Array,
    width: number,
    height: number,
    options: { palette: number[][]; delay: number; repeat?: number },
  ) => void;
  finish: () => void;
  bytes: () => Uint8Array;
};

type GifencApi = {
  GIFEncoder: (options?: { initialCapacity?: number }) => GifEncoder;
  quantize: (rgba: Uint8Array, maxColors: number, options?: { format?: string }) => number[][];
  applyPalette: (rgba: Uint8Array, palette: number[][], format?: string) => Uint8Array;
};

const gifencNamespace = gifencModule as unknown as Partial<GifencApi> & { default?: Partial<GifencApi> };
const { GIFEncoder, quantize, applyPalette } = (typeof gifencNamespace.GIFEncoder === 'function'
  ? gifencNamespace
  : gifencNamespace.default) as GifencApi;

/** One row-major frame. `data` is exactly width * height * 4 bytes in R,G,B,A order. */
export interface RgbaGifFrame {
  readonly width: number;
  readonly height: number;
  readonly data: Uint8Array | Uint8ClampedArray;
}

export interface ImagesToGifOptions {
  /** One delay shared by every frame; GIF stores it rounded to centiseconds. */
  readonly frameDurationMs: number;
}

export interface ImagesToGifResult {
  readonly data: Uint8Array;
  readonly mimeType: 'image/gif';
  readonly width: number;
  readonly height: number;
  readonly frameCount: number;
  readonly requestedFrameDurationMs: number;
  /** Actual per-frame GIF delay after Math.round(duration / 10) centisecond rounding. */
  readonly actualFrameDurationMs: number;
  readonly totalDurationMs: number;
  /** GIF Netscape loop count: 0 means repeat forever. */
  readonly loopCount: 0;
  readonly outputBytes: number;
}

function invalid(message: string): never {
  throw new RangeError(message);
}

function validateFiniteInteger(value: number, name: string, minimum: number): void {
  if (!Number.isSafeInteger(value) || value < minimum) invalid(`${name} must be a safe integer >= ${minimum}.`);
}

/**
 * Encode 2–50 equal-sized RGBA frames as an endlessly looping GIF.
 *
 * Transparency is intentionally composited onto an opaque white background for every
 * frame; GIF alpha is not preserved. The input is never mutated.
 */
export function encodeImagesToGif(
  frames: readonly RgbaGifFrame[],
  options: ImagesToGifOptions,
): ImagesToGifResult {
  if (!Array.isArray(frames) || frames.length < MIN_FRAMES || frames.length > MAX_FRAMES) {
    invalid(`frames must contain ${MIN_FRAMES}–${MAX_FRAMES} frames.`);
  }
  if (!options || typeof options !== 'object' || !Number.isFinite(options.frameDurationMs)) {
    invalid('frameDurationMs must be a finite number.');
  }
  if (
    options.frameDurationMs < MIN_FRAME_DELAY_MS ||
    options.frameDurationMs > MAX_FRAME_DELAY_MS
  ) {
    invalid(`frameDurationMs must be between ${MIN_FRAME_DELAY_MS} and ${MAX_FRAME_DELAY_MS} ms.`);
  }

  const first = frames[0];
  if (!first || typeof first !== 'object') invalid('Every frame must be an object.');
  validateFiniteInteger(first.width, 'frame width', 1);
  validateFiniteInteger(first.height, 'frame height', 1);
  const pixelsPerFrame = first.width * first.height;
  if (!Number.isSafeInteger(pixelsPerFrame) || pixelsPerFrame * frames.length > MAX_INPUT_PIXELS) {
    invalid(`The input must contain at most ${MAX_INPUT_PIXELS} total pixels.`);
  }
  const expectedBytes = pixelsPerFrame * CHANNELS_PER_PIXEL;
  const opaqueFrames: Uint8Array[] = [];

  for (let frameNumber = 0; frameNumber < frames.length; frameNumber += 1) {
    const frame = frames[frameNumber];
    if (!frame || typeof frame !== 'object') invalid(`Frame ${frameNumber} must be an object.`);
    if (frame.width !== first.width || frame.height !== first.height) {
      invalid(`Frame ${frameNumber} must have dimensions ${first.width}x${first.height}.`);
    }
    if (!(frame.data instanceof Uint8Array || frame.data instanceof Uint8ClampedArray)) {
      invalid(`Frame ${frameNumber}.data must be a Uint8Array or Uint8ClampedArray.`);
    }
    if (frame.data.length !== expectedBytes) {
      invalid(`Frame ${frameNumber}.data must contain exactly ${expectedBytes} RGBA bytes.`);
    }

    // Make a byte-aligned copy and flatten alpha against white. This also prevents gifenc
    // from observing a caller's later mutation and keeps channel order explicitly R,G,B,A.
    const opaque = new Uint8Array(expectedBytes);
    for (let offset = 0; offset < expectedBytes; offset += CHANNELS_PER_PIXEL) {
      const alpha = frame.data[offset + 3];
      if (alpha === 255) {
        opaque[offset] = frame.data[offset];
        opaque[offset + 1] = frame.data[offset + 1];
        opaque[offset + 2] = frame.data[offset + 2];
      } else if (alpha === 0) {
        opaque[offset] = 255;
        opaque[offset + 1] = 255;
        opaque[offset + 2] = 255;
      } else {
        opaque[offset] = Math.round((frame.data[offset] * alpha + 255 * (255 - alpha)) / 255);
        opaque[offset + 1] = Math.round((frame.data[offset + 1] * alpha + 255 * (255 - alpha)) / 255);
        opaque[offset + 2] = Math.round((frame.data[offset + 2] * alpha + 255 * (255 - alpha)) / 255);
      }
      opaque[offset + 3] = 255;
    }
    opaqueFrames.push(opaque);
  }

  const centiseconds = Math.round(options.frameDurationMs / 10);
  const actualFrameDurationMs = centiseconds * 10;
  const encoder = GIFEncoder({ initialCapacity: Math.min(MAX_OUTPUT_BYTES, 4096) });
  for (let frameNumber = 0; frameNumber < opaqueFrames.length; frameNumber += 1) {
    const palette = quantize(opaqueFrames[frameNumber], 256, { format: 'rgb565' });
    const index = applyPalette(opaqueFrames[frameNumber], palette, 'rgb565');
    encoder.writeFrame(index, first.width, first.height, {
      palette,
      delay: actualFrameDurationMs,
      repeat: GIF_LOOP_COUNT,
    });
    if (encoder.bytes().length > MAX_OUTPUT_BYTES) {
      invalid(`The GIF output exceeds the ${MAX_OUTPUT_BYTES}-byte limit.`);
    }
  }
  encoder.finish();
  const data = encoder.bytes();
  if (data.length > MAX_OUTPUT_BYTES) invalid(`The GIF output exceeds the ${MAX_OUTPUT_BYTES}-byte limit.`);

  return {
    data,
    mimeType: 'image/gif',
    width: first.width,
    height: first.height,
    frameCount: frames.length,
    requestedFrameDurationMs: options.frameDurationMs,
    actualFrameDurationMs,
    totalDurationMs: actualFrameDurationMs * frames.length,
    loopCount: GIF_LOOP_COUNT,
    outputBytes: data.length,
  };
}

export const GIF_LIMITS = {
  minFrames: MIN_FRAMES,
  maxFrames: MAX_FRAMES,
  maxInputPixels: MAX_INPUT_PIXELS,
  minFrameDurationMs: MIN_FRAME_DELAY_MS,
  maxFrameDurationMs: MAX_FRAME_DELAY_MS,
  maxOutputBytes: MAX_OUTPUT_BYTES,
} as const;
