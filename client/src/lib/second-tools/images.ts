import type { SecondTool } from '@/lib/second-tool-catalog';
import { PDFDocument } from 'pdf-lib';
import { calculatePhotoGridLayout } from '@/lib/photo-grid';
import { calculateAsciiRowCount, IMAGE_ASCII_LIMITS, renderAsciiArt } from '@/lib/image-ascii';
import { calculateSpriteSheetLayout, SPRITE_SHEET_LIMITS } from '@/lib/sprite-sheet';
import { SOCIAL_IMAGE_LIMITS, SOCIAL_IMAGE_PRESETS, validateSocialImageInput } from '@/lib/social-image-presets';
import { buildFaviconSiteFiles, buildPngBackedIco, FAVICON_ICO_SIZES, FAVICON_KIT_LIMITS, FAVICON_PNG_ASSETS } from '@/lib/favicon-kit';
import { COLOR_VISION_SIMULATIONS, IMAGE_CVD_LIMITS, simulateColorVisionPixels } from '@/lib/image-color-vision';
import { formatImageBase64, IMAGE_BASE64_LIMITS, type ImageBase64Format } from '@/lib/image-base64';
import { compositeLuminance, halftoneDotRadius, IMAGE_HALFTONE_LIMITS, validateHalftoneSource } from '@/lib/image-halftone';
import { inspectImageMetadata, IMAGE_METADATA_LIMITS } from '@/lib/image-metadata';
import { validatePlaceholderImageOptions } from '@/lib/placeholder-image';
import { optimizeImageToWebp } from '@/lib/image-webp-optimizer';
import { computeRgbaHistogram, IMAGE_HISTOGRAM_LIMITS } from '@/lib/image-histogram';
import { createAlphaMask, findVisibleImageBounds, replaceImageColor } from '@/lib/image-pixel-tools';
import { rotateImagesInBatch, type RotationAngle } from '@/lib/image-batch-rotate';
import { flipImagesInBatch, type FlipDirection } from '@/lib/image-batch-flip';
import { cropImagesInBatch, type CropAspectRatio } from '@/lib/image-batch-crop';
import { watermarkImagesInBatch, type WatermarkPosition } from '@/lib/image-batch-watermark';
import { computeImageHash, findDuplicateImageGroupsFromHashes, IMAGE_DUPLICATE_LIMITS } from '@/lib/image-duplicates';
import { applyDuotone, applyEdgeDetection, applyEmboss, applyFilmGrain, applyGammaCorrection, applyPencilSketch, applyPhotoFilter, applyPosterize, applySolarize, applyThreshold, applyVignette, shiftImageHue } from '@/lib/image-effects';
import { calculateImageStitchLayout, IMAGE_STITCH_LIMITS, type StitchDirection } from '@/lib/image-stitch';
import { clamp, fileStem, makeOutput, outputText, requireFile, type OutputFile } from './common';
import { batchOutputName, formatBytes, parseBatchOptions, type BatchOptions } from './image-batch';

const hexRgb = (hex: string): [number, number, number] => {
  const value = hex.replace('#', '').trim();
  const normalized = value.length === 3 ? [...value].map((part) => part + part).join('') : value;
  const match = normalized.match(/^[0-9a-f]{6}$/i);
  if (!match) throw new Error('Choose a valid six-digit color.');
  return [parseInt(normalized.slice(0, 2), 16), parseInt(normalized.slice(2, 4), 16), parseInt(normalized.slice(4, 6), 16)];
};

async function loadBitmap(file: File) {
  try { return await createImageBitmap(file); }
  catch { throw new Error(`Could not decode “${file.name}”. Choose a supported image format.`); }
}
function canvas(width: number, height: number) {
  const element = document.createElement('canvas');
  element.width = Math.max(1, Math.ceil(width)); element.height = Math.max(1, Math.ceil(height));
  const ctx = element.getContext('2d', { willReadFrequently: true });
  if (!ctx) throw new Error('Canvas is not available in this browser.');
  return { element, ctx };
}
function canvasBlob(element: HTMLCanvasElement, type = 'image/png', quality = 0.92): Promise<Blob> {
  return new Promise((resolve, reject) => element.toBlob((blob) => {
    if (!blob) { reject(new Error('This browser could not encode the selected image format.')); return; }
    if (blob.type !== type) { reject(new Error(`This browser does not support ${type === 'image/jpeg' ? 'JPG' : type === 'image/webp' ? 'WebP' : 'PNG'} output.`)); return; }
    resolve(blob);
  }, type, quality));
}
async function assertCanvasEncodingSupport(type: string) {
  const { element } = canvas(1, 1);
  await canvasBlob(element, type, 0.9);
}
function imageOutput(file: File, blob: Blob, suffix: string, ext = 'png'): OutputFile {
  return { name: `${fileStem(file)}-${suffix}.${ext}`, blob, type: blob.type || `image/${ext}` };
}
const IMAGE_BATCH_EDIT_LIMITS = { maxFiles: 100, maxFileBytes: 64 * 1024 * 1024, maxInputBytes: 128 * 1024 * 1024, maxOutputBytes: 128 * 1024 * 1024, maxSide: 10_000, maxPixels: 40_000_000 } as const;
function validateImageEditBatch(files: File[]) {
  if (files.length < 2 || files.length > IMAGE_BATCH_EDIT_LIMITS.maxFiles) throw new Error('Choose between 2 and 100 images.');
  const totalBytes = files.reduce((sum, file) => sum + file.size, 0);
  if (files.some((file) => !file.type.startsWith('image/') || file.size < 1 || file.size > IMAGE_BATCH_EDIT_LIMITS.maxFileBytes) || totalBytes > IMAGE_BATCH_EDIT_LIMITS.maxInputBytes) {
    throw new Error('Choose non-empty images up to 64 MiB each and 128 MiB total.');
  }
}
async function loadValidatedBatchBitmap(file: File) {
  const bitmap = await loadBitmap(file);
  if (bitmap.width < 1 || bitmap.height < 1 || bitmap.width > IMAGE_BATCH_EDIT_LIMITS.maxSide || bitmap.height > IMAGE_BATCH_EDIT_LIMITS.maxSide || bitmap.width * bitmap.height > IMAGE_BATCH_EDIT_LIMITS.maxPixels) {
    bitmap.close();
    throw new Error('Each decoded image must be at most 10,000 px per side and 40 megapixels.');
  }
  return bitmap;
}
function uniqueBatchPngName(file: File, suffix: string, usedNames: Set<string>) {
  const base = `${fileStem(file)}-${suffix}`;
  let name = `${base}.png`;
  let serial = 2;
  while (usedNames.has(name.toLocaleLowerCase())) name = `${base}-${serial++}.png`;
  usedNames.add(name.toLocaleLowerCase());
  return name;
}
function boundedInteger(values: Record<string, string>, key: string, fallback: number, min: number, max: number, label: string) {
  const value = values[key]?.trim();
  const parsed = value ? Number(value) : fallback;
  if (!Number.isSafeInteger(parsed) || parsed < min || parsed > max) throw new Error(`${label} must be a whole number from ${min} to ${max}.`);
  return parsed;
}
function drawCover(ctx: CanvasRenderingContext2D, image: ImageBitmap, x: number, y: number, width: number, height: number) {
  const scale = Math.max(width / image.width, height / image.height);
  const sw = width / scale; const sh = height / scale;
  ctx.drawImage(image, (image.width - sw) / 2, (image.height - sh) / 2, sw, sh, x, y, width, height);
}
function drawContain(ctx: CanvasRenderingContext2D, image: ImageBitmap, x: number, y: number, width: number, height: number) {
  const scale = Math.min(width / image.width, height / image.height);
  const w = image.width * scale; const h = image.height * scale;
  ctx.drawImage(image, x + (width - w) / 2, y + (height - h) / 2, w, h);
}

async function createFaviconKit(file: File) {
  if (file.size < 1 || file.size > FAVICON_KIT_LIMITS.maxInputBytes) throw new Error('Choose a non-empty image up to 64 MiB.');
  const bitmap = await loadBitmap(file);
  try {
    const pixels = bitmap.width * bitmap.height;
    if (bitmap.width > FAVICON_KIT_LIMITS.maxSourceSide || bitmap.height > FAVICON_KIT_LIMITS.maxSourceSide || pixels > FAVICON_KIT_LIMITS.maxSourcePixels) {
      throw new Error('Choose an image up to 20,000 px per side and 40 megapixels after decoding.');
    }
    const JSZip = (await import('jszip')).default;
    const zip = new JSZip();
    const icoResources: { size: number; bytes: Uint8Array }[] = [];
    let assetBytes = 0;
    for (const asset of FAVICON_PNG_ASSETS) {
      const { element, ctx } = canvas(asset.size, asset.size);
      try {
        drawContain(ctx, bitmap, 0, 0, asset.size, asset.size);
        const png = await canvasBlob(element, 'image/png');
        assetBytes += png.size;
        if (assetBytes > FAVICON_KIT_LIMITS.maxOutputBytes) throw new Error('Generated icon assets exceed the 64 MiB output limit.');
        zip.file(asset.fileName, png);
        if (FAVICON_ICO_SIZES.some((size) => size === asset.size)) {
          icoResources.push({ size: asset.size, bytes: new Uint8Array(await png.arrayBuffer()) });
        }
      } finally { element.width = 0; element.height = 0; }
    }
    const ico = buildPngBackedIco(icoResources);
    const siteFiles = buildFaviconSiteFiles();
    assetBytes += ico.byteLength + new TextEncoder().encode(siteFiles.manifestJson).byteLength + new TextEncoder().encode(siteFiles.htmlSnippet).byteLength;
    if (assetBytes > FAVICON_KIT_LIMITS.maxOutputBytes) throw new Error('Generated favicon kit exceeds the 64 MiB output limit.');
    zip.file('favicon.ico', ico);
    zip.file('site.webmanifest', siteFiles.manifestJson);
    zip.file('favicon-html-snippet.html', siteFiles.htmlSnippet);
    const archive = await zip.generateAsync({ type: 'blob', compression: 'DEFLATE', compressionOptions: { level: 6 } });
    if (archive.size > FAVICON_KIT_LIMITS.maxOutputBytes) throw new Error('Favicon ZIP output exceeds the 64 MiB limit.');
    return {
      files: [makeOutput(`${fileStem(file)}-favicon-kit.zip`, archive, 'application/zip')],
      summary: 'Created a website favicon and app-icon ZIP kit.',
      detail: 'The ZIP contains transparent 16, 32 and 48 px PNG favicons, 180 px Apple touch, 192 and 512 px Android icons, a multi-resolution PNG-backed ICO, a sample webmanifest and HTML link tags. Source art is proportionally fitted over transparency; animation and metadata are not preserved. Check platform-specific requirements before publishing. Limits: 64 MiB input, 20,000 px per side, 40 MP source and 64 MiB output. Processing is local. / يحتوي ZIP على أيقونات PNG شفافة بمقاسات 16 و32 و48 بكسل، وأيقونة Apple بحجم 180، وأيقونتي Android بحجمي 192 و512، وملف ICO متعدد الدقات، ونموذج webmanifest ووسوم HTML. تُلائم الصورة مع الحفاظ على نسبتها فوق خلفية شفافة؛ ولا تُحفظ الحركة أو البيانات الوصفية. راجع متطلبات المنصة قبل النشر. الحدود: 64 ميبيبايت للإدخال، و20,000 بكسل لكل جانب، و40 ميجابكسل للمصدر و64 ميبيبايت للإخراج. المعالجة محلية.',
    };
  } finally { bitmap.close(); }
}

async function createColorVisionPack(file: File) {
  if (file.size < 1 || file.size > IMAGE_CVD_LIMITS.maxInputBytes) throw new Error('Choose a non-empty image up to 64 MiB.');
  const bitmap = await loadBitmap(file);
  try {
    const pixels = bitmap.width * bitmap.height;
    if (bitmap.width > IMAGE_CVD_LIMITS.maxSourceSide || bitmap.height > IMAGE_CVD_LIMITS.maxSourceSide || pixels > IMAGE_CVD_LIMITS.maxPixels) {
      throw new Error('Choose an image up to 20,000 px per side and 4 megapixels.');
    }
    const outputs: OutputFile[] = [];
    let totalOutputBytes = 0;
    for (const simulation of COLOR_VISION_SIMULATIONS) {
      const { element, ctx } = canvas(bitmap.width, bitmap.height);
      try {
        ctx.drawImage(bitmap, 0, 0);
        const imageData = ctx.getImageData(0, 0, bitmap.width, bitmap.height);
        imageData.data.set(simulateColorVisionPixels(imageData.data, simulation.type));
        ctx.putImageData(imageData, 0, 0);
        const png = await canvasBlob(element, 'image/png');
        totalOutputBytes += png.size;
        if (totalOutputBytes > IMAGE_CVD_LIMITS.maxTotalOutputBytes) throw new Error('Combined simulation PNGs exceed the 64 MiB output limit.');
        outputs.push(imageOutput(file, png, `simulated-${simulation.label}`));
      } finally { element.width = 0; element.height = 0; }
    }
    return {
      files: outputs,
      summary: `Created ${outputs.length} color-vision simulation PNGs.`,
      detail: `Separate protanopia, deuteranopia and tritanopia PNG previews use full-severity RGB matrices from Machado, Oliveira & Fernandes (2009): https://doi.org/10.1109/TVCG.2009.113. These are approximate simulations, not medical tests or contrast/conformance checks; assess interface contrast separately. Alpha is retained, source dimensions stay unchanged, and processing is local. Limits: 64 MiB input, 20,000 px per side, 4 MP source and 64 MiB combined output. / تُنشأ صور PNG منفصلة لمحاكاة protanopia وdeuteranopia وtritanopia باستخدام مصفوفات RGB بأقصى شدة من Machado وOliveira وFernandes (2009): https://doi.org/10.1109/TVCG.2009.113. هذه محاكاة تقريبية وليست فحصًا طبيًا أو قياسًا للتباين أو الالتزام بمعايير الوصول؛ افحص تباين الواجهة بشكل منفصل. تُحفظ الشفافية والأبعاد، وتتم المعالجة محليًا. الحدود: 64 ميبيبايت للإدخال، و20,000 بكسل لكل جانب، و4 ميجابكسل للمصدر و64 ميبيبايت لمجموع الإخراج.`,
    };
  } finally { bitmap.close(); }
}

