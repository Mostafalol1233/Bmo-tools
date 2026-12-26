export const HEIC_PDF_LIMITS = {
  maxInputBytes: 100 * 1024 * 1024,
  maxSourceSide: 20_000,
  maxSourcePixels: 40_000_000,
  minDpi: 72,
  maxDpi: 600,
  maxPagePoints: 14_400,
  maxOutputBytes: 64 * 1024 * 1024,
} as const;

export function calculateHeicPdfPageSize(widthPx: number, heightPx: number, dpi: number): { widthPoints: number; heightPoints: number } {
  if (!Number.isInteger(widthPx) || !Number.isInteger(heightPx) || widthPx < 1 || heightPx < 1) {
    throw new Error('Decoded HEIC dimensions must be positive whole pixels.');
  }
  if (widthPx > HEIC_PDF_LIMITS.maxSourceSide || heightPx > HEIC_PDF_LIMITS.maxSourceSide || widthPx * heightPx > HEIC_PDF_LIMITS.maxSourcePixels) {
    throw new Error('Decoded HEIC dimensions are limited to 20,000 px per side and 40 megapixels.');
  }
  if (!Number.isInteger(dpi) || dpi < HEIC_PDF_LIMITS.minDpi || dpi > HEIC_PDF_LIMITS.maxDpi) {
    throw new Error(`Resolution must be a whole number from ${HEIC_PDF_LIMITS.minDpi} to ${HEIC_PDF_LIMITS.maxDpi} DPI.`);
  }
  const widthPoints = widthPx * 72 / dpi;
  const heightPoints = heightPx * 72 / dpi;
  if (widthPoints > HEIC_PDF_LIMITS.maxPagePoints || heightPoints > HEIC_PDF_LIMITS.maxPagePoints) {
    throw new Error('The resulting PDF page would exceed the 200-inch page-size limit; increase DPI.');
  }
  return { widthPoints, heightPoints };
}
