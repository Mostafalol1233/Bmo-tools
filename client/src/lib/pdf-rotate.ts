import { degrees, PDFDocument } from 'pdf-lib';
import { parsePageList } from './second-tools/common';

export const PDF_ROTATE_LIMITS = {
  maxInputBytes: 64 * 1024 * 1024,
  maxPages: 10_000,
  maxOutputBytes: 64 * 1024 * 1024,
} as const;

export type PdfRotation = 0 | 90 | 180 | 270;

function isRotation(value: number): value is PdfRotation {
  return value === 0 || value === 90 || value === 180 || value === 270;
}

/**
 * Rotate selected PDF pages clockwise by a right angle.
 *
 * Page numbers are one-based document-order numbers. The operation changes the
 * page rotation entry rather than rasterizing page content, so selectable text,
 * links, annotations, and form fields remain in the PDF where pdf-lib can
 * preserve them. Digital signatures are invalidated by saving a new PDF.
 */
export async function rotatePdfPages(
  input: ArrayBuffer | Uint8Array,
  pageNumbers: readonly number[] | string | undefined,
  rotation: number,
): Promise<Uint8Array> {
  if (!(input instanceof ArrayBuffer || input instanceof Uint8Array) || input.byteLength < 1) {
    throw new Error('PDF input must be non-empty.');
  }
  if (input.byteLength > PDF_ROTATE_LIMITS.maxInputBytes) {
    throw new Error('PDF input is limited to 64 MiB.');
  }
  if (!Number.isInteger(rotation) || !isRotation(rotation) || rotation === 0) {
    throw new Error('Rotation must be 90, 180, or 270 degrees clockwise.');
  }

  let document: PDFDocument;
  try {
    document = await PDFDocument.load(input, { updateMetadata: false });
  } catch (cause) {
    if (cause instanceof Error && /encrypt|password|encrypted/i.test(cause.message)) {
      throw new Error('Encrypted PDFs are not supported.');
    }
    throw new Error('This PDF could not be opened. It may be damaged, password-protected, or unsupported.');
  }
  if ((document as PDFDocument & { isEncrypted?: boolean }).isEncrypted) {
    throw new Error('Encrypted PDFs are not supported.');
  }

  const pages = document.getPages();
  if (pages.length < 1) throw new Error('PDF must contain at least one page.');
  if (pages.length > PDF_ROTATE_LIMITS.maxPages) throw new Error('PDF is limited to 10,000 pages.');

  if (typeof pageNumbers === 'string' && pageNumbers.length > 100_000) throw new Error('Page selection is too long.');
  const selected = pageNumbers === undefined
    ? pages.map((_, index) => index + 1)
    : typeof pageNumbers === 'string'
      ? parsePageList(pageNumbers, pages.length).map((index) => index + 1)
      : [...pageNumbers];
  if (!selected.length) throw new Error('Choose at least one page.');
  const seen = new Set<number>();
  for (const pageNumber of selected) {
    if (!Number.isSafeInteger(pageNumber) || pageNumber < 1 || pageNumber > pages.length) {
      throw new Error(`Page numbers must be between 1 and ${pages.length}.`);
    }
    if (seen.has(pageNumber)) throw new Error('Page numbers must not contain duplicates.');
    seen.add(pageNumber);
  }

  for (const pageNumber of selected) {
    const page = pages[pageNumber - 1];
    const current = ((page.getRotation().angle % 360) + 360) % 360;
    page.setRotation(degrees((current + rotation) % 360));
  }

  const output = await document.save({ useObjectStreams: false });
  if (output.byteLength > PDF_ROTATE_LIMITS.maxOutputBytes) {
    throw new Error('Generated PDF is limited to 64 MiB.');
  }
  return output;
}
