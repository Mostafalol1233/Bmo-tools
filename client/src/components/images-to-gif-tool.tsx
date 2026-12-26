import { useEffect, useRef, useState } from 'react';
import { ArrowDown, ArrowUp, Download, FileImage, Loader2, ShieldCheck, Trash2, Upload } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useLanguage } from '@/contexts/LanguageContext';
import { encodeImagesToGif, GIF_LIMITS, type ImagesToGifResult, type RgbaGifFrame } from '@/lib/images-to-gif';

const MAX_FILE_BYTES = 32 * 1024 * 1024;
const MAX_TOTAL_INPUT_BYTES = 128 * 1024 * 1024;
const MAX_INPUT_PIXELS = GIF_LIMITS.maxInputPixels;
const MAX_FRAMES = GIF_LIMITS.maxFrames;

type Language = 'ar' | 'en';
type SelectedImage = { file: File; url: string };

type Copy = {
  title: string; intro: string; choose: string; frames: string; remove: string; up: string; down: string;
  duration: string; create: string; processing: string; result: string; download: string; clear: string;
  dimensions: string; bytes: string; actual: string; total: string; forever: string; local: string;
  limits: string; transparency: string; invalidImage: string; fileTooLarge: string; totalTooLarge: string;
  tooMany: string; tooFew: string; mismatch: string; pixelsTooMany: string; failed: string; cancelled: string;
};

const copy: Record<Language, Copy> = {
  en: {
    title: 'Images to GIF', intro: 'Choose 2–50 local images, arrange the frames, and create an endlessly looping GIF in your browser.',
    choose: 'Choose images', frames: 'frames', remove: 'Remove', up: 'Move up', down: 'Move down', duration: 'Frame duration (ms)',
    create: 'Create GIF', processing: 'Creating GIF…', result: 'GIF preview', download: 'Download GIF', clear: 'Clear all',
    dimensions: 'Dimensions', bytes: 'MiB', actual: 'Actual frame duration', total: 'Total duration', forever: 'Repeats forever', local: 'Local processing only.',
    limits: 'Limits: 2–50 frames; each input ≤32 MiB; all inputs ≤128 MiB; equal decoded dimensions; decoded frame pixels total ≤5,000,000; output ≤32 MiB.',
    transparency: 'Transparency is composited onto white. GIF colors are reduced to a palette; animation and metadata are not preserved.',
    invalidImage: 'One of the selected files could not be decoded as an image.', fileTooLarge: 'Each input image must be 32 MiB or smaller.',
    totalTooLarge: 'The selected inputs exceed the total 128 MiB limit.', tooMany: 'Choose no more than 50 images.', tooFew: 'Choose at least 2 images.',
    mismatch: 'All decoded images must have identical dimensions.', pixelsTooMany: 'The decoded frames exceed the total 5,000,000-pixel limit.',
    failed: 'The GIF could not be created. Try different images.', cancelled: 'Operation cancelled.',
  },
  ar: {
    title: 'تحويل الصور إلى GIF', intro: 'اختر من 2 إلى 50 صورة محلية، رتّب الإطارات، وأنشئ GIF يتكرر بلا نهاية داخل المتصفح.',
    choose: 'اختيار الصور', frames: 'إطارات', remove: 'إزالة', up: 'تحريك لأعلى', down: 'تحريك لأسفل', duration: 'مدة الإطار (مللي ثانية)',
    create: 'إنشاء GIF', processing: 'جارٍ إنشاء GIF…', result: 'معاينة GIF', download: 'تنزيل GIF', clear: 'مسح الكل',
    dimensions: 'الأبعاد', bytes: 'ميبيبايت', actual: 'المدة الفعلية للإطار', total: 'المدة الإجمالية', forever: 'يتكرر بلا نهاية', local: 'معالجة محلية فقط.',
    limits: 'الحدود: من 2 إلى 50 إطارًا؛ كل مدخل ≤32 ميبيبايت؛ مجموع المدخلات ≤128 ميبيبايت؛ أبعاد مفكوكة متساوية؛ مجموع بكسلات الإطارات بعد الفك ≤5,000,000؛ الناتج ≤32 ميبيبايت.',
    transparency: 'تُدمج الشفافية على خلفية بيضاء. تُقلّل الألوان إلى لوحة GIF، ولا تُحفظ الحركة أو البيانات الوصفية.',
    invalidImage: 'تعذر فك إحدى الصور المحددة.', fileTooLarge: 'يجب ألا يتجاوز حجم كل صورة 32 ميبيبايت.',
    totalTooLarge: 'تتجاوز المدخلات المحددة حد 128 ميبيبايت الإجمالي.', tooMany: 'اختر 50 صورة أو أقل.', tooFew: 'اختر صورتين على الأقل.',
    mismatch: 'يجب أن تكون أبعاد جميع الصور المفكوكة متساوية.', pixelsTooMany: 'تتجاوز الإطارات المفكوكة حد 5,000,000 بكسل الإجمالي.',
    failed: 'تعذر إنشاء GIF. جرّب صورًا مختلفة.', cancelled: 'أُلغيت العملية.',
  },
};

