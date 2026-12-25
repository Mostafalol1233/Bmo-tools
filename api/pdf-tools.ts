import {
  PDFDocument,
  StandardFonts,
  degrees,
  rgb,
} from 'pdf-lib';

/** Maximum raw PDF input size. This module never reads from or writes to disk. */
export const MAX_PDF_BYTES = 256 * 1024;
const MAX_PDF_OUTPUT_BYTES = 1024 * 1024;
const MAX_PDF_PAGES = 200;
const MIME_PDF = 'application/pdf';

type Values = Record<string, unknown>;
type PdfFile = { name: string; mime_type: string; base64: string };
type PdfResult = { files: PdfFile[] } | Record<string, unknown>;

/** Ordinary input error suitable for an API ToolInputError-like mapping. */
export class PdfToolInputError extends Error {
  readonly name = 'PdfToolInputError';
}

function fail(message: string): never { throw new PdfToolInputError(message); }

function asValues(values: unknown): Values {
  if (!values || typeof values !== 'object' || Array.isArray(values)) fail('values must be an object.');
  return values as Values;
}

function stringValue(values: Values, key: string, required = false): string | undefined {
  const value = values[key];
  if (value === undefined || value === null || value === '') {
    if (required) fail(`${key} is required.`);
    return undefined;
  }
  if (typeof value !== 'string') fail(`${key} must be a string.`);
  return value;
}

function numberValue(values: Values, keys: string[], fallback?: number): number | undefined {
  for (const key of keys) {
    if (values[key] !== undefined) {
      const value = values[key];
      if (typeof value !== 'number' || !Number.isFinite(value)) fail(`${key} must be a finite number.`);
      return value;
    }
  }
  return fallback;
}

function integerValue(values: Values, keys: string[], fallback?: number): number | undefined {
  const value = numberValue(values, keys, fallback);
  if (value !== undefined && (!Number.isInteger(value) || value < 1)) fail(`${keys[0]} must be a positive integer.`);
  return value;
}

function boundedInteger(values: Values, keys: string[], fallback: number, maximum: number, label: string): number {
  const value = integerValue(values, keys, fallback)!;
  if (value > maximum) fail(`${label} must be no greater than ${maximum}.`);
  return value;
}

/** Decode strict standard base64 and enforce the raw 256 KiB limit. */
function decodeInput(values: Values): { bytes: Uint8Array; inputName: string } {
  const encoded = stringValue(values, 'file_base64', true)!;
  // Data URIs are intentionally not accepted: the API field is raw base64.
  if (encoded.length > Math.ceil(MAX_PDF_BYTES / 3) * 4) fail('PDF input must be 256 KiB (262144 bytes) or smaller.');
  if (!/^(?:[A-Za-z0-9+/]{4})*(?:[A-Za-z0-9+/]{2}==|[A-Za-z0-9+/]{3}=)?$/.test(encoded) || encoded.length % 4 !== 0) {
    fail('file_base64 must be valid standard base64.');
  }
  let bytes: Buffer;
  try { bytes = Buffer.from(encoded, 'base64'); } catch { fail('file_base64 must be valid standard base64.'); }
  if (!bytes.length) fail('file_base64 must not be empty.');
  if (bytes.length > MAX_PDF_BYTES) fail('PDF input must be 256 KiB (262144 bytes) or smaller.');
  if (bytes.subarray(0, 5).toString('ascii') !== '%PDF-') fail('Input is not a PDF.');
  const inputName = stringValue(values, 'file_name') ?? stringValue(values, 'filename') ?? 'document.pdf';
  return { bytes: new Uint8Array(bytes), inputName: inputName.replace(/[\\/]/g, '_') || 'document.pdf' };
}

