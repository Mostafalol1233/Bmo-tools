const WEBP_MIME = 'image/webp';
const DEFAULT_MAX_DIMENSION = 10_000;
const DEFAULT_MAX_PIXELS = 40_000_000;
const DEFAULT_MAX_MEMORY_BYTES = 256 * 1024 * 1024;
const RGBA_BYTES_PER_PIXEL = 4;

type DecodedImage = {
  width: number;
  height: number;
  source: CanvasImageSource;
  close?: () => void;
};

export interface ImageWebpOptimizerOptions {
  /** A fraction in the inclusive range 0..1. */
  quality?: number;
  maxWidth?: number;
  maxHeight?: number;
  maxPixels?: number;
  /** Conservative working-memory ceiling for decoded pixels and canvas surfaces. */
  maxMemoryBytes?: number;
}

export interface ImageWebpOptimizationResult {
  blob: Blob;
  width: number;
  height: number;
  originalBytes: number;
  outputBytes: number;
  /** Positive means the WebP is smaller; negative means it grew. */
  sizeDifferenceBytes: number;
  /** ((original - output) / original) * 100; negative means it grew. */
  sizeDifferencePercent: number;
}

function fail(message: string): never {
  throw new Error(message);
}

function positiveLimit(value: number | undefined, fallback: number, label: string): number {
  const result = value ?? fallback;
  if (!Number.isFinite(result) || result < 1) fail(`${label} must be a positive finite number.`);
  return Math.floor(result);
}

function getCanvas(): HTMLCanvasElement {
  if (typeof document === 'undefined' || typeof document.createElement !== 'function') {
    return fail('Image optimization requires a browser with canvas support.');
  }
  const canvas = document.createElement('canvas');
  if (!canvas || typeof canvas.getContext !== 'function' || typeof canvas.toBlob !== 'function') {
    return fail('This browser does not support canvas WebP export.');
  }
  return canvas;
}

async function decode(file: Blob): Promise<DecodedImage> {
  if (typeof createImageBitmap === 'function') {
    try {
      const bitmap = await createImageBitmap(file);
      if (bitmap.width < 1 || bitmap.height < 1) {
        bitmap.close();
        fail('The image has no usable dimensions.');
      }
      return { width: bitmap.width, height: bitmap.height, source: bitmap, close: () => bitmap.close() };
    } catch (error) {
      const detail = error instanceof Error ? `: ${error.message}` : '';
      fail(`The image could not be decoded${detail}.`);
    }
  }

  if (typeof Image === 'undefined' || typeof URL?.createObjectURL !== 'function') {
    return fail('Image optimization requires browser image decoding support.');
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

function fitDimensions(sourceWidth: number, sourceHeight: number, options: ImageWebpOptimizerOptions): [number, number] {
  const maxWidth = positiveLimit(options.maxWidth, DEFAULT_MAX_DIMENSION, 'maxWidth');
  const maxHeight = positiveLimit(options.maxHeight, DEFAULT_MAX_DIMENSION, 'maxHeight');
  const maxPixels = positiveLimit(options.maxPixels, DEFAULT_MAX_PIXELS, 'maxPixels');
  const scale = Math.min(1, maxWidth / sourceWidth, maxHeight / sourceHeight, Math.sqrt(maxPixels / (sourceWidth * sourceHeight)));
  if (!Number.isFinite(scale) || scale <= 0) fail('The requested image limits cannot produce usable dimensions.');
  let width = Math.max(1, Math.floor(sourceWidth * scale));
  let height = Math.max(1, Math.floor(sourceHeight * scale));
  while ((width > maxWidth || height > maxHeight || width * height > maxPixels) && (width > 1 || height > 1)) {
    if (width / sourceWidth >= height / sourceHeight) width -= 1;
    else height -= 1;
  }
  if (width > maxWidth || height > maxHeight || width * height > maxPixels) fail('The image dimensions exceed the configured limits.');
  return [width, height];
}

function encode(canvas: HTMLCanvasElement, quality: number): Promise<Blob> {
  return new Promise((resolve, reject) => {
    try {
      canvas.toBlob((blob) => {
        if (!blob) return reject(new Error('This browser could not export WebP.'));
        if (blob.type.toLowerCase() !== WEBP_MIME) return reject(new Error('This browser does not support WebP export.'));
        resolve(blob);
      }, WEBP_MIME, quality);
    } catch (error) {
      reject(error instanceof Error ? error : new Error('This browser could not export WebP.'));
    }
  });
}

/** Decode, proportionally fit, and encode one image locally as WebP. */
export async function optimizeImageToWebp(file: Blob, options: ImageWebpOptimizerOptions = {}): Promise<ImageWebpOptimizationResult> {
  if (!file || typeof file.size !== 'number' || typeof file.type !== 'string' || !file.type.startsWith('image/')) {
    fail('Choose a supported image file.');
  }
  const quality = options.quality ?? 0.8;
  if (!Number.isFinite(quality) || quality < 0 || quality > 1) fail('quality must be a finite number from 0 to 1.');
  const maxMemoryBytes = positiveLimit(options.maxMemoryBytes, DEFAULT_MAX_MEMORY_BYTES, 'maxMemoryBytes');
  const decoded = await decode(file);
  let canvas: HTMLCanvasElement | undefined;
  try {
    const [width, height] = fitDimensions(decoded.width, decoded.height, options);
    const sourceBytes = decoded.width * decoded.height * RGBA_BYTES_PER_PIXEL;
    const canvasBytes = width * height * RGBA_BYTES_PER_PIXEL;
    if (!Number.isSafeInteger(sourceBytes) || !Number.isSafeInteger(canvasBytes) || sourceBytes + (canvasBytes * 2) > maxMemoryBytes) {
      fail('The image exceeds the configured working-memory limit.');
    }
    canvas = getCanvas();
    canvas.width = width;
    canvas.height = height;
    const context = canvas.getContext('2d');
    if (!context) fail('This browser could not create a 2D canvas context.');
    context.clearRect(0, 0, width, height);
    context.drawImage(decoded.source, 0, 0, width, height);
    const blob = await encode(canvas, quality);
    const outputBytes = blob.size;
    return {
      blob,
      width,
      height,
      originalBytes: file.size,
      outputBytes,
      sizeDifferenceBytes: file.size - outputBytes,
      sizeDifferencePercent: file.size === 0 ? 0 : ((file.size - outputBytes) / file.size) * 100,
    };
  } finally {
    decoded.close?.();
    if (canvas) {
      canvas.width = 0;
      canvas.height = 0;
    }
  }
}
