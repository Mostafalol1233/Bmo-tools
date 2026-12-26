export const IMAGE_ASCII_LIMITS = {
  minColumns: 20,
  maxColumns: 240,
  maxRows: 2_000,
  maxSourceSide: 20_000,
  maxSourcePixels: 40_000_000,
  maxInputBytes: 64 * 1024 * 1024,
} as const;

export const IMAGE_ASCII_RAMPS = {
  classic: ' .:-=+*#%@',
  blocks: ' ░▒▓█',
  dots: ' .oO@',
} as const;

export type ImageAsciiRamp = keyof typeof IMAGE_ASCII_RAMPS;

export function calculateAsciiRowCount(sourceWidth: number, sourceHeight: number, columns: number): number {
  if (!Number.isFinite(sourceWidth) || !Number.isFinite(sourceHeight) || sourceWidth <= 0 || sourceHeight <= 0) {
    throw new Error('Image dimensions must be positive finite numbers.');
  }
  if (!Number.isInteger(columns) || columns < IMAGE_ASCII_LIMITS.minColumns || columns > IMAGE_ASCII_LIMITS.maxColumns) {
    throw new Error(`Output width must be a whole number from ${IMAGE_ASCII_LIMITS.minColumns} to ${IMAGE_ASCII_LIMITS.maxColumns} characters.`);
  }
  const rows = Math.max(1, Math.round(columns * (sourceHeight / sourceWidth) * 0.55));
  if (rows > IMAGE_ASCII_LIMITS.maxRows) {
    throw new Error(`The image proportions need more than ${IMAGE_ASCII_LIMITS.maxRows} text rows at this width. Crop or resize the image before converting it.`);
  }
  return rows;
}

export function renderAsciiArt(
  pixels: Uint8ClampedArray,
  width: number,
  height: number,
  rampName: string = 'classic',
  inverted = false,
): string {
  if (!Number.isInteger(width) || width < IMAGE_ASCII_LIMITS.minColumns || width > IMAGE_ASCII_LIMITS.maxColumns) {
    throw new Error('The sampled image width is outside the supported range.');
  }
  if (!Number.isInteger(height) || height < 1 || height > IMAGE_ASCII_LIMITS.maxRows) {
    throw new Error('The sampled image height is outside the supported range.');
  }
  if (pixels.length !== width * height * 4) throw new Error('The sampled RGBA data does not match its dimensions.');
  const ramp = IMAGE_ASCII_RAMPS[rampName as ImageAsciiRamp];
  if (!ramp) throw new Error('Choose a supported ASCII character set.');

  const rows: string[] = [];
  for (let y = 0; y < height; y += 1) {
    let line = '';
    for (let x = 0; x < width; x += 1) {
      const offset = (y * width + x) * 4;
      const alpha = pixels[offset + 3] / 255;
      const luminance = 0.2126 * pixels[offset] + 0.7152 * pixels[offset + 1] + 0.0722 * pixels[offset + 2];
      const onWhite = luminance * alpha + 255 * (1 - alpha);
      const brightness = inverted ? 255 - onWhite : onWhite;
      const index = Math.round((brightness / 255) * (ramp.length - 1));
      line += ramp[index];
    }
    rows.push(line);
  }
  return rows.join('\n');
}