async function loadPdf(bytes: Uint8Array): Promise<PDFDocument> {
  try {
    const pdf = await PDFDocument.load(bytes, { throwOnInvalidObject: true, updateMetadata: false });
    if (pdf.isEncrypted) fail('Encrypted PDFs are not supported.');
    if (pdf.getPageCount() < 1) fail('PDF must contain at least one page.');
    if (pdf.getPageCount() > MAX_PDF_PAGES) fail(`PDF must contain ${MAX_PDF_PAGES} pages or fewer.`);
    return pdf;
  } catch (error) {
    if (error instanceof PdfToolInputError) throw error;
    const message = error instanceof Error ? error.message : '';
    if (/encrypt|password|encrypted/i.test(message)) fail('Encrypted PDFs are not supported.');
    fail('PDF is corrupted or could not be read.');
  }
}

function baseName(name: string): string {
  const clean = name.replace(/\.pdf$/i, '');
  return clean || 'document';
}
function outputName(inputName: string, suffix: string): string {
  return `${baseName(inputName)}${suffix}.pdf`;
}
async function encodedPdf(pdf: PDFDocument): Promise<string> {
  const bytes = await pdf.save({ useObjectStreams: false });
  if (bytes.byteLength > MAX_PDF_OUTPUT_BYTES) fail('Generated PDF must be 1 MiB (1048576 bytes) or smaller.');
  return Buffer.from(bytes).toString('base64');
}
async function oneFile(pdf: PDFDocument, name: string): Promise<{ files: PdfFile[] }> {
  return { files: [{ name, mime_type: MIME_PDF, base64: await encodedPdf(pdf) }] };
}

function pageNumbers(values: Values, key = 'pages'): number[] {
  const raw = values[key];
  if (!Array.isArray(raw) || raw.length === 0) fail(`${key} must be a non-empty array of 1-based page numbers.`);
  if (!raw.every((n) => typeof n === 'number' && Number.isInteger(n) && n >= 1)) fail(`${key} must contain positive integer page numbers (1-based).`);
  return raw as number[];
}
function validatePages(pages: number[], count: number, allowDuplicates = false): number[] {
  if (pages.some((n) => n > count)) fail(`Page number must be between 1 and ${count}.`);
  if (!allowDuplicates && new Set(pages).size !== pages.length) fail('Page numbers must not contain duplicates.');
  return pages.map((n) => n - 1); // API page numbers are 1-based; pdf-lib indices are 0-based.
}
async function copyDocument(source: PDFDocument, indices: number[]): Promise<PDFDocument> {
  const target = await PDFDocument.create();
  const pages = await target.copyPages(source, indices);
  pages.forEach((page) => target.addPage(page));
  return target;
}

function report(pdf: PDFDocument, inputName: string): Record<string, unknown> {
  return {
    name: inputName,
    page_count: pdf.getPageCount(),
    pages: pdf.getPages().map((page, index) => ({
      page: index + 1, // API page numbers are 1-based.
      width: page.getWidth(),
      height: page.getHeight(),
      rotation: page.getRotation().angle,
    })),
  };
}

