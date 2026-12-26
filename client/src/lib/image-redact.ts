export type RedactionRect = { x: number; y: number; width: number; height: number };

export const IMAGE_REDACTION_LIMITS = {
  maxInputBytes: 64 * 1024 * 1024,
  maxSide: 20_000,
  maxPixels: 100_000_000,
  maxRects: 100,
} as const;

export function normalizeRedactionRect(
  first: { x: number; y: number },
  second: { x: number; y: number },
  imageWidth: number,
  imageHeight: number,
): RedactionRect | null {
  if (![first.x, first.y, second.x, second.y, imageWidth, imageHeight].every(Number.isFinite) || imageWidth < 1 || imageHeight < 1) {
    throw new Error('Image selection coordinates are invalid.');
  }
  const x1 = Math.max(0, Math.min(imageWidth, first.x));
  const x2 = Math.max(0, Math.min(imageWidth, second.x));
  const y1 = Math.max(0, Math.min(imageHeight, first.y));
  const y2 = Math.max(0, Math.min(imageHeight, second.y));
  const rect = { x: Math.floor(Math.min(x1, x2)), y: Math.floor(Math.min(y1, y2)), width: Math.ceil(Math.abs(x2 - x1)), height: Math.ceil(Math.abs(y2 - y1)) };
  return rect.width >= 2 && rect.height >= 2 ? rect : null;
}

export function validateRedactionRects(rects: RedactionRect[], imageWidth: number, imageHeight: number): void {
  if (!Array.isArray(rects) || rects.length < 1 || rects.length > IMAGE_REDACTION_LIMITS.maxRects) {
    throw new Error(`Choose between 1 and ${IMAGE_REDACTION_LIMITS.maxRects} redaction regions.`);
  }
  for (const rect of rects) {
    if (![rect.x, rect.y, rect.width, rect.height].every(Number.isSafeInteger) || rect.x < 0 || rect.y < 0 || rect.width < 2 || rect.height < 2 || rect.x + rect.width > imageWidth || rect.y + rect.height > imageHeight) {
      throw new Error('A redaction region is outside the image or has invalid dimensions.');
    }
  }
}

export async function renderOpaqueRedactions(
  file: Blob,
  rects: RedactionRect[],
  color = '#111827',
): Promise<Blob> {
  if (!file || file.size < 1 || file.size > IMAGE_REDACTION_LIMITS.maxInputBytes || (file.type && !file.type.startsWith('image/'))) {
    throw new Error('Choose a supported image up to 64 MiB.');
  }
  if (!/^#[0-9a-f]{6}$/i.test(color)) throw new Error('Choose a valid six-digit hex color.');
  if (typeof createImageBitmap !== 'function') throw new Error('Image decoding is not supported in this browser.');
  let bitmap: ImageBitmap | undefined;
  let canvas: HTMLCanvasElement | undefined;
  try {
    bitmap = await createImageBitmap(file);
    const { width, height } = bitmap;
    if (!Number.isSafeInteger(width) || !Number.isSafeInteger(height) || width < 1 || height < 1 || width > IMAGE_REDACTION_LIMITS.maxSide || height > IMAGE_REDACTION_LIMITS.maxSide || width * height > IMAGE_REDACTION_LIMITS.maxPixels) {
      throw new Error('Decoded image exceeds the 20,000 px side or 100-megapixel limit.');
    }
    validateRedactionRects(rects, width, height);
    canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const context = canvas.getContext('2d');
    if (!context) throw new Error('Canvas is not available in this browser.');
    context.drawImage(bitmap, 0, 0);
    context.fillStyle = color;
    for (const rect of rects) context.fillRect(rect.x, rect.y, rect.width, rect.height);
    const output = await new Promise<Blob | null>((resolve) => canvas!.toBlob(resolve, 'image/png'));
    if (!output) throw new Error('The redacted PNG could not be created.');
    return output;
  } finally {
    bitmap?.close();
    if (canvas) { canvas.width = 0; canvas.height = 0; }
  }
}
