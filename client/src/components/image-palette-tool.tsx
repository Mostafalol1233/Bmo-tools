import { useEffect, useRef, useState, type ChangeEvent } from 'react';
import { Download, ImagePlus, Palette, ShieldCheck } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useLanguage } from '@/contexts/LanguageContext';
import { extractImagePalette, IMAGE_PALETTE_LIMITS, paletteToCss, type PaletteColor } from '@/lib/image-palette';

const copy = {
  en: {
    title: 'Extract a color palette from an image', intro: 'Choose an image to sample its most common colors, preview the swatches, and export CSS variables or JSON.',
    choose: 'Choose image', analyze: 'Extract palette', css: 'Download CSS', json: 'Download JSON', loading: 'Analyzing locally…',
    local: 'Your image is decoded and sampled in this browser. It is not uploaded. Palette colors are approximate and transparency is composited over white.',
    file: 'Image file', error: 'Could not analyze this image. Choose a supported image and try again.', noFile: 'Choose an image first.', sample: 'Sampled up to 1,000,000 pixels; the palette is an approximation.',
  },
  ar: {
    title: 'استخراج لوحة ألوان من صورة', intro: 'اختر صورة لتحليل ألوانها الأكثر شيوعًا ومعاينة العينات وتصدير متغيرات CSS أو JSON.',
    choose: 'اختر صورة', analyze: 'استخراج لوحة الألوان', css: 'تنزيل CSS', json: 'تنزيل JSON', loading: 'جارٍ التحليل محليًا…',
    local: 'تُفك الصورة وتُحلل داخل هذا المتصفح دون رفعها. الألوان تقريبية، وتُدمج الشفافية على خلفية بيضاء.',
    file: 'ملف الصورة', error: 'تعذر تحليل هذه الصورة. اختر صورة مدعومة ثم حاول مرة أخرى.', noFile: 'اختر صورة أولًا.', sample: 'يُحلل ما يصل إلى مليون بكسل؛ لوحة الألوان تقريبية.',
  },
} as const;

function saveText(name: string, content: string, type: string) {
  const url = URL.createObjectURL(new Blob([content], { type }));
  const anchor = document.createElement('a');
  anchor.href = url; anchor.download = name; anchor.click();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export default function ImagePaletteTool() {
  const { language } = useLanguage();
  const t = copy[language];
  const inputRef = useRef<HTMLInputElement>(null);
  const [file, setFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState('');
  const [colors, setColors] = useState<PaletteColor[]>([]);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => () => { if (previewUrl) URL.revokeObjectURL(previewUrl); }, [previewUrl]);

  const choose = (event: ChangeEvent<HTMLInputElement>) => {
    const next = event.target.files?.[0] ?? null;
    setError(''); setColors([]);
    if (!next) { setFile(null); setPreviewUrl(''); return; }
    if (next.size < 1 || next.size > IMAGE_PALETTE_LIMITS.maxInputBytes || (next.type && !next.type.startsWith('image/'))) {
      setError(language === 'ar' ? 'اختر صورة مدعومة لا يتجاوز حجمها 64 ميبيبايت.' : 'Choose a supported image up to 64 MiB.');
      event.target.value = ''; setFile(null); setPreviewUrl(''); return;
    }
    setFile(next); setPreviewUrl(URL.createObjectURL(next));
  };

  const analyze = async () => {
    if (!file) { setError(t.noFile); return; }
    setBusy(true); setError(''); setColors([]);
    let bitmap: ImageBitmap | undefined;
    let canvas: HTMLCanvasElement | undefined;
    try {
      if (typeof createImageBitmap !== 'function') throw new Error('Image decoding is not supported.');
      bitmap = await createImageBitmap(file);
      if (bitmap.width < 1 || bitmap.height < 1 || bitmap.width * bitmap.height > IMAGE_PALETTE_LIMITS.maxDecodedPixels) throw new Error('Decoded image exceeds 100 megapixels.');
      const scale = Math.min(1, Math.sqrt(IMAGE_PALETTE_LIMITS.maxSamplePixels / (bitmap.width * bitmap.height)));
      const width = Math.max(1, Math.floor(bitmap.width * scale));
      const height = Math.max(1, Math.floor(bitmap.height * scale));
      canvas = document.createElement('canvas'); canvas.width = width; canvas.height = height;
      const context = canvas.getContext('2d', { willReadFrequently: true });
      if (!context) throw new Error('Canvas is not available.');
      context.drawImage(bitmap, 0, 0, width, height);
      const pixels = context.getImageData(0, 0, width, height);
      setColors(extractImagePalette(width, height, pixels.data, 8));
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : t.error);
    } finally {
      bitmap?.close();
      if (canvas) { canvas.width = 0; canvas.height = 0; }
      setBusy(false);
    }
  };

  const base = (file?.name.replace(/\.[^.]+$/, '') || 'image').replace(/[^a-z0-9_-]+/gi, '-').slice(0, 60) || 'image';
  const json = JSON.stringify({ source: file?.name, colors }, null, 2);
  return <section className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-8" aria-labelledby="image-palette-title" dir={language === 'ar' ? 'rtl' : 'ltr'}>
    <div className="mb-6 flex items-start gap-3"><span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-fuchsia-50 text-fuchsia-700"><Palette size={20} /></span><div><h2 id="image-palette-title" className="text-lg font-bold text-slate-950">{t.title}</h2><p className="mt-1 text-sm leading-6 text-slate-500">{t.intro}</p></div></div>
    <input ref={inputRef} type="file" accept="image/*" onChange={choose} className="sr-only" aria-label={t.file} />
    <div className="flex flex-wrap gap-3"><Button type="button" variant="outline" onClick={() => inputRef.current?.click()}><ImagePlus size={16} className="me-2" />{t.choose}</Button><Button type="button" onClick={() => void analyze()} disabled={!file || busy}><Palette size={16} className="me-2" />{busy ? t.loading : t.analyze}</Button></div>
    {file && <p className="mt-3 text-sm text-slate-600">{file.name} · {(file.size / 1024 / 1024).toFixed(2)} MiB</p>}
    {previewUrl && <img src={previewUrl} alt={file?.name ?? ''} className="mt-5 max-h-72 max-w-full rounded-xl border border-slate-200 object-contain" />}
    {error && <p role="alert" className="mt-4 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-800">{error}</p>}
    {colors.length > 0 && <div className="mt-6 space-y-4" role="status" aria-live="polite"><div className="grid grid-cols-2 gap-3 sm:grid-cols-4">{colors.map((item) => <div key={item.hex} className="overflow-hidden rounded-xl border border-slate-200"><div className="h-20" style={{ backgroundColor: item.hex }} /><div className="p-3"><p className="font-mono text-sm font-semibold">{item.hex}</p><p className="text-xs text-slate-500">{item.percentage.toFixed(1)}% · {item.pixels.toLocaleString()} px</p></div></div>)}</div><p className="text-xs leading-5 text-slate-500">{t.sample}</p><div className="flex flex-wrap gap-3"><Button type="button" variant="outline" onClick={() => saveText(`${base}-palette.css`, paletteToCss(colors), 'text/css')}><Download size={16} className="me-2" />{t.css}</Button><Button type="button" variant="outline" onClick={() => saveText(`${base}-palette.json`, json, 'application/json')}><Download size={16} className="me-2" />{t.json}</Button></div></div>}
    <p className="mt-5 flex items-start gap-2 rounded-xl bg-slate-50 px-3 py-3 text-xs leading-5 text-slate-600"><ShieldCheck size={15} className="mt-0.5 shrink-0" />{t.local}</p>
  </section>;
}
