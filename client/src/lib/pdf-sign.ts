import { PDFDocument, type PDFPage } from 'pdf-lib';

export const MAX_PDF_BYTES = 25 * 1024 * 1024;
export const MAX_PDF_PAGES = 200;
export const MAX_SIGNATURE_LENGTH = 120;
export const MIN_SIGNATURE_WIDTH_PERCENT = 10;
export const MAX_SIGNATURE_WIDTH_PERCENT = 40;
export const MAX_SIGNATURE_PNG_BYTES = 2 * 1024 * 1024;

export type SignaturePlacement = {
  pageIndex: number;
  xPercent: number;
  yPercent: number;
  widthPercent: number;
};

export type SignatureImage = {
  bytes: ArrayBuffer | Uint8Array;
  width: number;
  height: number;
};

export type PdfSignOptions = SignaturePlacement & {
  signature: string;
};

export function validateSignatureText(signature: string): string {
  const normalized = signature.trim();
  if (!normalized) throw new Error('اكتب التوقيع أولاً. / Enter a signature first.');
  if (normalized.length > MAX_SIGNATURE_LENGTH) {
    throw new Error(`التوقيع طويل جدًا (الحد ${MAX_SIGNATURE_LENGTH} حرفًا). / Signature is too long (maximum ${MAX_SIGNATURE_LENGTH} characters).`);
  }
  return normalized;
}

export function validatePdfBytes(bytes: ArrayBuffer | Uint8Array): void {
  const length = bytes.byteLength;
  if (length === 0) throw new Error('ملف PDF فارغ. / The PDF file is empty.');
  if (length > MAX_PDF_BYTES) {
    throw new Error('حجم PDF يتجاوز 25 MB. / The PDF exceeds the 25 MB limit.');
  }
}

export function validateSignatureImage(image: SignatureImage): void {
  if (image.bytes.byteLength === 0 || image.bytes.byteLength > MAX_SIGNATURE_PNG_BYTES) {
    throw new Error('صورة التوقيع غير صالحة أو كبيرة جدًا. / The signature image is invalid or too large.');
  }
  if (!Number.isInteger(image.width) || !Number.isInteger(image.height) || image.width < 1 || image.height < 1 || image.width > 4096 || image.height > 4096) {
    throw new Error('أبعاد صورة التوقيع غير صالحة. / The signature image dimensions are invalid.');
  }
}

export function normalizePlacement(placement: SignaturePlacement, pageCount: number): SignaturePlacement {
  if (!Number.isInteger(placement.pageIndex) || placement.pageIndex < 0 || placement.pageIndex >= pageCount) {
    throw new Error(`رقم الصفحة يجب أن يكون بين 1 و${pageCount}. / Page must be between 1 and ${pageCount}.`);
  }
  for (const value of [placement.xPercent, placement.yPercent, placement.widthPercent]) {
    if (!Number.isFinite(value)) throw new Error('موضع أو حجم التوقيع غير صالح. / Signature position or size is invalid.');
  }
  if (placement.xPercent < 0 || placement.xPercent > 100 || placement.yPercent < 0 || placement.yPercent > 100) {
    throw new Error('موضع التوقيع يجب أن يكون بين 0 و100%. / Signature position must be between 0 and 100%.');
  }
  if (placement.widthPercent < MIN_SIGNATURE_WIDTH_PERCENT || placement.widthPercent > MAX_SIGNATURE_WIDTH_PERCENT) {
    throw new Error(`حجم التوقيع يجب أن يكون بين ${MIN_SIGNATURE_WIDTH_PERCENT}% و${MAX_SIGNATURE_WIDTH_PERCENT}%. / Signature size must be between ${MIN_SIGNATURE_WIDTH_PERCENT}% and ${MAX_SIGNATURE_WIDTH_PERCENT}%.`);
  }
  return { ...placement };
}

export async function loadPdfForSigning(bytes: ArrayBuffer | Uint8Array): Promise<PDFDocument> {
  validatePdfBytes(bytes);
  try {
    const document = await PDFDocument.load(bytes, { updateMetadata: false });
    const pageCount = document.getPageCount();
    if (pageCount < 1) throw new Error('ملف PDF لا يحتوي صفحات. / The PDF has no pages.');
    if (pageCount > MAX_PDF_PAGES) throw new Error('PDF يحتوي صفحات كثيرة جدًا (الحد 200). / The PDF has too many pages (maximum 200).');
    return document;
  } catch (error) {
    if (error instanceof Error && (error.message.includes('25 MB') || error.message.includes('200') || error.message.includes('لا يحتوي') || error.message.includes('too many'))) throw error;
    throw new Error('تعذر فتح PDF؛ قد يكون تالفًا أو مشفّرًا بكلمة مرور. / This PDF is invalid or password-protected.');
  }
}

function pageSize(page: PDFPage) {
  const width = page.getWidth();
  const height = page.getHeight();
  if (!Number.isFinite(width) || !Number.isFinite(height) || width <= 0 || height <= 0) {
    throw new Error('أبعاد صفحة PDF غير صالحة. / The PDF page dimensions are invalid.');
  }
  return { width, height };
}

export async function applyVisualSignature(
  pdfBytes: ArrayBuffer | Uint8Array,
  signatureImage: SignatureImage,
  options: PdfSignOptions,
): Promise<Uint8Array> {
  validateSignatureText(options.signature);
  validateSignatureImage(signatureImage);
  const document = await loadPdfForSigning(pdfBytes);
  const placement = normalizePlacement(options, document.getPageCount());
  const image = await document.embedPng(signatureImage.bytes);
  const page = document.getPage(placement.pageIndex);
  const { width: pageWidth, height: pageHeight } = pageSize(page);
  const width = pageWidth * placement.widthPercent / 100;
  const height = width * signatureImage.height / signatureImage.width;
  const x = (pageWidth - width) * placement.xPercent / 100;
  const y = (pageHeight - height) * placement.yPercent / 100;
  page.drawImage(image, { x, y, width, height });
  return document.save();
}

export function fileBytesToBlob(bytes: Uint8Array, type = 'application/pdf'): Blob {
  return new Blob([new Uint8Array(bytes)], { type });
}
