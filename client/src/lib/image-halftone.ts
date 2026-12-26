export const IMAGE_HALFTONE_LIMITS = {
  maxInputBytes: 64 * 1024 * 1024,
  maxSourceSide: 20_000,
  maxSourcePixels: 8_000_000,
  minCellSize: 8,
  maxCellSize: 40,
  maxOutputBytes: 64 * 1024 * 1024,
} as const;

export type Rgb = readonly [number, number, number];

export function validateHalftoneSource(width: number, height: number, fileBytes: number, cellSize: number): void {
  if (!Number.isInteger(width) || !Number.isInteger(height) || width < 1 || height < 1) throw new Error('Decoded image dimensions must be positive whole pixels.');
  if (width > IMAGE_HALFTONE_LIMITS.maxSourceSide || height > IMAGE_HALFTONE_LIMITS.maxSourceSide || width * height > IMAGE_HALFTONE_LIMITS.maxSourcePixels) {
    throw new Error('Halftone output is limited to 20,000 px per side and 8 megapixels.');
  }
  if (!Number.isInteger(fileBytes) || fileBytes < 1 || fileBytes > IMAGE_HALFTONE_LIMITS.maxInputBytes) throw new Error('Choose a non-empty image up to 64 MiB.');
  if (!Number.isInteger(cellSize) || cellSize < IMAGE_HALFTONE_LIMITS.minCellSize || cellSize > IMAGE_HALFTONE_LIMITS.maxCellSize) {
    throw new Error(`Dot spacing must be a whole number from ${IMAGE_HALFTONE_LIMITS.minCellSize} to ${IMAGE_HALFTONE_LIMITS.maxCellSize} pixels.`);
  }
}

export function compositeLuminance(red: number, green: number, blue: number, alpha: number, paper: Rgb): number {
  const a = Math.min(255, Math.max(0, alpha)) / 255;
  const r = Math.min(255, Math.max(0, red)) * a + paper[0] * (1 - a);
  const g = Math.min(255, Math.max(0, green)) * a + paper[1] * (1 - a);
  const b = Math.min(255, Math.max(0, blue)) * a + paper[2] * (1 - a);
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

export function halftoneDotRadius(luminance: number, cellWidth: number, cellHeight: number): number {
  if (!Number.isFinite(luminance) || !Number.isFinite(cellWidth) || !Number.isFinite(cellHeight) || cellWidth <= 0 || cellHeight <= 0) {
    throw new Error('Halftone cell measurements are invalid.');
  }
  const darkness = 1 - Math.min(255, Math.max(0, luminance)) / 255;
  return Math.min(cellWidth, cellHeight) / 2 * Math.sqrt(darkness);
}
