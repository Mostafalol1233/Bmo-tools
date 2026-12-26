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

export type CropAspectRatio = number | `${number}:${number}`;

export interface BatchCropOptions {
  /** Maximum number of images accepted in one call. */
  maxImages?: number;
  /** Maximum width or height of an input or output image. */
  maxDimension?: number;
  /** Maximum decoded pixels per input image. */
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

export interface CropRectangle {
  x: number;
  y: number;
  width: number;
  height: number;
}

export interface BatchCropItem {
  blob: Blob;
  /** A unique, safe download name ending in .png. */
  name: string;
  width: number;
  height: number;
  crop: CropRectangle;
  aspectRatio: number;
  input: Blob;
}

export interface BatchCropResult {
  items: BatchCropItem[];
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
  if (!Number.isFinite(result) || result < 1 || Math.floor(result) !== result) {
    fail(`${label} must be a positive integer.`);
  }
  return result;
}

function parseAspectRatio(value: CropAspectRatio): number {
  if (typeof value === 'number') {
    if (!Number.isFinite(value) || value <= 0) fail('aspectRatio must be a positive finite ratio.');
    return value;
  }
  if (typeof value !== 'string') fail('aspectRatio must be a positive number or a W:H ratio.');
  const parts = value.trim().split(':');
  if (parts.length !== 2) fail('aspectRatio must be a positive number or a W:H ratio.');
  const width = Number(parts[0]);
  const height = Number(parts[1]);
  if (!Number.isFinite(width) || !Number.isFinite(height) || width <= 0 || height <= 0) {
    fail('aspectRatio must be a positive number or a W:H ratio.');
  }
  return width / height;
}

function getCanvas(): HTMLCanvasElement {
  if (typeof document === 'undefined' || typeof document.createElement !== 'function') {
    return fail('Batch cropping requires a browser with canvas support.');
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
    return fail('Batch cropping requires browser image decoding support.');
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
  let name = `${stem}-cropped.png`;
  while (usedNames.has(name.toLowerCase())) {
    suffix += 1;
    name = `${stem}-cropped-${suffix}.png`;
  }
  usedNames.add(name.toLowerCase());
  return name;
}

/**
 * Centrally crop images locally and sequentially on a transparent Canvas surface.
 * Output is always PNG: metadata is not preserved and animated inputs are not preserved
 * as animation (only the decoded frame supplied by the browser is exported).
 */
export async function cropImagesInBatch(
  files: readonly Blob[],
  aspectRatio: CropAspectRatio,
  options: BatchCropOptions = {},
): Promise<BatchCropResult> {
  const ratio = parseAspectRatio(aspectRatio);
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

  const items: BatchCropItem[] = [];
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
      const sourceRatio = decoded.width / decoded.height;
      const cropWidth = sourceRatio > ratio ? Math.max(1, Math.floor(decoded.height * ratio)) : decoded.width;
      const cropHeight = sourceRatio > ratio ? decoded.height : Math.max(1, Math.floor(decoded.width / ratio));
      const cropX = Math.floor((decoded.width - cropWidth) / 2);
      const cropY = Math.floor((decoded.height - cropHeight) / 2);
      const cropPixels = cropWidth * cropHeight;
      if (!Number.isSafeInteger(cropPixels) || cropWidth > maxDimension || cropHeight > maxDimension) {
        fail(`Image ${index + 1} exceeds the crop dimension limit.`);
      }
      const memoryBytes = (pixels + cropPixels) * RGBA_BYTES_PER_PIXEL;
      if (!Number.isSafeInteger(memoryBytes) || memoryBytes * 3 > maxMemoryBytes) fail(`Image ${index + 1} exceeds the working-memory limit.`);

      canvas = getCanvas();
      canvas.width = cropWidth;
      canvas.height = cropHeight;
      const context = canvas.getContext('2d');
      if (!context) fail('This browser could not create a 2D canvas context.');
      context.clearRect(0, 0, cropWidth, cropHeight);
      context.drawImage(decoded.source, cropX, cropY, cropWidth, cropHeight, 0, 0, cropWidth, cropHeight);
      const blob = await encodePng(canvas);
      if (blob.size > maxOutputBytes) fail(`Output ${index + 1} exceeds the PNG size limit.`);
      if (totalOutputBytes > maxTotalOutputBytes - blob.size) fail('The total PNG output size limit was exceeded.');
      totalOutputBytes += blob.size;
      items.push({ blob, name: uniquePngName(file, index, usedNames), width: cropWidth, height: cropHeight, crop: { x: cropX, y: cropY, width: cropWidth, height: cropHeight }, aspectRatio: ratio, input: file });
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
