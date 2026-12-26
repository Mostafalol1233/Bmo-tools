import { PDFDocument } from 'pdf-lib';

export const PDF_INTERLEAVE_LIMITS = {
  maxInputBytesPerFile: 64 * 1024 * 1024,
  maxOutputBytes: 128 * 1024 * 1024,
  maxTotalPages: 10_000,
} as const;

export type BackPageOrder = 'forward' | 'reverse';
export type InterleaveLimits = { maxInputBytesPerFile: number; maxOutputBytes: number; maxTotalPages: number };

/**
 * Interleave fronts with backs in document order. One unmatched final front is
 * allowed for an odd-page document; other unequal counts are rejected rather
 * than silently dropping pages. Existing document-level features may be lost.
 */
export async function interleavePdfPages(
  frontInput: Uint8Array | ArrayBuffer,
  backInput: Uint8Array | ArrayBuffer,
  backOrder: BackPageOrder,
  options: Partial<InterleaveLimits> = {},
): Promise<Uint8Array> {
  const limits = { ...PDF_INTERLEAVE_LIMITS, ...options };
  for (const value of Object.values(limits)) {
    if (!Number.isSafeInteger(value) || value < 1) throw new Error('Invalid resource limits / حدود الموارد غير صالحة');
  }
  if (backOrder !== 'forward' && backOrder !== 'reverse') throw new Error('Select a valid back-page order / اختر ترتيبًا صالحًا للصفحات الخلفية');
  const bytes = (input: Uint8Array | ArrayBuffer) => {
    if (!(input instanceof Uint8Array) && !(input instanceof ArrayBuffer)) throw new Error('Both inputs must contain PDF bytes / يجب أن يكون المدخلان ملفي PDF');
    const data = input instanceof Uint8Array ? input : new Uint8Array(input);
    if (!data.byteLength) throw new Error('PDF input is empty / أحد ملفي PDF فارغ');
    if (data.byteLength > limits.maxInputBytesPerFile) throw new Error('A PDF exceeds the input size limit / يتجاوز أحد ملفي PDF حد الحجم');
    return data;
  };
  const frontBytes = bytes(frontInput);
  const backBytes = bytes(backInput);
  let front: PDFDocument;
  let back: PDFDocument;
  try {
    [front, back] = await Promise.all([
      PDFDocument.load(frontBytes, { updateMetadata: false, throwOnInvalidObject: true }),
      PDFDocument.load(backBytes, { updateMetadata: false, throwOnInvalidObject: true }),
    ]);
  } catch {
    throw new Error('A PDF could not be opened; it may be damaged or password-protected / تعذر فتح أحد الملفين؛ قد يكون تالفًا أو محميًا بكلمة مرور');
  }
  const frontCount = front.getPageCount();
  const backCount = back.getPageCount();
  if (!frontCount || !backCount) throw new Error('Each PDF must contain at least one page / يجب أن يحتوي كل ملف على صفحة واحدة على الأقل');
  if (frontCount + backCount > limits.maxTotalPages) throw new Error('The combined PDF page count exceeds the limit / يتجاوز مجموع الصفحات الحد المسموح');
  if (frontCount !== backCount && frontCount !== backCount + 1) throw new Error('Front pages must equal back pages or exceed them by exactly one / يجب أن يتساوى عدد الصفحات الأمامية والخلفية أو تزيد الأمامية بصفحة واحدة فقط');

  const output = await PDFDocument.create();
  const frontIndexes = Array.from({ length: frontCount }, (_, i) => i);
  const backIndexes = Array.from({ length: backCount }, (_, i) => backOrder === 'reverse' ? backCount - 1 - i : i);
  const copiedFront = await output.copyPages(front, frontIndexes);
  const copiedBack = await output.copyPages(back, backIndexes);
  for (let i = 0; i < frontCount; i++) {
    output.addPage(copiedFront[i]);
    if (i < backCount) output.addPage(copiedBack[i]);
  }
  const result = await output.save({ useObjectStreams: true, addDefaultPage: false });
  if (result.byteLength > limits.maxOutputBytes) throw new Error('Output PDF exceeds the size limit / يتجاوز ملف PDF الناتج حد الحجم');
  return result;
}
