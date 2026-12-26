// gifenc ships its browser bundle without TypeScript declarations; its documented API is
// intentionally kept local here so no additional dependency is needed.
// @ts-expect-error gifenc has no bundled declaration file.
import { GIFEncoder, applyPalette, quantize } from 'gifenc';
import { PDFDocument } from 'pdf-lib';
import { clamp, fileStem, finite, makeOutput, requireFile, type RunResult } from '../second-tools/common';
import { calculateHeicPdfPageSize, HEIC_PDF_LIMITS } from '../heic-pdf';

const JPEG_MIME = 'image/jpeg';
const GIF_MIME = 'image/gif';
const MAX_HEIC_BYTES = 100 * 1024 * 1024;
const MAX_VIDEO_BYTES = 250 * 1024 * 1024;
const MAX_VIDEO_SECONDS = 15;
const MAX_GIF_FRAMES = 150;
const MAX_GIF_DIMENSION = 640;
const MAX_GIF_PIXELS = 640 * 640;

type MediaTool = { id: string; op: string };
type Progress = (n: number) => void;
type HeicConverter = (options: { blob: Blob; toType?: string; quality?: number }) => Promise<Blob | Blob[]>;

const report = (progress: Progress | undefined, value: number) => progress?.(Math.round(clamp(value, 0, 100)));

function readNumber(values: Record<string, string>, keys: string[], fallback: number, label: string) {
  const raw = keys.map((key) => values[key]).find((value) => value !== undefined && value.trim() !== '');
  return finite(raw, fallback, label);
}

function browserError(english: string, arabic: string): Error {
  return new Error(`${english} / ${arabic}`);
}

async function loadHeicConverter(): Promise<HeicConverter> {
  if (typeof window === 'undefined' || typeof document === 'undefined' || typeof URL?.createObjectURL !== 'function') {
    throw browserError('HEIC conversion requires a browser with Blob and object URL support.', 'يتطلب تحويل HEIC متصفحًا يدعم Blob وروابط الكائنات.');
  }
  try {
    const module = await import('heic2any');
    if (typeof module.default !== 'function') throw new Error('The HEIC decoder did not load correctly.');
    return module.default as HeicConverter;
  } catch (error) {
    const detail = error instanceof Error ? error.message : 'unknown decoder error';
    throw new Error(`HEIC/HEIF decoding is unavailable in this browser: ${detail}`);
  }
}

async function convertHeic(file: File, values: Record<string, string>, progress?: Progress): Promise<RunResult> {
  if (file.size > MAX_HEIC_BYTES) throw new Error('HEIC/HEIF files are limited to 100 MB.');
  if (!/\.(heic|heif)$/i.test(file.name) && file.type && !['image/heic', 'image/heif'].includes(file.type.toLowerCase())) {
    throw new Error('Choose a HEIC or HEIF image.');
  }
  const quality = readNumber(values, ['quality', 'jpegQuality'], 0.92, 'JPEG quality');
  if (quality <= 0 || quality > 1) throw new Error('JPEG quality must be greater than 0 and at most 1.');
  report(progress, 5);
  const convert = await loadHeicConverter();
  let converted: Blob | Blob[];
  try {
    converted = await convert({ blob: file, toType: JPEG_MIME, quality });
  } catch (error) {
    const detail = error instanceof Error ? error.message : 'the decoder rejected this image';
    throw new Error(`Could not decode HEIC/HEIF: ${detail}`);
  }
  const jpeg = Array.isArray(converted) ? converted[0] : converted;
  if (!(jpeg instanceof Blob) || jpeg.size === 0) throw new Error('The HEIC/HEIF decoder produced no JPEG data.');
  report(progress, 85);
  const output = makeOutput(`${fileStem(file)}.jpg`, jpeg, JPEG_MIME);
  report(progress, 100);
  return {
    files: [output],
    summary: 'HEIC/HEIF image converted to JPEG while preserving its original aspect ratio.',
    detail: `JPEG quality: ${quality}. The browser decoder determines the decoded dimensions; no crop or resize was applied.`,
  };
}