function formatBytes(bytes: number, language: Language): string {
  return `${(bytes / (1024 * 1024)).toFixed(2)} ${language === 'ar' ? 'ميبيبايت' : 'MiB'}`;
}

function abortError(): DOMException { return new DOMException('Aborted', 'AbortError'); }

async function decodeFrame(file: File, signal: AbortSignal, t: Copy, remainingPixels: number): Promise<RgbaGifFrame> {
  if (file.size > MAX_FILE_BYTES) throw new Error(t.fileTooLarge);
  if (signal.aborted) throw abortError();
  let bitmap: ImageBitmap | undefined;
  let canvas: HTMLCanvasElement | undefined;
  try {
    bitmap = await createImageBitmap(file);
    if (signal.aborted) throw abortError();
    const { width, height } = bitmap;
    if (!width || !height) throw new Error(t.invalidImage);
    const canvasPixels = width * height;
    if (!Number.isSafeInteger(canvasPixels) || canvasPixels > remainingPixels) throw new Error(t.pixelsTooMany);
    canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const context = canvas.getContext('2d', { willReadFrequently: true });
    if (!context) throw new Error(t.failed);
    context.drawImage(bitmap, 0, 0);
    if (signal.aborted) throw abortError();
    const imageData = context.getImageData(0, 0, width, height);
    // Copy before releasing the canvas; the core receives an independent, byte-aligned buffer.
    const data = new Uint8Array(imageData.data);
    return { width, height, data };
  } catch (cause) {
    if (cause instanceof DOMException && cause.name === 'AbortError') throw cause;
    if (cause instanceof Error && [t.fileTooLarge, t.invalidImage, t.pixelsTooMany, t.failed].includes(cause.message)) throw cause;
    throw new Error(t.invalidImage);
  } finally {
    bitmap?.close();
    if (canvas) { canvas.width = 0; canvas.height = 0; }
  }
}

