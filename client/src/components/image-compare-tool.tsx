import { useEffect, useRef, useState } from 'react';
import { Download, ImagePlus, ShieldCheck } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { compareRgbaImages, type ImageCompareResult } from '@/lib/image-compare';
import { useLanguage } from '@/contexts/LanguageContext';

const MAX_FILE_BYTES = 32 * 1024 * 1024;
const MAX_PIXELS = 8_000_000;
const MAX_DIMENSION = 8_000;
const MAX_MASK_BYTES = MAX_PIXELS * 4;

type Language = 'ar' | 'en';
type SelectedImage = { file: File; url: string; width?: number; height?: number };

type Copy = {
  title: string; intro: string; first: string; second: string; choose: string; replace: string;
  threshold: string; thresholdHelp: string; compare: string; comparing: string; dimensions: string;
  noFile: string; result: string; differentRatio: string; differentPixels: string; average: string;
  downloadMask: string; mismatch: string; fileTooLarge: string; pixelsTooMany: string;
  dimensionTooLarge: string; invalidImage: string; failed: string; local: string; canvasNote: string;
  animationNote: string; maskAlt: string; reset: string; percent: string; pixels: string;
};

const copy: Record<Language, Copy> = {
  en: {
    title: 'Compare two images',
    intro: 'Choose two local images, inspect their dimensions, and compare their decoded RGBA pixels.',
    first: 'First image', second: 'Second image', choose: 'Choose image', replace: 'Replace image',
    threshold: 'Difference threshold', thresholdHelp: 'A channel difference greater than this value marks a pixel as different (0–255).',
    compare: 'Compare images', comparing: 'Comparing locally…', dimensions: 'Dimensions', noFile: 'No image selected',
    result: 'Comparison result', differentRatio: 'Different pixels', differentPixels: 'Different pixel count',
    average: 'Average absolute channel difference', downloadMask: 'Download difference mask (PNG)',
    mismatch: 'The images have different dimensions. Choose images with identical width and height to compare them.',
    fileTooLarge: 'Each input file must be 32 MiB or smaller.', pixelsTooMany: 'This image exceeds the 8,000,000-pixel limit.',
    dimensionTooLarge: 'Each decoded side must be 8,000 pixels or smaller.', invalidImage: 'This file could not be decoded as an image.',
    failed: 'The comparison could not be completed locally. Try different images.', local: 'Local processing only',
    canvasNote: 'Comparison uses the RGBA data provided by Canvas after decoding. It includes transparency and can differ from hidden RGB values or embedded profiles. Metadata is not preserved.',
    animationNote: 'If an image is animated, only the decoded frame provided by the browser is compared; motion is not compared.',
    maskAlt: 'Difference mask preview', reset: 'Clear selection', percent: '%', pixels: 'px',
  },
  ar: {
    title: 'مقارنة صورتين',
    intro: 'اختر صورتين من جهازك، واعرض أبعادهما، ثم قارن وحدات RGBA المفكوكة محليًا.',
    first: 'الصورة الأولى', second: 'الصورة الثانية', choose: 'اختيار صورة', replace: 'استبدال الصورة',
    threshold: 'عتبة الاختلاف', thresholdHelp: 'يُعدّ البكسل مختلفًا إذا تجاوز فرق أي قناة هذه القيمة (0–255).',
    compare: 'مقارنة الصورتين', comparing: 'جارٍ إجراء المقارنة محليًا…', dimensions: 'الأبعاد', noFile: 'لم تُختر صورة',
    result: 'نتيجة المقارنة', differentRatio: 'نسبة البكسلات المختلفة', differentPixels: 'عدد البكسلات المختلفة',
    average: 'متوسط الفرق المطلق للقنوات', downloadMask: 'تنزيل قناع الاختلاف (PNG)',
    mismatch: 'أبعاد الصورتين مختلفة. اختر صورتين متطابقتين في العرض والارتفاع للمقارنة.',
    fileTooLarge: 'يجب ألا يتجاوز حجم كل ملف 32 ميبيبايت.', pixelsTooMany: 'تتجاوز الصورة حد 8,000,000 بكسل.',
    dimensionTooLarge: 'يجب ألا يتجاوز كل ضلع مفكوك 8,000 بكسل.', invalidImage: 'تعذر فك هذا الملف كصورة.',
    failed: 'تعذر إكمال المقارنة محليًا. جرّب صورتين مختلفتين.', local: 'معالجة محلية فقط',
    canvasNote: 'تستخدم المقارنة بيانات RGBA التي يوفرها Canvas بعد فك الصور. وتشمل الشفافية، وقد تختلف عن بيانات RGB المخفية أو ملفات التعريف المضمّنة. لا تُحفظ metadata.',
    animationNote: 'إذا كانت الصورة متحركة، تُقارن فقط الإطار الذي يوفره المتصفح بعد الفك؛ ولا تُقارن الحركة.',
    maskAlt: 'معاينة قناع الاختلاف', reset: 'مسح الاختيار', percent: '%', pixels: 'بكسل',
  },
};

