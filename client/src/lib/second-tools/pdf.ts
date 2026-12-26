import { degrees, PDFDocument, PDFName, PDFNumber, PDFTextField, rgb, StandardFonts } from 'pdf-lib';
import fontkit from '@pdf-lib/fontkit';
import type { SecondTool } from '@/lib/second-tool-catalog';
import { reportPdfDocumentPageDimensions } from '@/lib/pdf-page-dimensions';
import { extractEvenPdfPages, extractOddPdfPages, reversePdfPages } from '@/lib/pdf-page-selection-extra';
import { interleavePdfPages, PDF_INTERLEAVE_LIMITS } from '@/lib/pdf-interleave';
import { rotatePdfPages, PDF_ROTATE_LIMITS } from '@/lib/pdf-rotate';
import { searchPdfPageText } from '@/lib/pdf-page-text-search';
import { fileStem, makeOutput, parsePageList, readBytes, requireFile, type OutputFile } from './common';
import { DEFAULT_PDF_ATTACHMENT_LIMITS, extractPdfAttachments, PdfAttachmentError } from '@/lib/pdf-attachments';

const PDF_MIME = 'application/pdf';
export const PDF_MERGE_LIMITS = {
  maxFiles: 50,
  maxInputBytesPerFile: 64 * 1024 * 1024,
  maxTotalInputBytes: 128 * 1024 * 1024,
  maxPages: 2_000,
  maxOutputBytes: 128 * 1024 * 1024,
} as const;
export const PDF_IMAGE_PDF_LIMITS = {
  maxFiles: 50,
  maxInputBytesPerFile: 25 * 1024 * 1024,
  maxTotalInputBytes: 100 * 1024 * 1024,
  maxSide: 20_000,
  maxPixelsPerImage: 20_000_000,
  maxPixelsTotal: 40_000_000,
  maxOutputBytes: 128 * 1024 * 1024,
  maxPageSidePoints: 1440,
} as const;
export const PDF_TARGET_COMPRESS_LIMITS = {
  maxInputBytes: 64 * 1024 * 1024,
  maxPages: 30,
  maxPixelsAtMaxScale: 40_000_000,
  maxOutputBytes: 64 * 1024 * 1024,
  minTargetBytes: 100 * 1024,
} as const;
export type PdfTargetCompressionAttempt = { scale: number; quality: number; bytes: Uint8Array };

export function choosePdfTargetCandidate(attempts: PdfTargetCompressionAttempt[], targetBytes: number) {
  if (!Number.isFinite(targetBytes) || targetBytes < PDF_TARGET_COMPRESS_LIMITS.minTargetBytes || targetBytes > PDF_TARGET_COMPRESS_LIMITS.maxOutputBytes) {
    throw new Error('Target size must be between 100 KiB and 64 MiB.');
  }
  if (!attempts.length) throw new Error('No valid PDF compression attempts were produced.');
  const withinTarget = attempts.filter(({ bytes }) => bytes.byteLength <= targetBytes);
  const candidate = withinTarget.length
    ? withinTarget.reduce((best, current) => current.scale * current.quality > best.scale * best.quality ? current : best)
    : attempts.reduce((smallest, current) => current.bytes.byteLength < smallest.bytes.byteLength ? current : smallest);
  return { candidate, reachedTarget: withinTarget.length > 0 };
}

const PDF_TARGET_COMPRESS_PRESETS = [
  { scale: 1.2, quality: 0.82 },
  { scale: 1, quality: 0.72 },
  { scale: 0.85, quality: 0.62 },
  { scale: 0.7, quality: 0.52 },
  { scale: 0.55, quality: 0.42 },
] as const;

function formatPdfMiB(bytes: number) { return `${(bytes / (1024 * 1024)).toFixed(2)} MiB`; }

export type PdfImagePageSize = { width: number; height: number };

export function planPdfImagePages(pageSizes: PdfImagePageSize[]) {
  if (!Array.isArray(pageSizes) || pageSizes.length < 1 || pageSizes.length > PDF_IMAGE_PDF_LIMITS.maxFiles) throw new Error(`Choose 1 to ${PDF_IMAGE_PDF_LIMITS.maxFiles} images.`);
  let totalPixels = 0;
  return pageSizes.map(({ width, height }) => {
    if (![width, height].every((value) => Number.isSafeInteger(value) && value > 0)) throw new Error('Image dimensions must be positive whole numbers.');
    if (width > PDF_IMAGE_PDF_LIMITS.maxSide || height > PDF_IMAGE_PDF_LIMITS.maxSide) throw new Error(`Each image side is limited to ${PDF_IMAGE_PDF_LIMITS.maxSide.toLocaleString()} pixels.`);
    const pixels = width * height;
    if (pixels > PDF_IMAGE_PDF_LIMITS.maxPixelsPerImage) throw new Error(`Each image is limited to ${PDF_IMAGE_PDF_LIMITS.maxPixelsPerImage.toLocaleString()} pixels.`);
    totalPixels += pixels;
    if (totalPixels > PDF_IMAGE_PDF_LIMITS.maxPixelsTotal) throw new Error(`All images together are limited to ${PDF_IMAGE_PDF_LIMITS.maxPixelsTotal.toLocaleString()} pixels.`);
    const scale = Math.min(1, PDF_IMAGE_PDF_LIMITS.maxPageSidePoints / Math.max(width, height));
    return { width: width * scale, height: height * scale, scale };
  });
}

export function getPdfImageDimensions(bytes: Uint8Array, type: 'image/png' | 'image/jpeg'): PdfImagePageSize {
  if (type === 'image/png') {
    const signature = [137, 80, 78, 71, 13, 10, 26, 10];
    if (bytes.length < 24 || signature.some((value, index) => bytes[index] !== value) || String.fromCharCode(...bytes.subarray(12, 16)) !== 'IHDR') throw new Error('The file is not a valid PNG image.');
    const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
    return { width: view.getUint32(16), height: view.getUint32(20) };
  }
  if (bytes.length < 4 || bytes[0] !== 0xff || bytes[1] !== 0xd8) throw new Error('The file is not a valid JPEG image.');
  const frameMarkers = new Set([0xc0, 0xc1, 0xc2, 0xc3, 0xc5, 0xc6, 0xc7, 0xc9, 0xca, 0xcb, 0xcd, 0xce, 0xcf]);
  let offset = 2;
  while (offset < bytes.length) {
    if (bytes[offset] !== 0xff) { offset += 1; continue; }
    while (bytes[offset] === 0xff) offset += 1;
    const marker = bytes[offset++];
    if (marker === 0xd9 || marker === 0xda) break;
    if (marker === 0x01 || (marker >= 0xd0 && marker <= 0xd7)) continue;
    if (offset + 2 > bytes.length) break;
    const segmentLength = bytes[offset] * 256 + bytes[offset + 1];
    if (segmentLength < 2 || offset + segmentLength > bytes.length) break;
    if (frameMarkers.has(marker) && segmentLength >= 7) return { height: bytes[offset + 3] * 256 + bytes[offset + 4], width: bytes[offset + 5] * 256 + bytes[offset + 6] };
    offset += segmentLength;
  }
  throw new Error('JPEG dimensions could not be read from the image.');
}

export const PDF_IMAGE_WATERMARK_LIMITS = {
  maxPdfBytes: 64 * 1024 * 1024,
  maxImageBytes: 25 * 1024 * 1024,
  maxPages: 2_000,
  maxImageSide: 20_000,
  maxImagePixels: 20_000_000,
  maxOutputBytes: 64 * 1024 * 1024,
} as const;

export type PdfImageWatermarkPosition = 'center' | 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right';

export function planPdfImageWatermark(
  page: PdfImagePageSize,
  image: PdfImagePageSize,
  widthPct: number,
  position: PdfImageWatermarkPosition,
) {
  if (![page.width, page.height, image.width, image.height].every((value) => Number.isFinite(value) && value > 0)) {
    throw new Error('PDF page and image dimensions must be positive.');
  }
  if (image.width > PDF_IMAGE_WATERMARK_LIMITS.maxImageSide || image.height > PDF_IMAGE_WATERMARK_LIMITS.maxImageSide) {
    throw new Error(`Each image side is limited to ${PDF_IMAGE_WATERMARK_LIMITS.maxImageSide.toLocaleString()} pixels.`);
  }
  if (image.width * image.height > PDF_IMAGE_WATERMARK_LIMITS.maxImagePixels) {
    throw new Error(`Watermark images are limited to ${PDF_IMAGE_WATERMARK_LIMITS.maxImagePixels.toLocaleString()} pixels.`);
  }
  if (!Number.isFinite(widthPct) || widthPct < 5 || widthPct > 80) throw new Error('Watermark width must be between 5% and 80% of the page.');
  if (!['center', 'top-left', 'top-right', 'bottom-left', 'bottom-right'].includes(position)) throw new Error('Choose a valid watermark position.');
  const scale = Math.min((page.width * widthPct / 100) / image.width, (page.height * widthPct / 100) / image.height);
  const width = image.width * scale;
  const height = image.height * scale;
  const marginX = Math.min(24, Math.max(0, (page.width - width) / 2));
  const marginY = Math.min(24, Math.max(0, (page.height - height) / 2));
  const x = position.endsWith('left') ? marginX : position.endsWith('right') ? page.width - width - marginX : (page.width - width) / 2;
  const y = position.startsWith('top') ? page.height - height - marginY : position.startsWith('bottom') ? marginY : (page.height - height) / 2;
  return { x, y, width, height };
}

export async function createPdfFromImages(files: File[], progress?: (value: number) => void): Promise<Uint8Array> {
  if (!Array.isArray(files) || files.length < 1 || files.length > PDF_IMAGE_PDF_LIMITS.maxFiles) throw new Error(`Choose 1 to ${PDF_IMAGE_PDF_LIMITS.maxFiles} images.`);
  let totalBytes = 0;
  const images: Array<{ file: File; bytes: Uint8Array; type: 'image/png' | 'image/jpeg'; size: PdfImagePageSize }> = [];
  for (const file of files) {
    if (file.size < 1 || file.size > PDF_IMAGE_PDF_LIMITS.maxInputBytesPerFile) throw new Error(`Each image must be non-empty and no larger than ${PDF_IMAGE_PDF_LIMITS.maxInputBytesPerFile / 1024 / 1024} MiB.`);
    totalBytes += file.size;
    if (totalBytes > PDF_IMAGE_PDF_LIMITS.maxTotalInputBytes) throw new Error(`Combined image files are limited to ${PDF_IMAGE_PDF_LIMITS.maxTotalInputBytes / 1024 / 1024} MiB.`);
    const extension = file.name.toLowerCase().split('.').pop() ?? '';
    const type = file.type === 'image/png' || (!file.type && extension === 'png')
      ? 'image/png'
      : file.type === 'image/jpeg' || file.type === 'image/jpg' || (!file.type && (extension === 'jpg' || extension === 'jpeg'))
        ? 'image/jpeg'
        : null;
    if (!type) throw new Error(`${file.name}: choose a PNG or JPEG image.`);
    const bytes = new Uint8Array(await file.arrayBuffer());
    const size = getPdfImageDimensions(bytes, type);
    images.push({ file, bytes, type, size });
  }
  const pages = planPdfImagePages(images.map((image) => image.size));
  const document = await PDFDocument.create();
  for (let index = 0; index < images.length; index += 1) {
    const image = images[index];
    const embedded = image.type === 'image/png' ? await document.embedPng(image.bytes) : await document.embedJpg(image.bytes);
    const geometry = pages[index];
    const page = document.addPage([geometry.width, geometry.height]);
    page.drawRectangle({ x: 0, y: 0, width: geometry.width, height: geometry.height, color: rgb(1, 1, 1) });
    page.drawImage(embedded, { x: 0, y: 0, width: geometry.width, height: geometry.height });
    progress?.(Math.round(((index + 1) / images.length) * 100));
  }
  const bytes = await document.save();
  if (bytes.byteLength > PDF_IMAGE_PDF_LIMITS.maxOutputBytes) throw new Error(`PDF output is limited to ${PDF_IMAGE_PDF_LIMITS.maxOutputBytes / 1024 / 1024} MiB.`);
  return bytes;
}

export const PDF_N_UP_LIMITS = {
  maxInputBytes: 64 * 1024 * 1024,
  maxPages: 10_000,
  maxGap: 72,
  maxOutputBytes: 64 * 1024 * 1024,
} as const;
let workerUrl: string | undefined;