function roundedRect(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
  const radius = Math.min(r, w / 2, h / 2);
  ctx.beginPath(); ctx.moveTo(x + radius, y); ctx.arcTo(x + w, y, x + w, y + h, radius); ctx.arcTo(x + w, y + h, x, y + h, radius); ctx.arcTo(x, y + h, x, y, radius); ctx.arcTo(x, y, x + w, y, radius); ctx.closePath();
}
function drawPositionedText(ctx: CanvasRenderingContext2D, text: string, x: number, y: number, width: number, height: number, position: string, size: number, color: string) {
  const font = `700 ${size}px system-ui, Arial, sans-serif`;
  ctx.font = font;
  ctx.textAlign = position.endsWith('left') ? 'left' : position.endsWith('right') ? 'right' : 'center';
  ctx.textBaseline = position.startsWith('top') ? 'top' : 'bottom';
  const margin = Math.max(12, size * 0.5);
  const tx = position.endsWith('left') ? x + margin : position.endsWith('right') ? x + width - margin : x + width / 2;
  const ty = position.startsWith('top') ? y + margin : position.startsWith('bottom') ? y + height - margin : y + height / 2;
  ctx.lineWidth = Math.max(2, size * 0.12); ctx.strokeStyle = 'rgba(0,0,0,.7)'; ctx.fillStyle = color;
  ctx.strokeText(text, tx, ty, width - margin * 2); ctx.fillText(text, tx, ty, width - margin * 2);
}

const MAX_DIMENSION_PIXELS = 100_000_000;
const MAX_DIMENSION_INPUT_BYTES = 64 * 1024 * 1024;
const MAX_CAPTION_DIMENSION = 20_000;
const MAX_CAPTION_LINES = 120;
const MAX_CAPTION_BAR_HEIGHT = 8_192;
export const MAX_CIRCLE_CROP_DIMENSION = 20_000;
const IMAGE_DUPLICATE_MAX_FILE_BYTES = 64 * 1024 * 1024;
const IMAGE_DUPLICATE_MAX_INPUT_BYTES = 128 * 1024 * 1024;
export type CircleCropLayout = { sourceX: number; sourceY: number; sourceSize: number; outputSize: number };

/** Center-crop the decoded image to the largest possible square, then use that square as the circle diameter. */
export function calculateCircleCropLayout(width: number, height: number): CircleCropLayout {
  if (!Number.isSafeInteger(width) || !Number.isSafeInteger(height) || width < 1 || height < 1) throw new Error('The decoded image dimensions are invalid.');
  if (width > MAX_CIRCLE_CROP_DIMENSION || height > MAX_CIRCLE_CROP_DIMENSION || width * height > MAX_DIMENSION_PIXELS) throw new Error('The decoded image exceeds the 100-megapixel or 20,000-pixel dimension limit.');
  const sourceSize = Math.min(width, height);
  return { sourceX: Math.floor((width - sourceSize) / 2), sourceY: Math.floor((height - sourceSize) / 2), sourceSize, outputSize: sourceSize };
}

function assertCircleCropInput(file: File) {
  if (!file || !file.size || file.size > MAX_DIMENSION_INPUT_BYTES || !file.type.startsWith('image/')) throw new Error('Choose a nonempty image up to 64 MiB.');
}
export type CaptionBarLayout = { lines: string[]; width: number; barHeight: number; outputWidth: number; outputHeight: number; lineHeight: number; padding: number };

/** Wrap every character when needed; unlike fillText(maxWidth), this never silently clips text. */
export function wrapCaptionText(text: string, maxWidth: number, measure: (value: string) => number): string[] {
  if (!text.trim()) throw new Error('Enter a caption.');
  if (text.length > 10_000) throw new Error('Caption exceeds the 10,000 UTF-16 unit limit.');
  if (!Number.isFinite(maxWidth) || maxWidth <= 0) throw new Error('Caption width is invalid.');
  const lines: string[] = [];
  const pushLine = (line: string) => {
    lines.push(line);
    if (lines.length > MAX_CAPTION_LINES) throw new Error(`Caption is too long; maximum is ${MAX_CAPTION_LINES} lines.`);
  };
  for (const paragraph of text.replace(/\r\n?/g, '\n').split('\n')) {
    const words = paragraph.trim().split(/\s+/).filter(Boolean);
    if (!words.length) { pushLine(''); continue; }
    let current = '';
    const splitWord = (word: string) => {
      for (const character of word) {
        const candidate = `${current}${character}`;
        if (measure(candidate) <= maxWidth) { current = candidate; continue; }
        if (!current) throw new Error('Caption font size is too large for the image width.');
        pushLine(current); current = character;
        if (measure(current) > maxWidth) throw new Error('Caption font size is too large for the image width.');
      }
    };
    for (const word of words) {
      if (measure(current ? `${current} ${word}` : word) <= maxWidth) current = current ? `${current} ${word}` : word;
      else { if (current) { pushLine(current); current = ''; } splitWord(word); }
    }
    if (current) pushLine(current);
  }
  if (!lines.length) throw new Error('Enter a caption.');
  if (lines.length > MAX_CAPTION_LINES) throw new Error(`Caption is too long; maximum is ${MAX_CAPTION_LINES} lines.`);
  return lines;
}

export function calculateCaptionBarLayout(width: number, height: number, text: string, fontSize: number, position: 'top' | 'bottom', measure: (value: string) => number): CaptionBarLayout {
  if (!Number.isSafeInteger(width) || !Number.isSafeInteger(height) || width < 1 || height < 1) throw new Error('The decoded image dimensions are invalid.');
  if (width > MAX_CAPTION_DIMENSION || height > MAX_CAPTION_DIMENSION || width * height > MAX_DIMENSION_PIXELS) throw new Error('The image exceeds the 100-megapixel or 20,000-pixel dimension limit.');
  if (position !== 'top' && position !== 'bottom') throw new Error('Caption placement must be top or bottom.');
  if (!Number.isSafeInteger(fontSize) || fontSize < 8 || fontSize > 180) throw new Error('Font size must be an integer from 8 to 180 px.');
  const padding = Math.max(12, Math.ceil(fontSize * 0.55));
  const lineHeight = Math.ceil(fontSize * 1.3);
  const lines = wrapCaptionText(text, width - padding * 2, measure);
  const barHeight = padding * 2 + lines.length * lineHeight;
  const outputHeight = height + barHeight;
  if (barHeight > MAX_CAPTION_BAR_HEIGHT || outputHeight > MAX_CAPTION_DIMENSION || width * outputHeight > MAX_DIMENSION_PIXELS) throw new Error('The caption bar would exceed the 100-megapixel or 20,000-pixel output limit.');
  return { lines, width, barHeight, outputWidth: width, outputHeight, lineHeight, padding };
}

function assertCaptionInput(file: File) {
  if (!file || !file.size || file.size > MAX_DIMENSION_INPUT_BYTES || !file.type.startsWith('image/')) throw new Error('Choose a nonempty image up to 64 MiB.');
}
export type ImageDimensions = {
  width: number;
  height: number;
  aspectRatio: number;
  aspectRatioLabel: string;
  megapixels: number;
  fileBytes: number;
  mimeType: string;
};
function gcd(a: number, b: number): number {
  while (b !== 0) [a, b] = [b, a % b];
  return a;
}
/** Read browser-decoded image dimensions without drawing, re-encoding, or uploading. */
export async function inspectImageDimensions(file: Blob): Promise<ImageDimensions> {
  if (!file || typeof file.size !== 'number' || typeof file.type !== 'string' || (file.type && !file.type.startsWith('image/'))) {
    throw new Error('Choose a supported image file.');
  }
  if (!file.size || file.size > MAX_DIMENSION_INPUT_BYTES) throw new Error('Choose a nonempty image up to 64 MiB.');
  if (typeof createImageBitmap !== 'function') throw new Error('Image dimensions require browser ImageBitmap support.');
  let bitmap: ImageBitmap | undefined;
  try {
    try { bitmap = await createImageBitmap(file); }
    catch { throw new Error('Could not decode the selected image. Choose a supported image format.'); }
    if (!Number.isSafeInteger(bitmap.width) || !Number.isSafeInteger(bitmap.height) || bitmap.width < 1 || bitmap.height < 1 || bitmap.width * bitmap.height > MAX_DIMENSION_PIXELS) {
      throw new Error('The image dimensions are empty or exceed the 100-megapixel safety limit.');
    }
    const divisor = gcd(bitmap.width, bitmap.height);
    return {
      width: bitmap.width,
      height: bitmap.height,
      aspectRatio: bitmap.width / bitmap.height,
      aspectRatioLabel: `${bitmap.width / divisor}:${bitmap.height / divisor}`,
      megapixels: (bitmap.width * bitmap.height) / 1_000_000,
      fileBytes: file.size,
      mimeType: file.type || 'unknown',
    };
  } finally { bitmap?.close(); }
}

