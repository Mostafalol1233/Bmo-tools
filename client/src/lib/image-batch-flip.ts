const PNG_MIME = 'image/png';
const DEFAULT_MAX_IMAGES = 100;
const DEFAULT_MAX_DIMENSION = 10_000;
const DEFAULT_MAX_PIXELS = 40_000_000;
const DEFAULT_MAX_MEMORY_BYTES = 256 * 1024 * 1024;
const DEFAULT_MAX_INPUT_BYTES = 128 * 1024 * 1024;
const DEFAULT_MAX_INPUT_BYTES_PER_FILE = 64 * 1024 * 1024;
const DEFAULT_MAX_OUTPUT_BYTES = 128 * 1024 * 1024;
const DEFAULT_MAX_TOTAL_OUTPUT_BYTES = 128 * 1024 * 1024;
const RGBA_BYTES_PER_PIXEL = 4;

export type FlipDirection = 'horizontal' | 'vertical';

export interface BatchFlipOptions {
  /** Maximum number of images accepted in one call. */
  maxImages?: number;
  /** Maximum width or height of an input image. */
  maxDimension?: number;
  /** Maximum decoded pixels per image. */
  maxPixels?: number;
  /** Conservative ceiling for decoded and canvas pixel memory. */
  maxMemoryBytes?: number;
  /** Maximum total size of input files. */
  maxInputBytes?: number;
  /** Maximum size of one input file. */
  maxInputBytesPerFile?: number;
  /** Maximum encoded PNG size per output. */
  maxOutputBytes?: number;
  /** Maximum combined size of all encoded PNG outputs. */
  maxTotalOutputBytes?: number;
}

export interface BatchFlipItem {
  blob: Blob;
  /** A unique, safe download name ending in .png. */
  name: string;
  width: number;
  height: number;
  direction: FlipDirection;
  input: Blob;
}

export interface BatchFlipResult {
  items: BatchFlipItem[];
  /** Number of images processed successfully. */
  count: number;
}

type DecodedImage = {
  width: number;
  height: number;
  source: CanvasImageSource;
  close: () => void;
};

type NamedBlob = Blob & { name?: string };

function fail(message: string): never {
  throw new Error(message);
}

function positiveLimit(value: number | undefined, fallback: number, label: string): number {
  const result = value ?? fallback;
  if (!Number.isFinite(result) || result < 1) fail(`${label} must be a positive finite number.`);
  return Math.floor(result);
}

function validateDirection(direction: string): FlipDirection {
  if (direction !== 'horizontal' && direction !== 'vertical') {
    fail('direction must be horizontal or vertical.');
  }
  return direction;
}

function getCanvas(): HTMLCanvasElement {
  if (typeof document === 'undefined' || typeof document.createElement !== 'function') {
    return fail('Batch flipping requires a browser with canvas support.');
  }
  const canvas = document.createElement('canvas');
  if (!canvas || typeof canvas.getContext !== 'function' || typeof canvas.toBlob !== 'function') {
    return fail('This browser does not support PNG canvas export.');
  }
  return canvas;
}

async function decode(file: Blob): Promise<DecodedImage> {
  if (typeof createImageBitmap === 'function') {
    let bitmap: ImageBitmap | undefined;
    try {
      bitmap = await createImageBitmap(file);
      if (bitmap.width < 1 || bitmap.height < 1) {
        bitmap.close();
        fail('The image has no usable dimensions.');
      }
      return { width: bitmap.width, height: bitmap.height, source: bitmap, close: () => bitmap!.close() };
    } catch (error) {
      if (bitmap) bitmap.close();
      const detail = error instanceof Error ? `: ${error.message}` : '';
      fail(`The image could not be decoded${detail}.`);
    }
  }

  if (typeof Image === 'undefined' || typeof URL?.createObjectURL !== 'function') {
    return fail('Batch flipping requires browser image decoding support.');
  }
  const url = URL.createObjectURL(file);
  try {
    const image = await new Promise<HTMLImageElement>((resolve, reject) => {
      const element = new Image();
      element.onload = () => resolve(element);
      element.onerror = () => reject(new Error('decode failed'));
      element.src = url;
    });
    if (image.naturalWidth < 1 || image.naturalHeight < 1) fail('The image has no usable dimensions.');
    return {
      width: image.naturalWidth,
      height: image.naturalHeight,
      source: image,
      close: () => URL.revokeObjectURL(url),
    };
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
        if (!blob) return reject(new Error('This browser could not export PNG.'));
        if (blob.type.toLowerCase() !== PNG_MIME) return reject(new Error('This browser does not support PNG export.'));
        resolve(blob);
      }, PNG_MIME);
    } catch (error) {
      reject(error instanceof Error ? error : new Error('This browser could not export PNG.'));
    }
  });
}