async function pdfJs() {
  const pdfjs: any = await import('pdfjs-dist/legacy/build/pdf.mjs');
  if (!workerUrl) {
    const worker = await import('pdfjs-dist/legacy/build/pdf.worker.min.mjs?url');
    workerUrl = worker.default;
    pdfjs.GlobalWorkerOptions.workerSrc = workerUrl;
  }
  return pdfjs;
}

async function loadPdf(file: File) {
  try {
    const pdf = await PDFDocument.load(await file.arrayBuffer(), { updateMetadata: false });
    if ((pdf as PDFDocument & { isEncrypted?: boolean }).isEncrypted) throw new Error('Encrypted PDFs are not supported.');
    return pdf;
  } catch (cause) {
    if (cause instanceof Error && /encrypt|password|encrypted/i.test(cause.message)) throw new Error('Encrypted PDFs are not supported.');
    throw new Error('This PDF could not be opened. It may be damaged, password-protected, or unsupported.');
  }
}

type PdfNUpOptions = { pagesPerSheet: 2 | 4; paper: 'a4' | 'letter'; orientation: 'auto' | 'portrait' | 'landscape'; gap: number };

function visualPageGeometry(page: any) {
  const media = page.getMediaBox();
  const requestedCrop = page.getCropBox();
  const rotation = ((page.getRotation().angle % 360) + 360) % 360;
  if (![0, 90, 180, 270].includes(rotation)) throw new Error(`Unsupported PDF page rotation ${rotation}°. Only 0°, 90°, 180°, and 270° are supported.`);
  if (![media.x, media.y, media.width, media.height].every(Number.isFinite) || media.width <= 0 || media.height <= 0) throw new Error('Source PDF has an invalid MediaBox.');
  if (![requestedCrop.x, requestedCrop.y, requestedCrop.width, requestedCrop.height].every(Number.isFinite) || requestedCrop.width <= 0 || requestedCrop.height <= 0) throw new Error('Source PDF has an invalid CropBox.');
  const left = Math.max(media.x, requestedCrop.x);
  const bottom = Math.max(media.y, requestedCrop.y);
  const right = Math.min(media.x + media.width, requestedCrop.x + requestedCrop.width);
  const top = Math.min(media.y + media.height, requestedCrop.y + requestedCrop.height);
  if (!(right > left && top > bottom)) throw new Error('Source PDF CropBox does not intersect its MediaBox.');
  const crop = { x: left, y: bottom, width: right - left, height: top - bottom };
  const userUnitObject = page.node.getInheritableAttribute(PDFName.of('UserUnit'));
  const userUnitValue = userUnitObject ? page.node.context.lookupMaybe(userUnitObject, PDFNumber) : undefined;
  if (userUnitObject && !userUnitValue) throw new Error('Source PDF has an unsupported UserUnit; it must be a PDF number.');
  const userUnit = userUnitValue?.asNumber() ?? 1;
  if (!Number.isFinite(userUnit) || userUnit <= 0) throw new Error('Source PDF has an invalid UserUnit; it must be a positive number.');
  const { x, y, width, height } = crop;
  const u = userUnit;
  const matrix: [number, number, number, number, number, number] = rotation === 0
    ? [u, 0, 0, u, -x * u, -y * u]
    : rotation === 90
      ? [0, -u, u, 0, -y * u, (x + width) * u]
      : rotation === 180
        ? [-u, 0, 0, -u, (x + width) * u, (y + height) * u]
        : [0, u, -u, 0, (y + height) * u, -x * u];
  const visualWidth = (rotation === 90 || rotation === 270 ? height : width) * u;
  const visualHeight = (rotation === 90 || rotation === 270 ? width : height) * u;
  return { boundingBox: { left: x, bottom: y, right: x + width, top: y + height }, matrix, visualWidth, visualHeight };
}

/**
 * Place source pages as visual form XObjects. Embedding intentionally does not
 * claim to preserve hyperlinks, annotations, AcroForm fields, or signatures.
 */
export async function createPdfNUp(input: ArrayBuffer | Uint8Array, options: PdfNUpOptions): Promise<Uint8Array> {
  if (input.byteLength > PDF_N_UP_LIMITS.maxInputBytes) throw new Error('PDF input is limited to 64 MiB.');
  let source: PDFDocument;
  try {
    source = await PDFDocument.load(input, { updateMetadata: false });
  } catch (cause) {
    if (cause instanceof Error && /encrypt|password|encrypted/i.test(cause.message)) throw new Error('Encrypted PDFs are not supported.');
    throw new Error('This PDF could not be opened. It may be damaged, password-protected, or unsupported.');
  }
  if ((source as PDFDocument & { isEncrypted?: boolean }).isEncrypted) throw new Error('Encrypted PDFs are not supported.');
  const sourcePages = source.getPages();
  if (!sourcePages.length) throw new Error('PDF must contain at least one page.');
  if (sourcePages.length > PDF_N_UP_LIMITS.maxPages) throw new Error('PDF is limited to 10,000 pages.');
  if (![2, 4].includes(options.pagesPerSheet)) throw new Error('Pages per sheet must be 2 or 4.');
  if (!['a4', 'letter'].includes(options.paper)) throw new Error('Paper must be A4 or Letter.');
  if (!['auto', 'portrait', 'landscape'].includes(options.orientation)) throw new Error('Orientation must be auto, portrait, or landscape.');
  if (!Number.isFinite(options.gap) || options.gap < 0 || options.gap > PDF_N_UP_LIMITS.maxGap) throw new Error('Gap must be between 0 and 72 PDF points.');

  const base = options.paper === 'a4' ? [595.28, 841.89] : [612, 792];
  const landscape = options.orientation === 'landscape' || (options.orientation === 'auto' && options.pagesPerSheet === 2);
  const sheet = landscape ? [base[1], base[0]] : base;
  const columns = 2;
  const rows = options.pagesPerSheet === 2 ? 1 : 2;
  const gap = options.gap;
  const cellWidth = (sheet[0] - gap * (columns + 1)) / columns;
  const cellHeight = (sheet[1] - gap * (rows + 1)) / rows;
  if (cellWidth <= 0 || cellHeight <= 0) throw new Error('The gap is too large for the selected paper.');

  const output = await PDFDocument.create();
  for (let start = 0; start < sourcePages.length; start += options.pagesPerSheet) {
    const page = output.addPage(sheet as [number, number]);
    for (let offset = 0; offset < options.pagesPerSheet && start + offset < sourcePages.length; offset += 1) {
      const geometry = visualPageGeometry(sourcePages[start + offset]);
      const embedded = await output.embedPage(sourcePages[start + offset], geometry.boundingBox, geometry.matrix);
      const scale = Math.min(cellWidth / geometry.visualWidth, cellHeight / geometry.visualHeight);
      const width = embedded.width * scale;
      const height = embedded.height * scale;
      const visualWidth = geometry.visualWidth * scale;
      const visualHeight = geometry.visualHeight * scale;
      const column = offset % columns;
      const row = Math.floor(offset / columns);
      const x = gap + column * (cellWidth + gap) + (cellWidth - visualWidth) / 2;
      const y = sheet[1] - gap - (row + 1) * cellHeight - row * gap + (cellHeight - visualHeight) / 2;
      page.drawPage(embedded, { x, y, width, height });
    }
  }
  const bytes = await output.save({ useObjectStreams: false });
  if (bytes.byteLength > PDF_N_UP_LIMITS.maxOutputBytes) throw new Error('Generated PDF is limited to 64 MiB.');
  return bytes;
}

export const PDF_BOOKLET_LIMITS = { maxInputBytes: 64 * 1024 * 1024, maxPages: 1000, maxGap: 72, maxOutputBytes: 64 * 1024 * 1024 } as const;

/** Return [left, right] zero-based page indexes for each printed side; null is a blank page. */
export function getBookletImposition(pageCount: number): Array<[number | null, number | null]> {
  if (!Number.isSafeInteger(pageCount) || pageCount < 1 || pageCount > PDF_BOOKLET_LIMITS.maxPages) {
    throw new Error(`Booklet input must contain between 1 and ${PDF_BOOKLET_LIMITS.maxPages} pages.`);
  }
  const imposedCount = Math.ceil(pageCount / 4) * 4;
  const sides: Array<[number | null, number | null]> = [];
  for (let sheet = 0; sheet < imposedCount / 4; sheet += 1) {
    const indexes = [imposedCount - 1 - 2 * sheet, 2 * sheet, 2 * sheet + 1, imposedCount - 2 - 2 * sheet];
    for (const pair of [[indexes[0], indexes[1]], [indexes[2], indexes[3]]] as const) {
      sides.push(pair.map((index) => index < pageCount ? index : null) as [number | null, number | null]);
    }
  }
  return sides;
}

export async function createPdfBooklet(input: ArrayBuffer | Uint8Array, options: { paper: 'a4' | 'letter'; gap: number }): Promise<Uint8Array> {
  if (input.byteLength < 1 || input.byteLength > PDF_BOOKLET_LIMITS.maxInputBytes) throw new Error('PDF input must be non-empty and at most 64 MiB.');
  if (options.paper !== 'a4' && options.paper !== 'letter') throw new Error('Choose A4 or Letter paper.');
  if (!Number.isFinite(options.gap) || options.gap < 0 || options.gap > PDF_BOOKLET_LIMITS.maxGap) throw new Error('Gap must be between 0 and 72 PDF points.');
  let source: PDFDocument;
  try { source = await PDFDocument.load(input, { updateMetadata: false }); }
  catch (cause) {
    if (cause instanceof Error && /encrypt|password|encrypted/i.test(cause.message)) throw new Error('Encrypted PDFs are not supported.');
    throw new Error('This PDF could not be opened. It may be damaged, password-protected, or unsupported.');
  }
  if ((source as PDFDocument & { isEncrypted?: boolean }).isEncrypted) throw new Error('Encrypted PDFs are not supported.');
  const sourcePages = source.getPages();
  const sides = getBookletImposition(sourcePages.length);
  const portrait = options.paper === 'a4' ? [595.28, 841.89] : [612, 792];
  const sheet: [number, number] = [portrait[1], portrait[0]];
  const cellWidth = (sheet[0] - 3 * options.gap) / 2;
  const cellHeight = sheet[1] - 2 * options.gap;
  if (cellWidth <= 0 || cellHeight <= 0) throw new Error('The gap is too large for the selected paper.');
  const output = await PDFDocument.create();
  for (const side of sides) {
    const page = output.addPage(sheet);
    for (let column = 0; column < 2; column += 1) {
      const index = side[column];
      if (index === null) continue;
      if (!sourcePages[index].node.Contents()) continue;
      const geometry = visualPageGeometry(sourcePages[index]);
      const embedded = await output.embedPage(sourcePages[index], geometry.boundingBox, geometry.matrix);
      const scale = Math.min(cellWidth / geometry.visualWidth, cellHeight / geometry.visualHeight);
      const width = geometry.visualWidth * scale;
      const height = geometry.visualHeight * scale;
      const x = options.gap + column * (cellWidth + options.gap) + (cellWidth - width) / 2;
      const y = options.gap + (cellHeight - height) / 2;
      page.drawPage(embedded, { x, y, width, height });
    }
  }
  const bytes = await output.save({ useObjectStreams: false });
  if (bytes.byteLength > PDF_BOOKLET_LIMITS.maxOutputBytes) throw new Error('Generated booklet PDF is limited to 64 MiB.');
  return bytes;
}

async function loadPdfJs(file: File) {
  const pdfjs = await pdfJs();
  const bytes = await readBytes(file);
  return pdfjs.getDocument({ data: bytes }).promise;
}

export async function extractPdfText(file: File): Promise<string> {
  const doc = await loadPdfJs(file);
  const pages: string[] = [];
  for (let pageNo = 1; pageNo <= doc.numPages; pageNo += 1) {
    const page = await doc.getPage(pageNo);
    const content = await page.getTextContent();
    const lines = (content.items as Array<{ str?: string; hasEOL?: boolean }>).map((item) => item.str ?? '');
    pages.push(lines.join(' ').replace(/\s+/g, ' ').trim());
  }
  return pages.map((text, index) => `--- Page ${index + 1} ---\n${text}`).join('\n\n');
}

export const PDF_HTML_LIMITS = {
  maxInputBytes: 64 * 1024 * 1024,
  maxPages: 10_000,
  maxTextUnits: 4_000_000,
} as const;

export function escapePdfHtmlText(text: string): string {
  return text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
}

