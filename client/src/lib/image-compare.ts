/**
 * A row-major RGBA image. `data` must contain exactly width * height * 4
 * bytes, in R, G, B, A order.
 */
export interface RgbaImage {
  readonly width: number;
  readonly height: number;
  readonly data: Uint8Array;
}

export interface ImageCompareOptions {
  /** A pixel differs when any channel's absolute difference is greater than this value. */
  readonly threshold?: number;
  /** Maximum number of pixels accepted by this operation. */
  readonly maxPixels?: number;
  /** Maximum number of bytes that may be allocated for the returned mask. */
  readonly maxOutputBytes?: number;
}

export interface ImageCompareResult {
  readonly width: number;
  readonly height: number;
  readonly differentPixels: number;
  readonly differenceRatio: number;
  /** Mean absolute difference across all four channels and all pixels. */
  readonly averageDifference: number;
  /** Transparent for equal pixels; opaque red for pixels over the threshold. */
  readonly mask: Uint8Array;
}

export const DEFAULT_MAX_PIXELS = 16_777_216;
export const DEFAULT_MAX_OUTPUT_BYTES = 64 * 1024 * 1024;

function assertSafePositiveInteger(value: number, name: string): void {
  if (!Number.isSafeInteger(value) || value <= 0) {
    throw new RangeError(`${name} must be a positive safe integer`);
  }
}

function validateImage(image: RgbaImage, name: string, maxPixels: number): number {
  if (image === null || typeof image !== "object") {
    throw new TypeError(`${name} must be an image object`);
  }
  assertSafePositiveInteger(image.width, `${name}.width`);
  assertSafePositiveInteger(image.height, `${name}.height`);

  const pixels = image.width * image.height;
  if (!Number.isSafeInteger(pixels) || pixels > maxPixels) {
    throw new RangeError(`${name} exceeds the ${maxPixels}-pixel safety limit`);
  }
  if (!(image.data instanceof Uint8Array)) {
    throw new TypeError(`${name}.data must be a Uint8Array`);
  }

  const expectedBytes = pixels * 4;
  if (image.data.length !== expectedBytes) {
    throw new RangeError(`${name}.data must contain exactly ${expectedBytes} RGBA bytes`);
  }
  return pixels;
}

/**
 * Compare two same-sized RGBA byte arrays without compositing them.
 *
 * All R, G, B, and A values are compared as stored. In particular, RGB values
 * hidden by alpha are intentionally included; callers that want composited
 * comparison should composite both images first against the same background.
 * `threshold` is inclusive: a channel difference equal to the threshold is
 * considered equal, while a larger difference makes the pixel different.
 */
export function compareRgbaImages(
  first: RgbaImage,
  second: RgbaImage,
  options: ImageCompareOptions = {},
): ImageCompareResult {
  const threshold = options.threshold ?? 0;
  const maxPixels = options.maxPixels ?? DEFAULT_MAX_PIXELS;
  const maxOutputBytes = options.maxOutputBytes ?? DEFAULT_MAX_OUTPUT_BYTES;

  if (!Number.isFinite(threshold) || threshold < 0 || threshold > 255) {
    throw new RangeError("threshold must be a number from 0 to 255");
  }
  if (!Number.isInteger(threshold)) {
    throw new RangeError("threshold must be an integer from 0 to 255");
  }
  assertSafePositiveInteger(maxPixels, "maxPixels");
  assertSafePositiveInteger(maxOutputBytes, "maxOutputBytes");

  const firstPixels = validateImage(first, "first", maxPixels);
  const secondPixels = validateImage(second, "second", maxPixels);
  if (first.width !== second.width || first.height !== second.height) {
    throw new RangeError("images must have identical width and height");
  }

  const outputBytes = firstPixels * 4;
  if (!Number.isSafeInteger(outputBytes) || outputBytes > maxOutputBytes) {
    throw new RangeError(`output mask exceeds the ${maxOutputBytes}-byte safety limit`);
  }

  const mask = new Uint8Array(outputBytes);
  let differentPixels = 0;
  let totalDifference = 0;

  for (let offset = 0; offset < outputBytes; offset += 4) {
    let pixelDifference = 0;
    for (let channel = 0; channel < 4; channel += 1) {
      const difference = Math.abs(first.data[offset + channel] - second.data[offset + channel]);
      totalDifference += difference;
      if (difference > pixelDifference) pixelDifference = difference;
    }
    if (pixelDifference > threshold) {
      differentPixels += 1;
      mask[offset] = 255;
      mask[offset + 3] = 255;
    }
  }

  return {
    width: first.width,
    height: first.height,
    differentPixels,
    differenceRatio: differentPixels / firstPixels,
    averageDifference: totalDifference / outputBytes,
    mask,
  };
}

export const compareImages = compareRgbaImages;
