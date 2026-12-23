import { fileStem, makeOutput, requireFile, type RunResult } from '../second-tools/common';

const OCR_MIME = 'text/plain;charset=utf-8';
const MAX_FILE_BYTES = 50 * 1024 * 1024;
const MAX_PDF_PAGES = 20;
const MAX_RENDER_DIMENSION = 3_000;
const MAX_RENDER_PIXELS = 10_000_000;
const DEFAULT_LANGUAGE = 'ara+eng';
const LANGUAGES = new Set(['ara+eng', 'ara', 'eng']);
const PDF_EXT = /\.pdf$/i;
const IMAGE_EXT = /\.(?:jpe?g|png|webp|bmp|gif|tiff?)$/i;

let pdfWorkerUrl: string | undefined;

type OcrWorker = {
  recognize(image: unknown): Promise<{ data?: { text?: string } }>;
  terminate(): Promise<void>;
};

type TesseractModule = {
  createWorker: (language?: string, oem?: number, options?: Record<string, unknown>) => Promise<OcrWorker>;
};

function report(progress: ((n: number) => void) | undefined, value: number): void {
  progress?.(Math.max(0, Math.min(100, Math.round(value))));
}

function isPdf(file: File): boolean {
  return file.type === 'application/pdf' || PDF_EXT.test(file.name);
}

function isImage(file: File): boolean {
  return file.type.startsWith('image/') || IMAGE_EXT.test(file.name);
}

function selectedLanguage(values: Record<string, string>): string {
  const language = (values.language || DEFAULT_LANGUAGE).trim().toLowerCase();
  if (!LANGUAGES.has(language)) {
    throw new Error('OCR language must be ara+eng, ara, or eng. / يجب أن تكون لغة OCR هي ara+eng أو ara أو eng.');
  }
  return language;
}

async function loadPdfJs(): Promise<any> {
  try {
    const pdfjs: any = await import('pdfjs-dist/legacy/build/pdf.mjs');
    if (!pdfWorkerUrl) {
      const worker = await import('pdfjs-dist/legacy/build/pdf.worker.min.mjs?url');
      pdfWorkerUrl = worker.default;
      pdfjs.GlobalWorkerOptions.workerSrc = pdfWorkerUrl;
    }
    return pdfjs;
  } catch (error) {
    const detail = error instanceof Error ? `: ${error.message}` : '';
    throw new Error(`PDF rendering is unavailable in this browser${detail}. / تعذّر تفعيل عرض PDF في هذا المتصفح${detail}`);
  }
}

async function loadTesseract(): Promise<TesseractModule> {
  try {
    const module: any = await import('tesseract.js');
    if (typeof module.createWorker !== 'function') throw new Error('createWorker was not exported.');
    return module as TesseractModule;
  } catch (error) {
    const detail = error instanceof Error ? `: ${error.message}` : '';
    throw new Error(`OCR engine could not be loaded${detail}. The first run requires internet access to download the engine and language model files; document bytes remain in this browser and are not sent to a server. / تعذّر تحميل محرك OCR. يتطلب التشغيل الأول اتصالاً بالإنترنت لتنزيل المحرك وملفات اللغة؛ وتبقى بيانات المستند داخل المتصفح ولا تُرسل إلى خادم.`);
  }
}

function boundedScale(page: any, requestedScale = 1.5): number {
  const viewport = page.getViewport({ scale: requestedScale });
  const width = Math.max(1, Number(viewport.width));
  const height = Math.max(1, Number(viewport.height));
  const dimensionFactor = Math.min(1, MAX_RENDER_DIMENSION / Math.max(width, height));
  const pixelFactor = Math.min(1, Math.sqrt(MAX_RENDER_PIXELS / (width * height)));
  return requestedScale * Math.min(dimensionFactor, pixelFactor);
}

async function renderPdfPage(page: any): Promise<HTMLCanvasElement> {
  if (typeof document === 'undefined') throw new Error('PDF OCR requires a browser with canvas support. / يتطلب OCR لملف PDF متصفحاً يدعم canvas.');
  const scale = boundedScale(page);
  const viewport = page.getViewport({ scale });
  const canvas = document.createElement('canvas');
  canvas.width = Math.max(1, Math.ceil(viewport.width));
  canvas.height = Math.max(1, Math.ceil(viewport.height));
  const context = canvas.getContext('2d', { alpha: false });
  if (!context) throw new Error('This browser could not create a 2D canvas context. / تعذّر إنشاء سياق canvas ثنائي الأبعاد في هذا المتصفح.');
  context.fillStyle = '#ffffff';
  context.fillRect(0, 0, canvas.width, canvas.height);
  await page.render({ canvasContext: context, viewport, canvas }).promise;
  return canvas;
}