async function convertHeicToPdf(file: File, values: Record<string, string>, progress?: Progress): Promise<RunResult> {
  if (file.size < 1 || file.size > HEIC_PDF_LIMITS.maxInputBytes) throw new Error('Choose a non-empty HEIC/HEIF file up to 100 MiB.');
  if (!/\.(heic|heif)$/i.test(file.name) && file.type && !['image/heic', 'image/heif'].includes(file.type.toLowerCase())) {
    throw new Error('Choose a HEIC or HEIF image.');
  }
  const dpi = readNumber(values, ['dpi'], 300, 'Resolution');
  if (typeof createImageBitmap !== 'function') throw browserError('HEIC-to-PDF conversion requires browser image decoding.', 'يتطلب تحويل HEIC إلى PDF متصفحًا يدعم فك ترميز الصور.');
  report(progress, 5);
  const convert = await loadHeicConverter();
  let converted: Blob | Blob[];
  try {
    converted = await convert({ blob: file, toType: JPEG_MIME, quality: 0.92 });
  } catch (error) {
    const detail = error instanceof Error ? error.message : 'the decoder rejected this image';
    throw new Error(`Could not decode HEIC/HEIF: ${detail}`);
  }
  const jpeg = Array.isArray(converted) ? converted[0] : converted;
  if (!(jpeg instanceof Blob) || jpeg.size === 0 || jpeg.type !== JPEG_MIME) throw new Error('The HEIC/HEIF decoder produced no JPEG data.');
  report(progress, 55);
  const bitmap = await createImageBitmap(jpeg);
  const decodedWidth = bitmap.width;
  const decodedHeight = bitmap.height;
  let pageSize: { widthPoints: number; heightPoints: number };
  try { pageSize = calculateHeicPdfPageSize(decodedWidth, decodedHeight, dpi); }
  finally { bitmap.close(); }
  const pdf = await PDFDocument.create();
  const image = await pdf.embedJpg(new Uint8Array(await jpeg.arrayBuffer()));
  const page = pdf.addPage([pageSize.widthPoints, pageSize.heightPoints]);
  page.drawImage(image, { x: 0, y: 0, width: pageSize.widthPoints, height: pageSize.heightPoints });
  const bytes = await pdf.save({ useObjectStreams: true });
  if (bytes.byteLength < 1 || bytes.byteLength > HEIC_PDF_LIMITS.maxOutputBytes) throw new Error('The generated PDF must be between 1 byte and 64 MiB.');
  report(progress, 100);
  return {
    files: [makeOutput(`${fileStem(file)}.pdf`, bytes, 'application/pdf')],
    summary: 'HEIC/HEIF image saved as a single-page PDF.',
    detail: `${decodedWidth}×${decodedHeight} px at ${dpi} DPI. The PDF page uses the decoded image's aspect ratio. The page contains the image, not OCR/searchable text; metadata and animation are not preserved. Input limit: 100 MiB; decoded image limit: 40 MP; PDF output limit: 64 MiB. Processing is local in the browser.`,
  };
}

function seek(video: HTMLVideoElement, time: number): Promise<void> {
  return new Promise((resolve, reject) => {
    const timeout = window.setTimeout(() => finish(new Error('Timed out while seeking the video.')), 10_000);
    const finish = (error?: Error) => {
      window.clearTimeout(timeout);
      video.removeEventListener('seeked', onSeeked);
      video.removeEventListener('error', onError);
      if (error) reject(error); else resolve();
    };
    const onSeeked = () => finish();
    const onError = () => finish(new Error('The video could not be decoded.'));
    video.addEventListener('seeked', onSeeked, { once: true });
    video.addEventListener('error', onError, { once: true });
    try { video.currentTime = time; } catch { finish(new Error('The video could not seek to the requested time.')); }
  });
}

function loadVideo(video: HTMLVideoElement, url: string): Promise<void> {
  return new Promise((resolve, reject) => {
    const timeout = window.setTimeout(() => finish(new Error('Timed out while loading the video.')), 15_000);
    const finish = (error?: Error) => {
      window.clearTimeout(timeout);
      video.removeEventListener('loadedmetadata', onLoaded);
      video.removeEventListener('error', onError);
      if (error) reject(error); else resolve();
    };
    const onLoaded = () => finish();
    const onError = () => finish(new Error('The video format is not supported by this browser.'));
    video.addEventListener('loadedmetadata', onLoaded, { once: true });
    video.addEventListener('error', onError, { once: true });
    video.src = url;
    video.load();
  });
}

function outputSize(video: HTMLVideoElement, values: Record<string, string>) {
  const requested = readNumber(values, ['resolution', 'width', 'maxWidth'], 480, 'Resolution');
  if (!Number.isFinite(requested) || requested < 16 || requested > MAX_GIF_DIMENSION) {
    throw new Error(`Resolution must be between 16 and ${MAX_GIF_DIMENSION} pixels.`);
  }
  const scale = Math.min(1, requested / video.videoWidth);
  const width = Math.max(1, Math.round(video.videoWidth * scale));
  const height = Math.max(1, Math.round(video.videoHeight * scale));
  if (width * height > MAX_GIF_PIXELS) throw new Error('The requested GIF resolution is too large.');
  return { width, height };
}

