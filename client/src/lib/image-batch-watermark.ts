const PNG_MIME = 'image/png';

export const IMAGE_WATERMARK_LIMITS = {
  maxImages: 100,
  maxDimension: 10_000,
  maxPixels: 40_000_000,
  maxMemoryBytes: 256 * 1024 * 1024,
  maxInputBytes: 128 * 1024 * 1024,
  maxInputBytesPerFile: 64 * 1024 * 1024,
  maxOutputBytes: 128 * 1024 * 1024,
  maxTotalOutputBytes: 128 * 1024 * 1024,
  maxTextLength: 1_000,
  minRelativeSize: 1,
  maxRelativeSize: 25,
} as const;

export const WATERMARK_POSITIONS = [
  'top-left', 'top-center', 'top-right',
  'middle-left', 'center', 'middle-right',
  'bottom-left', 'bottom-center', 'bottom-right',
] as const;

export type WatermarkPosition = typeof WATERMARK_POSITIONS[number];

export interface WatermarkOptions {
  text: string;
  position: WatermarkPosition;
  /** 0 is fully transparent, 1 is fully opaque. */
  opacity: number;
  /** Font size as a percentage of the shorter decoded image side. */
  relativeSize: number;
  /** CSS color; defaults to white. */
  color?: string;
}

export interface BatchWatermarkLimits {
  maxImages?: number;
  maxDimension?: number;
  maxPixels?: number;
  maxMemoryBytes?: number;
  maxInputBytes?: number;
  maxInputBytesPerFile?: number;
  maxOutputBytes?: number;
  maxTotalOutputBytes?: number;
}

export interface BatchWatermarkItem {
  blob: Blob;
  name: string;
  width: number;
  height: number;
  input: Blob;
}

export interface BatchWatermarkResult {
  items: BatchWatermarkItem[];
  count: number;
}

type DecodedImage = { width: number; height: number; source: CanvasImageSource; close: () => void };
type NamedBlob = Blob & { name?: string };

function fail(message: string): never { throw new Error(message); }

function positiveLimit(value: number | undefined, fallback: number, label: string): number {
  const result = value ?? fallback;
  if (!Number.isFinite(result) || result < 1) fail(`${label} must be a positive finite number.`);
  return Math.floor(result);
}