export async function runImageTool(tool: SecondTool, files: File[], values: Record<string, string>): Promise<{ files: OutputFile[]; summary: string; detail?: string } | null> {
  const op = tool.op;
  if (op === 'imagePlaceholder') {
    const options = validatePlaceholderImageOptions(values);
    const type = options.format === 'jpg' ? 'image/jpeg' : options.format === 'webp' ? 'image/webp' : 'image/png';
    const { element, ctx } = canvas(options.width, options.height);
    try {
      ctx.fillStyle = options.background;
      ctx.fillRect(0, 0, element.width, element.height);
      if (options.label) {
        ctx.fillStyle = options.textColor;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        const size = Math.min(options.fontSize, Math.max(8, Math.floor(options.height * 0.7)));
        ctx.font = `600 ${size}px system-ui, Arial, sans-serif`;
        ctx.fillText(options.label, options.width / 2, options.height / 2, Math.max(1, options.width - 32));
      }
      const blob = await canvasBlob(element, type, 0.9);
      if (blob.size > 64 * 1024 * 1024) throw new Error('The placeholder image exceeds the 64 MiB output limit.');
      return {
        files: [makeOutput(`placeholder-${options.width}x${options.height}.${options.format}`, blob, type)],
        summary: `Created a ${options.width} × ${options.height} ${options.format.toUpperCase()} placeholder image.`,
        detail: `The image is generated locally from the selected background, optional one-line caption and text color. Maximum dimensions are ${4096} px per side and 16 megapixels; output is limited to 64 MiB. Browser support is required for JPG/WebP encoding.`,
      };
    } finally { element.width = 0; element.height = 0; }
  }
  const file = requireFile(files);
  const base = fileStem(file);

  if (['imageTrimTransparent', 'imageAlphaMask', 'imageColorReplace'].includes(op)) {
    if (file.size < 1 || file.size > 64 * 1024 * 1024 || (file.type && !file.type.startsWith('image/'))) throw new Error('Choose a non-empty image up to 64 MiB.');
    const bitmap = await loadBitmap(file);
    try {
      const pixels = bitmap.width * bitmap.height;
      if (bitmap.width > 20_000 || bitmap.height > 20_000 || pixels > 10_000_000) throw new Error('These pixel operations are limited to 20,000 px per side and 10 megapixels after decoding.');
      const { element, ctx } = canvas(bitmap.width, bitmap.height);
      try {
        ctx.drawImage(bitmap, 0, 0);
        const imageData = ctx.getImageData(0, 0, bitmap.width, bitmap.height);
        let blob: Blob; let suffix: string; let summary: string; let detail: string;
        if (op === 'imageTrimTransparent') {
          const alphaThreshold = Number(values.alphaThreshold ?? 0);
          const bounds = findVisibleImageBounds(imageData.data, bitmap.width, bitmap.height, alphaThreshold);
          if (!bounds) throw new Error('No visible pixels remain above the selected alpha threshold.');
          const cropped = ctx.getImageData(bounds.x, bounds.y, bounds.width, bounds.height);
          const output = canvas(bounds.width, bounds.height);
          try {
            output.ctx.putImageData(cropped, 0, 0);
            blob = await canvasBlob(output.element, 'image/png');
          } finally { output.element.width = 0; output.element.height = 0; }
          suffix = 'trimmed';
          summary = `Trimmed transparent borders to ${bounds.width} × ${bounds.height} px.`;
          detail = `Kept ${bounds.visiblePixels.toLocaleString()} pixels whose alpha is above ${alphaThreshold}. The crop starts at (${bounds.x}, ${bounds.y}) in the decoded source. PNG output preserves the retained alpha; animation and metadata are not preserved. Limits: 64 MiB input, 20,000 px per side, 10 MP and 128 MiB output. Processing is local.`;
        } else if (op === 'imageAlphaMask') {
          imageData.data.set(createAlphaMask(imageData.data));
          ctx.putImageData(imageData, 0, 0);
          blob = await canvasBlob(element, 'image/png');
          suffix = 'alpha-mask';
          summary = 'Created a grayscale image from the source alpha channel.';
          detail = 'Each output pixel is opaque grayscale: black means transparent in the source and white means fully opaque. Intermediate alpha values become matching gray levels. Animation and metadata are not preserved; limits are 64 MiB input, 20,000 px per side, 10 MP and 128 MiB output. Processing is local.';
        } else {
          const target = hexRgb(values.targetColor || '#00ff00');
          const replacement = hexRgb(values.replacementColor || '#ffffff');
          const tolerance = Number(values.tolerance ?? 35);
          const changed = replaceImageColor(imageData.data, target, replacement, tolerance);
          imageData.data.set(changed.data);
          ctx.putImageData(imageData, 0, 0);
          blob = await canvasBlob(element, 'image/png');
          suffix = 'color-replaced';
          summary = `Replaced ${changed.replacedPixels.toLocaleString()} matching pixels with ${values.replacementColor || '#ffffff'}.`;
          detail = `Matches use Euclidean RGB distance with tolerance ${tolerance} (0–442); source alpha is retained. Animation and metadata are not preserved; limits are 64 MiB input, 20,000 px per side, 10 MP and 128 MiB output. Processing is local.`;
        }
        if (blob.size > 128 * 1024 * 1024) throw new Error('PNG output is limited to 128 MiB.');
        return { files: [imageOutput(file, blob, suffix)], summary, detail };
      } finally { element.width = 0; element.height = 0; }
    } finally { bitmap.close(); }
  }

  if (op === 'imageMetadataViewer') {
    if (file.size < 1 || file.size > IMAGE_METADATA_LIMITS.maxInputBytes) throw new Error('Choose a non-empty image up to 64 MiB.');
    if (!/\.(jpe?g|png|tiff?)$/i.test(file.name) && !['image/jpeg', 'image/png', 'image/tiff'].includes(file.type.toLowerCase())) throw new Error('Choose a JPEG, PNG or TIFF image.');
    const report = inspectImageMetadata(new Uint8Array(await file.arrayBuffer()));
    const json = JSON.stringify({ source: file.name, ...report }, null, 2);
    const blob = new Blob([json], { type: 'application/json;charset=utf-8' });
    const fieldCount = Object.keys(report.fields).length;
    return {
      files: [makeOutput(`${base}-exif-report.json`, blob, 'application/json;charset=utf-8')],
      summary: fieldCount ? `Found ${fieldCount} recognized EXIF fields in ${file.name}.` : report.warnings.length ? 'The image metadata block could not be fully read; see the JSON warning.' : 'No recognized EXIF fields were found.',
      detail: 'The report may contain camera, capture-time or GPS location data embedded in the image. JPEG EXIF, PNG eXIf and TIFF are inspected locally; other metadata formats are not decoded.',
    };
  }

  if (op === 'imageColorHistogram') {
    if (file.size < 1 || file.size > IMAGE_HISTOGRAM_LIMITS.maxInputBytes || (file.type && !file.type.startsWith('image/'))) throw new Error('Choose a non-empty image up to 64 MiB.');
    const bitmap = await loadBitmap(file);
    try {
      const pixels = bitmap.width * bitmap.height;
      if (bitmap.width > IMAGE_HISTOGRAM_LIMITS.maxSide || bitmap.height > IMAGE_HISTOGRAM_LIMITS.maxSide || pixels > IMAGE_HISTOGRAM_LIMITS.maxPixels) {
        throw new Error('Image histograms are limited to 20,000 px per side and 20 megapixels.');
      }
      const { element, ctx } = canvas(bitmap.width, bitmap.height);
      try {
        ctx.drawImage(bitmap, 0, 0);
        const histogram = computeRgbaHistogram(ctx.getImageData(0, 0, bitmap.width, bitmap.height).data);
        const report = {
          source: file.name,
          width: bitmap.width,
          height: bitmap.height,
          totalPixels: histogram.totalPixels,
          analyzedPixels: histogram.analyzedPixels,
          fullyTransparentPixels: histogram.transparentPixels,
          alphaHandling: 'Fully transparent pixels are excluded; partially transparent pixels are composited over white.',
          luminance: '8-bit approximate Rec. 709 weighted luminance: 0.2126 R + 0.7152 G + 0.0722 B.',
          stats: histogram.stats,
          bins: histogram.bins,
        };
        const json = JSON.stringify(report, null, 2);
        const csv = ['intensity,red,green,blue,luminance', ...Array.from({ length: 256 }, (_, value) => `${value},${histogram.bins.red[value]},${histogram.bins.green[value]},${histogram.bins.blue[value]},${histogram.bins.luminance[value]}`)].join('\n');
        return {
          files: [
            makeOutput(`${base}-color-histogram.json`, new Blob([json], { type: 'application/json;charset=utf-8' }), 'application/json;charset=utf-8'),
            makeOutput(`${base}-color-histogram.csv`, new Blob([csv], { type: 'text/csv;charset=utf-8' }), 'text/csv;charset=utf-8'),
          ],
          summary: `Analyzed ${histogram.analyzedPixels.toLocaleString()} visible pixels across RGB and luminance channels.`,
          detail: `Exports 256 bins per channel plus min, max, mean, p50 and p95 summaries. Fully transparent pixels are excluded and partial alpha is composited over white. Limits: 64 MiB, 20,000 px per side and 20 MP. The image is decoded and analyzed locally; it is not uploaded.`,
        };
      } finally { element.width = 0; element.height = 0; }
    } finally { bitmap.close(); }
  }

  if (op === 'imageToBase64') {
    if (file.size < 1 || file.size > IMAGE_BASE64_LIMITS.maxInputBytes) throw new Error('Choose a non-empty image up to 8 MiB.');
    const fileLooksLikeImage = file.type.toLowerCase().startsWith('image/') || /\.(avif|bmp|gif|heic|heif|ico|jpe?g|png|svg|tiff?|webp)$/i.test(file.name);
    if (!fileLooksLikeImage) throw new Error('Choose an image file.');
    const format = (values.format || 'data-url') as ImageBase64Format;
    const content = formatImageBase64(new Uint8Array(await file.arrayBuffer()), file.type, format);
    const isHtml = format === 'html-img';
    const suffix = format === 'base64' ? 'base64.txt' : format === 'data-url' ? 'data-url.txt' : 'embedded-image.html';
    const type = isHtml ? 'text/html;charset=utf-8' : 'text/plain;charset=utf-8';
    const blob = new Blob([content], { type });
    return {
      files: [makeOutput(`${base}-${suffix}`, blob, type)],
      summary: `Created ${format === 'base64' ? 'Base64 text' : format === 'data-url' ? 'an image data URL' : 'a standalone HTML image'} from ${file.name}.`,
      detail: `The output embeds the original file bytes without decoding or changing the image. Input is limited to 8 MiB; animation and metadata remain byte-for-byte in the encoded content. Processing is local in the browser.`,
    };
  }

  if (op === 'imageHalftone') {
    if (file.size < 1 || file.size > IMAGE_HALFTONE_LIMITS.maxInputBytes || (file.type && !file.type.startsWith('image/'))) throw new Error('Choose a non-empty image up to 64 MiB.');
    const cellSize = Number(values.cellSize || 10);
    const inkColor = values.inkColor || '#111827';
    const paperColor = values.paperColor || '#ffffff';
    const ink = hexRgb(inkColor);
    const paper = hexRgb(paperColor);
    const bitmap = await loadBitmap(file);
    try {
      validateHalftoneSource(bitmap.width, bitmap.height, file.size, cellSize);
      const { element, ctx } = canvas(bitmap.width, bitmap.height);
      try {
        ctx.fillStyle = `rgb(${paper.join(',')})`;
        ctx.fillRect(0, 0, bitmap.width, bitmap.height);
        ctx.drawImage(bitmap, 0, 0);
        const pixels = ctx.getImageData(0, 0, bitmap.width, bitmap.height).data;
        ctx.fillStyle = `rgb(${paper.join(',')})`;
        ctx.fillRect(0, 0, bitmap.width, bitmap.height);
        ctx.fillStyle = `rgb(${ink.join(',')})`;
        for (let y = 0; y < bitmap.height; y += cellSize) {
          const cellHeight = Math.min(cellSize, bitmap.height - y);
          for (let x = 0; x < bitmap.width; x += cellSize) {
            const cellWidth = Math.min(cellSize, bitmap.width - x);
            let luminanceSum = 0;
            let count = 0;
            for (let py = y; py < y + cellHeight; py += 1) {
              for (let px = x; px < x + cellWidth; px += 1) {
                const index = (py * bitmap.width + px) * 4;
                luminanceSum += compositeLuminance(pixels[index], pixels[index + 1], pixels[index + 2], pixels[index + 3], paper);
                count += 1;
              }
            }
            const radius = halftoneDotRadius(luminanceSum / count, cellWidth, cellHeight);
            if (radius > 0) {
              ctx.beginPath();
              ctx.arc(x + cellWidth / 2, y + cellHeight / 2, radius, 0, Math.PI * 2);
              ctx.fill();
            }
          }
        }
        const png = await canvasBlob(element, 'image/png');
        if (png.size > IMAGE_HALFTONE_LIMITS.maxOutputBytes) throw new Error('The PNG output exceeds the 64 MiB limit.');
        return {
          files: [imageOutput(file, png, 'halftone')],
          summary: `Created a ${cellSize}px dot-halftone version of ${file.name}.`,
          detail: `Dot area follows average cell darkness; image transparency is composited on ${paperColor}. Source limits: 64 MiB, 20,000 px per side and 8 megapixels; dot spacing: 8–40 px; PNG output: 64 MiB. Processing is local; animation and metadata are not preserved.`,
        };
      } finally { element.width = 0; element.height = 0; }
    } finally { bitmap.close(); }
  }

  if (op === 'imageBatchWatermark') {
    if (files.length < 2) throw new Error('Choose at least two images.');
    const result = await watermarkImagesInBatch(files, {
      text: values.text || '',
      position: (values.position || 'bottom-right') as WatermarkPosition,
      opacity: Number(values.opacity || 0) / 100,
      relativeSize: Number(values.relativeSize || 6),
      color: values.color || '#ffffff',
    });
    return {
      files: result.items.map((item) => ({ name: item.name, blob: item.blob, type: item.blob.type })),
      summary: `Added a text watermark to ${result.count} images; PNG copies are ready.`,
      detail: 'Images are processed sequentially in this browser. Decoded dimensions and alpha are retained; animation and metadata are not. Limits: 100 images, 64 MiB per input, 128 MiB total input/output, 10,000 px per side, 40 megapixels per image, 256 MiB estimated working memory, 1,000 text characters and 1–25% relative font size. / تُعالج الصور بالتتابع في هذا المتصفح. تُحفظ الأبعاد المفكوكة والشفافية، ولا تُحفظ الحركة أو البيانات الوصفية. الحدود: 100 صورة، و64 ميبيبايت لكل إدخال، و128 ميبيبايت لإجمالي الإدخال والإخراج، و10,000 بكسل لكل جانب، و40 ميغابكسل للصورة، و256 ميبيبايت لذاكرة العمل المقدّرة، و1000 حرف للنص، وحجم خط نسبي من 1 إلى 25%.',
    };
  }

  if (op === 'imageBatchCrop') {
    if (files.length < 2) throw new Error('Choose at least two images.');
    const aspectRatio = (values.aspectRatio || '1:1') as CropAspectRatio;
    const result = await cropImagesInBatch(files, aspectRatio);
    return {
      files: result.items.map((item) => ({ name: item.name, blob: item.blob, type: item.blob.type })),
      summary: `Center-cropped ${result.count} images to approximately ${aspectRatio}; PNG files are ready.`,
      detail: 'Dimensions are rounded to whole pixels. PNG preserves transparency. Images are processed one at a time locally; metadata and animation are not preserved. / تُقرّب الأبعاد إلى بكسلات صحيحة. يحافظ PNG على الشفافية. تُعالج الصور بالتتابع محليًا ولا تُحفظ البيانات الوصفية أو الحركة.',
    };
  }

  if (op === 'imageBatchRotate') {
    if (files.length < 2) throw new Error('Choose at least two images.');
    const angle = Number(values.angle || 90) as RotationAngle;
    const result = await rotateImagesInBatch(files, angle);
    return {
      files: result.items.map((item) => ({ name: item.name, blob: item.blob, type: item.blob.type })),
      summary: `Rotated ${result.count} images by ${angle}°; PNG files are ready.`,
      detail: 'PNG preserves transparency. Images are processed one at a time locally; metadata and animation are not preserved. / يحافظ PNG على الشفافية. تُعالج الصور واحدة تلو الأخرى محليًا؛ ولا تُحفظ البيانات الوصفية أو الحركة.',
    };
  }

  if (op === 'imageBatchFlip') {
    if (files.length < 2) throw new Error('Choose at least two images.');
    const direction = (values.axis || 'horizontal') as FlipDirection;
    const result = await flipImagesInBatch(files, direction);
    return {
      files: result.items.map((item) => ({ name: item.name, blob: item.blob, type: item.blob.type })),
      summary: `Flipped ${result.count} images ${direction === 'horizontal' ? 'horizontally' : 'vertically'}; PNG files are ready.`,
      detail: 'PNG preserves transparency. Images are processed one at a time locally; metadata and animation are not preserved. / يحافظ PNG على الشفافية. تُعالج الصور واحدة تلو الأخرى محليًا؛ ولا تُحفظ البيانات الوصفية أو الحركة.',
    };
  }

  if (['imageBatchRotateFree', 'imageBatchFilter', 'imageBatchPadding', 'imageBatchRounded', 'imageBatchFillBackground', 'imageBatchBrightness', 'imageBatchContrast', 'imageBatchSaturation', 'imageBatchHue', 'imageBatchBlur', 'imageBatchPixelate', 'imageBatchTrimTransparent', 'imageBatchRemoveMetadata', 'imageBatchAlphaMask', 'imageBatchColorReplace', 'imageBatchChromaKey', 'imageBatchSharpen', 'imageBatchThreshold', 'imageBatchDuotone', 'imageBatchPosterize', 'imageBatchGamma', 'imageBatchSolarize', 'imageBatchEmboss', 'imageBatchEdge', 'imageBatchGrain', 'imageBatchPhotoFilter', 'imageBatchSketch', 'imageBatchVignette'].includes(op)) {
    validateImageEditBatch(files);
    const degrees = op === 'imageBatchRotateFree' ? boundedInteger(values, 'degrees', 45, 0, 359, 'Rotation') : op === 'imageBatchHue' ? boundedInteger(values, 'degrees', 45, -180, 180, 'Hue shift') : 0;
    const amount = ['imageBatchBrightness', 'imageBatchContrast', 'imageBatchSaturation'].includes(op)
      ? boundedInteger(values, 'amount', 100, 0, 300, 'Adjustment amount')
      : op === 'imageBatchFilter' ? boundedInteger(values, 'amount', 100, 0, 100, 'Filter amount') : 100;
    const filter = values.filter || 'grayscale';
    if (op === 'imageBatchFilter' && !['grayscale', 'sepia', 'invert'].includes(filter)) throw new Error('Choose grayscale, sepia, or invert.');
    const padding = op === 'imageBatchPadding' ? boundedInteger(values, 'padding', 24, 0, 500, 'Padding') : 0;
    const radius = op === 'imageBatchRounded' ? boundedInteger(values, 'radius', 32, 0, 500, 'Corner radius') : op === 'imageBatchBlur' ? boundedInteger(values, 'radius', 5, 0, 30, 'Blur radius') : 0;
    const pixelBlock = op === 'imageBatchPixelate' ? boundedInteger(values, 'block', 12, 2, 80, 'Pixel block') : 12;
    const alphaThreshold = op === 'imageBatchTrimTransparent' ? boundedInteger(values, 'alphaThreshold', 0, 0, 254, 'Alpha threshold') : 0;
    const threshold = op === 'imageBatchThreshold' ? boundedInteger(values, 'threshold', 128, 0, 255, 'Luminance threshold') : 128;
    const levels = op === 'imageBatchPosterize' ? boundedInteger(values, 'levels', 5, 2, 16, 'Posterize levels') : 5;
    const gamma = op === 'imageBatchGamma' ? Number(values.gamma ?? 1.2) : 1.2;
    const solarizeThreshold = op === 'imageBatchSolarize' ? boundedInteger(values, 'threshold', 128, 0, 255, 'Solarize threshold') : 128;
    const edgeThreshold = op === 'imageBatchEdge' ? boundedInteger(values, 'threshold', 32, 0, 255, 'Edge threshold') : 32;
    const sketchThreshold = op === 'imageBatchSketch' ? boundedInteger(values, 'threshold', 28, 0, 255, 'Sketch threshold') : 28;
    const grainStrength = op === 'imageBatchGrain' ? boundedInteger(values, 'strength', 35, 0, 100, 'Grain strength') : 35;
    const photoFilter = values.filter || (op === 'imageBatchPhotoFilter' ? 'warm' : 'grayscale');
    if (op === 'imageBatchPhotoFilter' && !['noir', 'warm', 'cool', 'matte', 'vintage'].includes(photoFilter)) throw new Error('Choose noir, warm, cool, matte, or vintage.');
    const vignetteStrength = (op === 'imageBatchVignette' ? boundedInteger(values, 'strength', 55, 0, 100, 'Vignette strength') : 55) / 100;
    const targetRgb: [number, number, number] = op === 'imageBatchColorReplace' ? hexRgb(values.targetColor || '#00ff00') : [0, 255, 0];
    const replacementRgb: [number, number, number] = op === 'imageBatchColorReplace' ? hexRgb(values.replacementColor || '#ffffff') : [255, 255, 255];
    const colorTolerance = op === 'imageBatchColorReplace' ? boundedInteger(values, 'tolerance', 35, 0, 442, 'RGB tolerance') : 35;
    const chromaRgb: [number, number, number] = op === 'imageBatchChromaKey' ? hexRgb(values.color || '#00ff00') : [0, 255, 0];
    const chromaTolerance = op === 'imageBatchChromaKey' ? boundedInteger(values, 'tolerance', 45, 0, 180, 'Color tolerance') : 45;
    const shadow = values.shadow || '#1d4ed8';
    const highlight = values.highlight || '#fef3c7';
    const background = values.color || '#ffffff';
    const backgroundRgb = hexRgb(background);
    const suffix = op === 'imageBatchRotateFree' ? `rotated-${degrees}deg`
      : op === 'imageBatchFilter' ? `${filter}-${amount}`
        : op === 'imageBatchPadding' ? `padded-${padding}`
          : op === 'imageBatchRounded' ? 'rounded'
            : op === 'imageBatchFillBackground' ? 'background-filled'
              : op === 'imageBatchBrightness' ? `brightness-${amount}`
                : op === 'imageBatchContrast' ? `contrast-${amount}`
                  : op === 'imageBatchSaturation' ? `saturation-${amount}`
                    : op === 'imageBatchHue' ? `hue-${degrees}deg`
                      : op === 'imageBatchBlur' ? `blur-${radius}px`
                        : op === 'imageBatchPixelate' ? `pixelated-${pixelBlock}`
                          : op === 'imageBatchTrimTransparent' ? 'trimmed-transparent'
                            : op === 'imageBatchRemoveMetadata' ? 'metadata-removed'
                              : op === 'imageBatchColorReplace' ? 'color-replaced'
                                : op === 'imageBatchChromaKey' ? 'chroma-keyed'
                                  : op === 'imageBatchSharpen' ? 'sharpened'
                                    : op === 'imageBatchThreshold' ? `threshold-${threshold}`
                                      : op === 'imageBatchDuotone' ? 'duotone'
                                        : op === 'imageBatchPosterize' ? `posterized-${levels}`
                                          : op === 'imageBatchGamma' ? `gamma-${gamma}`
                                            : op === 'imageBatchSolarize' ? `solarized-${solarizeThreshold}`
                                              : op === 'imageBatchEmboss' ? 'embossed'
                                                : op === 'imageBatchEdge' ? `edges-${edgeThreshold}`
                                                  : op === 'imageBatchGrain' ? `film-grain-${grainStrength}`
                                                    : op === 'imageBatchPhotoFilter' ? `filter-${photoFilter}`
                                                      : op === 'imageBatchSketch' ? `pencil-sketch-${sketchThreshold}` : `vignette-${Math.round(vignetteStrength * 100)}`;
    const outputs: OutputFile[] = [];
    const usedNames = new Set<string>();
    let outputBytes = 0;
    let changedPixels = 0;
    for (const input of files) {
      const bitmap = await loadValidatedBatchBitmap(input);
      let element: HTMLCanvasElement | undefined;
      let auxiliaryElement: HTMLCanvasElement | undefined;
      try {
        let width = bitmap.width;
        let height = bitmap.height;
        let trimBounds: ReturnType<typeof findVisibleImageBounds> = null;
        if (op === 'imageBatchRotateFree') {
          const radians = degrees * Math.PI / 180;
          width = Math.max(1, Math.ceil(bitmap.width * Math.abs(Math.cos(radians)) + bitmap.height * Math.abs(Math.sin(radians)) - 1e-9));
          height = Math.max(1, Math.ceil(bitmap.width * Math.abs(Math.sin(radians)) + bitmap.height * Math.abs(Math.cos(radians)) - 1e-9));
        } else if (op === 'imageBatchPadding') {
          width += padding * 2;
          height += padding * 2;
        } else if (op === 'imageBatchTrimTransparent') {
          if (bitmap.width * bitmap.height > 10_000_000) throw new Error('Transparent-border trimming is limited to 10 megapixels per image.');
          const measure = canvas(bitmap.width, bitmap.height);
          try {
            measure.ctx.drawImage(bitmap, 0, 0);
            trimBounds = findVisibleImageBounds(measure.ctx.getImageData(0, 0, bitmap.width, bitmap.height).data, bitmap.width, bitmap.height, alphaThreshold);
          } finally { measure.element.width = 0; measure.element.height = 0; }
          if (!trimBounds) throw new Error('No visible pixels remain above the selected alpha threshold.');
          width = trimBounds.width;
          height = trimBounds.height;
        } else if (op === 'imageBatchAlphaMask' && bitmap.width * bitmap.height > 10_000_000) {
          throw new Error('Alpha-mask conversion is limited to 10 megapixels per image.');
        }
        if (['imageBatchColorReplace', 'imageBatchChromaKey'].includes(op) && bitmap.width * bitmap.height > 10_000_000) throw new Error('Color replacement and chroma-key processing are limited to 10 megapixels per image.');
        if (op === 'imageBatchSharpen' && bitmap.width * bitmap.height > 25_000_000) throw new Error('Batch sharpening is limited to 25 megapixels per image to control working memory.');
        if (['imageBatchEmboss', 'imageBatchEdge'].includes(op) && bitmap.width * bitmap.height > 25_000_000) throw new Error('Batch emboss and edge detection are limited to 25 megapixels per image to control working memory.');
        if (op === 'imageBatchSketch' && bitmap.width * bitmap.height > 10_000_000) throw new Error('Batch pencil sketch is limited to 10 megapixels per image to control working memory.');
        if (width > 20_000 || height > 20_000 || width * height > IMAGE_BATCH_EDIT_LIMITS.maxPixels) throw new Error('An output image would exceed 20,000 px per side or 40 megapixels. Reduce the angle or padding.');
        const created = canvas(width, height);
        element = created.element;
        const { ctx } = created;
        if (op === 'imageBatchRotateFree') {
          ctx.translate(width / 2, height / 2);
          ctx.rotate(degrees * Math.PI / 180);
          ctx.drawImage(bitmap, -bitmap.width / 2, -bitmap.height / 2);
        } else if (op === 'imageBatchFilter') {
          const cssFilter = filter === 'grayscale' ? `grayscale(${amount}%)` : filter === 'sepia' ? `sepia(${amount}%)` : `invert(${amount}%)`;
          ctx.filter = cssFilter;
          ctx.drawImage(bitmap, 0, 0);
        } else if (['imageBatchBrightness', 'imageBatchContrast', 'imageBatchSaturation', 'imageBatchHue', 'imageBatchBlur'].includes(op)) {
          ctx.filter = op === 'imageBatchBrightness' ? `brightness(${amount}%)`
            : op === 'imageBatchContrast' ? `contrast(${amount}%)`
              : op === 'imageBatchSaturation' ? `saturate(${amount}%)`
                : op === 'imageBatchHue' ? `hue-rotate(${degrees}deg)` : `blur(${radius}px)`;
          ctx.drawImage(bitmap, 0, 0);
        } else if (op === 'imageBatchPixelate') {
          const small = canvas(Math.max(1, Math.round(width / pixelBlock)), Math.max(1, Math.round(height / pixelBlock)));
          auxiliaryElement = small.element;
          small.ctx.drawImage(bitmap, 0, 0, small.element.width, small.element.height);
          ctx.imageSmoothingEnabled = false;
          ctx.drawImage(small.element, 0, 0, width, height);
        } else if (op === 'imageBatchTrimTransparent' && trimBounds) {
          ctx.drawImage(bitmap, trimBounds.x, trimBounds.y, trimBounds.width, trimBounds.height, 0, 0, width, height);
        } else if (op === 'imageBatchAlphaMask') {
          ctx.drawImage(bitmap, 0, 0);
          const pixels = ctx.getImageData(0, 0, width, height);
          pixels.data.set(createAlphaMask(pixels.data));
          ctx.putImageData(pixels, 0, 0);
        } else if (op === 'imageBatchColorReplace') {
          ctx.drawImage(bitmap, 0, 0);
          const pixels = ctx.getImageData(0, 0, width, height);
          const replaced = replaceImageColor(pixels.data, targetRgb, replacementRgb, colorTolerance);
          changedPixels += replaced.replacedPixels;
          pixels.data.set(replaced.data);
          ctx.putImageData(pixels, 0, 0);
        } else if (op === 'imageBatchChromaKey') {
          ctx.drawImage(bitmap, 0, 0);
          const pixels = ctx.getImageData(0, 0, width, height);
          for (let offset = 0; offset < pixels.data.length; offset += 4) {
            if (!pixels.data[offset + 3]) continue;
            const distance = Math.hypot(pixels.data[offset] - chromaRgb[0], pixels.data[offset + 1] - chromaRgb[1], pixels.data[offset + 2] - chromaRgb[2]);
            if (distance <= chromaTolerance * 2.5) { pixels.data[offset + 3] = 0; changedPixels += 1; }
          }
          ctx.putImageData(pixels, 0, 0);
        } else if (op === 'imageBatchSharpen') {
          ctx.drawImage(bitmap, 0, 0);
          const image = ctx.getImageData(0, 0, width, height);
          const source = new Uint8ClampedArray(image.data);
          for (let y = 1; y < height - 1; y += 1) for (let x = 1; x < width - 1; x += 1) {
            const offset = (y * width + x) * 4;
            for (let channel = 0; channel < 3; channel += 1) image.data[offset + channel] = clamp(5 * source[offset + channel] - source[offset - 4 + channel] - source[offset + 4 + channel] - source[offset - width * 4 + channel] - source[offset + width * 4 + channel], 0, 255);
          }
          ctx.putImageData(image, 0, 0);
        } else if (['imageBatchThreshold', 'imageBatchDuotone', 'imageBatchPosterize', 'imageBatchGamma'].includes(op)) {
          ctx.drawImage(bitmap, 0, 0);
          const pixels = ctx.getImageData(0, 0, width, height);
          if (op === 'imageBatchThreshold') applyThreshold(pixels.data, width, height, threshold);
          else if (op === 'imageBatchDuotone') applyDuotone(pixels.data, width, height, shadow, highlight);
          else if (op === 'imageBatchPosterize') applyPosterize(pixels.data, width, height, levels);
          else applyGammaCorrection(pixels.data, width, height, gamma);
          ctx.putImageData(pixels, 0, 0);
        } else if (['imageBatchSolarize', 'imageBatchEmboss', 'imageBatchEdge', 'imageBatchGrain', 'imageBatchPhotoFilter', 'imageBatchSketch', 'imageBatchVignette'].includes(op)) {
          ctx.drawImage(bitmap, 0, 0);
          const pixels = ctx.getImageData(0, 0, width, height);
          if (op === 'imageBatchSolarize') applySolarize(pixels.data, width, height, solarizeThreshold);
          else if (op === 'imageBatchEmboss') applyEmboss(pixels.data, width, height);
          else if (op === 'imageBatchEdge') applyEdgeDetection(pixels.data, width, height, edgeThreshold);
          else if (op === 'imageBatchGrain') applyFilmGrain(pixels.data, width, height, grainStrength);
          else if (op === 'imageBatchPhotoFilter') applyPhotoFilter(pixels.data, width, height, photoFilter);
          else if (op === 'imageBatchSketch') applyPencilSketch(pixels.data, width, height, sketchThreshold);
          else applyVignette(pixels.data, width, height, vignetteStrength);
          ctx.putImageData(pixels, 0, 0);
        } else if (op === 'imageBatchPadding') {
          ctx.fillStyle = background;
          ctx.fillRect(0, 0, width, height);
          ctx.drawImage(bitmap, padding, padding);
        } else if (op === 'imageBatchRounded') {
          roundedRect(ctx, 0, 0, width, height, Math.min(radius, width / 2, height / 2));
          ctx.clip();
          ctx.drawImage(bitmap, 0, 0);
        } else if (op === 'imageBatchFillBackground') {
          ctx.fillStyle = `rgb(${backgroundRgb.join(',')})`;
          ctx.fillRect(0, 0, width, height);
          ctx.drawImage(bitmap, 0, 0);
        } else {
          ctx.drawImage(bitmap, 0, 0);
        }
        const blob = await canvasBlob(element, 'image/png');
        outputBytes += blob.size;
        if (blob.size > IMAGE_BATCH_EDIT_LIMITS.maxOutputBytes || outputBytes > IMAGE_BATCH_EDIT_LIMITS.maxOutputBytes) throw new Error('Batch PNG output exceeds the 128 MiB total output limit.');
        outputs.push({ name: uniqueBatchPngName(input, suffix, usedNames), blob, type: blob.type });
      } finally {
        bitmap.close();
        if (element) { element.width = 0; element.height = 0; }
        if (auxiliaryElement) { auxiliaryElement.width = 0; auxiliaryElement.height = 0; }
      }
    }
    const label = op === 'imageBatchRotateFree' ? `rotated images by ${degrees}°`
      : op === 'imageBatchFilter' ? `applied ${filter} at ${amount}%`
        : op === 'imageBatchPadding' ? `added ${padding}px of padding`
          : op === 'imageBatchRounded' ? 'rounded image corners'
            : op === 'imageBatchFillBackground' ? `filled transparency with ${background}`
              : op === 'imageBatchBrightness' ? `adjusted brightness to ${amount}%`
                : op === 'imageBatchContrast' ? `adjusted contrast to ${amount}%`
                  : op === 'imageBatchSaturation' ? `adjusted saturation to ${amount}%`
                    : op === 'imageBatchHue' ? `shifted hue by ${degrees}°`
                      : op === 'imageBatchBlur' ? `blurred images with a ${radius}px radius`
                        : op === 'imageBatchPixelate' ? `pixelated images with ${pixelBlock}px blocks`
                          : op === 'imageBatchTrimTransparent' ? `trimmed transparent borders above alpha ${alphaThreshold}`
                          : op === 'imageBatchRemoveMetadata' ? 're-encoded images without original metadata'
                            : op === 'imageBatchAlphaMask' ? 'created opaque grayscale alpha masks'
                              : op === 'imageBatchColorReplace' ? `replaced ${changedPixels.toLocaleString()} matching pixels`
                                : op === 'imageBatchChromaKey' ? `made ${changedPixels.toLocaleString()} matching pixels transparent`
                                  : op === 'imageBatchSharpen' ? 'sharpened image details'
                                    : op === 'imageBatchThreshold' ? `applied a luminance threshold of ${threshold}`
                                      : op === 'imageBatchDuotone' ? 'mapped image shadows and highlights to two colors'
                                        : op === 'imageBatchPosterize' ? `reduced colors to ${levels} levels per channel`
                                          : op === 'imageBatchGamma' ? `applied gamma ${gamma}`
                                            : op === 'imageBatchSolarize' ? `solarized at threshold ${solarizeThreshold}`
                                              : op === 'imageBatchEmboss' ? 'applied an embossed relief effect'
                                                : op === 'imageBatchEdge' ? `detected edges at threshold ${edgeThreshold}`
                                                  : op === 'imageBatchGrain' ? `added film grain at ${grainStrength}%`
                                                    : op === 'imageBatchPhotoFilter' ? `applied the ${photoFilter} photo filter`
                                                      : op === 'imageBatchSketch' ? `created pencil sketches at threshold ${sketchThreshold}` : `applied a ${Math.round(vignetteStrength * 100)}% vignette`;
    const pixelLimit = ['imageBatchTrimTransparent', 'imageBatchAlphaMask', 'imageBatchColorReplace', 'imageBatchChromaKey', 'imageBatchSketch'].includes(op) ? '10 megapixels'
      : ['imageBatchSharpen', 'imageBatchEmboss', 'imageBatchEdge'].includes(op) ? '25 megapixels' : '40 megapixels';
    return {
      files: outputs,
      summary: `${outputs.length} images ${label}; PNG copies are ready.`,
      detail: `Images are decoded, transformed and encoded sequentially in this browser. Transparency is preserved except when filling the background, keying a color transparent, or creating an opaque alpha mask; animation and original metadata are not preserved. Limits: 2–100 files, 64 MiB each, 128 MiB total input and 128 MiB total PNG output, 10,000 px per source side, ${pixelLimit} per decoded source and output. / تُفك الصور وتُعدّل وتُرمّز بالتتابع في هذا المتصفح. تُحفظ الشفافية إلا عند ملء الخلفية أو جعل لون محدد شفافًا أو إنشاء قناع ألفا معتم؛ ولا تُحفظ الحركة أو البيانات الوصفية الأصلية. الحدود: من صورتين إلى 100، و64 ميبيبايت لكل ملف، و128 ميبيبايت إجمالًا للإدخال و128 ميبيبايت لإخراج PNG، و10,000 بكسل لكل ضلع مصدر، و${pixelLimit} لكل صورة مفكوكة أو ناتجة.`,
    };
  }

  if (op === 'imagePassportGrid') {
    if (file.size < 1 || file.size > 64 * 1024 * 1024 || (file.type && !file.type.startsWith('image/'))) throw new Error('Choose a non-empty image up to 64 MiB.');
    const photoSizes: Record<string, { widthMm: number; heightMm: number; label: string }> = {
      'us-2x2': { widthMm: 50.8, heightMm: 50.8, label: '2 × 2 in' },
      '35x45mm': { widthMm: 35, heightMm: 45, label: '35 × 45 mm' },
      '50x70mm': { widthMm: 50, heightMm: 70, label: '50 × 70 mm' },
    };
    const sheetSizes: Record<string, { widthMm: number; heightMm: number; label: string }> = {
      '4x6in': { widthMm: 101.6, heightMm: 152.4, label: '4 × 6 in' },
      '5x7in': { widthMm: 127, heightMm: 177.8, label: '5 × 7 in' },
      a4: { widthMm: 210, heightMm: 297, label: 'A4' },
      letter: { widthMm: 215.9, heightMm: 279.4, label: 'Letter' },
    };
    const photo = photoSizes[values.photoSize || 'us-2x2'];
    const sheet = sheetSizes[values.sheetSize || '4x6in'];
    if (!photo || !sheet) throw new Error('Choose a supported photo size and paper sheet.');
    const copies = Number(values.copies || 6);
    const requestedGap = values.gapMm === undefined || values.gapMm === '' ? 2 : Number(values.gapMm);
    const layout = calculatePhotoGridLayout(photo.widthMm, photo.heightMm, sheet.widthMm, sheet.heightMm, copies, requestedGap);
    const bitmap = await loadBitmap(file);
    try {
      if (bitmap.width > 20_000 || bitmap.height > 20_000 || bitmap.width * bitmap.height > 40_000_000) throw new Error('Image dimensions are limited to 20,000 px per side and 40 megapixels.');
      const targetRatio = photo.widthMm / photo.heightMm;
      let sourceX = 0; let sourceY = 0; let sourceWidth = bitmap.width; let sourceHeight = bitmap.height;
      if (bitmap.width / bitmap.height > targetRatio) {
        sourceWidth = bitmap.height * targetRatio;
        sourceX = (bitmap.width - sourceWidth) / 2;
      } else {
        sourceHeight = bitmap.width / targetRatio;
        sourceY = (bitmap.height - sourceHeight) / 2;
      }
      const cropWidth = Math.max(1, Math.round(sourceWidth));
      const cropHeight = Math.max(1, Math.round(sourceHeight));
      const photoJpg = await (async () => {
        const { element, ctx } = canvas(cropWidth, cropHeight);
        try {
          ctx.fillStyle = '#ffffff';
          ctx.fillRect(0, 0, element.width, element.height);
          ctx.drawImage(bitmap, sourceX, sourceY, sourceWidth, sourceHeight, 0, 0, element.width, element.height);
          return await canvasBlob(element, 'image/jpeg', 0.92);
        } finally { element.width = 0; element.height = 0; }
      })();
      const pdf = await PDFDocument.create();
      const embeddedPhoto = await pdf.embedJpg(await photoJpg.arrayBuffer());
      const pointsPerMm = 72 / 25.4;
      const photoWidthPoints = photo.widthMm * pointsPerMm;
      const photoHeightPoints = photo.heightMm * pointsPerMm;
      const sheetWidthPoints = sheet.widthMm * pointsPerMm;
      const sheetHeightPoints = sheet.heightMm * pointsPerMm;
      for (const copiesOnPage of layout.copiesPerPage) {
        const page = pdf.addPage([sheetWidthPoints, sheetHeightPoints]);
        const columnsUsed = Math.min(layout.columns, copiesOnPage);
        const rowsUsed = Math.ceil(copiesOnPage / columnsUsed);
        const gridWidth = columnsUsed * photo.widthMm + (columnsUsed - 1) * layout.gapMm;
        const gridHeight = rowsUsed * photo.heightMm + (rowsUsed - 1) * layout.gapMm;
        const originX = (sheet.widthMm - gridWidth) / 2;
        const originY = (sheet.heightMm - gridHeight) / 2;
        for (let index = 0; index < copiesOnPage; index += 1) {
          const column = index % columnsUsed;
          const row = Math.floor(index / columnsUsed);
          const x = (originX + column * (photo.widthMm + layout.gapMm)) * pointsPerMm;
          const top = originY + row * (photo.heightMm + layout.gapMm);
          const y = (sheet.heightMm - top - photo.heightMm) * pointsPerMm;
          page.drawImage(embeddedPhoto, { x, y, width: photoWidthPoints, height: photoHeightPoints });
        }
      }
      const bytes = await pdf.save({ useObjectStreams: true });
      if (bytes.byteLength > 64 * 1024 * 1024) throw new Error('The generated print-sheet PDF exceeds 64 MiB.');
      const effectiveDpi = Math.min(sourceWidth / (photo.widthMm / 25.4), sourceHeight / (photo.heightMm / 25.4));
      const resolutionNote = effectiveDpi < 300 ? ` Source resolution is about ${Math.round(effectiveDpi)} DPI at the selected print size.` : ` Effective source resolution: about ${Math.round(effectiveDpi)} DPI.`;
      return {
        files: [makeOutput(`${base}-photo-print-sheet.pdf`, new Blob([bytes], { type: 'application/pdf' }), 'application/pdf')],
        summary: `Created ${copies} ${photo.label} photo copies on ${layout.copiesPerPage.length} ${sheet.label} sheet${layout.copiesPerPage.length === 1 ? '' : 's'}.`,
        detail: `Center-cropped photo; the chosen physical photo dimensions and paper size are embedded in the PDF. Spacing was set to ${layout.gapMm} mm.${resolutionNote} Face placement, background, expression, and official photo rules are not checked. Print at 100% / Actual size; printer scaling can change dimensions. Processing is local; the image is not uploaded.`,
      };
    } finally { bitmap.close(); }
  }

  if (op === 'imageCircleCrop') {
    assertCircleCropInput(file);
    const bitmap = await loadBitmap(file);
    try {
      const layout = calculateCircleCropLayout(bitmap.width, bitmap.height);
      const { element, ctx } = canvas(layout.outputSize, layout.outputSize);
      ctx.beginPath();
      ctx.arc(layout.outputSize / 2, layout.outputSize / 2, layout.outputSize / 2, 0, Math.PI * 2);
      ctx.closePath();
      ctx.clip();
      // No background fill: transparent source pixels and the outside of the circle remain transparent.
      ctx.drawImage(bitmap, layout.sourceX, layout.sourceY, layout.sourceSize, layout.sourceSize, 0, 0, layout.outputSize, layout.outputSize);
      const blob = await canvasBlob(element, 'image/png');
      return {
        files: [imageOutput(file, blob, 'circle-crop')],
        summary: `Created a centered circular PNG crop at ${layout.outputSize} × ${layout.outputSize}px.`,
        detail: 'The circle uses the shorter decoded side and is centered. The source is drawn through a transparent clip without a background fill, so source alpha is preserved. Limits: 64 MiB input, 20,000 px per decoded side, and 100 megapixels after decoding. Processing is local; metadata and animation are not preserved. / تُستخدم أقصر جهة مفكوكة كقطر للدائرة مع توسيط القص. تُرسم الصورة عبر قناع دائري شفاف دون ملء خلفية، لذلك تُحفظ شفافية المصدر. الحدود: 64 ميبيبايت للإدخال، و20,000 بكسل لكل جهة مفكوكة، و100 ميغابكسل بعد فك الترميز. تتم المعالجة محليًا؛ ولا تُحفظ البيانات الوصفية أو الحركة.',
      };
    } finally { bitmap.close(); }
  }

  if (op === 'imageCaptionBar') {
    assertCaptionInput(file);
    const position = values.position === 'top' ? 'top' : values.position === 'bottom' ? 'bottom' : (() => { throw new Error('Caption placement must be top or bottom.'); })();
    const textColor = values.textColor || values.color || '#ffffff';
    const background = values.background || '#111827';
    hexRgb(textColor); hexRgb(background);
    const bitmap = await loadBitmap(file);
    try {
      const fontSize = Number(values.fontSize || 42);
      const probe = canvas(1, 1).ctx;
      probe.font = `700 ${fontSize}px system-ui, Arial, sans-serif`;
      const layout = calculateCaptionBarLayout(bitmap.width, bitmap.height, values.text || '', fontSize, position, (value) => probe.measureText(value).width);
      const { element, ctx } = canvas(layout.outputWidth, layout.outputHeight);
      const barY = position === 'top' ? 0 : bitmap.height;
      ctx.fillStyle = background;
      ctx.fillRect(0, barY, element.width, layout.barHeight);
      const imageY = position === 'top' ? layout.barHeight : 0;
      ctx.drawImage(bitmap, 0, imageY, bitmap.width, bitmap.height);
      ctx.font = `700 ${fontSize}px system-ui, Arial, sans-serif`;
      ctx.fillStyle = textColor;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'top';
      // Browser Canvas chooses an installed fallback glyph font for Arabic when available; it cannot report that choice.
      if ('direction' in ctx) ctx.direction = /[\u0600-\u06ff]/.test(values.text || '') ? 'rtl' : 'ltr';
      layout.lines.forEach((line, index) => ctx.fillText(line, layout.width / 2, barY + layout.padding + index * layout.lineHeight));
      const blob = await canvasBlob(element, 'image/png');
      return {
        files: [imageOutput(file, blob, 'caption-bar')],
        summary: `Caption bar added ${position} of the image (${layout.outputWidth} × ${layout.outputHeight}px).`,
        detail: 'The decoded image is drawn unscaled, including its transparency, and the caption is rendered in a separate top/bottom bar. Text wrapping is measured before drawing. Arabic/English rendering depends on fonts installed by the browser; Canvas cannot guarantee a specific fallback font. Processing is local; no upload occurs.',
      };
    } finally { bitmap.close(); }
  }

  if (op === 'imageAscii') {
    if (file.size < 1 || file.size > IMAGE_ASCII_LIMITS.maxInputBytes || (file.type && !file.type.startsWith('image/'))) {
      throw new Error('Choose a non-empty image up to 64 MiB.');
    }
    const columns = Number(values.columns || 100);
    const ramp = values.ramp || 'classic';
    const brightness = values.brightness || 'normal';
    if (brightness !== 'normal' && brightness !== 'inverted') throw new Error('Choose normal or inverted brightness.');
    const bitmap = await loadBitmap(file);
    try {
      if (bitmap.width > IMAGE_ASCII_LIMITS.maxSourceSide || bitmap.height > IMAGE_ASCII_LIMITS.maxSourceSide || bitmap.width * bitmap.height > IMAGE_ASCII_LIMITS.maxSourcePixels) {
        throw new Error('Decoded image dimensions are limited to 20,000 px per side and 40 megapixels.');
      }
      const rows = calculateAsciiRowCount(bitmap.width, bitmap.height, columns);
      const { element, ctx } = canvas(columns, rows);
      try {
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, columns, rows);
        ctx.drawImage(bitmap, 0, 0, columns, rows);
        const art = renderAsciiArt(ctx.getImageData(0, 0, columns, rows).data, columns, rows, ramp, brightness === 'inverted');
        return {
          files: [outputText(`${base}-ascii-art.txt`, `${art}\n`)],
          summary: `Created ${columns} × ${rows} character ASCII art.`,
          detail: 'Brightness is mapped through the selected character ramp; transparent pixels are composited over white. The row count accounts for typical monospace character proportions, so the preview may vary with font and line spacing. Animated images are exported as still text. Processing is local; no upload occurs.',
        };
      } finally { element.width = 0; element.height = 0; }
    } finally { bitmap.close(); }
  }

  if (op === 'imageDuplicates') {
    if (files.length < 2 || files.length > IMAGE_DUPLICATE_LIMITS.maxImages) {
      throw new Error(`Choose between 2 and ${IMAGE_DUPLICATE_LIMITS.maxImages} images.`);
    }
    let compressedBytes = 0;
    for (const input of files) {
      if (input.size < 1 || input.size > IMAGE_DUPLICATE_MAX_FILE_BYTES || (input.type && !input.type.startsWith('image/'))) {
        throw new Error('Each image must be non-empty, an image type, and no larger than 64 MiB.');
      }
      compressedBytes += input.size;
      if (compressedBytes > IMAGE_DUPLICATE_MAX_INPUT_BYTES) throw new Error('Combined compressed image input must not exceed 128 MiB.');
    }
    const maxDistanceValue = values.maxDistance ?? values.threshold ?? values.distance ?? '6';
    const maxDistance = Number(maxDistanceValue);
    if (!Number.isSafeInteger(maxDistance) || maxDistance < 0 || maxDistance > IMAGE_DUPLICATE_LIMITS.maxDistance) {
      throw new Error(`Maximum hash distance must be an integer from 0 to ${IMAGE_DUPLICATE_LIMITS.maxDistance}.`);
    }
    const records: { index: number; id: string; name: string; width: number; height: number; megapixels: number; hash: string }[] = [];
    for (let index = 0; index < files.length; index += 1) {
      const input = files[index];
      const bitmap = await loadBitmap(input);
      try {
        const pixels = bitmap.width * bitmap.height;
        if (!Number.isSafeInteger(bitmap.width) || !Number.isSafeInteger(bitmap.height) || bitmap.width < 1 || bitmap.height < 1 || !Number.isSafeInteger(pixels) || pixels > IMAGE_DUPLICATE_LIMITS.maxPixelsPerImage) {
          throw new Error(`“${input.name}” exceeds the 100-megapixel decoded image limit.`);
        }
        const sampleSide = IMAGE_DUPLICATE_LIMITS.hashSide;
        const { element, ctx } = canvas(sampleSide, sampleSide);
        try {
          ctx.drawImage(bitmap, 0, 0, sampleSide, sampleSide);
          const id = `${input.name} [${index + 1}]`;
          const hash = computeImageHash({ id, width: sampleSide, height: sampleSide, data: ctx.getImageData(0, 0, sampleSide, sampleSide).data });
          records.push({ index: index + 1, id, name: input.name, width: bitmap.width, height: bitmap.height, megapixels: Number((pixels / 1_000_000).toFixed(3)), hash });
        } finally { element.width = 0; element.height = 0; }
      } finally { bitmap.close(); }
    }
    const groups = findDuplicateImageGroupsFromHashes(records.map(({ id, hash }) => ({ id, hash })), maxDistance);
    const report = { version: 1, operation: 'imageDuplicates', maxDistance, hash: '64-bit average hash, 8×8 browser-downscaled luminance samples composited over white', analyzed: records, duplicateGroups: groups };
    const format = (values.format || 'txt').toLowerCase();
    if (format !== 'txt' && format !== 'json') throw new Error('Output format must be TXT or JSON.');
    const text = format === 'json'
      ? `${JSON.stringify(report, null, 2)}\n`
      : [
        'Image duplicate analysis',
        `Maximum hash distance: ${maxDistance} (0–${IMAGE_DUPLICATE_LIMITS.maxDistance}; lower is stricter)`,
        `Images analyzed: ${records.length}`,
        '',
        ...records.map((record) => `${record.index}. ${record.id} — ${record.width}×${record.height}px — hash ${record.hash}`),
        '',
        groups.length ? 'Duplicate groups (transitive):' : 'No duplicate groups found at this threshold.',
        ...groups.map((group, index) => `${index + 1}. ${group.ids.join(' ↔ ')} — representative hash ${group.hash}; distances from first: ${group.pairDistances.join(', ')}`),
        '',
        'This is a perceptual similarity report, not proof of byte-identical or exact visual duplication. Groups are transitive: A≈B and B≈C can be grouped even if A and C exceed the threshold. Animated input is decoded as one browser-selected frame and is not analyzed frame by frame. Processing is local; source files are not uploaded.',
        'Limits: 2–100 images; 64 MiB per file; 128 MiB combined compressed input; 100 megapixels per decoded image. Images are decoded and downsampled one at a time; only compact hashes are retained.',
      ].join('\n') + '\n';
    const extension = format === 'json' ? 'json' : 'txt';
    return {
      files: [outputText(`${fileStem(file)}-image-duplicates.${extension}`, text, format === 'json' ? 'application/json;charset=utf-8' : 'text/plain;charset=utf-8')],
      summary: groups.length ? `Found ${groups.length} perceptual duplicate group${groups.length === 1 ? '' : 's'} among ${files.length} images.` : `Found no perceptual duplicate groups among ${files.length} images.`,
      detail: `Uses a 64-bit average hash from 8×8 browser-downscaled luminance samples composited over white; the maximum Hamming distance is ${maxDistance} (0–${IMAGE_DUPLICATE_LIMITS.maxDistance}). Matching is transitive and approximate, so it does not promise exact duplication. Images are decoded and downsampled one at a time; only compact hashes are retained. Animated input is represented by one browser-decoded frame, not all frames. Limits: 2–100 images, 64 MiB per file, 128 MiB combined compressed input and 100 MP per image. Processing is local.`,
    };
  }

  if (op === 'imageSpriteSheet') {
    if (files.length < SPRITE_SHEET_LIMITS.minImages || files.length > SPRITE_SHEET_LIMITS.maxImages) {
      throw new Error(`Choose between ${SPRITE_SHEET_LIMITS.minImages} and ${SPRITE_SHEET_LIMITS.maxImages} images.`);
    }
    const totalBytes = files.reduce((sum, input) => sum + input.size, 0);
    if (files.some((input) => input.size < 1 || input.size > SPRITE_SHEET_LIMITS.maxFileBytes || (input.type && !input.type.startsWith('image/')))) {
      throw new Error('Each image must be non-empty and no larger than 64 MiB.');
    }
    if (totalBytes > SPRITE_SHEET_LIMITS.maxTotalInputBytes) throw new Error('Combined image input must not exceed 128 MiB.');
    const layout = calculateSpriteSheetLayout(
      files.length,
      Number(values.cellWidth || 128),
      Number(values.cellHeight || 128),
      Number(values.columns || 8),
      Number(values.gapPx || 0),
    );
    const fit = values.fit || 'contain';
    const background = values.background || 'transparent';
    if (fit !== 'contain' && fit !== 'cover' && fit !== 'stretch') throw new Error('Choose contain, cover or stretch fitting.');
    if (background !== 'transparent' && background !== 'white') throw new Error('Choose a transparent or white background.');
    const { element, ctx } = canvas(layout.width, layout.height);
    try {
      if (background === 'white') { ctx.fillStyle = '#ffffff'; ctx.fillRect(0, 0, layout.width, layout.height); }
      let totalSourcePixels = 0;
      const metadata = [] as { index: number; file: string; x: number; y: number; width: number; height: number }[];
      for (const slot of layout.slots) {
        const input = files[slot.index];
        const bitmap = await loadBitmap(input);
        try {
          const pixels = bitmap.width * bitmap.height;
          if (bitmap.width > SPRITE_SHEET_LIMITS.maxSourceSide || bitmap.height > SPRITE_SHEET_LIMITS.maxSourceSide || pixels > SPRITE_SHEET_LIMITS.maxSourcePixels) {
            throw new Error(`“${input.name}” exceeds the 10,000 px per-side or 40 MP image limit.`);
          }
          totalSourcePixels += pixels;
          if (totalSourcePixels > SPRITE_SHEET_LIMITS.maxTotalSourcePixels) throw new Error('Combined decoded images exceed the 80 MP limit.');
          if (fit === 'contain') drawContain(ctx, bitmap, slot.x, slot.y, layout.cellWidth, layout.cellHeight);
          else if (fit === 'cover') drawCover(ctx, bitmap, slot.x, slot.y, layout.cellWidth, layout.cellHeight);
          else ctx.drawImage(bitmap, slot.x, slot.y, layout.cellWidth, layout.cellHeight);
          metadata.push({ index: slot.index, file: input.name, x: slot.x, y: slot.y, width: layout.cellWidth, height: layout.cellHeight });
        } finally { bitmap.close(); }
      }
      const png = await canvasBlob(element, 'image/png');
      if (png.size > SPRITE_SHEET_LIMITS.maxOutputBytes) throw new Error('The PNG sprite sheet exceeds the 128 MiB output limit.');
      const map = JSON.stringify({ version: 1, layout: 'uniform-grid', width: layout.width, height: layout.height, cellWidth: layout.cellWidth, cellHeight: layout.cellHeight, columns: layout.columns, rows: layout.rows, gapPx: layout.gapPx, fit, background, sprites: metadata }, null, 2);
      const stem = fileStem(files[0]);
      return {
        files: [imageOutput(files[0], png, 'sprite-sheet'), outputText(`${stem}-sprite-sheet.json`, map, 'application/json;charset=utf-8')],
        summary: `Packed ${files.length} images into a ${layout.width} × ${layout.height}px sprite sheet.`,
        detail: `The sheet has ${layout.columns} columns and ${layout.rows} rows; a JSON file contains each source filename and cell coordinates. “Contain” preserves the full image inside the cell, “cover” center-crops, and “stretch” may distort. Background: ${background}. Limits: 50 images, 64 MiB per file, 128 MiB total input, 40 MP per image, 80 MP combined decoded pixels and 40 MP output. Processing is local; animation and metadata are not preserved.`,
      };
    } finally { element.width = 0; element.height = 0; }
  }

  if (op === 'imageSocialPack') {
    if (file.size < 1 || file.size > SOCIAL_IMAGE_LIMITS.maxInputBytes || (file.type && !file.type.startsWith('image/'))) {
      throw new Error('Choose a non-empty image up to 64 MiB.');
    }
    const fit = values.fit || 'cover';
    if (fit !== 'cover' && fit !== 'contain' && fit !== 'stretch') throw new Error('Choose cover, contain or stretch fitting.');
    const background = values.background || '#ffffff';
    hexRgb(background);
    const bitmap = await loadBitmap(file);
    try {
      validateSocialImageInput(bitmap.width, bitmap.height, file.size);
      const outputs: OutputFile[] = [];
      let totalOutputBytes = 0;
      for (const preset of SOCIAL_IMAGE_PRESETS) {
        const { element, ctx } = canvas(preset.width, preset.height);
        try {
          ctx.fillStyle = background;
          ctx.fillRect(0, 0, preset.width, preset.height);
          if (fit === 'cover') drawCover(ctx, bitmap, 0, 0, preset.width, preset.height);
          else if (fit === 'contain') drawContain(ctx, bitmap, 0, 0, preset.width, preset.height);
          else ctx.drawImage(bitmap, 0, 0, preset.width, preset.height);
          const png = await canvasBlob(element, 'image/png');
          totalOutputBytes += png.size;
          if (totalOutputBytes > SOCIAL_IMAGE_LIMITS.maxTotalOutputBytes) throw new Error('The combined PNG outputs exceed the 128 MiB limit.');
          outputs.push(imageOutput(file, png, `${preset.id}-${preset.width}x${preset.height}`));
        } finally { element.width = 0; element.height = 0; }
      }
      return {
        files: outputs,
        summary: `Created ${outputs.length} PNG templates from ${file.name}.`,
        detail: `The pack includes square, vertical, wide, profile, cover, link-preview, thumbnail and banner dimensions. “Cover” fills and center-crops; “contain” keeps the whole image over the selected background; “stretch” may distort. Source limits: 64 MiB, 20,000 px per side and 40 megapixels. Combined PNG output is limited to 128 MiB. Presets are generic canvas sizes, not a guarantee of any platform's current publishing requirements. Processing is local; animation and metadata are not preserved.`,
      };
    } finally { bitmap.close(); }
  }

  if (op === 'imageDimensions') {
    const result = await inspectImageDimensions(file);
    const report = [
      `File: ${file.name}`,
      `MIME type: ${result.mimeType}`,
      `File size: ${result.fileBytes} bytes`,
      `Dimensions: ${result.width} × ${result.height} px`,
      `Aspect ratio: ${result.aspectRatioLabel} (${result.aspectRatio.toFixed(6)})`,
      `Megapixels: ${result.megapixels.toFixed(3)} MP`,
      '',
      'Browser-decoded dimensions may reflect image orientation metadata. Animated images are not analyzed frame by frame. Limits: 64 MiB input and 100 megapixels after decoding.',
      'Processed locally in the browser; the source image was not re-encoded.',
    ].join('\n');
    return {
      files: [outputText(`${base}-dimensions.txt`, report)],
      summary: `${result.width} × ${result.height}px · ${result.aspectRatioLabel} · ${result.megapixels.toFixed(3)} MP`,
      detail: 'Dimensions are read after browser decoding and may reflect orientation metadata; animated images are not analyzed frame by frame. EXIF/GPS, print size, DPI, and color profile are not reported. Limit: 64 MiB input and 100 megapixels, checked after decoding. / تُقرأ الأبعاد بعد فك المتصفح للصورة وقد تتأثر ببيانات الاتجاه؛ لا تُفحص الصور المتحركة إطارًا بإطار. لا يعرض التقرير EXIF أو GPS أو حجم الطباعة أو DPI أو ملف الألوان. الحد 64 ميبيبايت و100 ميغابكسل يُفحص بعد فك الترميز.',
    };
  }

  if (op === 'imageWebpOptimizer') {
    const result = await optimizeImageToWebp(file, {
      quality: Number(values.quality || 0.8),
      maxWidth: Number(values.maxWidth || 10000),
      maxHeight: Number(values.maxHeight || 10000),
    });
    const difference = result.sizeDifferenceBytes >= 0
      ? `${result.sizeDifferenceBytes} bytes smaller (${result.sizeDifferencePercent.toFixed(1)}%).`
      : `${Math.abs(result.sizeDifferenceBytes)} bytes larger (${Math.abs(result.sizeDifferencePercent).toFixed(1)}%).`;
    return {
      files: [{ name: `${base}.webp`, blob: result.blob, type: result.blob.type }],
      summary: `WebP exported at ${result.width} × ${result.height}px; ${difference}`,
      detail: 'WebP is not guaranteed to be smaller than the source. Encoding is local and depends on browser canvas/WebP support. / لا يضمن WebP أن يكون أصغر من المصدر. يجري الترميز محليًا ويعتمد على دعم المتصفح لـCanvas وWebP.',
    };
  }

  if (op === 'imageFaviconKit') return createFaviconKit(file);
  if (op === 'imageColorVision') return createColorVisionPack(file);

  if (op === 'imageToIco') {
    if (file.size < 1 || file.size > MAX_DIMENSION_INPUT_BYTES) throw new Error('Choose a non-empty image up to 64 MiB.');
    const bitmap = await loadBitmap(file);
    try {
      if (bitmap.width > MAX_CAPTION_DIMENSION || bitmap.height > MAX_CAPTION_DIMENSION || bitmap.width * bitmap.height > MAX_DIMENSION_PIXELS) throw new Error('Choose an image up to 20,000 px per side and 100 megapixels after decoding.');
      const { element, ctx } = canvas(256, 256);
      drawContain(ctx, bitmap, 0, 0, 256, 256);
      const png = await canvasBlob(element, 'image/png');
      const header = new ArrayBuffer(22);
      const view = new DataView(header);
      view.setUint16(0, 0, true); view.setUint16(2, 1, true); view.setUint16(4, 1, true);
      view.setUint8(6, 0); view.setUint8(7, 0); view.setUint8(8, 0); view.setUint8(9, 0);
      view.setUint16(10, 1, true); view.setUint16(12, 32, true); view.setUint32(14, png.size, true); view.setUint32(18, 22, true);
      const ico = new Blob([header, await png.arrayBuffer()], { type: 'image/x-icon' });
      if (ico.size > 128 * 1024 * 1024) throw new Error('ICO output is limited to 128 MiB.');
      return {
        files: [imageOutput(file, ico, 'favicon', 'ico')],
        summary: 'Created a 256 × 256 PNG-backed ICO icon with transparent space preserved.',
        detail: 'The ICO contains one 256 × 256 PNG image entry, suitable for modern Windows and browser icon workflows. It is not a legacy multi-resolution BMP icon. Processing is local; the source is browser-decoded, and animation and metadata are not preserved.',
      };
    } finally { bitmap.close(); }
  }

  const imageConversions: Record<string, { type: 'image/png' | 'image/jpeg' | 'image/webp'; extension: string; inputType?: string; inputLabel?: string; outputLabel: string }> = {
    imageToPng: { type: 'image/png', extension: 'png', outputLabel: 'PNG' },
    imageToJpg: { type: 'image/jpeg', extension: 'jpg', outputLabel: 'JPEG' },
    imageToWebp: { type: 'image/webp', extension: 'webp', outputLabel: 'WebP' },
    jpgToPng: { type: 'image/png', extension: 'png', inputType: 'image/jpeg', inputLabel: 'JPEG', outputLabel: 'PNG' },
    pngToJpg: { type: 'image/jpeg', extension: 'jpg', inputType: 'image/png', inputLabel: 'PNG', outputLabel: 'JPEG' },
    jpgToWebp: { type: 'image/webp', extension: 'webp', inputType: 'image/jpeg', inputLabel: 'JPEG', outputLabel: 'WebP' },
    pngToWebp: { type: 'image/webp', extension: 'webp', inputType: 'image/png', inputLabel: 'PNG', outputLabel: 'WebP' },
    webpToJpg: { type: 'image/jpeg', extension: 'jpg', inputType: 'image/webp', inputLabel: 'WebP', outputLabel: 'JPEG' },
    webpToPng: { type: 'image/png', extension: 'png', inputType: 'image/webp', inputLabel: 'WebP', outputLabel: 'PNG' },
    avifToJpg: { type: 'image/jpeg', extension: 'jpg', inputType: 'image/avif', inputLabel: 'AVIF', outputLabel: 'JPEG' },
    avifToPng: { type: 'image/png', extension: 'png', inputType: 'image/avif', inputLabel: 'AVIF', outputLabel: 'PNG' },
    bmpToPng: { type: 'image/png', extension: 'png', inputType: 'image/bmp', inputLabel: 'BMP', outputLabel: 'PNG' },
    gifToPng: { type: 'image/png', extension: 'png', inputType: 'image/gif', inputLabel: 'GIF', outputLabel: 'PNG' },
  };
  const conversion = imageConversions[op];
  if (conversion) {
    if (file.size < 1 || file.size > MAX_DIMENSION_INPUT_BYTES) throw new Error('Choose a non-empty image up to 64 MiB.');
    const extensionHint = file.name.toLowerCase().split('.').pop() ?? '';
    const mimeByExtension: Record<string, string> = { png: 'image/png', jpg: 'image/jpeg', jpeg: 'image/jpeg', webp: 'image/webp', avif: 'image/avif', bmp: 'image/bmp', gif: 'image/gif' };
    const declaredType = file.type.toLowerCase();
    const inputType = declaredType === 'image/jpg' ? 'image/jpeg' : declaredType === 'image/x-ms-bmp' ? 'image/bmp' : declaredType || mimeByExtension[extensionHint] || '';
    if (conversion.inputType && inputType !== conversion.inputType) throw new Error(`Choose a ${conversion.inputLabel} image for this converter.`);
    const quality = conversion.type === 'image/png' ? 1 : Number(values.quality || 0.92);
    if (!Number.isFinite(quality) || quality < 0.1 || quality > 1) throw new Error('Output quality must be between 0.1 and 1.');
    const bitmap = await loadBitmap(file);
    try {
      if (bitmap.width > MAX_CAPTION_DIMENSION || bitmap.height > MAX_CAPTION_DIMENSION || bitmap.width * bitmap.height > MAX_DIMENSION_PIXELS) throw new Error('Choose an image up to 20,000 px per side and 100 megapixels after decoding.');
      const { element, ctx } = canvas(bitmap.width, bitmap.height);
      if (conversion.type === 'image/jpeg') { ctx.fillStyle = '#ffffff'; ctx.fillRect(0, 0, element.width, element.height); }
      ctx.drawImage(bitmap, 0, 0);
      const blob = await canvasBlob(element, conversion.type, quality);
      if (blob.size > 128 * 1024 * 1024) throw new Error('Converted image output is limited to 128 MiB.');
      const summary = conversion.inputLabel ? `${conversion.inputLabel} converted to ${conversion.outputLabel}.` : `Image converted to ${conversion.outputLabel}${conversion.type === 'image/jpeg' ? ' on a white background' : ' with transparency where supported'}.`;
      return {
        files: [imageOutput(file, blob, 'converted', conversion.extension)],
        summary,
        detail: 'The image is re-encoded locally in this browser; animated input becomes a still image, and source metadata is not preserved. PNG/WebP retain alpha when the source and encoder support it; JPEG uses a white background. / يُعاد ترميز الصورة محليًا في هذا المتصفح؛ وتتحول الصور المتحركة إلى صورة ثابتة، ولا تُحفظ البيانات الوصفية للمصدر. يحافظ PNG وWebP على الشفافية عند دعمها، بينما يستخدم JPEG خلفية بيضاء.',
      };
    } finally { bitmap.close(); }
  }

  if (op === 'imageStitchVertical' || op === 'imageStitchHorizontal') {
    if (files.length < 2 || files.length > IMAGE_STITCH_LIMITS.maxFiles) throw new Error('Choose between 2 and 20 images.');
    const totalInputBytes = files.reduce((sum, input) => sum + input.size, 0);
    if (files.some((input) => !input.type.startsWith('image/') || input.size > MAX_DIMENSION_INPUT_BYTES) || totalInputBytes > 128 * 1024 * 1024) throw new Error('Choose images up to 64 MiB each and 128 MiB combined.');
    const dimensions = await Promise.all(files.map((input) => inspectImageDimensions(input)));
    const direction: StitchDirection = op === 'imageStitchVertical' ? 'vertical' : 'horizontal';
    const layout = calculateImageStitchLayout(dimensions.map(({ width, height }) => ({ width, height })), direction, Number(values.gap ?? 0));
    const { element, ctx } = canvas(layout.width, layout.height);
    ctx.fillStyle = values.background || '#ffffff'; ctx.fillRect(0, 0, layout.width, layout.height);
    for (let index = 0; index < files.length; index += 1) {
      const bitmap = await loadBitmap(files[index]);
      try {
        const placement = layout.placements[index];
        ctx.drawImage(bitmap, placement.x, placement.y, placement.width, placement.height);
      } finally { bitmap.close(); }
    }
    return { files: [imageOutput(file, await canvasBlob(element), 'stitched')], summary: `Stitched ${files.length} images ${direction === 'vertical' ? 'vertically' : 'horizontally'} at natural size.` };
  }

  if (op === 'imageCollage') {
    const second = requireFile(files, 1);
    const [a, b] = await Promise.all([loadBitmap(file), loadBitmap(second)]);
    try {
      const sideBySide = values.layout !== 'stack';
      const gap = clamp(Number(values.gap || 12), 0, 200);
      const cellW = Math.max(a.width, b.width); const cellH = Math.max(a.height, b.height);
      const width = sideBySide ? cellW * 2 + gap : cellW;
      const height = sideBySide ? cellH : cellH * 2 + gap;
      const { element, ctx } = canvas(width, height);
      ctx.fillStyle = values.background || '#ffffff'; ctx.fillRect(0, 0, width, height);
      drawContain(ctx, a, 0, 0, cellW, cellH);
      drawContain(ctx, b, sideBySide ? cellW + gap : 0, sideBySide ? 0 : cellH + gap, cellW, cellH);
      const blob = await canvasBlob(element);
      return { files: [imageOutput(file, blob, 'collage')], summary: 'Two images combined into one PNG canvas.' };
    } finally { a.close(); b.close(); }
  }

  if (op === 'imageContact' || op === 'imageBatchResize') {
    if (files.length < 2) throw new Error('Choose at least two images.');
    if (op === 'imageBatchResize') {
      const options: BatchOptions = parseBatchOptions(values);
      await assertCanvasEncodingSupport(options.mimeType);
      const outputs: OutputFile[] = [];
      const usedNames = new Set<string>();
      const report: string[] = [];
      for (const input of files) {
        const bitmap = await loadBitmap(input);
        try {
          const scale = Math.min(1, options.maxWidth / bitmap.width, options.maxHeight / bitmap.height);
          const { element, ctx } = canvas(bitmap.width * scale, bitmap.height * scale);
          if (options.format === 'jpg') {
            ctx.fillStyle = '#ffffff';
            ctx.fillRect(0, 0, element.width, element.height);
          }
          ctx.drawImage(bitmap, 0, 0, element.width, element.height);
          const blob = await canvasBlob(element, options.mimeType, options.quality / 100);
          outputs.push({ name: batchOutputName(fileStem(input), options.extension, usedNames), blob, type: blob.type });
          report.push(`${input.name}: ${bitmap.width}×${bitmap.height} → ${element.width}×${element.height}; ${formatBytes(input.size)} → ${formatBytes(blob.size)}`);
        } finally { bitmap.close(); }
      }
      const qualityNote = options.format === 'png' ? ' PNG keeps transparency; quality is not used.' : ` ${options.format.toUpperCase()} quality: ${options.quality}%.`;
      return { files: outputs, summary: `${outputs.length} images resized as ${options.format.toUpperCase()} to fit ${options.maxWidth} × ${options.maxHeight}px.${qualityNote}`, detail: report.join('\n') };
    }
    const columns = clamp(Math.floor(Number(values.columns || 3)), 1, 8);
    const thumbWidth = clamp(Math.floor(Number(values.thumbWidth || 240)), 80, 1000);
    const cellHeight = Math.round(thumbWidth * 0.72);
    const labelHeight = 34; const gap = 16;
    const rows = Math.ceil(files.length / columns);
    const { element, ctx } = canvas(gap + columns * (thumbWidth + gap), gap + rows * (cellHeight + labelHeight + gap));
    ctx.fillStyle = '#f1f5f9'; ctx.fillRect(0, 0, element.width, element.height);
    for (let index = 0; index < files.length; index += 1) {
      const bitmap = await loadBitmap(files[index]);
      const x = gap + (index % columns) * (thumbWidth + gap);
      const y = gap + Math.floor(index / columns) * (cellHeight + labelHeight + gap);
      ctx.fillStyle = '#fff'; ctx.fillRect(x, y, thumbWidth, cellHeight);
      drawContain(ctx, bitmap, x, y, thumbWidth, cellHeight);
      ctx.fillStyle = '#0f172a'; ctx.font = '12px system-ui,Arial'; ctx.textAlign = 'left'; ctx.textBaseline = 'top';
      ctx.fillText(files[index].name.slice(0, 38), x, y + cellHeight + 8, thumbWidth);
      bitmap.close();
    }
    return { files: [imageOutput(file, await canvasBlob(element), 'contact-sheet')], summary: `Created a contact sheet for ${files.length} images.` };
  }

  if (op === 'imageGridSplit') {
    const bitmap = await loadBitmap(file);
    try {
      const rows = clamp(Math.floor(Number(values.rows || 2)), 1, 12);
      const columns = clamp(Math.floor(Number(values.columns || 2)), 1, 12);
      const outputs: OutputFile[] = [];
      for (let row = 0; row < rows; row += 1) for (let col = 0; col < columns; col += 1) {
        const x = Math.floor(col * bitmap.width / columns); const y = Math.floor(row * bitmap.height / rows);
        const w = Math.floor((col + 1) * bitmap.width / columns) - x; const h = Math.floor((row + 1) * bitmap.height / rows) - y;
        const { element, ctx } = canvas(w, h); ctx.drawImage(bitmap, x, y, w, h, 0, 0, w, h);
        outputs.push(imageOutput(file, await canvasBlob(element), `tile-${row + 1}-${col + 1}`));
      }
      return { files: outputs, summary: `Image divided into ${outputs.length} equal tiles.` };
    } finally { bitmap.close(); }
  }

  const bitmap = await loadBitmap(file);
  try {
    if (['imageThreshold', 'imageDuotone', 'imageHue', 'imageVignette', 'imagePosterize', 'imageSolarize', 'imageEmboss', 'imageEdge', 'imageGrain', 'imageFilter', 'imageGamma', 'imageSketch', 'imageRemoveMetadata'].includes(op) && (file.size > MAX_DIMENSION_INPUT_BYTES || bitmap.width > MAX_CAPTION_DIMENSION || bitmap.height > MAX_CAPTION_DIMENSION || bitmap.width * bitmap.height > MAX_DIMENSION_PIXELS)) {
      throw new Error('Choose an image up to 64 MiB, 20,000 px per side, and 100 megapixels after decoding.');
    }
    if (['imageEmboss', 'imageEdge'].includes(op) && bitmap.width * bitmap.height > 25_000_000) throw new Error('Emboss and edge detection are limited to 25 megapixels to control working memory.');
    if (op === 'imageSketch' && bitmap.width * bitmap.height > 10_000_000) throw new Error('Pencil sketch is limited to 10 megapixels to control working memory.');
    let width = bitmap.width; let height = bitmap.height;
    let canvasWidth = width; let canvasHeight = height;
    if (op === 'imageCrop') {
      const x = Math.floor(Number(values.x || 0)); const y = Math.floor(Number(values.y || 0));
      width = Number(values.width || 0) > 0 ? Math.floor(Number(values.width)) : bitmap.width - x;
      height = Number(values.height || 0) > 0 ? Math.floor(Number(values.height)) : bitmap.height - y;
      if (x < 0 || y < 0 || width <= 0 || height <= 0 || x + width > bitmap.width || y + height > bitmap.height) throw new Error(`Crop rectangle exceeds the image (${bitmap.width} × ${bitmap.height}px).`);
      canvasWidth = width; canvasHeight = height;
    } else if (op === 'imageRotate') {
      const angle = Number(values.angle || 90);
      if (![90, 180, 270].includes(angle)) throw new Error('Choose a rotation of 90, 180, or 270 degrees.');
      if (angle === 90 || angle === 270) [canvasWidth, canvasHeight] = [height, width];
    } else if (op === 'imageBorder') {
      const b = Math.floor(Number(values.thickness || 24)); canvasWidth += b * 2; canvasHeight += b * 2;
    } else if (op === 'imagePadding') {
      const p = Math.floor(Number(values.padding || 40)); canvasWidth += p * 2; canvasHeight += p * 2;
    } else if (op === 'imageBackground') {
      canvasWidth = width; canvasHeight = height;
    } else if (op === 'imageTile') {
      canvasWidth = width * clamp(Math.floor(Number(values.columns || 4)), 1, 20);
      canvasHeight = height * clamp(Math.floor(Number(values.rows || 4)), 1, 20);
    }

    const { element, ctx } = canvas(canvasWidth, canvasHeight);
    const bg = values.color || values.background || '#ffffff';
    if (['imageBorder', 'imagePadding', 'imageBackground', 'imageTile'].includes(op)) {
      ctx.fillStyle = op === 'imageBackground' ? bg : op === 'imageTile' ? (values.background || '#ffffff') : bg;
      ctx.fillRect(0, 0, canvasWidth, canvasHeight);
    }

    if (op === 'imageCrop') ctx.drawImage(bitmap, Number(values.x || 0), Number(values.y || 0), width, height, 0, 0, width, height);
    else if (op === 'imageRotate') {
      ctx.translate(canvasWidth / 2, canvasHeight / 2); ctx.rotate(Number(values.angle || 90) * Math.PI / 180); ctx.drawImage(bitmap, -width / 2, -height / 2);
    } else if (op === 'imageFlip') {
      if (values.axis === 'vertical') { ctx.translate(0, height); ctx.scale(1, -1); }
      else { ctx.translate(width, 0); ctx.scale(-1, 1); }
      ctx.drawImage(bitmap, 0, 0);
    } else if (op === 'imageWatermark' || op === 'imageText') {
      ctx.drawImage(bitmap, 0, 0);
      const text = (values.text || '').trim();
      if (!text) throw new Error('Enter the text to place on the image.');
      const size = clamp(Number(values.fontSize || 36), 8, 180);
      if (op === 'imageText') {
        ctx.font = `700 ${size}px system-ui,Arial,sans-serif`;
        const lines = text.split(/\r?\n/).slice(0, 6);
        const lineHeight = size * 1.25; const widest = Math.min(width - 32, Math.max(...lines.map((line) => ctx.measureText(line).width)) + 24);
        const x = values.position?.endsWith('left') ? 12 : values.position?.endsWith('right') ? width - widest - 12 : (width - widest) / 2;
        const y = values.position?.startsWith('top') ? 12 : height - lines.length * lineHeight - 12;
        ctx.fillStyle = 'rgba(0,0,0,.55)'; ctx.fillRect(x, y, widest, lines.length * lineHeight + 12);
        ctx.fillStyle = values.color || '#ffffff'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        lines.forEach((line, i) => ctx.fillText(line, x + widest / 2, y + lineHeight * i + lineHeight / 2 + 6, widest - 12));
      } else {
        ctx.globalAlpha = 0.72;
        drawPositionedText(ctx, text, 0, 0, width, height, values.position || 'bottom-right', size, values.color || '#ffffff');
      }
    } else if (['imageThreshold', 'imageDuotone', 'imageHue', 'imageVignette', 'imagePosterize', 'imageSolarize', 'imageEmboss', 'imageEdge', 'imageGrain', 'imageFilter', 'imageGamma', 'imageSketch'].includes(op)) {
      ctx.drawImage(bitmap, 0, 0);
      const image = ctx.getImageData(0, 0, width, height);
      if (op === 'imageThreshold') applyThreshold(image.data, width, height, Number(values.threshold ?? 128));
      else if (op === 'imageDuotone') applyDuotone(image.data, width, height, values.shadow || '#1d4ed8', values.highlight || '#fef3c7');
      else if (op === 'imageHue') shiftImageHue(image.data, width, height, Number(values.degrees ?? 45));
      else if (op === 'imageVignette') applyVignette(image.data, width, height, Number(values.strength ?? 55) / 100);
      else if (op === 'imagePosterize') applyPosterize(image.data, width, height, Number(values.levels ?? 5));
      else if (op === 'imageSolarize') applySolarize(image.data, width, height, Number(values.threshold ?? 128));
      else if (op === 'imageEmboss') applyEmboss(image.data, width, height);
      else if (op === 'imageEdge') applyEdgeDetection(image.data, width, height, Number(values.threshold ?? 32));
      else if (op === 'imageGrain') applyFilmGrain(image.data, width, height, Number(values.strength ?? 35));
      else if (op === 'imageGamma') applyGammaCorrection(image.data, width, height, Number(values.gamma ?? 1.2));
      else if (op === 'imageSketch') applyPencilSketch(image.data, width, height, Number(values.threshold ?? 28));
      else applyPhotoFilter(image.data, width, height, values.filter || 'warm');
      ctx.putImageData(image, 0, 0);
    } else if (op === 'imageGrayscale' || op === 'imageSepia' || op === 'imageInvert' || op === 'imageBrightness' || op === 'imageContrast' || op === 'imageSaturation' || op === 'imageBlur') {
      const amount = Number(values.amount || 1.2);
      const filter = op === 'imageGrayscale' ? 'grayscale(100%)' : op === 'imageSepia' ? 'sepia(100%)' : op === 'imageInvert' ? 'invert(100%)' : op === 'imageBrightness' ? `brightness(${amount})` : op === 'imageContrast' ? `contrast(${amount})` : op === 'imageSaturation' ? `saturate(${amount})` : `blur(${clamp(Number(values.radius || 5), 1, 30)}px)`;
      ctx.filter = filter; ctx.drawImage(bitmap, 0, 0); ctx.filter = 'none';
    } else if (op === 'imageSharpen') {
      ctx.drawImage(bitmap, 0, 0);
      const image = ctx.getImageData(0, 0, width, height); const src = image.data; const copy = new Uint8ClampedArray(src);
      for (let y = 1; y < height - 1; y += 1) for (let x = 1; x < width - 1; x += 1) {
        const i = (y * width + x) * 4;
        for (let c = 0; c < 3; c += 1) src[i + c] = clamp(5 * copy[i + c] - copy[i - 4 + c] - copy[i + 4 + c] - copy[i - width * 4 + c] - copy[i + width * 4 + c], 0, 255);
      }
      ctx.putImageData(image, 0, 0);
    } else if (op === 'imagePixelate') {
      const block = clamp(Math.floor(Number(values.block || 12)), 2, 80);
      const small = canvas(Math.max(1, Math.ceil(width / block)), Math.max(1, Math.ceil(height / block)));
      small.ctx.drawImage(bitmap, 0, 0, small.element.width, small.element.height);
      ctx.imageSmoothingEnabled = false; ctx.drawImage(small.element, 0, 0, width, height); ctx.imageSmoothingEnabled = true;
    } else if (op === 'imageRounded') {
      const radius = clamp(Number(values.radius || 40), 0, Math.min(width, height) / 2);
      roundedRect(ctx, 0, 0, width, height, radius); ctx.clip(); ctx.drawImage(bitmap, 0, 0);
    } else if (op === 'imageBorder') {
      const b = Math.floor(Number(values.thickness || 24)); ctx.drawImage(bitmap, b, b); ctx.strokeStyle = bg; ctx.lineWidth = b; ctx.strokeRect(b / 2, b / 2, width + b, height + b);
    } else if (op === 'imagePadding') {
      const p = Math.floor(Number(values.padding || 40)); ctx.drawImage(bitmap, p, p);
    } else if (op === 'imageBackground' || op === 'imageRemoveMetadata') ctx.drawImage(bitmap, 0, 0);
    else if (op === 'imageChromaKey') {
      ctx.drawImage(bitmap, 0, 0);
      const image = ctx.getImageData(0, 0, width, height); const data = image.data;
      const [r, g, b] = hexRgb(values.color || '#00ff00'); const tolerance = clamp(Number(values.tolerance || 45), 0, 180);
      for (let i = 0; i < data.length; i += 4) {
        const distance = Math.sqrt((data[i] - r) ** 2 + (data[i + 1] - g) ** 2 + (data[i + 2] - b) ** 2);
        if (distance <= tolerance * 2.5) data[i + 3] = 0;
      }
      ctx.putImageData(image, 0, 0);
    } else if (op === 'imageTile') {
      const columns = clamp(Math.floor(Number(values.columns || 4)), 1, 20); const rows = clamp(Math.floor(Number(values.rows || 4)), 1, 20);
      for (let row = 0; row < rows; row += 1) for (let col = 0; col < columns; col += 1) ctx.drawImage(bitmap, col * width, row * height);
    } else if (op === 'imageMeme') {
      ctx.fillStyle = '#111827'; ctx.fillRect(0, 0, width, height); drawCover(ctx, bitmap, 0, 0, width, height);
      const size = clamp(Number(values.fontSize || 48), 12, 160); ctx.font = `900 ${size}px Impact,system-ui,sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'top';
      ctx.lineJoin = 'round'; ctx.lineWidth = Math.max(3, size * 0.1); ctx.strokeStyle = '#000'; ctx.fillStyle = '#fff';
      const drawCaption = (text: string, y: number) => { if (!text.trim()) return; const lines = text.toUpperCase().match(/.{1,24}(?:\s|$)|.{1,24}/g) || []; lines.slice(0, 3).forEach((line, i) => { const yy = y + i * size * 1.12; ctx.strokeText(line.trim(), width / 2, yy, width - 24); ctx.fillText(line.trim(), width / 2, yy, width - 24); }); };
      drawCaption(values.top || '', 10); ctx.textBaseline = 'bottom'; drawCaption(values.bottom || '', height - 10 - size * 0.1);
    } else throw new Error('This image operation is not implemented.');

    const blob = await canvasBlob(element, 'image/png');
    const summaries: Record<string, string> = { imageThreshold: 'Created a black-and-white threshold PNG.', imageDuotone: 'Mapped image shadows and highlights to the selected colors.', imageHue: 'Rotated image hues and saved a new PNG.', imageVignette: 'Darkened image edges with a smooth vignette.', imagePosterize: 'Reduced the image to the selected color levels.', imageSolarize: 'Applied the selected solarization threshold.', imageEmboss: 'Created a raised-relief image effect.', imageEdge: 'Created a grayscale image edge map.', imageGrain: 'Added repeatable film grain to the image.', imageFilter: `Applied the ${values.filter || 'warm'} photo filter.`, imageGamma: 'Applied the selected gamma curve.', imageSketch: 'Created a pencil-style grayscale edge sketch.', imageRemoveMetadata: 'Re-encoded the image as a metadata-free PNG.' };
    const summary = summaries[op] || 'Edited image is ready as a transparent-capable PNG.';
    return { files: [imageOutput(file, blob, op.replace(/^image/, '').toLowerCase() || 'edited')], summary };
  } finally { bitmap.close(); }
}