async function convertVideo(file: File, values: Record<string, string>, progress?: Progress): Promise<RunResult> {
  if (file.size > MAX_VIDEO_BYTES) throw new Error('Video files are limited to 250 MB.');
  if (typeof document === 'undefined' || typeof URL?.createObjectURL !== 'function') throw browserError('Video conversion requires browser video and canvas support.', 'يتطلب تحويل الفيديو متصفحًا يدعم تشغيل الفيديو وCanvas.');
  const fps = readNumber(values, ['fps', 'framesPerSecond'], 10, 'FPS');
  if (!Number.isInteger(fps) || fps < 1 || fps > 15) throw new Error('FPS must be a whole number from 1 to 15.');
  const objectUrl = URL.createObjectURL(file);
  const video = document.createElement('video');
  video.preload = 'auto';
  video.muted = true;
  video.playsInline = true;
  let canvas: HTMLCanvasElement | undefined;
  try {
    report(progress, 2);
    await loadVideo(video, objectUrl);
    if (!Number.isFinite(video.duration) || video.videoWidth < 1 || video.videoHeight < 1) throw new Error('The video has no usable duration or dimensions.');
    const start = readNumber(values, ['start', 'startSeconds'], 0, 'Start time');
    const end = readNumber(values, ['end', 'endSeconds'], Math.min(video.duration, start + MAX_VIDEO_SECONDS), 'End time');
    if (start < 0 || end <= start || end > video.duration) throw new Error(`Start and end must satisfy 0 ≤ start < end ≤ ${video.duration.toFixed(3)} seconds.`);
    if (end - start > MAX_VIDEO_SECONDS) throw new Error(`GIF clips are limited to ${MAX_VIDEO_SECONDS} seconds.`);
    const frameCount = Math.ceil((end - start) * fps);
    if (frameCount < 1 || frameCount > MAX_GIF_FRAMES) throw new Error(`The selected clip must produce between 1 and ${MAX_GIF_FRAMES} frames.`);
    const { width, height } = outputSize(video, values);
    canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const context = canvas.getContext('2d', { willReadFrequently: true });
    if (!context) throw new Error('This browser could not create a 2D canvas context.');
    const gif = GIFEncoder();
    const delay = 1000 / fps;
    for (let frame = 0; frame < frameCount; frame += 1) {
      await seek(video, Math.min(end, start + frame / fps));
      context.drawImage(video, 0, 0, width, height);
      const rgba = context.getImageData(0, 0, width, height).data;
      const palette = quantize(rgba, 256);
      const index = applyPalette(rgba, palette);
      gif.writeFrame(index, width, height, { palette, delay, repeat: 0 });
      report(progress, 10 + ((frame + 1) / frameCount) * 85);
    }
    gif.finish();
    const bytes = gif.bytes();
    if (!bytes.length) throw new Error('The GIF encoder produced no output.');
    report(progress, 100);
    return {
      files: [makeOutput(`${fileStem(file)}-animated.gif`, bytes, GIF_MIME)],
      summary: 'Animated GIF is ready; this output is a frame-sampled GIF, not a general-purpose video transcode.',
      detail: `${frameCount} frames at ${fps} FPS, ${width}×${height}, from ${start.toFixed(3)}s to ${end.toFixed(3)}s. Duration and frame caps are enforced for browser safety.`,
    };
  } finally {
    video.pause();
    video.removeAttribute('src');
    video.load();
    canvas?.getContext('2d')?.clearRect(0, 0, canvas.width, canvas.height);
    URL.revokeObjectURL(objectUrl);
  }
}

export async function runNextMediaConversionTool(
  tool: MediaTool,
  files: File[],
  values: Record<string, string>,
  progress?: Progress,
): Promise<RunResult> {
  const operation = tool.op || tool.id;
  if (operation === 'heicToPdf') return convertHeicToPdf(requireFile(files), values, progress);
  if (['heicToJpg', 'heifToJpg', 'heicToJpeg', 'heifToJpeg'].includes(operation)) return convertHeic(requireFile(files), values, progress);
  if (['videoToGif', 'shortVideoToGif', 'videoToAnimatedGif'].includes(operation)) return convertVideo(requireFile(files), values, progress);
  throw new Error(`Unsupported media conversion operation: ${operation}`);
}
