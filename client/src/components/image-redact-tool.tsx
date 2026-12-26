import { useEffect, useRef, useState, type ChangeEvent, type PointerEvent } from 'react';
import { Download, Eraser, ImagePlus, ShieldCheck, Square } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useLanguage } from '@/contexts/LanguageContext';
import { normalizeRedactionRect, renderOpaqueRedactions, type RedactionRect, IMAGE_REDACTION_LIMITS } from '@/lib/image-redact';

const text = {
  en: {
    title: 'Redact parts of an image', intro: 'Drag across names, faces, numbers, or other details to cover them with a solid block. Add multiple regions, then export a new PNG.',
    choose: 'Choose image', add: 'Select one or more regions by dragging on the image.', color: 'Redaction color', clear: 'Clear regions', run: 'Apply redactions and download PNG', done: 'PNG ready', count: 'regions selected',
    privacy: 'Solid blocks cover the selected pixels in the exported image. Check the result before sharing. The source is not modified; the PNG is created locally and does not keep source metadata.',
    file: 'Image file', missing: 'Choose an image first.', regionMissing: 'Drag to select at least one region.', error: 'Could not create the redacted image.',
  },
  ar: {
    title: 'إخفاء أجزاء من صورة', intro: 'اسحب فوق الأسماء أو الوجوه أو الأرقام أو أي تفاصيل أخرى لتغطيتها بلون معتم. أضف مناطق متعددة ثم صدّر صورة PNG جديدة.',
    choose: 'اختر صورة', add: 'حدّد منطقة أو أكثر بالسحب فوق الصورة.', color: 'لون التغطية', clear: 'مسح المناطق', run: 'تطبيق التغطية وتنزيل PNG', done: 'ملف PNG جاهز', count: 'مناطق محددة',
    privacy: 'تغطي الكتل المعتمة البكسلات المحددة في الصورة المصدّرة. راجع النتيجة قبل مشاركتها. لا يتغير الملف الأصلي؛ يُنشأ PNG محليًا دون بيانات المصدر الوصفية.',
    file: 'ملف الصورة', missing: 'اختر صورة أولًا.', regionMissing: 'اسحب لتحديد منطقة واحدة على الأقل.', error: 'تعذر إنشاء الصورة بعد الإخفاء.',
  },
} as const;

