export type PaletteColor = { hex: string; pixels: number; percentage: number };

export const IMAGE_PALETTE_LIMITS = {
  maxInputBytes: 64 * 1024 * 1024,
  maxDecodedPixels: 100_000_000,
  maxSamplePixels: 1_000_000,
} as const;

function toHex(value: number): string {
  return Math.max(0, Math.min(255, Math.round(value))).toString(16).padStart(2, '0');
}

/**
 * Extract a compact, approximate palette from RGBA pixels. Alpha is composited
 * over white and RGB values are grouped into 5-bit buckets to limit noise.
 */
export function extractImagePalette(
  width: number,
  height: number,
  rgba: ArrayLike<number>,
  maxColors = 8,
): PaletteColor[] {
  if (!Number.isSafeInteger(width) || !Number.isSafeInteger(height) || width < 1 || height < 1) {
    throw new Error('Image width and height must be positive integers.');
  }
  const totalPixels = width * height;
  if (!Number.isSafeInteger(totalPixels) || totalPixels > IMAGE_PALETTE_LIMITS.maxSamplePixels) {
    throw new Error('Palette sampling is limited to 1,000,000 pixels.');
  }
  if (rgba.length !== totalPixels * 4) throw new Error('RGBA data length does not match the image dimensions.');
  if (!Number.isSafeInteger(maxColors) || maxColors < 1 || maxColors > 16) {
    throw new Error('Choose between 1 and 16 palette colors.');
  }

  type Bucket = { count: number; r: number; g: number; b: number };
  const buckets = new Map<number, Bucket>();
  for (let index = 0; index < rgba.length; index += 4) {
    const alpha = Math.max(0, Math.min(255, Number(rgba[index + 3]))) / 255;
    const red = Math.round(Number(rgba[index]) * alpha + 255 * (1 - alpha));
    const green = Math.round(Number(rgba[index + 1]) * alpha + 255 * (1 - alpha));
    const blue = Math.round(Number(rgba[index + 2]) * alpha + 255 * (1 - alpha));
    const key = ((red >> 3) << 10) | ((green >> 3) << 5) | (blue >> 3);
    const bucket = buckets.get(key) ?? { count: 0, r: 0, g: 0, b: 0 };
    bucket.count += 1;
    bucket.r += red;
    bucket.g += green;
    bucket.b += blue;
    buckets.set(key, bucket);
  }

  return [...buckets.values()]
    .sort((a, b) => b.count - a.count || a.r - b.r || a.g - b.g || a.b - b.b)
    .slice(0, maxColors)
    .map((bucket) => ({
      hex: `#${toHex(bucket.r / bucket.count)}${toHex(bucket.g / bucket.count)}${toHex(bucket.b / bucket.count)}`,
      pixels: bucket.count,
      percentage: (bucket.count / totalPixels) * 100,
    }));
}

export function paletteToCss(colors: PaletteColor[]): string {
  if (!colors.length) throw new Error('A palette must contain at least one color.');
  return `:root {\n${colors.map((color, index) => `  --palette-${index + 1}: ${color.hex};`).join('\n')}\n}\n`;
}