export function renderPdfPagesAsHtml(pages: string[]): string {
  const sections = pages.map((text, index) => `    <section aria-labelledby="page-${index + 1}">\n      <h2 id="page-${index + 1}">Page ${index + 1}</h2>\n      <pre>${escapePdfHtmlText(text)}</pre>\n    </section>`).join('\n');
  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Extracted PDF text</title>
  <style>body{font:16px/1.55 system-ui,sans-serif;max-width:900px;margin:2rem auto;padding:0 1rem}section{border-top:1px solid #ddd;padding:1rem 0}pre{white-space:pre-wrap;overflow-wrap:anywhere;font:inherit}</style>
</head>
<body>
  <main>
    <h1>Extracted PDF text</h1>
${sections}
  </main>
</body>
</html>`;
}

export function renderPdfPagesAsMarkdown(pages: string[]): string {
  const sections = pages.flatMap((text, index) => {
    const longestBackticks = Math.max(0, ...[...text.matchAll(/`+/g)].map((match) => match[0].length));
    const fence = '`'.repeat(Math.max(3, longestBackticks + 1));
    return [`## Page ${index + 1}`, '', `${fence}text`, text, fence];
  });
  return ['# Extracted PDF text', '', ...sections].join('\n') + '\n';
}

async function extractPdfHtmlPages(file: File, progress?: (value: number) => void): Promise<string[]> {
  if (file.size < 1 || file.size > PDF_HTML_LIMITS.maxInputBytes) throw new Error('PDF input must be non-empty and no larger than 64 MiB. / يجب ألا يكون ملف PDF فارغًا وألا يتجاوز 64 ميبيبايت.');
  const doc = await loadPdfJs(file);
  const pages: string[] = [];
  let totalUnits = 0;
  try {
    if (doc.numPages > PDF_HTML_LIMITS.maxPages) throw new Error('PDF exceeds 10,000 pages. / يتجاوز ملف PDF حد 10000 صفحة.');
    for (let pageNo = 1; pageNo <= doc.numPages; pageNo += 1) {
      const page = await doc.getPage(pageNo);
      try {
        const content = await page.getTextContent();
        const pieces: string[] = [];
        for (const item of content.items as Array<{ str?: string; hasEOL?: boolean }>) {
          if (typeof item.str !== 'string') continue;
          totalUnits += item.str.length + 1;
          if (totalUnits > PDF_HTML_LIMITS.maxTextUnits) throw new Error('Extracted text exceeds 4,000,000 UTF-16 units. / يتجاوز النص المستخرج حد 4000000 وحدة UTF-16.');
          pieces.push(item.str, item.hasEOL ? '\n' : ' ');
        }
        pages.push(pieces.join('').replace(/[ \t]+\n/g, '\n').trim());
      } finally { page.cleanup?.(); }
      progress?.(Math.round((pageNo / doc.numPages) * 100));
    }
    return pages;
  } finally { await closePdfJsDocument(doc); }
}

export type PdfWordCountPage = { page: number; words: number; characters: number; text: string };
export type PdfWordCountSummary = { pages: PdfWordCountPage[]; totalWords: number; totalCharacters: number; readingMinutes: number };

const unicodeWordPattern = /[\p{L}\p{N}][\p{L}\p{M}\p{N}]*(?:[’'\-‐‑‒–—][\p{L}\p{N}][\p{L}\p{M}\p{N}]*)*/gu;
const PDF_WORD_COUNTER_MAX_BYTES = 64 * 1024 * 1024;
const PDF_WORD_COUNTER_MAX_PAGES = 10_000;
const PDF_WORD_COUNTER_MAX_TEXT = 4_000_000;

/** Count independently extracted page strings, including empty pages. */
export function summarizePdfText(pageTexts: string[]): PdfWordCountSummary {
  const pages = pageTexts.map((text, index) => {
    const pageText = text.replace(/\s+/gu, ' ').trim();
    const words = pageText.match(unicodeWordPattern)?.length ?? 0;
    return { page: index + 1, words, characters: [...pageText].length, text: pageText };
  });
  const totalWords = pages.reduce((sum, page) => sum + page.words, 0);
  const totalCharacters = pages.reduce((sum, page) => sum + page.characters, 0);
  return { pages, totalWords, totalCharacters, readingMinutes: totalWords ? Math.max(1, Math.ceil(totalWords / 200)) : 0 };
}

async function extractPdfWordCount(file: File, progress?: (value: number) => void): Promise<PdfWordCountSummary> {
  if (file.size > PDF_WORD_COUNTER_MAX_BYTES) throw new Error('PDF exceeds 64 MiB / يتجاوز ملف PDF حد 64 ميبيبايت');
  const doc = await loadPdfJs(file);
  const texts: string[] = [];
  let totalUnits = 0;
  try {
    if (doc.numPages > PDF_WORD_COUNTER_MAX_PAGES) throw new Error('PDF exceeds 10,000 pages / يتجاوز ملف PDF حد 10000 صفحة');
    for (let pageNo = 1; pageNo <= doc.numPages; pageNo += 1) {
      const page = await doc.getPage(pageNo);
      try {
        const content = await page.getTextContent();
        const items = content.items as Array<{ str?: string }>;
        for (const item of items) {
          totalUnits += (item.str?.length ?? 0) + 1;
          if (totalUnits > PDF_WORD_COUNTER_MAX_TEXT) throw new Error('Extracted text exceeds 4,000,000 UTF-16 units / يتجاوز النص المستخرج حد 4000000 وحدة UTF-16');
        }
        texts.push(items.map((item) => item.str ?? '').join(' '));
      } finally { page.cleanup?.(); }
      progress?.(Math.round((pageNo / doc.numPages) * 100));
    }
    return summarizePdfText(texts);
  } finally { await closePdfJsDocument(doc); }
}

async function embeddedFont(doc: PDFDocument) {
  doc.registerFontkit(fontkit);
  const response = await fetch('/fonts/DejaVuSans.ttf');
  if (!response.ok) throw new Error('The bundled Unicode font could not be loaded.');
  return doc.embedFont(new Uint8Array(await response.arrayBuffer()), { subset: true });
}

function getPagesFromSpec(spec: string, count: number) {
  return parsePageList(spec || 'all', count);
}

function pageCanvas(blob: Blob): Promise<HTMLCanvasElement> {
  return createImageBitmap(blob).then((bitmap) => {
    const canvas = document.createElement('canvas');
    canvas.width = bitmap.width;
    canvas.height = bitmap.height;
    const context = canvas.getContext('2d');
    if (!context) { bitmap.close(); throw new Error('Canvas is not available in this browser.'); }
    context.drawImage(bitmap, 0, 0);
    bitmap.close();
    return canvas;
  });
}

const MAX_EXTRACTED_IMAGES = 200;
const MAX_EXTRACTED_PIXELS = 16_000_000;
const MAX_EXTRACTED_OUTPUT_BYTES = 64 * 1024 * 1024;
const PDF_OBJECT_TIMEOUT_MS = 10_000;

type PdfJsImage = { data?: Uint8Array | Uint8ClampedArray; bitmap?: ImageBitmap; width: number; height: number; kind?: number; alpha?: boolean };

function isExtractionLimitError(cause: unknown): boolean {
  return cause instanceof Error && (/safety limit|output exceeds|stopped at .* images/i.test(cause.message));
}

export function resolvePdfObject(objects: { get: (id: string, callback: (value: PdfJsImage) => void) => unknown }, id: string, timeoutMs = PDF_OBJECT_TIMEOUT_MS): Promise<PdfJsImage> {
  return new Promise((resolve, reject) => {
    let settled = false;
    const timer = setTimeout(() => {
      if (!settled) { settled = true; reject(new Error(`timed out waiting for PDF image object ${id}`)); }
    }, timeoutMs);
    try {
      objects.get(id, (value) => {
        if (settled) return;
        settled = true;
        clearTimeout(timer);
        resolve(value);
      });
    } catch (cause) {
      if (!settled) { settled = true; clearTimeout(timer); reject(cause); }
    }
  });
}

async function closePdfJsDocument(doc: any): Promise<void> {
  try { await doc.cleanup?.(); } finally { await doc.destroy?.(); }
}

/** Expand the decoded PDF.js image kinds to RGBA pixels. This is not original encoded image data. */
export function decodePdfJsImage(image: PdfJsImage, imageKind: { GRAYSCALE_1BPP: number; RGB_24BPP: number; RGBA_32BPP: number }): Uint8ClampedArray {
  if (!Number.isInteger(image.width) || !Number.isInteger(image.height) || image.width < 1 || image.height < 1) throw new Error('PDF.js returned an invalid image size.');
  const pixels = image.width * image.height;
  if (!Number.isSafeInteger(pixels) || pixels > MAX_EXTRACTED_PIXELS) throw new Error(`Image exceeds the ${MAX_EXTRACTED_PIXELS.toLocaleString()}-pixel safety limit.`);
  if (!image.data) throw new Error('PDF.js returned an ImageBitmap without pixel data; use the bitmap image path.');
  const source = image.data;
  const expected = image.kind === imageKind.GRAYSCALE_1BPP ? Math.ceil(image.width / 8) * image.height : image.kind === imageKind.RGB_24BPP ? pixels * 3 : image.kind === imageKind.RGBA_32BPP ? pixels * 4 : 0;
  if (!expected || source.byteLength < expected) throw new Error('PDF.js returned incomplete or unsupported image pixels.');
  const rgba = new Uint8ClampedArray(pixels * 4);
  if (image.kind === imageKind.GRAYSCALE_1BPP) {
    let sourceOffset = 0;
    for (let y = 0; y < image.height; y += 1) {
      for (let x = 0; x < image.width; x += 1) {
        const value = (source[sourceOffset + (x >> 3)] & (0x80 >> (x & 7))) ? 255 : 0;
        const offset = (y * image.width + x) * 4;
        rgba[offset] = value; rgba[offset + 1] = value; rgba[offset + 2] = value; rgba[offset + 3] = 255;
      }
      sourceOffset += Math.ceil(image.width / 8);
    }
    return rgba;
  }
  if (image.kind === imageKind.RGB_24BPP) {
    for (let i = 0, j = 0; i < pixels; i += 1, j += 4) { rgba[j] = source[i * 3]; rgba[j + 1] = source[i * 3 + 1]; rgba[j + 2] = source[i * 3 + 2]; rgba[j + 3] = 255; }
    return rgba;
  }
  rgba.set(source.subarray(0, pixels * 4));
  return rgba;
}

async function pngFromPdfJsImage(image: PdfJsImage, imageKind: { GRAYSCALE_1BPP: number; RGB_24BPP: number; RGBA_32BPP: number }): Promise<Blob> {
  if (image.bitmap) {
    if (!Number.isInteger(image.width) || !Number.isInteger(image.height) || image.width < 1 || image.height < 1) throw new Error('PDF.js returned an invalid ImageBitmap size.');
    const pixels = image.width * image.height;
    if (!Number.isSafeInteger(pixels) || pixels > MAX_EXTRACTED_PIXELS) throw new Error(`Image exceeds the ${MAX_EXTRACTED_PIXELS.toLocaleString()}-pixel safety limit.`);
    if (typeof document === 'undefined') throw new Error('PNG extraction requires a browser canvas.');
    const canvas = document.createElement('canvas');
    canvas.width = image.width; canvas.height = image.height;
    try {
      const context = canvas.getContext('2d');
      if (!context) throw new Error('Canvas is not available for PNG extraction.');
      context.drawImage(image.bitmap, 0, 0);
      const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, 'image/png'));
      if (!blob) throw new Error('The extracted ImageBitmap could not be encoded as PNG.');
      return blob;
    } finally {
      image.bitmap.close();
      canvas.width = 0; canvas.height = 0;
    }
  }
  return pngFromRgba(image.width, image.height, decodePdfJsImage(image, imageKind));
}

async function pngFromRgba(width: number, height: number, rgba: Uint8ClampedArray): Promise<Blob> {
  if (typeof document === 'undefined') throw new Error('PNG extraction requires a browser canvas.');
  const canvas = document.createElement('canvas'); canvas.width = width; canvas.height = height;
  const context = canvas.getContext('2d');
  if (!context) { canvas.width = 0; canvas.height = 0; throw new Error('Canvas is not available for PNG extraction.'); }
  context.putImageData(new ImageData(rgba, width, height), 0, 0);
  const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, 'image/png'));
  canvas.width = 0; canvas.height = 0;
  if (!blob) throw new Error('The extracted pixels could not be encoded as PNG.');
  return blob;
}

