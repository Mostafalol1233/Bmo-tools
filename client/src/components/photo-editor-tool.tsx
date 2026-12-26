import { useEffect, useRef, useState, type ChangeEvent } from 'react';
import { Download, FlipHorizontal, ImagePlus, RotateCw, ShieldCheck, SlidersHorizontal } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useLanguage } from '@/contexts/LanguageContext';
import {
  buildPhotoEditorFilter,
  DEFAULT_PHOTO_EDITOR_SETTINGS,
  getPhotoEditorOutputSize,
  PHOTO_EDITOR_LIMITS,
  type PhotoEditorEffect,
  type PhotoEditorRotation,
  type PhotoEditorSettings,
} from '@/lib/photo-editor';

type Language = 'ar' | 'en';
type PhotoEditorFormat = 'png' | 'jpg' | 'webp';
type Copy = {
  title: string; intro: string; choose: string; image: string; brightness: string; contrast: string;
  saturation: string; effect: string; effects: Record<PhotoEditorEffect, string>; scale: string;
  output: string; formats: Record<PhotoEditorFormat, string>; quality: string; rotate: string;
  flip: string; reset: string; export: string; processing: string; download: string; preview: string;
  local: string; limits: string; fileTooLarge: string; invalidImage: string; failed: string;
  noImage: string; jpegNote: string;
};

const copy: Record<Language, Copy> = {
  en: {
    title: 'Photo Editor', intro: 'Adjust light and color, apply a simple effect, rotate or flip, then export a local copy.',
    choose: 'Choose an image', image: 'Source image', brightness: 'Brightness', contrast: 'Contrast',
    saturation: 'Saturation', effect: 'Color effect',
    effects: { none: 'None', grayscale: 'Grayscale', sepia: 'Sepia', invert: 'Invert colors' },
    scale: 'Output size', output: 'Export format', formats: { png: 'PNG · keeps transparency', jpg: 'JPG · white background', webp: 'WebP · keeps transparency' },
    quality: 'Quality', rotate: 'Rotate 90°', flip: 'Flip horizontally', reset: 'Reset adjustments',
    export: 'Export image', processing: 'Rendering image…', download: 'Download edited image', preview: 'Edited preview',
    local: 'Your image stays on this device; editing and export run locally in this browser.',
    limits: 'Limits: 32 MiB input, 10,000 px per side, 40 megapixels decoded/output, 10,000 px per output side, and 64 MiB output. Animated images are edited as one browser-decoded frame; metadata is not preserved.',
    fileTooLarge: 'Choose an image no larger than 32 MiB.', invalidImage: 'This file could not be decoded as an image.',
    failed: 'The image could not be exported. Try another format or a smaller output size.', noImage: 'Choose an image first.',
    jpegNote: 'JPG does not support transparency, so transparent areas become white.',
  },
  ar: {
    title: 'محرر الصور', intro: 'اضبط الإضاءة والألوان، وطبّق تأثيرًا بسيطًا، ودوّر الصورة أو اقلبها، ثم صدّر نسخة محلية.',
    choose: 'اختيار صورة', image: 'الصورة الأصلية', brightness: 'السطوع', contrast: 'التباين',
    saturation: 'التشبع', effect: 'تأثير لوني',
    effects: { none: 'بدون', grayscale: 'تدرج رمادي', sepia: 'سيبيا', invert: 'عكس الألوان' },
    scale: 'حجم الإخراج', output: 'صيغة التصدير', formats: { png: 'PNG · يحافظ على الشفافية', jpg: 'JPG · خلفية بيضاء', webp: 'WebP · يحافظ على الشفافية' },
    quality: 'الجودة', rotate: 'تدوير 90°', flip: 'قلب أفقي', reset: 'إعادة ضبط التعديلات',
    export: 'تصدير الصورة', processing: 'جارٍ تجهيز الصورة…', download: 'تنزيل الصورة المعدلة', preview: 'معاينة النتيجة',
    local: 'تبقى الصورة على جهازك؛ يجري التعديل والتصدير محليًا داخل هذا المتصفح.',
    limits: 'الحدود: 32 ميبيبايت للإدخال، و10,000 بكسل لكل جانب، و40 ميغابكسل بعد فك الصورة وللإخراج، و10,000 بكسل لكل جانب إخراج، و64 ميبيبايت للناتج. تُحرر الصور المتحركة كإطار واحد يفكه المتصفح؛ ولا تُحفظ البيانات الوصفية.',
    fileTooLarge: 'اختر صورة لا يتجاوز حجمها 32 ميبيبايت.', invalidImage: 'تعذر فك هذا الملف كصورة.',
    failed: 'تعذر تصدير الصورة. جرّب صيغة أخرى أو قلّل حجم الإخراج.', noImage: 'اختر صورة أولًا.',
    jpegNote: 'لا تدعم JPG الشفافية، لذا تصبح المناطق الشفافة بيضاء.',
  },
};