function downloadBlob(blob: Blob, name: string) {
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a'); anchor.href = url; anchor.download = name; anchor.click();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export default function ImageRedactTool() {
  const { language } = useLanguage();
  const t = text[language];
  const inputRef = useRef<HTMLInputElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const [file, setFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState('');
  const [dimensions, setDimensions] = useState<{ width: number; height: number } | null>(null);
  const [rects, setRects] = useState<RedactionRect[]>([]);
  const [draft, setDraft] = useState<RedactionRect | null>(null);
  const [start, setStart] = useState<{ x: number; y: number } | null>(null);
  const [color, setColor] = useState('#111827');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [done, setDone] = useState(false);

  useEffect(() => () => { if (previewUrl) URL.revokeObjectURL(previewUrl); }, [previewUrl]);

  const choose = (event: ChangeEvent<HTMLInputElement>) => {
    const next = event.target.files?.[0] ?? null;
    setError(''); setDone(false); setRects([]); setDraft(null); setDimensions(null);
    if (!next) { setFile(null); setPreviewUrl(''); return; }
    if (next.size < 1 || next.size > IMAGE_REDACTION_LIMITS.maxInputBytes || (next.type && !next.type.startsWith('image/'))) {
      setError(language === 'ar' ? 'اختر صورة مدعومة لا يتجاوز حجمها 64 ميبيبايت.' : 'Choose a supported image up to 64 MiB.');
      event.target.value = ''; setFile(null); setPreviewUrl(''); return;
    }
    const nextPreviewUrl = URL.createObjectURL(next);
    setFile(next); setPreviewUrl(nextPreviewUrl);
    const img = new Image();
    img.onload = () => {
      if (img.naturalWidth > 0 && img.naturalHeight > 0 && img.naturalWidth <= IMAGE_REDACTION_LIMITS.maxSide && img.naturalHeight <= IMAGE_REDACTION_LIMITS.maxSide && img.naturalWidth * img.naturalHeight <= IMAGE_REDACTION_LIMITS.maxPixels) setDimensions({ width: img.naturalWidth, height: img.naturalHeight });
      else setError(language === 'ar' ? 'تتجاوز أبعاد الصورة حد 20,000 بكسل لكل ضلع أو 100 ميغابكسل.' : 'Image exceeds the 20,000 px side or 100-megapixel limit.');
    };
    img.onerror = () => setError(t.error);
    img.src = nextPreviewUrl;
  };

  const imagePoint = (event: PointerEvent<HTMLDivElement>) => {
    const stage = stageRef.current;
    if (!stage || !dimensions) return null;
    const bounds = stage.getBoundingClientRect();
    if (bounds.width <= 0 || bounds.height <= 0) return null;
    return {
      x: Math.max(0, Math.min(dimensions.width, ((event.clientX - bounds.left) / bounds.width) * dimensions.width)),
      y: Math.max(0, Math.min(dimensions.height, ((event.clientY - bounds.top) / bounds.height) * dimensions.height)),
    };
  };

  const pointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (!dimensions || !file) return;
    const point = imagePoint(event);
    if (!point) return;
    event.preventDefault(); event.currentTarget.setPointerCapture(event.pointerId);
    setStart(point); setDraft({ x: point.x, y: point.y, width: 0, height: 0 }); setError(''); setDone(false);
  };
  const pointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (!start || !dimensions) return;
    const end = imagePoint(event);
    if (!end) return;
    const next = normalizeRedactionRect(start, end, dimensions.width, dimensions.height);
    setDraft(next);
  };
  const pointerUp = (event: PointerEvent<HTMLDivElement>) => {
    if (!start || !dimensions) return;
    const end = imagePoint(event);
    const next = end ? normalizeRedactionRect(start, end, dimensions.width, dimensions.height) : null;
    if (next) setRects((current) => current.length < IMAGE_REDACTION_LIMITS.maxRects ? [...current, next] : current);
    setStart(null); setDraft(null);
  };

  const apply = async () => {
    if (!file) { setError(t.missing); return; }
    if (!rects.length) { setError(t.regionMissing); return; }
    setBusy(true); setError(''); setDone(false);
    try {
      const output = await renderOpaqueRedactions(file, rects, color);
      const base = (file.name.replace(/\.[^.]+$/, '') || 'image').replace(/[^a-z0-9_-]+/gi, '-').slice(0, 60) || 'image';
      downloadBlob(output, `${base}-redacted.png`); setDone(true);
    } catch (cause) { setError(cause instanceof Error ? cause.message : t.error); }
    finally { setBusy(false); }
  };

  const allRects = draft ? [...rects, draft] : rects;
  return <section className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-8" aria-labelledby="image-redact-title" dir={language === 'ar' ? 'rtl' : 'ltr'}>
    <div className="mb-6 flex items-start gap-3"><span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-amber-50 text-amber-700"><Eraser size={20} /></span><div><h2 id="image-redact-title" className="text-lg font-bold text-slate-950">{t.title}</h2><p className="mt-1 text-sm leading-6 text-slate-500">{t.intro}</p></div></div>
    <input ref={inputRef} type="file" accept="image/*" onChange={choose} className="sr-only" aria-label={t.file} />
    <div className="flex flex-wrap items-end gap-3"><Button type="button" variant="outline" onClick={() => inputRef.current?.click()}><ImagePlus size={16} className="me-2" />{t.choose}</Button><label className="flex items-center gap-2 text-sm font-medium text-slate-700">{t.color}<input type="color" value={color} onChange={(event) => setColor(event.target.value)} className="h-10 w-14 cursor-pointer rounded-md border border-slate-200 p-1" /></label></div>
    {file && <><p className="mt-3 text-sm text-slate-600">{file.name} · {dimensions ? `${dimensions.width} × ${dimensions.height} px` : ''}</p><p className="mt-2 text-xs text-slate-500">{t.add}</p></>}
    {previewUrl && dimensions && <div className="mt-4 overflow-auto rounded-xl border border-slate-200 bg-slate-50 p-2"><div ref={stageRef} className="relative inline-block max-h-[480px] max-w-full touch-none select-none cursor-crosshair" onPointerDown={pointerDown} onPointerMove={pointerMove} onPointerUp={pointerUp} onPointerCancel={pointerUp}>
      <img src={previewUrl} alt={file?.name ?? ''} draggable={false} className="block max-h-[480px] max-w-full rounded-lg object-contain" />
      {allRects.map((rect, index) => <div key={index} aria-hidden="true" className="pointer-events-none absolute border-2 border-red-500/90" style={{ left: `${rect.x / dimensions.width * 100}%`, top: `${rect.y / dimensions.height * 100}%`, width: `${rect.width / dimensions.width * 100}%`, height: `${rect.height / dimensions.height * 100}%`, backgroundColor: color }} />)}
    </div></div>}
    {rects.length > 0 && <div className="mt-4 flex flex-wrap items-center gap-3"><span className="text-sm text-slate-600">{rects.length} {t.count}</span><Button type="button" size="sm" variant="outline" onClick={() => { setRects([]); setDone(false); }}><Square size={15} className="me-2" />{t.clear}</Button></div>}
    {file && <Button type="button" onClick={() => void apply()} disabled={busy || !rects.length} className="mt-5 w-full sm:w-auto"><Download size={16} className="me-2" />{busy ? (language === 'ar' ? 'جارٍ التنفيذ…' : 'Processing…') : t.run}</Button>}
    {error && <p role="alert" className="mt-4 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-800">{error}</p>}
    {done && <p role="status" className="mt-4 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-900">{t.done}</p>}
    <p className="mt-5 flex items-start gap-2 rounded-xl bg-slate-50 px-3 py-3 text-xs leading-5 text-slate-600"><ShieldCheck size={15} className="mt-0.5 shrink-0" />{t.privacy}</p>
  </section>;
}