async function extractPdfImages(file: File, values: Record<string, string>, progress?: (value: number) => void): Promise<{ files: OutputFile[]; summary: string; detail: string }> {
  const pdf = await loadPdfJs(file);
  const outputs: OutputFile[] = []; const warnings: string[] = []; const seen = new Set<string>(); let repeated = 0; let totalBytes = 0; let stopped = false; let scanned = 0;
  try {
    const pages = getPagesFromSpec(values.pages || 'all', pdf.numPages);
    const pdfjs = await pdfJs();
    for (let pageIndex = 0; pageIndex < pages.length && !stopped; pageIndex += 1) {
      const pageNo = pages[pageIndex] + 1; const page = await pdf.getPage(pageNo);
      scanned += 1;
      try {
        const operatorList = await page.getOperatorList();
        for (let i = 0; i < operatorList.fnArray.length && !stopped; i += 1) {
          const fn = operatorList.fnArray[i]; const args = operatorList.argsArray[i] ?? [];
          const isImage = fn === pdfjs.OPS.paintImageXObject || fn === pdfjs.OPS.paintImageXObjectRepeat;
          if (fn === pdfjs.OPS.paintImageMaskXObject || fn === pdfjs.OPS.paintImageMaskXObjectRepeat || fn === pdfjs.OPS.paintImageMaskXObjectGroup || fn === pdfjs.OPS.paintSolidColorImageMask) { warnings.push(`page ${pageNo}: image mask operator skipped (masks are not standalone RGB/RGBA images)`); continue; }
          if (fn === pdfjs.OPS.paintInlineImageXObject || fn === pdfjs.OPS.paintInlineImageXObjectGroup) { warnings.push(`page ${pageNo}: inline image operator skipped (only resolved embedded image objects are supported)`); continue; }
          if (fn === pdfjs.OPS.beginGroup || fn === pdfjs.OPS.endGroup) { warnings.push(`page ${pageNo}: transparency/group operator skipped (groups are not standalone images)`); continue; }
          if (!isImage) continue;
          const id = String(args[0] ?? ''); if (!id) { warnings.push(`page ${pageNo}: image operator had no object id`); continue; }
          const scope = id.startsWith('g_') ? `common:${id}` : `page:${pageNo}:${id}`;
          if (seen.has(scope)) { repeated += 1; continue; }
          seen.add(scope);
          if (outputs.length >= MAX_EXTRACTED_IMAGES) { warnings.push(`Extraction stopped at ${MAX_EXTRACTED_IMAGES} images.`); stopped = true; continue; }
          try {
            const objects = id.startsWith('g_') ? pdf.commonObjs : page.objs;
            const image = await resolvePdfObject(objects, id);
            const blob = await pngFromPdfJsImage(image, pdfjs.ImageKind);
            if (totalBytes + blob.size > MAX_EXTRACTED_OUTPUT_BYTES) throw new Error(`output exceeds the ${MAX_EXTRACTED_OUTPUT_BYTES / 1024 / 1024} MiB safety limit`);
            totalBytes += blob.size;
            outputs.push({ name: `${fileStem(file)}-image-page-${String(pageNo).padStart(3, '0')}-${String(outputs.length + 1).padStart(3, '0')}.png`, blob, type: 'image/png' });
          } catch (cause) {
            warnings.push(`page ${pageNo}, image ${outputs.length + 1}: ${cause instanceof Error ? cause.message : 'could not be decoded'}`);
            if (isExtractionLimitError(cause)) stopped = true;
          }
        }
      } catch (cause) { warnings.push(`page ${pageNo}: ${cause instanceof Error ? cause.message : 'could not be scanned'}`); }
      page.cleanup?.();
      progress?.(Math.round(((pageIndex + 1) / pages.length) * 100));
    }
  } finally { await closePdfJsDocument(pdf); }
  if (!outputs.length) throw new Error(`No supported embedded images were extracted. ${warnings.slice(0, 3).join(' ')}`.trim());
  const detail = [`Decoded PDF.js image objects as PNG; original embedded bytes and compression are not preserved.`, `Scanned ${scanned} page${scanned === 1 ? '' : 's'}; extracted ${outputs.length} image${outputs.length === 1 ? '' : 's'}.`, repeated ? `${repeated} repeated image reference${repeated === 1 ? '' : 's'} omitted after the first occurrence.` : '', warnings.length ? `Limitations or partial errors:
${warnings.slice(0, 50).join('\n')}${warnings.length > 50 ? '\n… more warnings omitted' : ''}` : ''].filter(Boolean).join('\n');
  return { files: outputs, summary: `${outputs.length} embedded PDF image${outputs.length === 1 ? '' : 's'} extracted as PNG.`, detail };
}

async function renderPage(page: any, scale: number, format: 'png' | 'jpeg' | 'webp', quality = 0.82, filter = ''): Promise<Blob> {
  const viewport = page.getViewport({ scale });
  const canvas = document.createElement('canvas');
  canvas.width = Math.ceil(viewport.width);
  canvas.height = Math.ceil(viewport.height);
  const context = canvas.getContext('2d', { alpha: false });
  if (!context) throw new Error('Canvas is not available in this browser.');
  const mime = format === 'png' ? 'image/png' : format === 'webp' ? 'image/webp' : 'image/jpeg';
  try {
    context.fillStyle = '#ffffff';
    context.fillRect(0, 0, canvas.width, canvas.height);
    if (filter) context.filter = filter;
    await page.render({ canvasContext: context, viewport, canvas }).promise;
    const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, mime, quality));
    if (!blob) throw new Error('The PDF page could not be rendered.');
    if (blob.type !== mime) throw new Error(`${mime} export is not supported by this browser.`);
    return blob;
  } finally {
    canvas.width = 0;
    canvas.height = 0;
  }
}

export const PDF_LONG_IMAGE_LIMITS = { maxInputBytes: 64 * 1024 * 1024, maxPages: 30, maxWidth: 2400, maxHeight: 32767, maxPixels: 30_000_000, maxOutputBytes: 32 * 1024 * 1024 } as const;
export type PdfLongImagePage = { width: number; height: number };
export type PdfLongImagePlan = { width: number; height: number; pages: Array<{ y: number; width: number; height: number; scale: number }>; pixels: number };

export function planPdfLongImage(pageSizes: PdfLongImagePage[], width: number): PdfLongImagePlan {
  if (!Array.isArray(pageSizes) || pageSizes.length < 1 || pageSizes.length > PDF_LONG_IMAGE_LIMITS.maxPages) throw new Error(`Long-image export supports 1 to ${PDF_LONG_IMAGE_LIMITS.maxPages} PDF pages.`);
  if (!Number.isSafeInteger(width) || width < 320 || width > PDF_LONG_IMAGE_LIMITS.maxWidth) throw new Error(`Image width must be 320 to ${PDF_LONG_IMAGE_LIMITS.maxWidth} pixels.`);
  const pages: PdfLongImagePlan['pages'] = [];
  let y = 0;
  for (const size of pageSizes) {
    if (![size.width, size.height].every((value) => Number.isFinite(value) && value > 0)) throw new Error('PDF page dimensions must be positive and finite.');
    const scale = width / size.width;
    const height = Math.ceil(size.height * scale);
    pages.push({ y, width, height, scale });
    y += height;
  }
  const pixels = width * y;
  if (y > PDF_LONG_IMAGE_LIMITS.maxHeight || pixels > PDF_LONG_IMAGE_LIMITS.maxPixels) throw new Error('Combined long image exceeds the 32,767 px height or 30-megapixel limit. Reduce the width or page count.');
  return { width, height: y, pages, pixels };
}

export async function renderPdfLongImage(file: File, width: number, progress?: (value: number) => void): Promise<Blob> {
  if (file.size < 1 || file.size > PDF_LONG_IMAGE_LIMITS.maxInputBytes) throw new Error('PDF input must be non-empty and at most 64 MiB.');
  const pdf = await loadPdfJs(file);
  let outputCanvas: HTMLCanvasElement | undefined;
  try {
    const dimensions: PdfLongImagePage[] = [];
    for (let index = 1; index <= pdf.numPages; index += 1) {
      if (pdf.numPages > PDF_LONG_IMAGE_LIMITS.maxPages) throw new Error(`Long-image export supports at most ${PDF_LONG_IMAGE_LIMITS.maxPages} pages.`);
      const page = await pdf.getPage(index);
      const viewport = page.getViewport({ scale: 1 });
      dimensions.push({ width: viewport.width, height: viewport.height });
      page.cleanup?.();
    }
    const plan = planPdfLongImage(dimensions, width);
    outputCanvas = document.createElement('canvas');
    outputCanvas.width = plan.width; outputCanvas.height = plan.height;
    const outputContext = outputCanvas.getContext('2d', { alpha: false });
    if (!outputContext) throw new Error('Canvas is not available in this browser.');
    outputContext.fillStyle = '#ffffff'; outputContext.fillRect(0, 0, plan.width, plan.height);
    for (let index = 0; index < plan.pages.length; index += 1) {
      const page = await pdf.getPage(index + 1);
      const item = plan.pages[index];
      const viewport = page.getViewport({ scale: item.scale });
      const pageCanvas = document.createElement('canvas');
      pageCanvas.width = item.width; pageCanvas.height = item.height;
      try {
        const pageContext = pageCanvas.getContext('2d', { alpha: false });
        if (!pageContext) throw new Error('Canvas is not available in this browser.');
        pageContext.fillStyle = '#ffffff'; pageContext.fillRect(0, 0, item.width, item.height);
        await page.render({ canvasContext: pageContext, viewport, canvas: pageCanvas }).promise;
        outputContext.drawImage(pageCanvas, 0, item.y, item.width, item.height);
      } finally { pageCanvas.width = 0; pageCanvas.height = 0; page.cleanup?.(); }
      progress?.(Math.round(((index + 1) / plan.pages.length) * 100));
    }
    const blob = await new Promise<Blob | null>((resolve) => outputCanvas!.toBlob(resolve, 'image/png'));
    if (!blob) throw new Error('The long PNG could not be created.');
    if (blob.size > PDF_LONG_IMAGE_LIMITS.maxOutputBytes) throw new Error('Long-image output is limited to 32 MiB. Choose a smaller width.');
    return blob;
  } finally {
    if (outputCanvas) { outputCanvas.width = 0; outputCanvas.height = 0; }
    await closePdfJsDocument(pdf);
  }
}

function outputFromPdfBytes(name: string, bytes: Uint8Array): OutputFile {
  return makeOutput(name, bytes, PDF_MIME);
}

function onePdfOutput(file: File, bytes: Uint8Array, suffix: string): OutputFile {
  return outputFromPdfBytes(`${fileStem(file)}-${suffix}.pdf`, bytes);
}

async function runPageSelectionTool(tool: SecondTool, file: File): Promise<{ files: OutputFile[]; summary: string; detail: string }> {
  const input = await file.arrayBuffer();
  const operation = tool.op === 'pdfReverse' ? reversePdfPages : tool.op === 'pdfExtractOdd' ? extractOddPdfPages : extractEvenPdfPages;
  const bytes = await operation(input);
  const suffix = tool.op === 'pdfReverse' ? 'reversed' : tool.op === 'pdfExtractOdd' ? 'odd-pages' : 'even-pages';
  const action = tool.op === 'pdfReverse' ? 'reversed' : tool.op === 'pdfExtractOdd' ? 'odd document pages extracted' : 'even document pages extracted';
  return {
    files: [onePdfOutput(file, bytes, suffix)],
    summary: `PDF ${action} into a new PDF.`,
    detail: 'Page numbers refer to document order, not printed page labels. Input is limited to 64 MiB and 10,000 pages. The new PDF may not preserve document-level features. / أرقام الصفحات تعني ترتيب صفحات المستند، لا الرقم المطبوع. الحد الأقصى للإدخال 64 ميبيبايت و10,000 صفحة. قد لا يحافظ PDF الجديد على الميزات على مستوى المستند.',
  };
}

async function runPdfInterleaveTool(files: File[], values: Record<string, string>): Promise<{ files: OutputFile[]; summary: string; detail: string }> {
  if (files.length !== 2) throw new Error('Choose exactly one front-side PDF and one back-side PDF / اختر ملف PDF واحدًا للوجه الأمامي وآخر للوجه الخلفي');
  const [front, back] = files;
  if ([front, back].some((file) => file.size > PDF_INTERLEAVE_LIMITS.maxInputBytesPerFile)) throw new Error('Each PDF must be at most 64 MiB / يجب ألا يتجاوز حجم كل ملف PDF مقدار 64 ميبيبايت');
  const order = values.backOrder || 'forward';
  if (order !== 'forward' && order !== 'reverse') throw new Error('Select a valid back-page order / اختر ترتيبًا صالحًا للصفحات الخلفية');
  const bytes = await interleavePdfPages(await front.arrayBuffer(), await back.arrayBuffer(), order);
  return {
    files: [onePdfOutput(front, bytes, 'interleaved')],
    summary: 'Front and back scan pages were interleaved into one PDF.',
    detail: `Front scan: ${front.name}\nBack scan: ${back.name}\nBack-page order: ${order === 'reverse' ? 'reversed before interleaving' : 'used as supplied'}\nLimits: ${PDF_INTERLEAVE_LIMITS.maxInputBytesPerFile / 1024 / 1024} MiB per input; ${PDF_INTERLEAVE_LIMITS.maxTotalPages.toLocaleString()} combined pages; ${PDF_INTERLEAVE_LIMITS.maxOutputBytes / 1024 / 1024} MiB output. An extra final front page is allowed. Document-level features may not be preserved. / حدود الموارد: ${PDF_INTERLEAVE_LIMITS.maxInputBytesPerFile / 1024 / 1024} ميبيبايت لكل ملف، و${PDF_INTERLEAVE_LIMITS.maxTotalPages} صفحة إجمالًا، و${PDF_INTERLEAVE_LIMITS.maxOutputBytes / 1024 / 1024} ميبيبايت للناتج. يُسمح بصفحة أمامية أخيرة زائدة، وقد لا تُحفظ الميزات على مستوى المستند.`,
  };
}

