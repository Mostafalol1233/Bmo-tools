import { fileStem, makeOutput, requireFile, type RunResult } from '../second-tools/common';

const MAX_FILE_BYTES = 100 * 1024 * 1024;
const PDF_EXTENSION = /\.pdf$/i;
const PDF_MIME = 'application/pdf';
const PROTECTED_SUFFIX = '-protected.pdf';
const UNLOCKED_SUFFIX = '-unlocked.pdf';

type PdfSecurityOperation = 'protect' | 'unlock';
type Progress = (value: number) => void;
type WorkerResponse =
  | { id: number; type: 'progress'; value: number }
  | { id: number; type: 'success'; bytes: Uint8Array }
  | { id: number; type: 'error'; message: string };

export type PdfSecurityValues = {
  userPassword?: string;
  ownerPassword?: string;
  password?: string;
  [key: string]: string | undefined;
};

let nextRequestId = 1;

function report(progress: Progress | undefined, value: number): void {
  progress?.(Math.max(0, Math.min(100, Math.round(value))));
}

function isPdf(file: File): boolean {
  return file.type === PDF_MIME || PDF_EXTENSION.test(file.name);
}

function password(values: PdfSecurityValues, key: 'userPassword' | 'ownerPassword' | 'password'): string {
  return String(values[key] ?? '');
}

function makeWorker(): Worker {
  return new Worker(new URL('./pdf-security.worker.ts', import.meta.url), { type: 'module' });
}

function runInWorker(
  operation: PdfSecurityOperation,
  bytes: Uint8Array,
  values: PdfSecurityValues,
  progress?: Progress,
): Promise<Uint8Array> {
  return new Promise((resolve, reject) => {
    const worker = makeWorker();
    const id = nextRequestId++;
    let settled = false;
    const finish = (callback: () => void) => {
      if (settled) return;
      settled = true;
      worker.onmessage = null;
      worker.onerror = null;
      worker.terminate();
      callback();
    };
    worker.onmessage = (event: MessageEvent<WorkerResponse>) => {
      const message = event.data;
      if (!message || message.id !== id) return;
      if (message.type === 'progress') {
        report(progress, message.value);
      } else if (message.type === 'success') {
        finish(() => resolve(message.bytes));
      } else {
        finish(() => reject(new Error(message.message)));
      }
    };
    worker.onerror = () => {
      finish(() => reject(new Error('The local PDF worker stopped unexpectedly. / توقّف عامل PDF المحلي بشكل غير متوقع.')));
    };
    const request = {
      id,
      operation,
      bytes,
      userPassword: password(values, operation === 'protect' ? 'userPassword' : 'password'),
      ownerPassword: password(values, 'ownerPassword'),
    };
    worker.postMessage(request, [bytes.buffer]);
  });
}

/**
 * Runs qpdf entirely in a dedicated browser Worker. PDF bytes and passwords
 * remain local; passwords are never used in filenames, summaries, or errors.
 */
export async function runPdfSecurityTool(
  operation: PdfSecurityOperation | string,
  file: File,
  values: PdfSecurityValues = {},
  progress?: Progress,
): Promise<RunResult> {
  if (operation !== 'protect' && operation !== 'unlock') {
    throw new Error('Unsupported PDF security operation. / عملية حماية PDF غير مدعومة.');
  }
  if (!file) throw new Error('Choose a PDF file first. / اختر ملف PDF أولاً.');
  if (!isPdf(file)) throw new Error('Choose a PDF file. / اختر ملف PDF.');
  if (file.size > MAX_FILE_BYTES) {
    throw new Error('PDF files are limited to 100 MB. / ملفات PDF محدودة بحجم 100 ميغابايت.');
  }

  const userPassword = password(values, operation === 'protect' ? 'userPassword' : 'password');
  const ownerPassword = password(values, 'ownerPassword');
  if (!userPassword) {
    throw new Error(operation === 'protect'
      ? 'Enter a user password. / أدخل كلمة مرور المستخدم.'
      : 'Enter the PDF password. / أدخل كلمة مرور PDF.');
  }
  if (operation === 'protect' && !ownerPassword) {
    throw new Error('Enter an owner password. / أدخل كلمة مرور المالك.');
  }

  report(progress, 0);
  const input = new Uint8Array(await file.arrayBuffer());
  const outputBytes = await runInWorker(operation, input, values, progress);
  report(progress, 100);
  const suffix = operation === 'protect' ? PROTECTED_SUFFIX : UNLOCKED_SUFFIX;
  const name = `${fileStem(file).replace(PDF_EXTENSION, '')}${suffix}`;
  const warning = 'Rewriting a PDF may invalidate digital signatures; copy/print restrictions cannot prevent screenshots or other capture. / قد تؤدي إعادة كتابة PDF إلى إبطال التوقيعات الرقمية؛ ولا يمكن لقيود النسخ/الطباعة منع لقطات الشاشة أو وسائل الالتقاط الأخرى.';
  return {
    files: [makeOutput(name, new Blob([outputBytes], { type: PDF_MIME }), PDF_MIME)],
    summary: operation === 'protect'
      ? 'Protected PDF is ready for download. / ملف PDF المحمي جاهز للتنزيل.'
      : 'Unlocked PDF is ready for download. / ملف PDF المفتوح جاهز للتنزيل.',
    detail: warning,
  };
}

export type { PdfSecurityOperation };