function metadata(pdf: PDFDocument): Record<string, unknown> {
  return {
    title: pdf.getTitle(), author: pdf.getAuthor(), subject: pdf.getSubject(),
    keywords: pdf.getKeywords(), creator: pdf.getCreator(), producer: pdf.getProducer(),
    creation_date: pdf.getCreationDate()?.toISOString(), modification_date: pdf.getModificationDate()?.toISOString(),
  };
}
function cleanMetadata(pdf: PDFDocument): void {
  // Remove the document Info dictionary and XMP metadata stream, if present.
  const info = pdf.context.trailerInfo.Info;
  if (info) pdf.context.delete(pdf.context.getObjectRef(info) ?? info as never);
  pdf.context.trailerInfo.Info = undefined;
  const metadataRef = pdf.catalog.get(pdf.context.obj('Metadata'));
  if (metadataRef) pdf.context.delete(pdf.context.getObjectRef(metadataRef) ?? metadataRef as never);
  pdf.catalog.delete(pdf.context.obj('Metadata'));
}
function parseColor(value: unknown): { r: number; g: number; b: number } {
  if (value === undefined) return { r: 0, g: 0, b: 0 };
  if (typeof value !== 'string' || !/^#[0-9a-f]{6}$/i.test(value)) fail('color must be a hexadecimal #RRGGBB string.');
  return { r: parseInt(value.slice(1, 3), 16) / 255, g: parseInt(value.slice(3, 5), 16) / 255, b: parseInt(value.slice(5, 7), 16) / 255 };
}

export async function runPdfTool(toolId: string, input: unknown): Promise<PdfResult> {
  const values = asValues(input);
  const { bytes, inputName } = decodeInput(values);
  const pdf = await loadPdf(bytes);
  const count = pdf.getPageCount();

  switch (toolId) {
    case 'pdf-page-report': return report(pdf, inputName);
    case 'pdf-split-pages': {
      const perFile = integerValue(values, ['pages_per_file', 'pagesPerFile', 'chunk_size']);
      if (!perFile) fail('pages_per_file must be a positive integer.');
      const files: PdfFile[] = [];
      for (let start = 0, part = 1; start < count; start += perFile, part++) {
        const out = await copyDocument(pdf, Array.from({ length: Math.min(perFile, count - start) }, (_, i) => start + i));
        files.push({ name: outputName(inputName, `-part-${part}`), mime_type: MIME_PDF, base64: await encodedPdf(out) });
      }
      return { files };
    }
    case 'pdf-extract-pages': {
      const indices = validatePages(pageNumbers(values), count);
      return oneFile(await copyDocument(pdf, indices), outputName(inputName, '-extracted'));
    }
    case 'pdf-delete-pages': {
      const remove = new Set(validatePages(pageNumbers(values), count));
      if (remove.size >= count) fail('At least one page must remain.');
      const keep = Array.from({ length: count }, (_, i) => i).filter((i) => !remove.has(i));
      return oneFile(await copyDocument(pdf, keep), outputName(inputName, '-deleted'));
    }
    case 'pdf-reorder-pages': {
      const indices = validatePages(pageNumbers(values), count);
      if (indices.length !== count || new Set(indices).size !== count) fail('pages must contain every page exactly once for reordering.');
      return oneFile(await copyDocument(pdf, indices), outputName(inputName, '-reordered'));
    }
    case 'pdf-duplicate-pages': {
      const copies = boundedInteger(values, ['copies', 'duplicate_count', 'number_of_copies'], 2, 100, 'copies');
      if (copies < 2) fail('copies must be at least 2.');
      const order = Array.from({ length: count }, (_, page) => page);
      const repeated = Array.from({ length: copies }, () => order).flat();
      return oneFile(await copyDocument(pdf, repeated), outputName(inputName, '-duplicated'));
    }
    case 'pdf-add-blank-pages': {
      const amount = integerValue(values, ['count', 'blank_pages', 'number_of_pages']);
      if (!amount || amount > 100) fail('count must be a positive integer no greater than 100.');
      const position = values.position ?? 'end';
      if (position !== 'start' && position !== 'end') fail('position must be start or end.');
      const out = await PDFDocument.create();
      const existing = await out.copyPages(pdf, Array.from({ length: count }, (_, i) => i));
      if (position === 'start') for (let i = 0; i < amount; i++) out.addPage();
      existing.forEach((page) => out.addPage(page));
      if (position === 'end') for (let i = 0; i < amount; i++) out.addPage();
      return oneFile(out, outputName(inputName, '-blank-pages'));
    }
    case 'pdf-edit-metadata': {
      const allowed = ['title', 'author', 'subject', 'creator', 'producer', 'language'];
      for (const key of allowed) if (values[key] !== undefined && typeof values[key] !== 'string') fail(`${key} must be a string.`);
      if (values.keywords !== undefined && (!Array.isArray(values.keywords) || !values.keywords.every((x) => typeof x === 'string'))) fail('keywords must be an array of strings.');
      if (values.title !== undefined) pdf.setTitle(values.title as string);
      if (values.author !== undefined) pdf.setAuthor(values.author as string);
      if (values.subject !== undefined) pdf.setSubject(values.subject as string);
      if (values.creator !== undefined) pdf.setCreator(values.creator as string);
      if (values.producer !== undefined) pdf.setProducer(values.producer as string);
      if (values.language !== undefined) pdf.setLanguage(values.language as string);
      if (values.keywords !== undefined) pdf.setKeywords(values.keywords as string[]);
      return oneFile(pdf, outputName(inputName, '-metadata'));
    }
    case 'pdf-clean-metadata': cleanMetadata(pdf); return oneFile(pdf, outputName(inputName, '-clean'));
    case 'pdf-resave': return oneFile(pdf, outputName(inputName, '-resaved'));
    case 'pdf-page-numbers': {
      const start = integerValue(values, ['start_at', 'start_page_number'], 1)!;
      const format = stringValue(values, 'format') ?? '{n}';
      if (!format.includes('{n}')) fail('format must contain {n}.');
      const size = numberValue(values, ['font_size', 'size'], 12)!;
      if (size <= 0 || size > 200) fail('font_size must be greater than 0 and no greater than 200.');
      const font = await pdf.embedFont(StandardFonts.Helvetica);
      pdf.getPages().forEach((page, index) => {
        const text = format.replaceAll('{n}', String(start + index));
        page.drawText(text, { x: numberValue(values, ['x'], 36), y: numberValue(values, ['y'], 24), size, font, color: rgb(0, 0, 0) });
      });
      return oneFile(pdf, outputName(inputName, '-numbered'));
    }
    case 'pdf-bates-numbering': {
      const prefix = stringValue(values, 'prefix') ?? '';
      if (prefix.length > 80) fail('prefix must be 80 characters or fewer.');
      const start = integerValue(values, ['start_at', 'start_number'], 1)!;
      const digits = boundedInteger(values, ['digits', 'minimum_digits'], 6, 20, 'digits');
      const format = stringValue(values, 'format') ?? '{prefix}{number}';
      if (!format.includes('{number}')) fail('format must contain {number}.');
      if (format.length > 200) fail('format must be 200 characters or fewer.');
      const size = numberValue(values, ['font_size', 'size'], 10)!;
      if (size <= 0 || size > 200) fail('font_size must be greater than 0 and no greater than 200.');
      const position = String(values.position ?? 'bottom-right');
      if (!['bottom-right', 'bottom-left', 'top-right', 'top-left', 'center'].includes(position)) fail('position is invalid.');
      const font = await pdf.embedFont(StandardFonts.Helvetica);
      pdf.getPages().forEach((page, index) => {
        const number = String(start + index).padStart(digits, '0');
        const text = format.replaceAll('{prefix}', prefix).replaceAll('{number}', number);
        const width = page.getWidth(); const height = page.getHeight();
        const textWidth = font.widthOfTextAtSize(text, size); const margin = size + 14;
        const x = position === 'center' ? (width - textWidth) / 2 : position.endsWith('left') ? margin : width - textWidth - margin;
        const y = position.startsWith('top') ? height - margin : margin - 4;
        page.drawText(text, { x, y, size, font, color: rgb(0.25, 0.25, 0.25) });
      });
      return oneFile(pdf, outputName(inputName, '-bates-numbered'));
    }
    case 'pdf-watermark': {
      const text = stringValue(values, 'text', true)!;
      if (text.length > 500) fail('text must be 500 characters or fewer.');
      const size = numberValue(values, ['font_size', 'size'], 36)!;
      const opacity = numberValue(values, ['opacity'], 0.35)!;
      const angle = numberValue(values, ['rotation', 'angle'], 45)!;
      if (size <= 0 || size > 300) fail('font_size must be greater than 0 and no greater than 300.');
      if (opacity < 0 || opacity > 1) fail('opacity must be between 0 and 1.');
      const color = parseColor(values.color);
      const font = await pdf.embedFont(StandardFonts.Helvetica);
      pdf.getPages().forEach((page) => {
        const width = page.getWidth(); const height = page.getHeight();
        page.drawText(text, { x: numberValue(values, ['x'], width / 4), y: numberValue(values, ['y'], height / 2), size, font, color: rgb(color.r, color.g, color.b), opacity, rotate: degrees(angle) });
      });
      return oneFile(pdf, outputName(inputName, '-watermarked'));
    }
    default: fail(`Unsupported PDF tool: ${toolId}.`);
  }
}