async function runPdfAttachmentTool(file: File): Promise<{ files: OutputFile[]; summary: string; detail: string }> {
  const limits = DEFAULT_PDF_ATTACHMENT_LIMITS;
  if (file.size === 0 || file.size > limits.maxInputBytes) {
    throw new Error(`PDF input must be non-empty and at most ${limits.maxInputBytes / 1024 / 1024} MiB. / يجب ألا يكون ملف PDF فارغًا وألا يتجاوز ${limits.maxInputBytes / 1024 / 1024} ميبيبايت.`);
  }
  try {
    const result = await extractPdfAttachments(await file.arrayBuffer());
    const files = result.attachments.map((attachment) => makeOutput(attachment.name, attachment.bytes, 'application/octet-stream'));
    const totalBytes = result.attachments.reduce((sum, attachment) => sum + attachment.bytes.byteLength, 0);
    return {
      files,
      summary: `${files.length} attachment${files.length === 1 ? '' : 's'} extracted (${(totalBytes / 1024 / 1024).toFixed(2)} MiB). / تم استخراج ${files.length} مرفقًا (${(totalBytes / 1024 / 1024).toFixed(2)} ميبيبايت).`,
      detail: `Source: ${file.name}\nExtracted from the PDF EmbeddedFiles name tree. File-attachment annotations are not supported.\nLimits: ${limits.maxInputBytes / 1024 / 1024} MiB PDF input; ${limits.maxAttachments} attachments; ${limits.maxAttachmentBytes / 1024 / 1024} MiB each; ${limits.maxTotalBytes / 1024 / 1024} MiB total.\nPDF parsing may use additional memory or CPU beyond the attachment-output limits. Extracted attachments are not scanned; do not open unexpected files.\nالمصدر: ${file.name}\nاستُخرجت الملفات من شجرة EmbeddedFiles في PDF؛ لا تُدعم مرفقات التعليقات.\nالحدود: ${limits.maxInputBytes / 1024 / 1024} ميبيبايت لملف PDF؛ و${limits.maxAttachments} مرفقًا؛ و${limits.maxAttachmentBytes / 1024 / 1024} ميبيبايت لكل مرفق؛ و${limits.maxTotalBytes / 1024 / 1024} ميبيبايت إجمالًا.\nقد يستهلك تحليل PDF ذاكرة أو معالجة إضافية تتجاوز حدود ملفات المرفقات. لا تُفحص الملفات المستخرجة بحثًا عن محتوى ضار؛ لا تفتح ملفات غير متوقعة.`,
    };
  } catch (cause) {
    if (cause instanceof PdfAttachmentError) {
      const messages: Record<string, string> = {
        'input-too-large': 'PDF input is empty or exceeds the 32 MiB limit. / ملف PDF فارغ أو يتجاوز حد 32 ميبيبايت.',
        'invalid-pdf': 'This PDF is invalid, damaged, or unsupported. / ملف PDF تالف أو غير صالح أو غير مدعوم.',
        'encrypted-pdf': 'Encrypted PDFs are not supported. / لا تُدعم ملفات PDF المشفّرة.',
        empty: 'No supported embedded attachments were found. / لم يُعثر على مرفقات مضمّنة مدعومة.',
        'unsupported-decompression': 'This browser cannot decompress the embedded file. / لا يستطيع هذا المتصفح فك ضغط الملف المضمّن.',
        'unsupported-filter': 'The embedded file uses an unsupported compression filter. / يستخدم الملف المضمّن مرشح ضغط غير مدعوم.',
        'unsupported-decode-parms': 'The embedded file uses unsupported decoding parameters. / يستخدم الملف المضمّن معلمات فك ترميز غير مدعومة.',
        'attachment-limit': 'The PDF contains more than 100 attachments. / يحتوي PDF على أكثر من 100 مرفق.',
        'attachment-too-large': 'An attachment exceeds the 10 MiB per-file limit. / يتجاوز أحد المرفقات حد 10 ميبيبايت للملف الواحد.',
        'total-too-large': 'Attachments exceed the 50 MiB combined limit. / تتجاوز المرفقات حد 50 ميبيبايت الإجمالي.',
        'tree-limit': 'The PDF attachment index exceeds the supported size or depth. / يتجاوز فهرس مرفقات PDF الحد المدعوم للحجم أو العمق.',
        'tree-cycle': 'The PDF attachment index contains a cycle. / يحتوي فهرس مرفقات PDF على حلقة غير صالحة.',
        'invalid-tree': 'The PDF attachment index is malformed. / فهرس مرفقات PDF غير صالح.',
        'invalid-filespec': 'A PDF attachment entry is malformed or unsupported. / أحد سجلات مرفقات PDF غير صالح أو غير مدعوم.',
        'invalid-filter': 'An embedded file has an invalid compression filter. / يحتوي الملف المضمّن على مرشح ضغط غير صالح.',
        'invalid-stream': 'An embedded file is damaged or could not be decompressed within the limit. / أحد الملفات المضمّنة تالف أو تعذر فك ضغطه ضمن الحدود.',
      };
      throw new Error(messages[cause.code] ?? 'PDF attachment extraction failed. / تعذر استخراج مرفقات PDF.');
    }
    throw cause;
  }
}

