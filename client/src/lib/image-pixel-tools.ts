export type VisibleImageBounds = { x: number; y: number; width: number; height: number; visiblePixels: number };
export type RgbColor = readonly [number, number, number];

function assertRgba(rgba: ArrayLike<number>, width?: number, height?: number) {
  if (!Number.isSafeInteger(rgba.length) || rgba.length % 4 !== 0) throw new Error('Pixel data must contain complete four-byte RGBA pixels.');
  if (width !== undefined && height !== undefined && (!Number.isSafeInteger(width) || !Number.isSafeInteger(height) || width < 1 || height < 1 || width * height * 4 !== rgba.length)) {
    throw new Error('Image dimensions do not match the RGBA pixel data.');
  }
}

/** Return the smallest rectangle containing pixels whose alpha exceeds the threshold. */
export function findVisibleImageBounds(rgba: ArrayLike<number>, width: number, height: number, alphaThreshold = 0): VisibleImageBounds | null {
  assertRgba(rgba, width, height);
  if (!Number.isInteger(alphaThreshold) || alphaThreshold < 0 || alphaThreshold > 254) throw new Error('Alpha threshold must be an integer from 0 to 254.');
  let left = width; let top = height; let right = -1; let bottom = -1; let visiblePixels = 0;
  for (let y = 0; y < height; y += 1) for (let x = 0; x < width; x += 1) {
    const alpha = Number(rgba[(y * width + x) * 4 + 3]);
    if (!Number.isFinite(alpha) || alpha < 0 || alpha > 255) throw new Error('Alpha channel values must be finite bytes from 0 to 255.');
    if (alpha <= alphaThreshold) continue;
    visiblePixels += 1;
    left = Math.min(left, x); top = Math.min(top, y); right = Math.max(right, x); bottom = Math.max(bottom, y);
  }
  if (right < left || bottom < top) return null;
  return { x: left, y: top, width: right - left + 1, height: bottom - top + 1, visiblePixels };
}

/** Produce an opaque grayscale PNG-ready image whose luminance equals source alpha. */
export function createAlphaMask(rgba: ArrayLike<number>): Uint8ClampedArray {
  assertRgba(rgba);
  const output = new Uint8ClampedArray(rgba.length);
  for (let offset = 0; offset < rgba.length; offset += 4) {
    const alpha = Number(rgba[offset + 3]);
    if (!Number.isFinite(alpha) || alpha < 0 || alpha > 255) throw new Error('Alpha channel values must be finite bytes from 0 to 255.');
    output[offset] = alpha; output[offset + 1] = alpha; output[offset + 2] = alpha; output[offset + 3] = 255;
  }
  return output;
}

/** Replace RGB values inside an Euclidean tolerance, preserving alpha. */
export function replaceImageColor(rgba: ArrayLike<number>, target: RgbColor, replacement: RgbColor, tolerance: number): { data: Uint8ClampedArray; replacedPixels: number } {
  assertRgba(rgba);
  if (![...target, ...replacement].every((value) => Number.isInteger(value) && value >= 0 && value <= 255)) throw new Error('Target and replacement colors must contain RGB bytes.');
  if (!Number.isFinite(tolerance) || tolerance < 0 || tolerance > 442) throw new Error('Color tolerance must be from 0 to 442.');
  const output = new Uint8ClampedArray(rgba.length); output.set(Array.from(rgba));
  let replacedPixels = 0;
  for (let offset = 0; offset < output.length; offset += 4) {
    const alpha = output[offset + 3];
    if (!alpha) continue;
    const distance = Math.hypot(output[offset] - target[0], output[offset + 1] - target[1], output[offset + 2] - target[2]);
    if (distance <= tolerance) {
      output[offset] = replacement[0]; output[offset + 1] = replacement[1]; output[offset + 2] = replacement[2];
      replacedPixels += 1;
    }
  }
  return { data: output, replacedPixels };
}