function formatBytes(bytes: number, language: Language): string {
  return `${(bytes / (1024 * 1024)).toFixed(2)} ${language === 'ar' ? 'ميبيبايت' : 'MiB'}`;
}

function makeRgbaView(data: Uint8ClampedArray): Uint8Array {
  return new Uint8Array(data.buffer, data.byteOffset, data.byteLength);
}

async function decodeLocalImage(file: File, signal: AbortSignal, t: Copy): Promise<{ width: number; height: number; data: Uint8Array }> {
  if (file.size > MAX_FILE_BYTES) throw new Error(t.fileTooLarge);
  if (signal.aborted) throw new DOMException('Aborted', 'AbortError');

  let bitmap: ImageBitmap | undefined;
  try {
    bitmap = await createImageBitmap(file);
    if (signal.aborted) throw new DOMException('Aborted', 'AbortError');
    const { width, height } = bitmap;
    if (width <= 0 || height <= 0 || width > MAX_DIMENSION || height > MAX_DIMENSION) throw new Error(t.dimensionTooLarge);
    if (width * height > MAX_PIXELS) throw new Error(t.pixelsTooMany);

    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const context = canvas.getContext('2d', { willReadFrequently: true });
    if (!context) throw new Error(t.failed);
    context.drawImage(bitmap, 0, 0);
    if (signal.aborted) throw new DOMException('Aborted', 'AbortError');
    const imageData = context.getImageData(0, 0, width, height);
    // ImageData.data is Uint8ClampedArray; this view satisfies the core's Uint8Array contract without copying.
    return { width, height, data: makeRgbaView(imageData.data) };
  } catch (cause) {
    if (cause instanceof DOMException && cause.name === 'AbortError') throw cause;
    if (cause instanceof Error && (cause.message === t.fileTooLarge || cause.message === t.dimensionTooLarge || cause.message === t.pixelsTooMany || cause.message === t.failed)) throw cause;
    throw new Error(t.invalidImage);
  } finally {
    bitmap?.close();
  }
}

async function readImageDimensions(file: File, signal: AbortSignal, t: Copy): Promise<{ width: number; height: number }> {
  if (file.size === 0) throw new Error(t.invalidImage);
  if (file.size > MAX_FILE_BYTES) throw new Error(t.fileTooLarge);
  if (signal.aborted) throw new DOMException('Aborted', 'AbortError');

  let bitmap: ImageBitmap | undefined;
  try {
    bitmap = await createImageBitmap(file);
    if (signal.aborted) throw new DOMException('Aborted', 'AbortError');
    const { width, height } = bitmap;
    if (width <= 0 || height <= 0 || width > MAX_DIMENSION || height > MAX_DIMENSION) throw new Error(t.dimensionTooLarge);
    if (width * height > MAX_PIXELS) throw new Error(t.pixelsTooMany);
    return { width, height };
  } catch (cause) {
    if (cause instanceof DOMException && cause.name === 'AbortError') throw cause;
    if (cause instanceof Error && (cause.message === t.fileTooLarge || cause.message === t.dimensionTooLarge || cause.message === t.pixelsTooMany)) throw cause;
    throw new Error(t.invalidImage);
  } finally {
    bitmap?.close();
  }
}