const maxFileBytes = PHOTO_EDITOR_LIMITS.maxInputBytes;
const mimeTypes: Record<PhotoEditorFormat, string> = { png: 'image/png', jpg: 'image/jpeg', webp: 'image/webp' };
const rotationLabel = (rotation: number, language: Language) => language === 'ar' ? `${rotation}°` : `${rotation}°`;

type DecodedPhoto = { source: CanvasImageSource; width: number; height: number; dispose: () => void };
async function decodePhoto(file: File): Promise<DecodedPhoto> {
  try {
    const bitmap = await createImageBitmap(file);
    return { source: bitmap, width: bitmap.width, height: bitmap.height, dispose: () => bitmap.close() };
  } catch {
    const url = URL.createObjectURL(file);
    const image = new Image();
    image.src = url;
    try {
      await image.decode();
      if (!image.naturalWidth || !image.naturalHeight) throw new Error('Image has no decoded pixels.');
      return { source: image, width: image.naturalWidth, height: image.naturalHeight, dispose: () => URL.revokeObjectURL(url) };
    } catch (error) {
      URL.revokeObjectURL(url);
      throw error;
    }
  }
}

export default function PhotoEditorTool() {
  const { language } = useLanguage();
  const t = copy[language];
  const [file, setFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState('');
  const [outputUrl, setOutputUrl] = useState('');
  const [settings, setSettings] = useState<PhotoEditorSettings>(DEFAULT_PHOTO_EDITOR_SETTINGS);
  const [format, setFormat] = useState<PhotoEditorFormat>('png');
  const [quality, setQuality] = useState(90);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);
  const previewUrlRef = useRef('');
  const outputUrlRef = useRef('');

  useEffect(() => () => {
    if (previewUrlRef.current) URL.revokeObjectURL(previewUrlRef.current);
    if (outputUrlRef.current) URL.revokeObjectURL(outputUrlRef.current);
  }, []);

  const releaseOutput = () => {
    if (outputUrlRef.current) URL.revokeObjectURL(outputUrlRef.current);
    outputUrlRef.current = '';
    setOutputUrl('');
  };
  const update = <K extends keyof PhotoEditorSettings>(key: K, value: PhotoEditorSettings[K]) => {
    setSettings((current) => ({ ...current, [key]: value }));
    releaseOutput();
    setError('');
  };
  const selectImage = (event: ChangeEvent<HTMLInputElement>) => {
    const chosen = event.currentTarget.files?.[0] ?? null;
    event.currentTarget.value = '';
    releaseOutput();
    setError('');
    if (previewUrlRef.current) URL.revokeObjectURL(previewUrlRef.current);
    previewUrlRef.current = '';
    setPreviewUrl('');
    setFile(null);
    setSettings(DEFAULT_PHOTO_EDITOR_SETTINGS);
    if (!chosen) return;
    if (chosen.size > maxFileBytes) { setError(t.fileTooLarge); return; }
    const url = URL.createObjectURL(chosen);
    previewUrlRef.current = url;
    setPreviewUrl(url);
    setFile(chosen);
  };
  const clearAll = () => {
    releaseOutput();
    if (previewUrlRef.current) URL.revokeObjectURL(previewUrlRef.current);
    previewUrlRef.current = '';
    setPreviewUrl('');
    setFile(null);
    setSettings(DEFAULT_PHOTO_EDITOR_SETTINGS);
    setFormat('png');
    setQuality(90);
    setError('');
    if (inputRef.current) inputRef.current.value = '';
  };
  const exportImage = async () => {
    if (!file) { setError(t.noImage); return; }
    setBusy(true);
    setError('');
    releaseOutput();
    let decoded: DecodedPhoto | undefined;
    let canvas: HTMLCanvasElement | undefined;
    try {
      if (file.size > maxFileBytes) throw new Error(t.fileTooLarge);
      decoded = await decodePhoto(file);
      const size = getPhotoEditorOutputSize(decoded.width, decoded.height, settings.rotation, settings.scalePercent);
      const filter = buildPhotoEditorFilter(settings);
      canvas = document.createElement('canvas');
      canvas.width = size.width;
      canvas.height = size.height;
      const context = canvas.getContext('2d');
      if (!context || !('filter' in context)) throw new Error('Canvas filters are not supported in this browser.');
      if (format === 'jpg') {
        context.fillStyle = '#ffffff';
        context.fillRect(0, 0, canvas.width, canvas.height);
      }
      const scale = settings.scalePercent / 100;
      context.save();
      context.filter = filter;
      context.translate(canvas.width / 2, canvas.height / 2);
      context.rotate(settings.rotation * Math.PI / 180);
      context.scale(settings.flipHorizontal ? -scale : scale, scale);
      context.drawImage(decoded.source, -decoded.width / 2, -decoded.height / 2);
      context.restore();
      const blob = await new Promise<Blob | null>((resolve) => canvas!.toBlob(resolve, mimeTypes[format], format === 'png' ? undefined : quality / 100));
      if (!blob || blob.type !== mimeTypes[format]) throw new Error('The browser could not encode the requested output format.');
      if (blob.size > PHOTO_EDITOR_LIMITS.maxOutputBytes) throw new Error('Edited image exceeds the 64 MiB output limit. Reduce its size.');
      const url = URL.createObjectURL(blob);
      outputUrlRef.current = url;
      setOutputUrl(url);
    } catch (cause) {
      const reason = cause instanceof Error ? cause.message : t.failed;
      setError(reason.includes('10,000 px') || reason.includes('megapixel') || reason.includes('Scale must') || reason.includes('Rotation must') || reason.includes('64 MiB') ? reason : reason === t.fileTooLarge ? reason : reason.includes('Canvas filters') || reason.includes('could not encode') ? reason : t.invalidImage);
    } finally {
      decoded?.dispose();
      if (canvas) { canvas.width = 0; canvas.height = 0; }
      setBusy(false);
    }
  };

  const filter = buildPhotoEditorFilter(settings);
  const outputName = file ? `${file.name.replace(/\.[^.]+$/, '') || 'image'}-edited.${format}` : `image-edited.${format}`;
  const direction = language === 'ar' ? 'rtl' : 'ltr';

  return <section className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-8" dir={direction} aria-labelledby="photo-editor-title">
    <div className="flex items-start gap-3"><span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-pink-50 text-pink-700"><SlidersHorizontal size={20} /></span><div><h2 id="photo-editor-title" className="text-lg font-bold text-slate-950">{t.title}</h2><p className="mt-1 text-sm leading-6 text-slate-500">{t.intro}</p></div></div>
    <div className="mt-6 rounded-2xl border-2 border-dashed border-slate-300 bg-slate-50 p-5">
      <label htmlFor="photo-editor-file" className="mb-2 block text-sm font-semibold text-slate-800">{t.image}</label>
      <input ref={inputRef} id="photo-editor-file" type="file" accept="image/*" disabled={busy} onChange={selectImage} className="block w-full cursor-pointer text-sm text-slate-600 file:me-3 file:rounded-xl file:border-0 file:bg-slate-900 file:px-4 file:py-2.5 file:font-semibold file:text-white hover:file:bg-slate-700" />
      {file && <p className="mt-2 truncate text-xs text-slate-500">{file.name} · {(file.size / 1024 / 1024).toFixed(2)} MiB</p>}
    </div>
    {previewUrl && <div className="mt-5 flex min-h-64 items-center justify-center overflow-hidden rounded-2xl border border-slate-200 bg-[linear-gradient(45deg,#f1f5f9_25%,transparent_25%),linear-gradient(-45deg,#f1f5f9_25%,transparent_25%),linear-gradient(45deg,transparent_75%,#f1f5f9_75%),linear-gradient(-45deg,transparent_75%,#f1f5f9_75%)] bg-[length:24px_24px] bg-[position:0_0,0_12px,12px_-12px,-12px_0px] p-4">
      <img src={previewUrl} alt={file?.name ?? t.image} className="max-h-[28rem] max-w-full object-contain" style={{ filter, transform: `rotate(${settings.rotation}deg) scaleX(${settings.flipHorizontal ? -1 : 1})` }} />
    </div>}
    <div className="mt-5 grid gap-4 sm:grid-cols-2">
      {([
        { key: 'brightness' as const, label: t.brightness, min: -100, max: 100, unit: '%' },
        { key: 'contrast' as const, label: t.contrast, min: 0, max: 200, unit: '%' },
        { key: 'saturation' as const, label: t.saturation, min: 0, max: 200, unit: '%' },
        { key: 'scalePercent' as const, label: t.scale, min: 25, max: 200, unit: '%' },
      ]).map((item) => <div key={item.key} className="rounded-xl border border-slate-200 p-3">
        <div className="flex items-center justify-between gap-3"><label htmlFor={`photo-editor-${item.key}`} className="text-sm font-medium text-slate-800">{item.label}</label><output htmlFor={`photo-editor-${item.key}`} className="font-mono text-xs text-slate-500">{settings[item.key]}{item.unit}</output></div>
        <input id={`photo-editor-${item.key}`} type="range" min={item.min} max={item.max} step="1" value={settings[item.key]} disabled={busy || !file} onChange={(event) => update(item.key, Number(event.target.value))} className="mt-2 w-full accent-pink-600" />
      </div>)}
      <div className="space-y-2"><label htmlFor="photo-editor-effect" className="block text-sm font-medium text-slate-800">{t.effect}</label><select id="photo-editor-effect" value={settings.effect} disabled={busy || !file} onChange={(event) => update('effect', event.target.value as PhotoEditorEffect)} className="h-11 w-full rounded-md border border-input bg-background px-3 text-sm"><option value="none">{t.effects.none}</option><option value="grayscale">{t.effects.grayscale}</option><option value="sepia">{t.effects.sepia}</option><option value="invert">{t.effects.invert}</option></select></div>
      <div className="space-y-2"><label htmlFor="photo-editor-format" className="block text-sm font-medium text-slate-800">{t.output}</label><select id="photo-editor-format" value={format} disabled={busy} onChange={(event) => { setFormat(event.target.value as PhotoEditorFormat); releaseOutput(); }} className="h-11 w-full rounded-md border border-input bg-background px-3 text-sm"><option value="png">{t.formats.png}</option><option value="jpg">{t.formats.jpg}</option><option value="webp">{t.formats.webp}</option></select></div>
      {(format === 'jpg' || format === 'webp') && <div className="rounded-xl border border-slate-200 p-3 sm:col-span-2"><div className="flex items-center justify-between gap-3"><label htmlFor="photo-editor-quality" className="text-sm font-medium text-slate-800">{t.quality}</label><output htmlFor="photo-editor-quality" className="font-mono text-xs text-slate-500">{quality}%</output></div><input id="photo-editor-quality" type="range" min="10" max="100" step="1" value={quality} disabled={busy} onChange={(event) => { setQuality(Number(event.target.value)); releaseOutput(); }} className="mt-2 w-full accent-pink-600" /></div>}
    </div>
    <div className="mt-5 flex flex-wrap gap-2">
      <Button type="button" variant="outline" disabled={busy || !file} onClick={() => update('rotation', ((settings.rotation + 90) % 360) as PhotoEditorRotation)} className="min-h-10 rounded-xl"><RotateCw size={16} className="me-2" />{t.rotate} · {rotationLabel((settings.rotation + 90) % 360, language)}</Button>
      <Button type="button" variant="outline" aria-pressed={settings.flipHorizontal} disabled={busy || !file} onClick={() => update('flipHorizontal', !settings.flipHorizontal)} className="min-h-10 rounded-xl"><FlipHorizontal size={16} className="me-2" />{t.flip}</Button>
      <Button type="button" variant="outline" disabled={busy || !file} onClick={() => { setSettings(DEFAULT_PHOTO_EDITOR_SETTINGS); setError(''); releaseOutput(); }} className="min-h-10 rounded-xl">{t.reset}</Button>
      <Button type="button" disabled={busy || !file} onClick={() => void exportImage()} className="min-h-10 rounded-xl"><ImagePlus size={16} className="me-2" />{busy ? t.processing : t.export}</Button>
      {outputUrl && <a href={outputUrl} download={outputName} className="inline-flex min-h-10 items-center justify-center rounded-xl border border-emerald-300 bg-emerald-50 px-4 text-sm font-semibold text-emerald-900 hover:bg-emerald-100"><Download size={16} className="me-2" />{t.download}</a>}
    </div>
    {format === 'jpg' && <p className="mt-3 text-xs text-slate-500">{t.jpegNote}</p>}
    {error && <p role="alert" className="mt-4 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm leading-6 text-rose-800">{error}</p>}
    {outputUrl && <div className="mt-5 rounded-2xl border border-emerald-200 bg-emerald-50/60 p-4" role="status"><h3 className="font-bold text-emerald-950">{t.preview}</h3><img src={outputUrl} alt={t.preview} className="mt-3 max-h-96 w-full rounded-xl border border-emerald-200 bg-white object-contain" /><p className="mt-2 text-xs text-emerald-900">{outputName}</p></div>}
    <p className="mt-5 flex items-start gap-2 rounded-xl bg-slate-50 px-3 py-3 text-xs leading-5 text-slate-600"><ShieldCheck size={16} className="mt-0.5 shrink-0 text-emerald-600" /><span>{t.local} {t.limits}</span></p>
  </section>;
}