function baseName(file: Blob, index: number): string {
  const supplied = (file as NamedBlob).name;
  const withoutPath = typeof supplied === 'string' ? supplied.split(/[\\/]/).pop() || '' : '';
  const stem = withoutPath.replace(/\.[^.]*$/, '').trim().replace(/[^a-zA-Z0-9._-]+/g, '-').replace(/^[-.]+|[-.]+$/g, '');
  return stem || `image-${index + 1}`;
}

/** Return a collision-free PNG name for a batch, without exposing source paths. */
export function uniquePngName(file: Blob, index: number, usedNames: Set<string>): string {
  const stem = baseName(file, index);
  let suffix = 1;
  let name = `${stem}-flipped.png`;
  while (usedNames.has(name.toLowerCase())) {
    suffix += 1;
    name = `${stem}-flipped-${suffix}.png`;
  }
  usedNames.add(name.toLowerCase());
  return name;
}

/**
 * Flip images locally and sequentially using a transparent Canvas surface.
 * Output is always PNG: metadata is not preserved and animated inputs are not preserved
 * as animation (only the decoded frame supplied by the browser is exported).
 */
export async function flipImagesInBatch(
  files: readonly Blob[],
  direction: FlipDirection,
  options: BatchFlipOptions = {},
): Promise<BatchFlipResult> {
  const flipDirection = validateDirection(direction);
  if (!Array.isArray(files)) fail('files must be an array of images.');
  const maxImages = positiveLimit(options.maxImages, DEFAULT_MAX_IMAGES, 'maxImages');
  const maxDimension = positiveLimit(options.maxDimension, DEFAULT_MAX_DIMENSION, 'maxDimension');
  const maxPixels = positiveLimit(options.maxPixels, DEFAULT_MAX_PIXELS, 'maxPixels');
  const maxMemoryBytes = positiveLimit(options.maxMemoryBytes, DEFAULT_MAX_MEMORY_BYTES, 'maxMemoryBytes');
  const maxInputBytes = positiveLimit(options.maxInputBytes, DEFAULT_MAX_INPUT_BYTES, 'maxInputBytes');
  const maxInputBytesPerFile = positiveLimit(options.maxInputBytesPerFile, DEFAULT_MAX_INPUT_BYTES_PER_FILE, 'maxInputBytesPerFile');
  const maxOutputBytes = positiveLimit(options.maxOutputBytes, DEFAULT_MAX_OUTPUT_BYTES, 'maxOutputBytes');
  const maxTotalOutputBytes = positiveLimit(options.maxTotalOutputBytes, DEFAULT_MAX_TOTAL_OUTPUT_BYTES, 'maxTotalOutputBytes');
  if (files.length > maxImages) fail(`Too many images: maximum is ${maxImages}.`);

  const items: BatchFlipItem[] = [];
  const usedNames = new Set<string>();
  let totalInputBytes = 0;
  let totalOutputBytes = 0;
  for (let index = 0; index < files.length; index += 1) {
    const file = files[index];
    if (!file || typeof file.size !== 'number' || typeof file.type !== 'string' || !file.type.startsWith('image/')) {
      fail(`Input ${index + 1} is not a supported image file.`);
    }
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
      const pixelBytes = pixels * RGBA_BYTES_PER_PIXEL;
      if (!Number.isSafeInteger(pixelBytes) || pixelBytes * 3 > maxMemoryBytes) fail(`Image ${index + 1} exceeds the working-memory limit.`);
      const outputWidth = decoded.width;
      const outputHeight = decoded.height;
      const outputPixels = outputWidth * outputHeight;
      if (outputWidth > maxDimension || outputHeight > maxDimension || !Number.isSafeInteger(outputPixels) || outputPixels > maxPixels) {
        fail(`Output ${index + 1} exceeds the dimension or pixel limit.`);
      }

      canvas = getCanvas();
      canvas.width = outputWidth;
      canvas.height = outputHeight;
      const context = canvas.getContext('2d');
      if (!context) fail('This browser could not create a 2D canvas context.');
      context.clearRect(0, 0, decoded.width, decoded.height);
      context.save();
      if (flipDirection === 'horizontal') {
        context.translate(decoded.width, 0);
        context.scale(-1, 1);
      } else {
        context.translate(0, decoded.height);
        context.scale(1, -1);
      }
      context.drawImage(decoded.source, 0, 0, decoded.width, decoded.height);
      context.restore();
      const blob = await encodePng(canvas);
      if (blob.size > maxOutputBytes) fail(`Output ${index + 1} exceeds the PNG size limit.`);
      if (totalOutputBytes > maxTotalOutputBytes - blob.size) fail('The total PNG output size limit was exceeded.');
      totalOutputBytes += blob.size;
      items.push({ blob, name: uniquePngName(file, index, usedNames), width: decoded.width, height: decoded.height, direction: flipDirection, input: file });
    } finally {
      decoded.close();
      if (canvas) {
        canvas.width = 0;
        canvas.height = 0;
      }
    }
  }
  return { items, count: items.length };
}