function renderMask(result: ImageCompareResult): Promise<string> {
  const canvas = document.createElement('canvas');
  canvas.width = result.width;
  canvas.height = result.height;
  const context = canvas.getContext('2d');
  if (!context) throw new Error('Canvas is unavailable');
  const imageData = context.createImageData(result.width, result.height);
  imageData.data.set(result.mask);
  context.putImageData(imageData, 0, 0);
  return new Promise((resolve, reject) => {
    canvas.toBlob((blob) => {
      if (!blob) {
        reject(new Error('Canvas export failed'));
        return;
      }
      resolve(URL.createObjectURL(blob));
    }, 'image/png');
  });
}

export default function ImageCompareTool() {
  const { language } = useLanguage();
  const t = copy[language];
  const [images, setImages] = useState<[SelectedImage | null, SelectedImage | null]>([null, null]);
  const [threshold, setThreshold] = useState(0);
  const [result, setResult] = useState<ImageCompareResult | null>(null);
  const [maskUrl, setMaskUrl] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const operationRef = useRef(0);
  const abortRef = useRef<AbortController | null>(null);
  const dimensionAbortRef = useRef<[AbortController | null, AbortController | null]>([null, null]);
  const dimensionOperationRef = useRef<[number, number]>([0, 0]);
  const urlsRef = useRef<string[]>([]);
  const maskUrlRef = useRef('');

  const revokeMaskUrl = () => {
    if (maskUrlRef.current) URL.revokeObjectURL(maskUrlRef.current);
    maskUrlRef.current = '';
  };
  const cancelOperation = () => {
    operationRef.current += 1;
    abortRef.current?.abort();
    abortRef.current = null;
    setBusy(false);
  };
  const clearResults = () => {
    setResult(null);
    revokeMaskUrl();
    setMaskUrl('');
    setError('');
  };
  const reset = () => {
    cancelOperation();
    dimensionAbortRef.current.forEach((controller) => controller?.abort());
    dimensionAbortRef.current = [null, null];
    dimensionOperationRef.current = [dimensionOperationRef.current[0] + 1, dimensionOperationRef.current[1] + 1];
    urlsRef.current.forEach((url) => URL.revokeObjectURL(url));
    urlsRef.current = [];
    setImages([null, null]);
    clearResults();
  };

  useEffect(() => () => {
    cancelOperation();
    dimensionAbortRef.current.forEach((controller) => controller?.abort());
    urlsRef.current.forEach((url) => URL.revokeObjectURL(url));
    revokeMaskUrl();
  }, []);

  const selectFile = (index: 0 | 1, file: File | undefined) => {
    cancelOperation();
    dimensionAbortRef.current[index]?.abort();
    dimensionAbortRef.current[index] = null;
    dimensionOperationRef.current[index] += 1;
    clearResults();
    if (!file) return;
    if (file.size === 0) { setError(t.invalidImage); return; }
    if (file.size > MAX_FILE_BYTES) { setError(t.fileTooLarge); return; }
    const url = URL.createObjectURL(file);
    urlsRef.current.push(url);
    setImages((current) => {
      const old = current[index];
      if (old) { URL.revokeObjectURL(old.url); urlsRef.current = urlsRef.current.filter((item) => item !== old.url); }
      const next: [SelectedImage | null, SelectedImage | null] = [...current] as [SelectedImage | null, SelectedImage | null];
      next[index] = { file, url };
      return next;
    });
    void readDimensions(index, file, url);
  };

  const readDimensions = async (index: 0 | 1, file: File, url: string) => {
    const operation = ++dimensionOperationRef.current[index];
    const controller = new AbortController();
    dimensionAbortRef.current[index] = controller;
    try {
      const decoded = await readImageDimensions(file, controller.signal, t);
      if (operation !== dimensionOperationRef.current[index] || controller.signal.aborted) return;
      setImages((current) => {
        if (current[index]?.url !== url) return current;
        const next: [SelectedImage | null, SelectedImage | null] = [...current] as [SelectedImage | null, SelectedImage | null];
        next[index] = { ...current[index]!, width: decoded.width, height: decoded.height };
        return next;
      });
      if (images[index === 0 ? 1 : 0]?.width !== undefined) {
        const other = images[index === 0 ? 1 : 0]!;
        if (other.width !== decoded.width || other.height !== decoded.height) setError(t.mismatch);
      }
    } catch (cause) {
      if (controller.signal.aborted || operation !== dimensionOperationRef.current[index]) return;
      setError(cause instanceof Error ? cause.message : t.invalidImage);
    } finally {
      if (dimensionAbortRef.current[index] === controller) dimensionAbortRef.current[index] = null;
    }
  };

  const compare = async () => {
    if (!images[0] || !images[1]) return;
    cancelOperation();
    clearResults();
    const operation = ++operationRef.current;
    const controller = new AbortController();
    abortRef.current = controller;
    setBusy(true);
    try {
      // Decode sequentially so two temporary bitmaps/canvases are not retained at once.
      const first = await decodeLocalImage(images[0].file, controller.signal, t);
      const second = await decodeLocalImage(images[1].file, controller.signal, t);
      if (operation !== operationRef.current || controller.signal.aborted) return;
      if (first.width !== second.width || first.height !== second.height) { setError(t.mismatch); return; }
      const compared = compareRgbaImages(first, second, { threshold, maxPixels: MAX_PIXELS, maxOutputBytes: MAX_MASK_BYTES });
      if (operation !== operationRef.current || controller.signal.aborted) return;
      const nextMaskUrl = await renderMask(compared);
      if (operation !== operationRef.current || controller.signal.aborted) { URL.revokeObjectURL(nextMaskUrl); return; }
      maskUrlRef.current = nextMaskUrl;
      setResult(compared);
      setMaskUrl(nextMaskUrl);
    } catch (cause) {
      if (!controller.signal.aborted && operation === operationRef.current) setError(cause instanceof Error ? cause.message : t.failed);
    } finally {
      if (abortRef.current === controller) abortRef.current = null;
      if (operation === operationRef.current) setBusy(false);
    }
  };

  const renderPicker = (index: 0 | 1, label: string) => {
    const selected = images[index];
    return <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
      <div className="flex items-center justify-between gap-3"><h3 className="font-semibold text-slate-900">{label}</h3>{selected && <span className="text-xs text-slate-500">{formatBytes(selected.file.size, language)}</span>}</div>
      <label className="mt-3 flex min-h-32 cursor-pointer flex-col items-center justify-center rounded-xl border border-dashed border-slate-300 bg-white px-4 py-5 text-center transition hover:border-blue-400 hover:bg-blue-50/40">
        <ImagePlus className="mb-2 text-blue-600" size={25} />
        <span className="text-sm font-medium text-slate-700">{selected ? t.replace : t.choose}</span>
        <input className="sr-only" type="file" accept="image/*" onChange={(event) => { selectFile(index, event.target.files?.[0]); event.currentTarget.value = ''; }} />
      </label>
      {selected && <div className="mt-3 flex items-center gap-3"><img src={selected.url} alt="" className="h-16 w-16 rounded-lg border border-slate-200 bg-white object-contain" />
        <div className="min-w-0 text-sm text-slate-600"><p className="truncate font-medium text-slate-800">{selected.file.name}</p><p>{selected.width && selected.height ? `${selected.width} × ${selected.height} ${t.pixels}` : t.dimensions + '…'}</p></div>
      </div>}
      {!selected && <p className="mt-3 text-center text-xs text-slate-500">{t.noFile}</p>}
    </div>;
  };

  const percent = result ? (result.differenceRatio * 100).toFixed(4) : '0';
  return <section className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-8" dir={language === 'ar' ? 'rtl' : 'ltr'} aria-labelledby="image-compare-title">
    <div className="mb-6 flex items-start gap-3"><span className="mt-0.5 flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-blue-50 text-blue-700"><ImagePlus size={20} /></span><div><h2 id="image-compare-title" className="text-lg font-bold text-slate-950">{t.title}</h2><p className="mt-1 text-sm leading-6 text-slate-500">{t.intro}</p></div></div>
    <div className="grid gap-4 md:grid-cols-2">{renderPicker(0, t.first)}{renderPicker(1, t.second)}</div>
    <div className="mt-5 rounded-2xl border border-slate-200 bg-slate-50 p-4"><div className="flex items-center justify-between gap-4"><label htmlFor="image-compare-threshold" className="font-semibold text-slate-900">{t.threshold}</label><output className="min-w-12 rounded-lg bg-white px-3 py-1 text-center font-mono text-sm font-bold text-blue-700">{threshold}</output></div><input id="image-compare-threshold" className="mt-4 w-full accent-blue-600" type="range" min="0" max="255" step="1" value={threshold} onChange={(event) => { cancelOperation(); clearResults(); setThreshold(Number(event.target.value)); }} /><p className="mt-2 text-xs leading-5 text-slate-500">{t.thresholdHelp}</p></div>
    <div className="mt-5 flex flex-wrap gap-3"><Button type="button" onClick={() => void compare()} disabled={!images[0] || !images[1] || busy} className="min-h-11 rounded-xl">{busy ? t.comparing : t.compare}</Button><Button type="button" variant="outline" onClick={reset} disabled={!images[0] && !images[1] && !result} className="min-h-11 rounded-xl">{t.reset}</Button></div>
    {error && <p role="alert" className="mt-5 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm leading-6 text-rose-800">{error}</p>}
    {result && <div className="mt-6 rounded-2xl border border-emerald-200 bg-emerald-50/60 p-4" role="status"><h3 className="font-bold text-emerald-950">{t.result}</h3><dl className="mt-4 grid gap-3 sm:grid-cols-3"><div className="rounded-xl bg-white/80 p-3"><dt className="text-xs text-slate-500">{t.differentRatio}</dt><dd className="mt-1 text-lg font-bold text-slate-900">{percent}{t.percent}</dd></div><div className="rounded-xl bg-white/80 p-3"><dt className="text-xs text-slate-500">{t.differentPixels}</dt><dd className="mt-1 text-lg font-bold text-slate-900">{result.differentPixels.toLocaleString(language === 'ar' ? 'ar-EG' : 'en-US')} {t.pixels}</dd></div><div className="rounded-xl bg-white/80 p-3"><dt className="text-xs text-slate-500">{t.average}</dt><dd className="mt-1 text-lg font-bold text-slate-900">{result.averageDifference.toFixed(4)}</dd></div></dl>{maskUrl && <div className="mt-4"><img src={maskUrl} alt={t.maskAlt} className="max-h-72 w-full rounded-xl border border-emerald-200 bg-slate-950 object-contain" /><a href={maskUrl} download="bmo-image-difference-mask.png" className="mt-4 inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-emerald-300 bg-white px-4 py-2 text-sm font-medium text-slate-800 hover:bg-emerald-50"><Download size={17} />{t.downloadMask}</a></div>}</div>}
    <div className="mt-5 space-y-2"><p className="flex items-start gap-2 rounded-xl bg-slate-50 px-3 py-3 text-xs leading-5 text-slate-600"><ShieldCheck size={16} className="mt-0.5 shrink-0 text-emerald-600" />{t.local} — {t.canvasNote}</p><p className="rounded-xl border border-blue-100 bg-blue-50 px-3 py-3 text-xs leading-5 text-blue-900">{t.animationNote}</p></div>
  </section>;
}