async function recognizeImage(file: File, worker: OcrWorker, progress?: (n: number) => void): Promise<string> {
  report(progress, 0);
  try {
    // Tesseract.js accepts Blob/File image input; avoid a needless canvas and pixel copy.
    const result = await worker.recognize(file);
    report(progress, 100);
    return String(result.data?.text || '').trim();
  } catch (error) {
    const detail = error instanceof Error ? `: ${error.message}` : '';
    throw new Error(`The image could not be recognized${detail}. / تعذّر التعرف على النص في الصورة${detail}`);
  }
}

async function recognizePdf(file: File, worker: OcrWorker, progress?: (n: number) => void): Promise<{ text: string; count: number; total: number }> {
  const pdfjs = await loadPdfJs();
  let pdf: any;
  try {
    pdf = await pdfjs.getDocument({ data: new Uint8Array(await file.arrayBuffer()) }).promise;
  } catch (error) {
    const detail = error instanceof Error ? `: ${error.message}` : '';
    throw new Error(`This PDF could not be opened${detail}. It may be damaged, password-protected, or unsupported. / تعذّر فتح ملف PDF؛ قد يكون تالفاً أو محميّاً بكلمة مرور أو غير مدعوم${detail}`);
  }
  if (!Number.isFinite(pdf.numPages) || pdf.numPages < 1) throw new Error('The PDF has no pages. / لا يحتوي ملف PDF على صفحات.');
  const total = Math.min(pdf.numPages, MAX_PDF_PAGES);
  const chunks: string[] = [];
  report(progress, 0);
  for (let index = 0; index < total; index += 1) {
    let canvas: HTMLCanvasElement | undefined;
    try {
      const page = await pdf.getPage(index + 1);
      canvas = await renderPdfPage(page);
      const result = await worker.recognize(canvas);
      const text = String(result.data?.text || '').trim();
      if (text) chunks.push(`--- Page ${index + 1} ---\n${text}`);
      report(progress, ((index + 1) / total) * 100);
    } catch (error) {
      const detail = error instanceof Error ? `: ${error.message}` : '';
      throw new Error(`PDF page ${index + 1} could not be recognized${detail}. / تعذّر التعرف على صفحة PDF رقم ${index + 1}${detail}`);
    } finally {
      if (canvas) {
        canvas.width = 0;
        canvas.height = 0;
      }
    }
  }
  return { text: chunks.join('\n\n'), count: total, total: pdf.numPages };
}

/**
 * Recognize text from an image or rendered scanned PDF pages in the browser.
 * Tesseract.js may fetch its engine and language files from a CDN on first run;
 * document bytes are processed locally and are not uploaded. This recognizes text
 * only and does not preserve table structure or provide document intelligence.
 */
export async function runNextOcrTool(
  tool: { id: string; op: string },
  files: File[],
  values: Record<string, string>,
  progress?: (n: number) => void,
): Promise<RunResult> {
  const operation = tool.op || tool.id;
  if (!/(?:^|[-_])ocr(?:$|[-_])|ocr/i.test(operation)) throw new Error(`Unsupported OCR operation: ${operation}`);
  const file = requireFile(files);
  if (file.size > MAX_FILE_BYTES) throw new Error('OCR files are limited to 50 MB. / ملفات OCR محدودة بحجم 50 ميغابايت.');
  if (!isPdf(file) && !isImage(file)) throw new Error('Choose an image or PDF file. / اختر ملف صورة أو PDF.');
  const language = selectedLanguage(values);
  const tesseract = await loadTesseract();
  let worker: OcrWorker | undefined;
  try {
    worker = await tesseract.createWorker(language, 1);
    const result = isPdf(file)
      ? await recognizePdf(file, worker, progress)
      : { text: await recognizeImage(file, worker, progress), count: 1, total: 1 };
    const pageNote = isPdf(file) && result.total > result.count ? ` Only the first ${result.count} of ${result.total} pages were processed.` : '';
    return {
      files: [makeOutput(`${fileStem(file)}-ocr.txt`, new Blob([`${result.text}\n`], { type: OCR_MIME }), OCR_MIME)],
      summary: `OCR text is ready for download (${language}). / نص OCR جاهز للتنزيل (${language}).`,
      detail: `Recognized text from ${isPdf(file) ? `${result.count} PDF page${result.count === 1 ? '' : 's'}` : 'one image'} using browser-local Tesseract.js.${pageNote} The output is plain text; table structure and document intelligence are not preserved. The first run may download engine and language files from a CDN; document bytes are not sent to a server. / تم التعرف على النص محلياً في المتصفح باستخدام Tesseract.js. الناتج نص عادي ولا يحافظ على بنية الجداول أو ذكاء المستندات.`,
    };
  } finally {
    if (worker) await worker.terminate();
  }
}