export async function runPdfTool(tool: SecondTool, files: File[], values: Record<string, string>, progress?: (value: number) => void): Promise<{ files: OutputFile[]; summary: string; detail?: string } | null> {
  const file = requireFile(files);
  const base = fileStem(file);
  const op = tool.op;

  if (op === 'pdfMerge') {
    if (files.length < 2 || files.length > PDF_MERGE_LIMITS.maxFiles) throw new Error(`Choose between 2 and ${PDF_MERGE_LIMITS.maxFiles} PDF files.`);
    const totalBytes = files.reduce((sum, input) => sum + input.size, 0);
    if (files.some((input) => input.size < 1 || input.size > PDF_MERGE_LIMITS.maxInputBytesPerFile || (input.type !== PDF_MIME && !input.name.toLowerCase().endsWith('.pdf')))) {
      throw new Error(`Choose non-empty PDF files up to ${PDF_MERGE_LIMITS.maxInputBytesPerFile / 1024 / 1024} MiB each.`);
    }
    if (totalBytes > PDF_MERGE_LIMITS.maxTotalInputBytes) throw new Error(`Combined PDFs are limited to ${PDF_MERGE_LIMITS.maxTotalInputBytes / 1024 / 1024} MiB.`);
    const merged = await PDFDocument.create();
    let pageCount = 0;
    for (let index = 0; index < files.length; index += 1) {
      const source = await loadPdf(files[index]);
      const pagesInFile = source.getPageCount();
      if (pagesInFile < 1) throw new Error(`${files[index].name} does not contain any pages.`);
      pageCount += pagesInFile;
      if (pageCount > PDF_MERGE_LIMITS.maxPages) throw new Error(`Merged documents are limited to ${PDF_MERGE_LIMITS.maxPages.toLocaleString()} pages.`);
      const pages = await merged.copyPages(source, source.getPageIndices());
      pages.forEach((page) => merged.addPage(page));
      progress?.(Math.round(((index + 1) / files.length) * 90));
    }
    const bytes = await merged.save();
    if (bytes.byteLength > PDF_MERGE_LIMITS.maxOutputBytes) throw new Error(`Merged PDF output is limited to ${PDF_MERGE_LIMITS.maxOutputBytes / 1024 / 1024} MiB.`);
    progress?.(100);
    return {
      files: [makeOutput('merged.pdf', bytes, PDF_MIME)],
      summary: `Merged ${files.length} PDFs in selected order (${pageCount} pages).`,
      detail: 'Pages are copied into a new local document. Encrypted or password-protected PDFs are rejected. Interactive forms, signatures, outlines, embedded attachments, and some document-level metadata may not be preserved.',
    };
  }

  if (op === 'pdfBooklet') {
    const paper = values.paper === 'letter' ? 'letter' : values.paper === 'a4' || !values.paper ? 'a4' : values.paper;
    const gap = Number(values.gap || 0);
    const bytes = await createPdfBooklet(await file.arrayBuffer(), { paper: paper as 'a4' | 'letter', gap });
    return { files: [onePdfOutput(file, bytes, 'booklet')], summary: `Booklet imposition created for ${paper === 'a4' ? 'A4' : 'Letter'} duplex printing.`, detail: `Pages are reordered into two-page spreads and padded to a multiple of four. Print double-sided and fold; the correct flip edge depends on your printer. Pages are embedded as visual content, so links, annotations, forms, bookmarks, and digital signatures are not preserved. Limits: ${PDF_BOOKLET_LIMITS.maxInputBytes / 1024 / 1024} MiB, ${PDF_BOOKLET_LIMITS.maxPages} pages, and ${PDF_BOOKLET_LIMITS.maxOutputBytes / 1024 / 1024} MiB output. / تُعاد مواضع الصفحات لتكوين ملازم من صفحتين وتُضاف صفحات فارغة حتى يصبح العدد من مضاعفات أربعة. اطبع على الوجهين واطوِ الورق؛ ويعتمد اتجاه القلب الصحيح على الطابعة. تُضمّن الصفحات كمحتوى مرئي، لذلك لا تُحفظ الروابط أو التعليقات أو النماذج أو العلامات المرجعية أو التوقيعات الرقمية.` };
  }
  if (op === 'pdfImagesToPdf') {
    const bytes = await createPdfFromImages(files, progress);
    return {
      files: [makeOutput(`${base}-images.pdf`, bytes, PDF_MIME)],
      summary: `${files.length} image${files.length === 1 ? '' : 's'} placed in a PDF, one image per page.`,
      detail: `Supports PNG and JPEG only. Transparency is placed on white. Limits: ${PDF_IMAGE_PDF_LIMITS.maxFiles} images, ${PDF_IMAGE_PDF_LIMITS.maxInputBytesPerFile / 1024 / 1024} MiB per image, ${PDF_IMAGE_PDF_LIMITS.maxTotalInputBytes / 1024 / 1024} MiB total, ${PDF_IMAGE_PDF_LIMITS.maxPixelsPerImage.toLocaleString()} pixels per image, and ${PDF_IMAGE_PDF_LIMITS.maxPixelsTotal.toLocaleString()} pixels total. JPEG image data is embedded as provided and may retain its metadata. / يدعم PNG وJPEG فقط. تُعرض الشفافية فوق خلفية بيضاء. الحدود: ${PDF_IMAGE_PDF_LIMITS.maxFiles} صورة، و${PDF_IMAGE_PDF_LIMITS.maxInputBytesPerFile / 1024 / 1024} ميبيبايت للصورة، و${PDF_IMAGE_PDF_LIMITS.maxTotalInputBytes / 1024 / 1024} ميبيبايت إجمالًا، و${PDF_IMAGE_PDF_LIMITS.maxPixelsPerImage.toLocaleString()} بكسل للصورة و${PDF_IMAGE_PDF_LIMITS.maxPixelsTotal.toLocaleString()} بكسل إجمالًا. تُضمّن بيانات JPEG كما هي وقد تحتفظ ببياناتها الوصفية.`,
    };
  }
  if (op === 'pdfImageWatermark') {
    if (files.length !== 2) throw new Error('Choose exactly one PDF and one PNG or JPEG image.');
    const pdfFile = files.find((input) => input.type === PDF_MIME || input.name.toLowerCase().endsWith('.pdf'));
    const imageFile = files.find((input) => input !== pdfFile);
    if (!pdfFile || !imageFile || pdfFile === imageFile) throw new Error('Choose exactly one PDF and one PNG or JPEG image.');
    if (pdfFile.size < 1 || pdfFile.size > PDF_IMAGE_WATERMARK_LIMITS.maxPdfBytes) throw new Error(`PDF input is limited to ${PDF_IMAGE_WATERMARK_LIMITS.maxPdfBytes / 1024 / 1024} MiB.`);
    if (imageFile.size < 1 || imageFile.size > PDF_IMAGE_WATERMARK_LIMITS.maxImageBytes) throw new Error(`Watermark image input is limited to ${PDF_IMAGE_WATERMARK_LIMITS.maxImageBytes / 1024 / 1024} MiB.`);
    const extension = imageFile.name.toLowerCase().split('.').pop() ?? '';
    const imageType = imageFile.type === 'image/png' || extension === 'png'
      ? 'image/png'
      : imageFile.type === 'image/jpeg' || imageFile.type === 'image/jpg' || ['jpg', 'jpeg'].includes(extension)
        ? 'image/jpeg'
        : null;
    if (!imageType) throw new Error('Choose a PNG or JPEG watermark image.');
    const imageBytes = new Uint8Array(await imageFile.arrayBuffer());
    const imageSize = getPdfImageDimensions(imageBytes, imageType);
    const opacityPct = Number(values.opacity ?? 30);
    if (!Number.isFinite(opacityPct) || opacityPct < 0 || opacityPct > 100) throw new Error('Opacity must be between 0% and 100%.');
    const widthPct = Number(values.widthPct ?? 25);
    const position = (values.position || 'center') as PdfImageWatermarkPosition;
    const doc = await loadPdf(pdfFile);
    const pages = doc.getPages();
    if (pages.length < 1 || pages.length > PDF_IMAGE_WATERMARK_LIMITS.maxPages) throw new Error(`PDFs are limited to ${PDF_IMAGE_WATERMARK_LIMITS.maxPages.toLocaleString()} pages for image watermarking.`);
    const embedded = imageType === 'image/png' ? await doc.embedPng(imageBytes) : await doc.embedJpg(imageBytes);
    for (let index = 0; index < pages.length; index += 1) {
      const page = pages[index];
      const placement = planPdfImageWatermark({ width: page.getWidth(), height: page.getHeight() }, imageSize, widthPct, position);
      page.drawImage(embedded, { ...placement, opacity: opacityPct / 100 });
      progress?.(Math.round(((index + 1) / pages.length) * 100));
    }
    const output = await doc.save();
    if (output.byteLength > PDF_IMAGE_WATERMARK_LIMITS.maxOutputBytes) throw new Error(`Watermarked PDF output is limited to ${PDF_IMAGE_WATERMARK_LIMITS.maxOutputBytes / 1024 / 1024} MiB.`);
    return {
      files: [onePdfOutput(pdfFile, output, 'image-watermarked')],
      summary: `Added the image watermark to ${pages.length} PDF page${pages.length === 1 ? '' : 's'}.`,
      detail: `PNG and JPEG only. Limits: ${PDF_IMAGE_WATERMARK_LIMITS.maxPdfBytes / 1024 / 1024} MiB PDF, ${PDF_IMAGE_WATERMARK_LIMITS.maxImageBytes / 1024 / 1024} MiB image, ${PDF_IMAGE_WATERMARK_LIMITS.maxPages.toLocaleString()} pages, and ${PDF_IMAGE_WATERMARK_LIMITS.maxImagePixels.toLocaleString()} image pixels. Editing can invalidate digital signatures and may affect advanced document features. / يدعم PNG وJPEG فقط. الحدود: ${PDF_IMAGE_WATERMARK_LIMITS.maxPdfBytes / 1024 / 1024} ميبيبايت لملف PDF، و${PDF_IMAGE_WATERMARK_LIMITS.maxImageBytes / 1024 / 1024} ميبيبايت للصورة، و${PDF_IMAGE_WATERMARK_LIMITS.maxPages.toLocaleString()} صفحة، و${PDF_IMAGE_WATERMARK_LIMITS.maxImagePixels.toLocaleString()} بكسل للصورة. قد يؤدي التعديل إلى إبطال التوقيعات الرقمية أو التأثير في بعض ميزات المستند المتقدمة.`,
    };
  }
  if (op === 'pdfToLongImage') {
    const width = Number(values.width || 1000);
    const blob = await renderPdfLongImage(file, width, progress);
    return { files: [makeOutput(`${base}-long-image.png`, blob, 'image/png')], summary: `PDF pages stitched into a ${width}px-wide PNG.`, detail: `This is a long raster image, not a searchable PDF. Limits: ${PDF_LONG_IMAGE_LIMITS.maxPages} pages, ${PDF_LONG_IMAGE_LIMITS.maxWidth}px width, ${PDF_LONG_IMAGE_LIMITS.maxHeight}px height, ${PDF_LONG_IMAGE_LIMITS.maxPixels.toLocaleString()} pixels total and ${PDF_LONG_IMAGE_LIMITS.maxOutputBytes / 1024 / 1024} MiB output. / هذه صورة نقطية طويلة وليست PDF قابلًا للبحث. الحدود: ${PDF_LONG_IMAGE_LIMITS.maxPages} صفحة، وعرض ${PDF_LONG_IMAGE_LIMITS.maxWidth} بكسل، وارتفاع ${PDF_LONG_IMAGE_LIMITS.maxHeight} بكسل، و${PDF_LONG_IMAGE_LIMITS.maxPixels.toLocaleString()} بكسل إجمالًا و${PDF_LONG_IMAGE_LIMITS.maxOutputBytes / 1024 / 1024} ميبيبايت للإخراج.` };
  }
  if (op === 'pdfExtractAttachments') return runPdfAttachmentTool(file);
  if (op === 'pdfInterleaveScans') return runPdfInterleaveTool(files, values);

  if (op === 'pdfRotate') {
    if (files.length !== 1 || file.size < 1 || file.size > PDF_ROTATE_LIMITS.maxInputBytes) throw new Error('Choose one non-empty PDF up to 64 MiB. / اختر ملف PDF واحدًا غير فارغ بحجم لا يتجاوز 64 ميبيبايت.');
    const angle = Number(values.rotation || '90');
    const bytes = await rotatePdfPages(await file.arrayBuffer(), values.pages || 'all', angle);
    progress?.(100);
    return {
      files: [onePdfOutput(file, bytes, 'rotated')],
      summary: `Selected PDF pages rotated ${angle}° clockwise.`,
      detail: 'Pages are rotated without rasterizing. Page numbers refer to document order. Editing may invalidate digital signatures and affect advanced document features. Limits: 64 MiB input/output and 10,000 pages. / تُدوّر الصفحات دون تحويلها إلى صور. الأرقام حسب ترتيب صفحات المستند. قد يُبطل التعديل التوقيعات الرقمية أو يؤثر في الميزات المتقدمة. الحدود: 64 ميبيبايت للإدخال والإخراج و10000 صفحة.',
    };
  }

  if (op === 'pdfNUp') {
    const pagesPerSheet = Number(values.pagesPerSheet || 2);
    if (pagesPerSheet !== 2 && pagesPerSheet !== 4) throw new Error('Pages per sheet must be 2 or 4.');
    const paper = values.paper === 'letter' ? 'letter' : values.paper === 'a4' || !values.paper ? 'a4' : values.paper;
    const orientation = values.orientation === 'portrait' || values.orientation === 'landscape' || values.orientation === 'auto' || !values.orientation ? (values.orientation || 'auto') : values.orientation;
    const gap = Number(values.gap || 0);
    const bytes = await createPdfNUp(await file.arrayBuffer(), { pagesPerSheet: pagesPerSheet as 2 | 4, paper: paper as 'a4' | 'letter', orientation: orientation as 'auto' | 'portrait' | 'landscape', gap });
    return {
      files: [onePdfOutput(file, bytes, 'n-up')],
      summary: `${pagesPerSheet} PDF pages arranged per ${paper === 'a4' ? 'A4' : 'Letter'} sheet.`,
      detail: `Pages are placed in source order, left-to-right then top-to-bottom, with proportional fit and a ${gap}-point gap. Encrypted PDFs are rejected. Pages are embedded as visual content; hyperlinks, annotations, interactive forms, and digital signatures are not preserved. Limits: 64 MiB input, 10,000 pages, and 64 MiB output. / تُرتّب الصفحات حسب ترتيب المصدر من اليسار إلى اليمين ثم من الأعلى إلى الأسفل، مع الحفاظ على التناسب وفاصل ${gap} نقطة. تُرفض ملفات PDF المشفرة. تُضمّن الصفحات كمحتوى مرئي، ولا تُحفظ الروابط أو التعليقات أو النماذج التفاعلية أو التوقيعات الرقمية. الحدود: 64 ميبيبايت للإدخال، و10000 صفحة، و64 ميبيبايت للناتج.`,
    };
  }

  if (op === 'pdfReverse' || op === 'pdfExtractOdd' || op === 'pdfExtractEven') return runPageSelectionTool(tool, file);

  if (op === 'pdfToText') {
    const text = await extractPdfText(file);
    return { files: [makeOutput(`${base}.txt`, new Blob([text], { type: 'text/plain;charset=utf-8' }), 'text/plain;charset=utf-8')], summary: 'Selectable text extracted from the PDF.' };
  }

  if (op === 'pdfTextSearch') {
    if (files.length !== 1) throw new Error('Choose exactly one PDF file.');
    if (!['yes', 'no', undefined].includes(values.caseSensitive)) throw new Error('Choose a valid case-sensitivity option.');
    const report = await searchPdfPageText(file, { phrase: values.phrase || '', pages: values.pages || 'all', caseSensitive: values.caseSensitive === 'yes' });
    const json = JSON.stringify(report, null, 2) + '\n';
    progress?.(100);
    return {
      files: [makeOutput(`${base}-text-search.json`, new Blob([json], { type: 'application/json;charset=utf-8' }), 'application/json;charset=utf-8')],
      summary: `Found ${report.totalMatches} literal match${report.totalMatches === 1 ? '' : 'es'} on ${report.pages.length} page${report.pages.length === 1 ? '' : 's'}.`,
      detail: 'Searches selectable text only, with page numbers and surrounding snippets; scanned image-only pages need OCR. PDF text extraction order and spacing may differ from the visual layout. Limits: 64 MiB input, 10,000 pages, 4 million extracted UTF-16 units, 10,000 matches, and 2 million snippet characters. Processing is local. / يبحث في النص القابل للتحديد فقط مع أرقام الصفحات ومقتطفات سياقية؛ تحتاج الصفحات المصوّرة إلى OCR. قد يختلف ترتيب النص المستخرج والمسافات عن التنسيق المرئي. الحدود: 64 ميبيبايت و10000 صفحة و4 ملايين وحدة UTF-16 مستخرجة و10000 تطابق ومليونَي حرف للمقتطفات. المعالجة محلية.',
    };
  }

  if (op === 'pdfToHtml') {
    const pages = await extractPdfHtmlPages(file, progress);
    const html = renderPdfPagesAsHtml(pages);
    return {
      files: [makeOutput(`${base}.html`, new Blob([html], { type: 'text/html;charset=utf-8' }), 'text/html;charset=utf-8')],
      summary: `Selectable text exported from ${pages.length} PDF page${pages.length === 1 ? '' : 's'} as HTML.`,
      detail: `Text is escaped and separated into page sections. Page layout and images are not reconstructed; scanned pages are not OCRed, and extracted reading order may vary. Limits: ${PDF_HTML_LIMITS.maxInputBytes / 1024 / 1024} MiB, ${PDF_HTML_LIMITS.maxPages.toLocaleString()} pages and ${PDF_HTML_LIMITS.maxTextUnits.toLocaleString()} UTF-16 units. / يُؤمّن النص ويُفصل حسب الصفحات. لا يُعاد بناء تخطيط الصفحة أو الصور، ولا تُقرأ الصفحات الممسوحة ضوئيًا عبر OCR، وقد يختلف ترتيب القراءة المستخرج. الحدود: 64 ميبيبايت و10000 صفحة و4000000 وحدة UTF-16.`,
    };
  }

  if (op === 'pdfToMarkdown') {
    const pages = await extractPdfHtmlPages(file, progress);
    const markdown = renderPdfPagesAsMarkdown(pages);
    return {
      files: [makeOutput(`${base}.md`, new Blob([markdown], { type: 'text/markdown;charset=utf-8' }), 'text/markdown;charset=utf-8')],
      summary: `Selectable text exported from ${pages.length} PDF page${pages.length === 1 ? '' : 's'} as Markdown.`,
      detail: `Each page is preserved as a fenced text block. Page layout and images are not reconstructed; scanned pages are not OCRed, and extracted reading order may vary. Limits: ${PDF_HTML_LIMITS.maxInputBytes / 1024 / 1024} MiB, ${PDF_HTML_LIMITS.maxPages.toLocaleString()} pages and ${PDF_HTML_LIMITS.maxTextUnits.toLocaleString()} UTF-16 units.`,
    };
  }

  if (op === 'pdfWordCounter') {
    const report = await extractPdfWordCount(file, progress);
    const lines = [
      `File: ${file.name}`,
      `Pages: ${report.pages.length}`,
      `Total words: ${report.totalWords}`,
      `Total characters: ${report.totalCharacters}`,
      `Estimated reading time: ${report.readingMinutes} minute${report.readingMinutes === 1 ? '' : 's'} (200 words/minute)`,
      '',
      'Per-page counts:',
      ...report.pages.map((page) => `Page ${page.page}: ${page.words} words, ${page.characters} characters`),
      '',
      'Note: Estimates use selectable text, with spaces inserted between extracted text items and whitespace normalized. Fragmentation and reading order can affect counts. Words are runs of Unicode letters and numbers with optional marks or internal apostrophes/hyphens, not language-specific segmentation (for example, Chinese). Characters are Unicode code points including normalized spaces and punctuation. Scanned/image-only pages are not OCRed. Limits: 64 MiB, 10,000 pages, 4,000,000 UTF-16 units. / ملاحظة: التقدير من النص القابل للتحديد مع إضافة مسافات بين عناصر النص وتوحيد المسافات؛ قد يؤثر التجزؤ وترتيب القراءة على العد. الكلمة سلسلة حروف أو أرقام Unicode، مع علامات تشكيل وفواصل عليا أو واصلات داخلية اختيارية؛ لا تُستخدم قواعد تقطيع خاصة باللغات مثل الصينية. الأحرف نقاط Unicode وتشمل المسافات الموحدة والترقيم. لا تُقرأ الصور والصفحات الممسوحة ضوئيًا. الحدود: 64 ميبيبايت، و10000 صفحة، و4000000 وحدة UTF-16.',
    ];
    return {
      files: [makeOutput(`${base}-word-count.txt`, new Blob([lines.join('\n')], { type: 'text/plain;charset=utf-8' }), 'text/plain;charset=utf-8')],
      summary: `${report.totalWords} words counted across ${report.pages.length} PDF page${report.pages.length === 1 ? '' : 's'}.`,
      detail: lines.join('\n'),
    };
  }

  if (op === 'pdfExtractImages') {
    return extractPdfImages(file, values, progress);
  }

  if (op === 'pdfRenderPng' || op === 'pdfRenderJpg' || op === 'pdfRenderWebp') {
    const pdf = await loadPdfJs(file);
    try {
      const pages = getPagesFromSpec(values.pages || 'all', pdf.numPages);
      const scale = Math.max(0.5, Math.min(3, Number(values.scale || '1.5')));
      const ext = op === 'pdfRenderPng' ? 'png' : op === 'pdfRenderWebp' ? 'webp' : 'jpg';
      const format = op === 'pdfRenderPng' ? 'png' : op === 'pdfRenderWebp' ? 'webp' : 'jpeg';
      const outputs: OutputFile[] = [];
      for (let i = 0; i < pages.length; i += 1) {
        const pageNo = pages[i] + 1;
        const page = await pdf.getPage(pageNo);
        try {
          const blob = await renderPage(page, scale, format, 0.88);
          outputs.push({ name: `${base}-page-${String(pageNo).padStart(3, '0')}.${ext}`, blob, type: blob.type });
        } finally { page.cleanup?.(); }
        progress?.(Math.round(((i + 1) / pages.length) * 100));
      }
      return { files: outputs, summary: `${outputs.length} PDF page image${outputs.length === 1 ? '' : 's'} rendered.` };
    } finally { await closePdfJsDocument(pdf); }
  }

  if (op === 'pdfSplit') {
    const source = await loadPdf(file);
    const groups = (values.groups || '').split(';').map((item) => item.trim()).filter(Boolean);
    if (!groups.length) throw new Error('Enter one or more page groups separated by semicolons, such as 1-3; 4-6.');
    const outputs: OutputFile[] = [];
    for (let i = 0; i < groups.length; i += 1) {
      const indexes = parsePageList(groups[i], source.getPageCount());
      const result = await PDFDocument.create();
      const pages = await result.copyPages(source, indexes);
      pages.forEach((page) => result.addPage(page));
      outputs.push(onePdfOutput(file, await result.save(), `part-${String(i + 1).padStart(2, '0')}`));
    }
    return { files: outputs, summary: `PDF split into ${outputs.length} files.` };
  }

  if (op === 'pdfExtract' || op === 'pdfDelete' || op === 'pdfReorder') {
    const source = await loadPdf(file);
    const count = source.getPageCount();
    const selected = parsePageList(values.pages || values.order || 'all', count);
    let indexes: number[];
    if (op === 'pdfExtract') indexes = selected;
    else if (op === 'pdfDelete') {
      const excluded = new Set(selected);
      indexes = Array.from({ length: count }, (_, i) => i).filter((i) => !excluded.has(i));
      if (!indexes.length) throw new Error('Deleting those pages would leave an empty PDF.');
    } else {
      if (selected.length !== count || new Set(selected).size !== count) throw new Error('List every page exactly once to set a complete new order.');
      indexes = selected;
    }
    const result = await PDFDocument.create();
    const pages = await result.copyPages(source, indexes);
    pages.forEach((page) => result.addPage(page));
    return { files: [onePdfOutput(file, await result.save(), op === 'pdfDelete' ? 'pages-removed' : op === 'pdfReorder' ? 'pages-reordered' : 'pages-extracted')], summary: `${indexes.length} page${indexes.length === 1 ? '' : 's'} saved in the new PDF.` };
  }

  if (op === 'pdfDuplicate') {
    const source = await loadPdf(file);
    const copies = Math.floor(Number(values.copies || 2));
    if (!Number.isInteger(copies) || copies < 2 || copies > 100) throw new Error('Choose between 2 and 100 copies of each page.');
    const result = await PDFDocument.create();
    const indexes = Array.from({ length: copies }, () => Array.from({ length: source.getPageCount() }, (_, i) => i)).flat();
    const pages = await result.copyPages(source, indexes);
    pages.forEach((page) => result.addPage(page));
    return { files: [onePdfOutput(file, await result.save(), 'duplicated')], summary: `Each page was repeated ${copies} times in the original order.` };
  }

  if (op === 'pdfPageNumbers' || op === 'pdfBates' || op === 'pdfWatermark' || op === 'pdfHeaderFooter') {
    const doc = await loadPdf(file);
    const font = await embeddedFont(doc);
    const pages = doc.getPages();
    if (op === 'pdfPageNumbers' || op === 'pdfBates') {
      const start = Math.max(1, Math.floor(Number(values.start || 1)));
      const size = Math.max(6, Math.min(36, Number(values.fontSize || 12)));
      const digits = Math.max(1, Math.min(20, Math.floor(Number(values.digits || 6))));
      const prefix = (values.prefix || '').slice(0, 80);
      const format = values.format || '{prefix}{number}';
      if (op === 'pdfBates' && !format.includes('{number}')) throw new Error('Format must contain {number}.');
      pages.forEach((page, i) => {
        const number = op === 'pdfBates' ? String(start + i).padStart(digits, '0') : String(start + i);
        const label = op === 'pdfBates' ? format.replaceAll('{prefix}', prefix).replaceAll('{number}', number) : number;
        const w = page.getWidth();
        const h = page.getHeight();
        const textWidth = font.widthOfTextAtSize(label, size);
        const margin = size + 14;
        const position = values.position || 'bottom-right';
        const x = position.endsWith('left') ? margin : position === 'center' ? (w - textWidth) / 2 : w - textWidth - margin;
        const y = position.startsWith('top') ? h - margin : margin - 4;
        page.drawText(label, { x, y, size, font, color: rgb(0.25, 0.25, 0.25) });
      });
    } else if (op === 'pdfWatermark') {
      const text = (values.watermark || 'DRAFT').slice(0, 120);
      if (!text.trim()) throw new Error('Enter watermark text.');
      const opacity = Math.max(0.05, Math.min(0.6, Number(values.opacity || 22) / 100));
      const size = Math.max(12, Math.min(100, Number(values.fontSize || 48)));
      pages.forEach((page) => page.drawText(text, {
        x: Math.max(16, page.getWidth() * 0.12), y: page.getHeight() * 0.48, size, font,
        color: rgb(0.38, 0.38, 0.38), opacity, rotate: degrees(-32),
      }));
    } else {
      const header = (values.header || '').slice(0, 160);
      const footer = (values.footer || '').slice(0, 160);
      if (!header && !footer && values.numberPages !== 'yes') throw new Error('Enter header text, footer text, or enable page numbering.');
      const size = 9;
      pages.forEach((page, i) => {
        if (header) page.drawText(header, { x: 32, y: page.getHeight() - 24, size, font, color: rgb(0.25, 0.25, 0.25) });
        let footerText = footer;
        if (values.numberPages === 'yes') footerText = `${footer}${footer ? '  •  ' : ''}${i + 1}`;
        if (footerText) page.drawText(footerText, { x: 32, y: 18, size, font, color: rgb(0.25, 0.25, 0.25) });
      });
    }
    return { files: [onePdfOutput(file, await doc.save(), op === 'pdfWatermark' ? 'watermarked' : op === 'pdfPageNumbers' ? 'numbered' : op === 'pdfBates' ? 'bates-numbered' : 'header-footer')], summary: 'Updated PDF saved with the selected text overlay.' };
  }

  if (op === 'pdfBlankPages') {
    const doc = await loadPdf(file);
    const pages = doc.getPages();
    const before = Math.floor(Number(values.beforePage || 1));
    const count = Math.floor(Number(values.count || 1));
    if (before < 1 || before > pages.length + 1 || count < 1 || count > 20) throw new Error(`Choose an insertion point from 1 to ${pages.length + 1} and 1–20 blank pages.`);
    const reference = pages[Math.min(before - 1, pages.length - 1)];
    const width = reference.getWidth();
    const height = reference.getHeight();
    for (let i = 0; i < count; i += 1) doc.insertPage(before - 1 + i, [width, height]);
    return { files: [onePdfOutput(file, await doc.save(), 'blank-pages-added')], summary: `Inserted ${count} blank page${count === 1 ? '' : 's'}.` };
  }

  if (op === 'pdfCrop') {
    const doc = await loadPdf(file);
    const margin = Math.max(0, Number(values.margin || 0));
    doc.getPages().forEach((page) => {
      const width = page.getWidth();
      const height = page.getHeight();
      if (margin * 2 >= width || margin * 2 >= height) throw new Error('The crop margin is too large for one or more pages.');
      page.setCropBox(margin, margin, width - margin * 2, height - margin * 2);
    });
    return { files: [onePdfOutput(file, await doc.save(), 'cropped')], summary: 'PDF page view boxes cropped.' };
  }

  if (op === 'pdfEditMetadata' || op === 'pdfCleanMetadata') {
    const doc = await loadPdf(file);
    if (op === 'pdfCleanMetadata') {
      doc.setTitle(''); doc.setAuthor(''); doc.setSubject(''); doc.setKeywords([]); doc.setCreator(''); doc.setProducer('');
    } else {
      doc.setTitle(values.title || ''); doc.setAuthor(values.author || ''); doc.setSubject(values.subject || '');
      doc.setKeywords((values.keywords || '').split(',').map((word) => word.trim()).filter(Boolean));
    }
    return { files: [onePdfOutput(file, await doc.save(), op === 'pdfCleanMetadata' ? 'metadata-removed' : 'metadata-edited')], summary: op === 'pdfCleanMetadata' ? 'Common PDF metadata fields cleared.' : 'PDF metadata saved.' };
  }

  if (op === 'pdfFillForm') {
    const doc = await loadPdf(file);
    let map: Record<string, unknown>;
    try { map = JSON.parse(values.values || '{}'); }
    catch { throw new Error('Enter a valid JSON object mapping field names to values.'); }
    if (!map || typeof map !== 'object' || Array.isArray(map)) throw new Error('Form values must be a JSON object.');
    const form = doc.getForm();
    const fieldByName = new Map(form.getFields().map((field) => [field.getName(), field]));
    const available = [...fieldByName.keys()];
    if (!available.length) throw new Error('No interactive fields were found in this PDF.');
    const unknown: string[] = [];
    for (const [name, value] of Object.entries(map)) {
      const field: any = fieldByName.get(name);
      if (!field) { unknown.push(name); continue; }
      if (field instanceof PDFTextField) field.setText(String(value ?? ''));
      else if (typeof field.select === 'function') field.select(String(value));
      else if (typeof field.check === 'function' && (value === true || value === 'true' || value === 'yes')) field.check();
      else if (typeof field.uncheck === 'function' && (value === false || value === 'false' || value === 'no')) field.uncheck();
      else throw new Error(`Field “${name}” is not a supported text, choice, or checkbox field.`);
    }
    const saved = await doc.save();
    return { files: [onePdfOutput(file, saved, 'filled')], summary: 'PDF form values saved.', detail: unknown.length ? `Unknown field names were ignored: ${unknown.join(', ')}. Available fields: ${available.join(', ')}` : `Fields available: ${available.join(', ')}` };
  }

  if (op === 'pdfFlattenForm') {
    const doc = await loadPdf(file);
    const form = doc.getForm();
    if (!form.getFields().length) throw new Error('No interactive form fields were found in this PDF.');
    form.flatten();
    return { files: [onePdfOutput(file, await doc.save(), 'flattened')], summary: 'Supported interactive fields flattened into page content.' };
  }

  if (op === 'pdfPageReport') {
    const doc = await loadPdf(file);
    const dimensions = reportPdfDocumentPageDimensions(doc).map((page, i) => {
      const formatUserBox = (box: typeof page.mediaBox) => `${box.x.toFixed(1)},${box.y.toFixed(1)} ${box.width.toFixed(1)} × ${box.height.toFixed(1)} user units`;
      const formatInches = (box: typeof page.physicalMediaBox | null) => box
        ? `${box.x.toFixed(3)},${box.y.toFixed(3)} ${box.width.toFixed(3)} × ${box.height.toFixed(3)} in`
        : 'none';
      const paper = (match: typeof page.mediaBoxStandardSize) => match ? `${match.name} (physical points; within ±${match.tolerancePoints} pt; ${match.matchedBy})` : 'no standard paper match';
      const paperAr = (match: typeof page.mediaBoxStandardSize) => match ? `${match.name} (مطابقة وفق النقاط الفيزيائية ضمن ±${match.tolerancePoints} نقطة)` : 'لا توجد مطابقة لورق قياسي';
      const intersection = page.cropBoxIntersection
        ? `${formatUserBox(page.cropBoxIntersection)}; physical: ${formatInches(page.physicalCropBoxIntersection)}`
        : 'none — CropBox and MediaBox do not intersect (zero displayable area)';
      const orientation = page.cropBoxIntersection
        ? page.displayOrientation
        : 'not applicable (no displayable intersection)';
      return [
        `${i + 1}. Orientation: ${orientation}; rotation: ${page.rotation}°`,
        `   UserUnit: ${page.userUnit} (1 user unit = ${(page.userUnit / 72).toFixed(6)} in)`,
        `   MediaBox: ${formatUserBox(page.mediaBox)}; physical: ${formatInches(page.physicalMediaBox)}; paper: ${paper(page.mediaBoxStandardSize)}`,
        `   CropBox: ${formatUserBox(page.cropBox)}; physical: ${formatInches(page.physicalCropBox)}; paper: ${paper(page.cropBoxStandardSize)}`,
        `   CropBox ∩ MediaBox: ${intersection}`,
        `   Displayed size after rotation: ${page.cropBoxIntersection ? `${page.displayedWidth.toFixed(1)} × ${page.displayedHeight.toFixed(1)} user units (${page.displayedWidthInches.toFixed(3)} × ${page.displayedHeightInches.toFixed(3)} in)` : 'not applicable (no intersection)'}`,
        `   Boxes differ: ${page.cropBoxDiffers ? 'yes' : 'no'}; ${page.areaExplanation}`,
        `   الاتجاه: ${page.cropBoxIntersection ? (page.displayOrientation === 'landscape' ? 'أفقي' : page.displayOrientation === 'portrait' ? 'عمودي' : 'مربع') : 'غير منطبق (لا يوجد تقاطع قابل للعرض)'}؛ الورق في MediaBox: ${paperAr(page.mediaBoxStandardSize)}؛ الورق في CropBox: ${paperAr(page.cropBoxStandardSize)}`,
      ].join('\n');
    });
    const report = [
      `File: ${file.name}`,
      `Pages: ${doc.getPageCount()}`,
      `Title: ${doc.getTitle() || '(not set)'}`,
      `Author: ${doc.getAuthor() || '(not set)'}`,
      `Subject: ${doc.getSubject() || '(not set)'}`,
      'Page boxes, orientation, and standard paper matches (MediaBox and CropBox may differ):',
      ...dimensions,
      'Note: Paper names are reported only when the measured box matches a listed standard within the configured tolerance. / ملاحظة: تُذكر أسماء الورق فقط عند مطابقة أبعاد المربع لمقاس قياسي مدرج ضمن السماحية المحددة.',
    ].join('\n');
    return { files: [makeOutput(`${base}-report.txt`, new Blob([report], { type: 'text/plain;charset=utf-8' }), 'text/plain;charset=utf-8')], summary: `${doc.getPageCount()} page${doc.getPageCount() === 1 ? '' : 's'} inspected with MediaBox, CropBox, orientation, and paper matching.`, detail: report };
  }

  if (op === 'pdfCompare') {
    const left = await extractPdfText(requireFile(files, 0));
    const right = await extractPdfText(requireFile(files, 1));
    const a = left.split(/\r?\n/); const b = right.split(/\r?\n/);
    const out: string[] = [];
    for (let i = 0; i < Math.max(a.length, b.length); i += 1) {
      if (a[i] === b[i]) out.push(`  ${a[i] ?? ''}`);
      else { if (a[i] !== undefined) out.push(`- ${a[i]}`); if (b[i] !== undefined) out.push(`+ ${b[i]}`); }
    }
    const diff = out.join('\n') || 'No text differences found.';
    return { files: [makeOutput('pdf-text-diff.txt', new Blob([diff], { type: 'text/plain;charset=utf-8' }), 'text/plain;charset=utf-8')], summary: 'Text-level comparison complete.', detail: diff };
  }

  if (op === 'pdfResave') {
    const doc = await loadPdf(file);
    const saved = await doc.save({ useObjectStreams: true, addDefaultPage: false });
    return { files: [onePdfOutput(file, saved, 'rebuilt')], summary: 'A rebuilt PDF copy is ready.' };
  }

  if (op === 'pdfRasterCompress') {
    const pdf = await loadPdfJs(file);
    const scale = Math.max(0.5, Math.min(1.4, Number(values.scale || 0.7)));
    const quality = Math.max(0.25, Math.min(0.95, Number(values.quality || 72) / 100));
    const out = await PDFDocument.create();
    const source = await loadPdf(file);
    for (let i = 0; i < pdf.numPages; i += 1) {
      const rendered = await renderPage(await pdf.getPage(i + 1), scale, 'jpeg', quality);
      const jpg = await out.embedJpg(await rendered.arrayBuffer());
      const original = source.getPages()[i];
      const page = out.addPage([original.getWidth(), original.getHeight()]);
      page.drawImage(jpg, { x: 0, y: 0, width: page.getWidth(), height: page.getHeight() });
      progress?.(Math.round(((i + 1) / pdf.numPages) * 100));
    }
    return { files: [onePdfOutput(file, await out.save(), 'raster-compressed')], summary: 'Image-based PDF created. Text selection, links, and form elements are not preserved.' };
  }

  if (op === 'pdfTargetSizeCompress') {
    if (file.size < 1 || file.size > PDF_TARGET_COMPRESS_LIMITS.maxInputBytes) throw new Error('PDF input must be non-empty and no larger than 64 MiB.');
    const targetMiB = Number(values.targetMiB || '5');
    const targetBytes = Math.round(targetMiB * 1024 * 1024);
    if (!Number.isFinite(targetMiB) || targetMiB < 0.1 || targetBytes < PDF_TARGET_COMPRESS_LIMITS.minTargetBytes || targetBytes > PDF_TARGET_COMPRESS_LIMITS.maxOutputBytes) throw new Error('Choose a target size from 0.1 to 64 MiB.');
    const pdf = await loadPdfJs(file);
    try {
      if (pdf.numPages < 1 || pdf.numPages > PDF_TARGET_COMPRESS_LIMITS.maxPages) throw new Error(`Target-size compression supports 1 to ${PDF_TARGET_COMPRESS_LIMITS.maxPages} pages.`);
      if (file.size <= targetBytes) {
        const original = await readBytes(file);
        progress?.(100);
        const detail = `The original PDF is already ${formatPdfMiB(file.size)}, at or below the ${formatPdfMiB(targetBytes)} target. It was copied unchanged; no rasterization or content loss was applied.`;
        return { files: [onePdfOutput(file, original, 'target-compressed')], summary: `The original PDF already meets the ${formatPdfMiB(targetBytes)} target; copied unchanged.`, detail };
      }
      let estimatedPixels = 0;
      for (let pageNo = 1; pageNo <= pdf.numPages; pageNo += 1) {
        const page = await pdf.getPage(pageNo);
        try {
          const viewport = page.getViewport({ scale: PDF_TARGET_COMPRESS_PRESETS[0].scale });
          const pixels = Math.ceil(viewport.width) * Math.ceil(viewport.height);
          if (!Number.isSafeInteger(pixels) || pixels < 1) throw new Error(`PDF page ${pageNo} has invalid dimensions.`);
          estimatedPixels += pixels;
          if (estimatedPixels > PDF_TARGET_COMPRESS_LIMITS.maxPixelsAtMaxScale) throw new Error(`The PDF exceeds ${PDF_TARGET_COMPRESS_LIMITS.maxPixelsAtMaxScale.toLocaleString()} rendered pixels at the highest quality setting.`);
        } finally { page.cleanup?.(); }
      }

      let bestAttempt: PdfTargetCompressionAttempt | undefined;
      let reachedTarget = false;
      let evaluatedSettings = 0;
      let completedPages = 0;
      const totalWork = pdf.numPages * PDF_TARGET_COMPRESS_PRESETS.length;
      for (const preset of PDF_TARGET_COMPRESS_PRESETS) {
        const out = await PDFDocument.create();
        for (let pageNo = 1; pageNo <= pdf.numPages; pageNo += 1) {
          const page = await pdf.getPage(pageNo);
          try {
            const rendered = await renderPage(page, preset.scale, 'jpeg', preset.quality);
            const image = await out.embedJpg(await rendered.arrayBuffer());
            const viewport = page.getViewport({ scale: 1 });
            const outputPage = out.addPage([viewport.width, viewport.height]);
            outputPage.drawImage(image, { x: 0, y: 0, width: outputPage.getWidth(), height: outputPage.getHeight() });
          } finally { page.cleanup?.(); }
          completedPages += 1;
          progress?.(Math.round((completedPages / totalWork) * 100));
        }
        const bytes = await out.save();
        evaluatedSettings += 1;
        if (bytes.byteLength < file.size && bytes.byteLength <= PDF_TARGET_COMPRESS_LIMITS.maxOutputBytes) {
          const currentAttempt = { ...preset, bytes };
          bestAttempt = choosePdfTargetCandidate(bestAttempt ? [bestAttempt, currentAttempt] : [currentAttempt], targetBytes).candidate;
          if (bytes.byteLength <= targetBytes) { reachedTarget = true; break; }
        }
      }
      if (!bestAttempt) throw new Error('None of the sampled outputs was smaller than the source PDF. Keep the original or try a different document.');
      const candidate = bestAttempt;
      const targetLabel = formatPdfMiB(targetBytes);
      const outputLabel = formatPdfMiB(candidate.bytes.byteLength);
      const result = reachedTarget ? `Target reached: ${outputLabel} (target ${targetLabel}).` : `Target not reached: smallest sampled result is ${outputLabel} (target ${targetLabel}).`;
      const detail = [
        result,
        `Used raster setting ${candidate.scale.toFixed(2)}× / JPEG ${Math.round(candidate.quality * 100)}%; ${evaluatedSettings} setting${evaluatedSettings === 1 ? '' : 's'} evaluated.`,
        'The PDF pages are images: selectable/searchable text, active links, annotations, form fields, bookmarks, metadata, and digital signatures are not preserved. Review the output before replacing the source.',
      ].join('\n');
      progress?.(100);
      return {
        files: [onePdfOutput(file, candidate.bytes, 'target-compressed')],
        summary: reachedTarget ? `Created an image-based PDF at ${outputLabel}; target ${targetLabel} reached.` : `Created the smallest sampled image-based PDF at ${outputLabel}; target ${targetLabel} was not reached.`,
        detail,
      };
    } finally { await closePdfJsDocument(pdf); }
  }

  return null;
}