function validateOptions(options: WatermarkOptions): WatermarkOptions {
  if (!options || typeof options !== 'object') fail('watermark options are required.');
  if (typeof options.text !== 'string' || !options.text.trim()) fail('text must be a non-empty string.');
  if (options.text.length > IMAGE_WATERMARK_LIMITS.maxTextLength) fail(`text must not exceed ${IMAGE_WATERMARK_LIMITS.maxTextLength} characters.`);
  if (!(WATERMARK_POSITIONS as readonly string[]).includes(options.position)) fail('position must be one of the supported watermark positions.');
  if (!Number.isFinite(options.opacity) || options.opacity < 0 || options.opacity > 1) fail('opacity must be a finite number from 0 to 1.');
  if (!Number.isFinite(options.relativeSize) || options.relativeSize < IMAGE_WATERMARK_LIMITS.minRelativeSize || options.relativeSize > IMAGE_WATERMARK_LIMITS.maxRelativeSize) {
    fail(`relativeSize must be from ${IMAGE_WATERMARK_LIMITS.minRelativeSize} to ${IMAGE_WATERMARK_LIMITS.maxRelativeSize} percent.`);
  }
  const color = options.color ?? '#ffffff';
  if (typeof color !== 'string' || !/^#[0-9a-f]{3,8}$/i.test(color.trim())) fail('color must be a valid hexadecimal CSS color.');
  return { ...options, text: options.text.trim(), color: color.trim() };
}

function getCanvas(): HTMLCanvasElement {
  if (typeof document === 'undefined' || typeof document.createElement !== 'function') return fail('Batch watermarking requires a browser with canvas support.');
  const canvas = document.createElement('canvas');
  if (!canvas || typeof canvas.getContext !== 'function' || typeof canvas.toBlob !== 'function') return fail('This browser does not support PNG canvas export.');
  return canvas;
}

async function decode(file: Blob): Promise<DecodedImage> {
  if (typeof createImageBitmap === 'function') {
    let bitmap: ImageBitmap | undefined;
    try {
      bitmap = await createImageBitmap(file);
      if (bitmap.width < 1 || bitmap.height < 1) fail('The image has no usable dimensions.');
      return { width: bitmap.width, height: bitmap.height, source: bitmap, close: () => bitmap!.close() };
    } catch (error) {
      bitmap?.close();
      const detail = error instanceof Error ? `: ${error.message}` : '';
      fail(`The image could not be decoded${detail}.`);
    }
  }
  if (typeof Image === 'undefined' || typeof URL?.createObjectURL !== 'function') return fail('Batch watermarking requires browser image decoding support.');
  const url = URL.createObjectURL(file);
  try {
    const image = await new Promise<HTMLImageElement>((resolve, reject) => {
      const element = new Image(); element.onload = () => resolve(element); element.onerror = () => reject(new Error('decode failed')); element.src = url;
    });
    if (image.naturalWidth < 1 || image.naturalHeight < 1) fail('The image has no usable dimensions.');
    return { width: image.naturalWidth, height: image.naturalHeight, source: image, close: () => URL.revokeObjectURL(url) };
  } catch (error) {
    URL.revokeObjectURL(url);
    const detail = error instanceof Error ? `: ${error.message}` : '';
    fail(`The image could not be decoded${detail}.`);
  }
}

function encodePng(canvas: HTMLCanvasElement): Promise<Blob> {
  return new Promise((resolve, reject) => {
    try {
      canvas.toBlob((blob) => {
        if (!blob || blob.type.toLowerCase() !== PNG_MIME) return reject(new Error('This browser could not export PNG.'));
        resolve(blob);
      }, PNG_MIME);
    } catch (error) { reject(error instanceof Error ? error : new Error('This browser could not export PNG.')); }
  });
}

function baseName(file: Blob, index: number): string {
  const supplied = (file as NamedBlob).name;
  const name = typeof supplied === 'string' ? supplied.split(/[\\/]/).pop() || '' : '';
  return name.replace(/\.[^.]*$/, '').trim().replace(/[^a-zA-Z0-9._-]+/g, '-').replace(/^[-.]+|[-.]+$/g, '') || `image-${index + 1}`;
}

/** Return a collision-free PNG name without exposing source paths. */
export function uniqueWatermarkPngName(file: Blob, index: number, usedNames: Set<string>): string {
  const stem = baseName(file, index); let suffix = 1; let name = `${stem}-watermarked.png`;
  while (usedNames.has(name.toLowerCase())) { suffix += 1; name = `${stem}-watermarked-${suffix}.png`; }
  usedNames.add(name.toLowerCase()); return name;
}

function drawWatermark(context: CanvasRenderingContext2D, width: number, height: number, options: WatermarkOptions): void {
  const size = Math.max(1, Math.round(Math.min(width, height) * options.relativeSize / 100));
  context.save();
  context.globalAlpha = options.opacity;
  context.fillStyle = options.color!;
  context.font = `700 ${size}px system-ui, Arial, sans-serif`;
  context.textBaseline = 'middle';
  const horizontal = options.position.endsWith('left') ? 'left' : options.position.endsWith('right') ? 'right' : 'center';
  const vertical = options.position.startsWith('top') ? 'top' : options.position.startsWith('bottom') ? 'bottom' : 'middle';
  context.textAlign = horizontal;
  const margin = Math.max(4, Math.ceil(size * 0.6));
  const x = horizontal === 'left' ? margin : horizontal === 'right' ? width - margin : width / 2;
  const y = vertical === 'top' ? margin + size / 2 : vertical === 'bottom' ? height - margin - size / 2 : height / 2;
  context.fillText(options.text, x, y, Math.max(1, width - margin * 2));
  context.restore();
}

/** Process images sequentially in-browser; source dimensions, alpha, and output PNG dimensions are preserved. */
export async function watermarkImagesInBatch(files: readonly Blob[], options: WatermarkOptions, limits: BatchWatermarkLimits = {}): Promise<BatchWatermarkResult> {
  const watermark = validateOptions(options);
  if (!Array.isArray(files)) fail('files must be an array of images.');
  const maxImages = positiveLimit(limits.maxImages, IMAGE_WATERMARK_LIMITS.maxImages, 'maxImages');
  const maxDimension = positiveLimit(limits.maxDimension, IMAGE_WATERMARK_LIMITS.maxDimension, 'maxDimension');
  const maxPixels = positiveLimit(limits.maxPixels, IMAGE_WATERMARK_LIMITS.maxPixels, 'maxPixels');
  const maxMemoryBytes = positiveLimit(limits.maxMemoryBytes, IMAGE_WATERMARK_LIMITS.maxMemoryBytes, 'maxMemoryBytes');
  const maxInputBytes = positiveLimit(limits.maxInputBytes, IMAGE_WATERMARK_LIMITS.maxInputBytes, 'maxInputBytes');
  const maxInputBytesPerFile = positiveLimit(limits.maxInputBytesPerFile, IMAGE_WATERMARK_LIMITS.maxInputBytesPerFile, 'maxInputBytesPerFile');
  const maxOutputBytes = positiveLimit(limits.maxOutputBytes, IMAGE_WATERMARK_LIMITS.maxOutputBytes, 'maxOutputBytes');
  const maxTotalOutputBytes = positiveLimit(limits.maxTotalOutputBytes, IMAGE_WATERMARK_LIMITS.maxTotalOutputBytes, 'maxTotalOutputBytes');
  if (files.length > maxImages) fail(`Too many images: maximum is ${maxImages}.`);

  const items: BatchWatermarkItem[] = []; const usedNames = new Set<string>();
  let totalInputBytes = 0; let totalOutputBytes = 0;
  for (let index = 0; index < files.length; index += 1) {
    const file = files[index];
    if (!file || typeof file.size !== 'number' || typeof file.type !== 'string' || !file.type.startsWith('image/')) fail(`Input ${index + 1} is not a supported image file.`);
    if (file.size < 1) fail(`Input ${index + 1} must not be empty.`);
    if (file.size > maxInputBytesPerFile) fail(`Input ${index + 1} exceeds the per-file input size limit.`);
    if (totalInputBytes > maxInputBytes - file.size) fail('The total input size limit was exceeded.');
    totalInputBytes += file.size;
    const decoded = await decode(file);
    let canvas: HTMLCanvasElement | undefined;
    try {
      if (decoded.width > maxDimension || decoded.height > maxDimension) fail(`Image ${index + 1} exceeds the dimension limit.`);
      const pixels = decoded.width * decoded.height;
      if (!Number.isSafeInteger(pixels) || pixels > maxPixels) fail(`Image ${index + 1} exceeds the pixel limit.`);
      const pixelBytes = pixels * 4;
      if (!Number.isSafeInteger(pixelBytes) || pixelBytes * 3 > maxMemoryBytes) fail(`Image ${index + 1} exceeds the working-memory limit.`);
      canvas = getCanvas(); canvas.width = decoded.width; canvas.height = decoded.height;
      const context = canvas.getContext('2d'); if (!context) fail('This browser could not create a 2D canvas context.');
      context.clearRect(0, 0, decoded.width, decoded.height);
      context.drawImage(decoded.source, 0, 0, decoded.width, decoded.height);
      drawWatermark(context, decoded.width, decoded.height, watermark);
      const blob = await encodePng(canvas);
      if (blob.size > maxOutputBytes) fail(`Output ${index + 1} exceeds the PNG size limit.`);
      if (totalOutputBytes > maxTotalOutputBytes - blob.size) fail('The total PNG output size limit was exceeded.');
      totalOutputBytes += blob.size;
      items.push({ blob, name: uniqueWatermarkPngName(file, index, usedNames), width: decoded.width, height: decoded.height, input: file });
    } finally {
      decoded.close();
      if (canvas) { canvas.width = 0; canvas.height = 0; }
    }
  }
  return { items, count: items.length };
}