export default function ImagesToGifTool() {
  const { language } = useLanguage();
  const t = copy[language];
  const [images, setImages] = useState<SelectedImage[]>([]);
  const [duration, setDuration] = useState(100);
  const [result, setResult] = useState<ImagesToGifResult | null>(null);
  const [resultUrl, setResultUrl] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  const operationRef = useRef(0);
  const abortRef = useRef<AbortController | null>(null);
  const resultUrlRef = useRef('');
  const imageUrlsRef = useRef<string[]>([]);

  const revokeResult = () => {
    if (resultUrlRef.current) URL.revokeObjectURL(resultUrlRef.current);
    resultUrlRef.current = '';
    setResultUrl('');
    setResult(null);
  };
  const cancel = () => { operationRef.current += 1; abortRef.current?.abort(); abortRef.current = null; setBusy(false); };
  const resetOutput = () => { revokeResult(); setError(''); setNotice(''); };

  useEffect(() => () => {
    operationRef.current += 1;
    abortRef.current?.abort();
    imageUrlsRef.current.forEach((url) => URL.revokeObjectURL(url));
    if (resultUrlRef.current) URL.revokeObjectURL(resultUrlRef.current);
  }, []);

  const selectFiles = (list: FileList | null) => {
    cancel(); resetOutput();
    if (!list) return;
    const files = Array.from(list);
    if (files.length < 2) { setError(t.tooFew); return; }
    if (files.length > MAX_FRAMES) { setError(t.tooMany); return; }
    if (files.some((file) => file.size > MAX_FILE_BYTES)) { setError(t.fileTooLarge); return; }
    if (files.reduce((sum, file) => sum + file.size, 0) > MAX_TOTAL_INPUT_BYTES) { setError(t.totalTooLarge); return; }
    imageUrlsRef.current.forEach((url) => URL.revokeObjectURL(url));
    const next = files.map((file) => ({ file, url: URL.createObjectURL(file) }));
    imageUrlsRef.current = next.map((item) => item.url);
    setImages(next);
  };

  const removeAt = (index: number) => {
    cancel(); resetOutput();
    const removed = images[index];
    if (removed) { URL.revokeObjectURL(removed.url); imageUrlsRef.current = imageUrlsRef.current.filter((url) => url !== removed.url); }
    setImages((current) => current.filter((_, itemIndex) => itemIndex !== index));
  };
  const move = (index: number, direction: -1 | 1) => {
    const target = index + direction;
    if (target < 0 || target >= images.length) return;
    cancel(); resetOutput();
    setImages((current) => { const next = [...current]; [next[index], next[target]] = [next[target], next[index]]; return next; });
  };
  const clear = () => { cancel(); imageUrlsRef.current.forEach((url) => URL.revokeObjectURL(url)); imageUrlsRef.current = []; setImages([]); resetOutput(); };

  const createGif = async () => {
    if (images.length < 2) { setError(t.tooFew); return; }
    cancel(); resetOutput();
    const operation = ++operationRef.current;
    const controller = new AbortController();
    abortRef.current = controller;
    setBusy(true);
    try {
      const frames: RgbaGifFrame[] = [];
      let expectedWidth = 0;
      let expectedHeight = 0;
      let totalPixels = 0;
      // Decode one image at a time and retain only its copied RGBA bytes.
      for (const image of images) {
        const frame = await decodeFrame(image.file, controller.signal, t, MAX_INPUT_PIXELS - totalPixels);
        if (frames.length === 0) { expectedWidth = frame.width; expectedHeight = frame.height; }
        if (frame.width !== expectedWidth || frame.height !== expectedHeight) throw new Error(t.mismatch);
        totalPixels += frame.width * frame.height;
        if (totalPixels > MAX_INPUT_PIXELS) throw new Error(t.pixelsTooMany);
        frames.push(frame);
      }
      if (operation !== operationRef.current || controller.signal.aborted) return;
      const encoded = encodeImagesToGif(frames, { frameDurationMs: duration });
      if (operation !== operationRef.current || controller.signal.aborted) return;
      const url = URL.createObjectURL(new Blob([encoded.data], { type: encoded.mimeType }));
      if (operation !== operationRef.current || controller.signal.aborted) { URL.revokeObjectURL(url); return; }
      resultUrlRef.current = url;
      setResultUrl(url); setResult(encoded);
      setNotice(`${t.actual}: ${encoded.actualFrameDurationMs} ms · ${t.forever}.`);
    } catch (cause) {
      if (!controller.signal.aborted && operation === operationRef.current) setError(cause instanceof Error ? cause.message : t.failed);
    } finally {
      if (abortRef.current === controller) abortRef.current = null;
      if (operation === operationRef.current) setBusy(false);
    }
  };

  return <section className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-8" dir={language === 'ar' ? 'rtl' : 'ltr'} aria-labelledby="images-to-gif-title">
    <div className="flex items-start gap-3"><span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-blue-50 text-blue-700"><FileImage size={21} /></span><div><h2 id="images-to-gif-title" className="text-lg font-bold text-slate-950">{t.title}</h2><p className="mt-1 text-sm leading-6 text-slate-500">{t.intro}</p></div></div>
    <div className="mt-6 rounded-2xl border-2 border-dashed border-slate-300 bg-slate-50 p-6 text-center"><input id="images-to-gif-input" className="sr-only" type="file" accept="image/*" multiple onChange={(event) => { selectFiles(event.target.files); event.currentTarget.value = ''; }} /><label htmlFor="images-to-gif-input" className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-slate-950 px-5 py-2.5 text-sm font-semibold text-white hover:bg-slate-800"><Upload size={16} />{t.choose}</label>{images.length > 0 && <p className="mt-3 text-sm text-slate-600">{images.length} {t.frames} · {formatBytes(images.reduce((sum, image) => sum + image.file.size, 0), language)}</p>}</div>
    {images.length > 0 && <div className="mt-5 grid gap-3 sm:grid-cols-2">{images.map((image, index) => <div key={`${image.file.name}-${image.url}`} className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white p-3"><img src={image.url} alt="" className="h-16 w-16 shrink-0 rounded-xl border border-slate-200 bg-slate-50 object-contain" /><div className="min-w-0 flex-1"><p className="truncate text-sm font-semibold text-slate-800">{index + 1}. {image.file.name}</p><p className="text-xs text-slate-500">{formatBytes(image.file.size, language)}</p></div><div className="flex shrink-0 flex-col gap-1"><button type="button" title={t.up} aria-label={t.up} disabled={index === 0 || busy} onClick={() => move(index, -1)} className="rounded-md p-1 text-slate-500 hover:bg-slate-100 disabled:opacity-30"><ArrowUp size={15} /></button><button type="button" title={t.down} aria-label={t.down} disabled={index === images.length - 1 || busy} onClick={() => move(index, 1)} className="rounded-md p-1 text-slate-500 hover:bg-slate-100 disabled:opacity-30"><ArrowDown size={15} /></button></div><button type="button" title={t.remove} aria-label={t.remove} disabled={busy} onClick={() => removeAt(index)} className="rounded-md p-2 text-rose-600 hover:bg-rose-50 disabled:opacity-30"><Trash2 size={16} /></button></div>)}</div>}
    <div className="mt-5 rounded-2xl border border-slate-200 bg-slate-50 p-4"><div className="flex items-center justify-between gap-4"><label htmlFor="images-to-gif-duration" className="font-semibold text-slate-900">{t.duration}</label><output className="rounded-lg bg-white px-3 py-1 font-mono text-sm font-bold text-blue-700">{duration}</output></div><input id="images-to-gif-duration" className="mt-4 w-full accent-blue-600" type="range" min={GIF_LIMITS.minFrameDurationMs} max={GIF_LIMITS.maxFrameDurationMs} step="10" value={duration} disabled={busy} onChange={(event) => { cancel(); resetOutput(); setDuration(Number(event.target.value)); }} /><div className="mt-2 flex justify-between text-xs text-slate-500"><span>40 ms</span><span>5000 ms</span></div></div>
    <div className="mt-5 flex flex-wrap gap-3"><Button type="button" onClick={() => void createGif()} disabled={busy || images.length < 2} className="min-h-11 rounded-xl">{busy ? <><Loader2 size={16} className="me-1.5 animate-spin" />{t.processing}</> : <><FileImage size={16} className="me-1.5" />{t.create}</>}</Button>{images.length > 0 && <Button type="button" variant="outline" onClick={clear} disabled={busy} className="min-h-11 rounded-xl">{t.clear}</Button>}{resultUrl && <a href={resultUrl} download="bmo-images.gif" className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-emerald-300 bg-white px-4 py-2 text-sm font-medium text-slate-800 hover:bg-emerald-50"><Download size={17} />{t.download}</a>}</div>
    {error && <p role="alert" className="mt-5 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm leading-6 text-rose-800">{error}</p>}{notice && <p role="status" className="mt-5 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm leading-6 text-emerald-800">{notice}</p>}
    {result && resultUrl && <div className="mt-6 rounded-2xl border border-emerald-200 bg-emerald-50/60 p-4"><h3 className="font-bold text-emerald-950">{t.result}</h3><img src={resultUrl} alt={t.result} className="mt-4 max-h-80 w-full rounded-xl border border-emerald-200 bg-white object-contain" /><dl className="mt-4 grid gap-3 sm:grid-cols-4"><div className="rounded-xl bg-white/80 p-3"><dt className="text-xs text-slate-500">{t.dimensions}</dt><dd className="mt-1 font-bold text-slate-900">{result.width} × {result.height}</dd></div><div className="rounded-xl bg-white/80 p-3"><dt className="text-xs text-slate-500">{t.actual}</dt><dd className="mt-1 font-bold text-slate-900">{result.actualFrameDurationMs} ms</dd></div><div className="rounded-xl bg-white/80 p-3"><dt className="text-xs text-slate-500">{t.total}</dt><dd className="mt-1 font-bold text-slate-900">{result.totalDurationMs} ms</dd></div><div className="rounded-xl bg-white/80 p-3"><dt className="text-xs text-slate-500">{t.bytes}</dt><dd className="mt-1 font-bold text-slate-900">{formatBytes(result.outputBytes, language)}</dd></div></dl></div>}
    <div className="mt-5 space-y-2"><p className="flex items-start gap-2 rounded-xl bg-slate-50 px-3 py-3 text-xs leading-5 text-slate-600"><ShieldCheck size={16} className="mt-0.5 shrink-0 text-emerald-600" />{t.local} — {t.limits}</p><p className="rounded-xl border border-blue-100 bg-blue-50 px-3 py-3 text-xs leading-5 text-blue-900">{t.transparency}</p></div>
  </section>;
}
