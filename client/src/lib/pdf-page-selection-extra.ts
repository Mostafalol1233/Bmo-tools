import { PDFDocument } from 'pdf-lib';

/** Page numbers in this module are document page numbers (1-based), not printed-page labels. */
export const PDF_PAGE_SELECTION_LIMITS = {
  maxInputBytes: 64 * 1024 * 1024,
  maxOutputBytes: 128 * 1024 * 1024,
  maxPages: 10_000,
} as const;

export type PdfBytes = Uint8Array | ArrayBuffer;
export type PdfPageSelectionOptions = Partial<typeof PDF_PAGE_SELECTION_LIMITS>;

export class PdfPageSelectionError extends Error {
  readonly code: 'invalid-input' | 'input-too-large' | 'invalid-pdf' | 'too-many-pages' | 'output-too-large';

  constructor(message: string, code: PdfPageSelectionError['code']) {
    super(message);
    this.name = 'PdfPageSelectionError';
    this.code = code;
  }
}

function toBytes(input: PdfBytes, maxInputBytes: number): Uint8Array {
  if (!(input instanceof Uint8Array) && !(input instanceof ArrayBuffer)) {
    throw new PdfPageSelectionError('PDF input must be Uint8Array or ArrayBuffer bytes.', 'invalid-input');
  }
  const bytes = input instanceof Uint8Array ? input : new Uint8Array(input);
  if (!bytes.byteLength) throw new PdfPageSelectionError('PDF input is empty.', 'invalid-input');
  if (!Number.isSafeInteger(maxInputBytes) || maxInputBytes < 1) {
    throw new PdfPageSelectionError('maxInputBytes must be a positive safe integer.', 'invalid-input');
  }
  if (bytes.byteLength > maxInputBytes) {
    throw new PdfPageSelectionError(`PDF input exceeds the ${maxInputBytes} byte limit.`, 'input-too-large');
  }
  return bytes;
}

function limits(options: PdfPageSelectionOptions = {}) {
  const result = { ...PDF_PAGE_SELECTION_LIMITS, ...options };
  for (const key of ['maxInputBytes', 'maxOutputBytes', 'maxPages'] as const) {
    if (!Number.isSafeInteger(result[key]) || result[key] < 1) {
      throw new PdfPageSelectionError(`${key} must be a positive safe integer.`, 'invalid-input');
    }
  }
  return result;
}

async function loadSource(input: PdfBytes, options: PdfPageSelectionOptions): Promise<{ source: PDFDocument; limits: typeof PDF_PAGE_SELECTION_LIMITS }> {
  const configured = limits(options);
  const bytes = toBytes(input, configured.maxInputBytes);
  let source: PDFDocument;
  try {
    source = await PDFDocument.load(bytes, { updateMetadata: false, throwOnInvalidObject: true });
  } catch {
    throw new PdfPageSelectionError('PDF could not be opened; it may be damaged, password-protected, or unsupported.', 'invalid-pdf');
  }
  const pageCount = source.getPageCount();
  if (!pageCount) throw new PdfPageSelectionError('PDF contains no pages.', 'invalid-pdf');
  if (pageCount > configured.maxPages) {
    throw new PdfPageSelectionError(`PDF has ${pageCount} pages, exceeding the ${configured.maxPages} page limit.`, 'too-many-pages');
  }
  return { source, limits: configured };
}

async function copyPages(source: PDFDocument, indexes: number[], configured: typeof PDF_PAGE_SELECTION_LIMITS): Promise<Uint8Array> {
  if (!indexes.length) throw new PdfPageSelectionError('The page selection is empty.', 'invalid-input');
  if (indexes.some((index) => !Number.isInteger(index) || index < 0 || index >= source.getPageCount())) {
    throw new PdfPageSelectionError('Page selection contains an invalid document page number.', 'invalid-input');
  }
  const output = await PDFDocument.create();
  const pages = await output.copyPages(source, indexes);
  pages.forEach((page) => output.addPage(page));
  let bytes: Uint8Array;
  try {
    bytes = await output.save({ useObjectStreams: true, addDefaultPage: false });
  } catch {
    throw new PdfPageSelectionError('Selected PDF pages could not be saved.', 'invalid-pdf');
  }
  if (bytes.byteLength > configured.maxOutputBytes) {
    throw new PdfPageSelectionError(`PDF output exceeds the ${configured.maxOutputBytes} byte limit.`, 'output-too-large');
  }
  return bytes;
}

/** Reverse all pages while preserving each page's size, rotation, and content. */
export async function reversePdfPages(input: PdfBytes, options: PdfPageSelectionOptions = {}): Promise<Uint8Array> {
  const configured = limits(options);
  const bytes = toBytes(input, configured.maxInputBytes);
  const { source } = await loadSource(bytes, configured);
  return copyPages(source, Array.from({ length: source.getPageCount() }, (_, index) => source.getPageCount() - 1 - index), configured);
}

/** Extract odd document pages: 1, 3, 5, … (document numbering is 1-based). */
export async function extractOddPdfPages(input: PdfBytes, options: PdfPageSelectionOptions = {}): Promise<Uint8Array> {
  const configured = limits(options);
  const bytes = toBytes(input, configured.maxInputBytes);
  const { source } = await loadSource(bytes, configured);
  return copyPages(source, Array.from({ length: Math.ceil(source.getPageCount() / 2) }, (_, index) => index * 2), configured);
}

/** Extract even document pages: 2, 4, 6, … (document numbering is 1-based). */
export async function extractEvenPdfPages(input: PdfBytes, options: PdfPageSelectionOptions = {}): Promise<Uint8Array> {
  const configured = limits(options);
  const bytes = toBytes(input, configured.maxInputBytes);
  const { source } = await loadSource(bytes, configured);
  const indexes = Array.from({ length: Math.floor(source.getPageCount() / 2) }, (_, index) => index * 2 + 1);
  return copyPages(source, indexes, configured);
}

/** Generic reusable selector for zero-based internal indexes; public page helpers above use document numbering. */
export async function selectPdfPages(input: PdfBytes, pageIndexes: readonly number[], options: PdfPageSelectionOptions = {}): Promise<Uint8Array> {
  if (!Array.isArray(pageIndexes)) throw new PdfPageSelectionError('pageIndexes must be an array.', 'invalid-input');
  const configured = limits(options);
  const bytes = toBytes(input, configured.maxInputBytes);
  const { source } = await loadSource(bytes, configured);
  return copyPages(source, [...pageIndexes], configured);
}
