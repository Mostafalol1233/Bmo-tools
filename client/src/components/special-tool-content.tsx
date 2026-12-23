import { useEffect, useRef, useState, type ChangeEvent } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useLanguage } from '@/contexts/LanguageContext';

interface SpecialToolContentProps {
  toolId: string;
}

type Pair = { ar: string; en: string };
const p = (ar: string, en: string): Pair => ({ ar, en });

function useText() {
  const { language } = useLanguage();
  const tx = (ar: string, en: string) => language === 'ar' ? ar : en;
  return { language, tx };
}

function CopyButton({ text, children }: { text: string; children: React.ReactNode }) {
  const { tx } = useText();
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1500);
    } catch {
      setCopied(false);
    }
  };
  return <Button type="button" variant="outline" size="sm" onClick={() => void copy()}>{copied ? tx('تم النسخ', 'Copied') : children}</Button>;
}

function TimerDisplay({ seconds }: { seconds: number }) {
  const safe = Math.max(0, seconds);
  const hours = Math.floor(safe / 3600);
  const minutes = Math.floor((safe % 3600) / 60);
  const remaining = safe % 60;
  return <div className="font-mono text-5xl font-black tabular-nums tracking-tight text-slate-950" aria-live="polite">{hours ? `${String(hours).padStart(2, '0')}:` : ''}{String(minutes).padStart(2, '0')}:{String(remaining).padStart(2, '0')}</div>;
}

function PomodoroTimer() {
  const { tx } = useText();
  const [workMinutes, setWorkMinutes] = useState(25);
  const [breakMinutes, setBreakMinutes] = useState(5);
  const [mode, setMode] = useState<'work' | 'break'>('work');
  const [remaining, setRemaining] = useState(25 * 60);
  const [running, setRunning] = useState(false);
  const [cycles, setCycles] = useState(0);
  const endAt = useRef<number | null>(null);

  useEffect(() => {
    if (!running) return;
    const timer = window.setInterval(() => {
      const left = Math.ceil(((endAt.current ?? performance.now()) - performance.now()) / 1000);
      if (left <= 0) {
        setRunning(false);
        endAt.current = null;
        if (mode === 'work') {
          setCycles((value) => value + 1);
          setMode('break');
          setRemaining(breakMinutes * 60);
        } else {
          setMode('work');
          setRemaining(workMinutes * 60);
        }
      } else setRemaining(left);
    }, 250);
    return () => window.clearInterval(timer);
  }, [running, mode, workMinutes, breakMinutes]);

  const toggle = () => {
    if (running) {
      const left = Math.max(0, Math.ceil(((endAt.current ?? performance.now()) - performance.now()) / 1000));
      setRemaining(left);
      setRunning(false);
      endAt.current = null;
    } else {
      endAt.current = performance.now() + remaining * 1000;
      setRunning(true);
    }
  };
  const reset = () => {
    setRunning(false);
    endAt.current = null;
    setMode('work');
    setRemaining(workMinutes * 60);
    setCycles(0);
  };

  return <div className="space-y-5 text-center">
    <p className="text-sm font-semibold text-slate-600">{mode === 'work' ? tx('وقت التركيز', 'Focus session') : tx('وقت الاستراحة', 'Break time')}</p>
    <TimerDisplay seconds={remaining} />
    <p className="text-sm text-slate-500">{tx('الدورات المكتملة', 'Completed focus sessions')}: {cycles}</p>
    <div className="grid grid-cols-2 gap-3 text-start">
      <div className="space-y-2"><Label htmlFor="pomodoro-work">{tx('دقائق العمل', 'Focus minutes')}</Label><Input id="pomodoro-work" type="number" min="1" max="90" value={workMinutes} disabled={running} onChange={(e) => { const next = Math.min(90, Math.max(1, Number(e.target.value) || 1)); setWorkMinutes(next); if (mode === 'work') setRemaining(next * 60); }} /></div>
      <div className="space-y-2"><Label htmlFor="pomodoro-break">{tx('دقائق الاستراحة', 'Break minutes')}</Label><Input id="pomodoro-break" type="number" min="1" max="30" value={breakMinutes} disabled={running} onChange={(e) => { const next = Math.min(30, Math.max(1, Number(e.target.value) || 1)); setBreakMinutes(next); if (mode === 'break') setRemaining(next * 60); }} /></div>
    </div>
    <div className="flex gap-2"><Button type="button" className="flex-1" onClick={toggle}>{running ? tx('إيقاف مؤقت', 'Pause') : tx('ابدأ', 'Start')}</Button><Button type="button" variant="outline" onClick={reset}>{tx('إعادة ضبط', 'Reset')}</Button></div>
    <p className="text-xs leading-5 text-slate-500">{tx('يعمل المؤقت داخل هذا المتصفح فقط؛ اترك الصفحة مفتوحة أثناء الجلسة.', 'The timer runs in this browser tab; keep the page open during the session.')}</p>
  </div>;
}

function Stopwatch() {
  const { tx } = useText();
  const [baseMs, setBaseMs] = useState(0);
  const [elapsed, setElapsed] = useState(0);
  const [startedAt, setStartedAt] = useState<number | null>(null);
  const [laps, setLaps] = useState<number[]>([]);
  useEffect(() => {
    if (startedAt === null) return;
    const timer = window.setInterval(() => setElapsed(baseMs + performance.now() - startedAt), 80);
    return () => window.clearInterval(timer);
  }, [startedAt, baseMs]);
  const display = (ms: number) => {
    const total = Math.max(0, Math.floor(ms));
    const minutes = Math.floor(total / 60000);
    const seconds = Math.floor((total % 60000) / 1000);
    const centiseconds = Math.floor((total % 1000) / 10);
    return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}.${String(centiseconds).padStart(2, '0')}`;
  };
  const toggle = () => {
    if (startedAt !== null) {
      const value = baseMs + performance.now() - startedAt;
      setBaseMs(value);
      setElapsed(value);
      setStartedAt(null);
    } else setStartedAt(performance.now());
  };
  const reset = () => { setStartedAt(null); setBaseMs(0); setElapsed(0); setLaps([]); };
  return <div className="space-y-5 text-center">
    <div className="font-mono text-5xl font-black tabular-nums text-slate-950" aria-live="polite">{display(elapsed)}</div>
    <div className="flex flex-wrap justify-center gap-2"><Button type="button" onClick={toggle}>{startedAt !== null ? tx('إيقاف', 'Pause') : tx('ابدأ', 'Start')}</Button><Button type="button" variant="outline" onClick={() => { if (startedAt !== null) setLaps((items) => [...items, elapsed]); }}>{tx('لفة', 'Lap')}</Button><Button type="button" variant="outline" onClick={reset}>{tx('إعادة ضبط', 'Reset')}</Button></div>
    {laps.length > 0 && <ol className="max-h-40 space-y-2 overflow-y-auto rounded-xl border border-slate-200 p-3 text-sm">{laps.map((lap, index) => <li key={`${index}-${lap}`} className="flex justify-between"><span>{tx('لفة', 'Lap')} {index + 1}</span><strong className="font-mono">{display(lap)}</strong></li>)}</ol>}
    <p className="text-xs text-slate-500">{tx('الوقت محسوب محلياً في متصفحك.', 'Time is measured locally in your browser.')}</p>
  </div>;
}

const typingSamples: Record<'ar' | 'en', string> = {
  en: 'Clear tools make everyday tasks easier. Type this sample as accurately as you can, then finish to see your speed and accuracy.',
  ar: 'تساعد الأدوات الواضحة على إنجاز المهام اليومية بسهولة. اكتب هذا النص بدقة ثم أنهِ الاختبار لمعرفة سرعتك ونسبة الدقة.',
};

function TypingSpeedTest() {
  const { language, tx } = useText();
  const sample = typingSamples[language];
  const [testSample, setTestSample] = useState(sample);
  const [typed, setTyped] = useState('');
  const [startedAt, setStartedAt] = useState<number | null>(null);
  const [finished, setFinished] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const [result, setResult] = useState<{ wpm: number; accuracy: number; correct: number } | null>(null);
  useEffect(() => {
    if (startedAt === null) setTestSample(sample);
  }, [sample, startedAt]);
  useEffect(() => {
    if (startedAt === null || finished) return;
    const timer = window.setInterval(() => setElapsed(Math.floor((performance.now() - startedAt) / 1000)), 250);
    return () => window.clearInterval(timer);
  }, [startedAt, finished]);
  const finish = () => {
    if (startedAt === null || !typed.trim()) return;
    const seconds = Math.max(1, (performance.now() - startedAt) / 1000);
    let correct = 0;
    const length = Math.min(testSample.length, typed.length);
    for (let i = 0; i < length; i += 1) if (typed[i] === testSample[i]) correct += 1;
    const typedWords = typed.trim().split(/\s+/u);
    const targetWords = testSample.trim().split(/\s+/u);
    const correctWords = typedWords.reduce((count, word, index) => count + (word === targetWords[index] ? 1 : 0), 0);
    setResult({ wpm: Math.round(correctWords / (seconds / 60)), accuracy: Math.round(correct / Math.max(1, typed.length) * 100), correct });
    setFinished(true);
  };
  const reset = () => { setTyped(''); setStartedAt(null); setTestSample(sample); setFinished(false); setElapsed(0); setResult(null); };
  return <div className="space-y-4">
    <div className="rounded-xl bg-slate-50 p-4 text-sm leading-7 text-slate-700" dir={language === 'ar' ? 'rtl' : 'ltr'}>{testSample}</div>
    <div className="space-y-2"><Label htmlFor="typing-test-input">{tx('اكتب النص هنا', 'Type the passage here')}</Label><textarea id="typing-test-input" value={typed} disabled={finished} onChange={(event) => { if (startedAt === null) setStartedAt(performance.now()); setTyped(event.target.value); }} rows={5} className="w-full rounded-xl border border-slate-200 bg-white p-3 text-sm leading-6 outline-none focus-visible:ring-2 focus-visible:ring-blue-500" dir={language === 'ar' ? 'rtl' : 'ltr'} /></div>
    <div className="flex items-center justify-between text-sm text-slate-500"><span>{tx('الوقت', 'Elapsed')}: {elapsed} {tx('ث', 'sec')}</span><span>{typed.length} / {testSample.length}</span></div>
    <div className="flex gap-2"><Button type="button" className="flex-1" onClick={finish} disabled={finished || !typed.trim()}>{tx('إنهاء الاختبار', 'Finish test')}</Button><Button type="button" variant="outline" onClick={reset}>{tx('إعادة بدء', 'Restart')}</Button></div>
    {result && <div role="status" aria-live="polite" aria-atomic="true" className="grid grid-cols-3 gap-2 rounded-xl border border-blue-100 bg-blue-50 p-4 text-center"><div><strong className="block text-xl text-blue-800">{result.wpm}</strong><span className="text-xs">{tx('كلمة/دقيقة', 'WPM')}</span></div><div><strong className="block text-xl text-blue-800">{result.accuracy}%</strong><span className="text-xs">{tx('الدقة', 'Accuracy')}</span></div><div><strong className="block text-xl text-blue-800">{result.correct}</strong><span className="text-xs">{tx('حرف صحيح', 'Correct chars')}</span></div></div>}
  </div>;
}

interface ImageState {
  file: File;
  url: string;
  image: HTMLImageElement;
}

function useLocalImage() {
  const { tx } = useText();
  const [image, setImage] = useState<ImageState | null>(null);
  const [error, setError] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);
  const loadId = useRef(0);
  const load = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    setImage(null);
    setError('');
    const currentLoadId = loadId.current + 1;
    loadId.current = currentLoadId;
    event.currentTarget.value = '';
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      if (currentLoadId !== loadId.current) {
        URL.revokeObjectURL(url);
        return;
      }
      setImage((previous) => {
        if (previous) URL.revokeObjectURL(previous.url);
        return { file, url, image: img };
      });
      setError('');
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      if (currentLoadId !== loadId.current) return;
      setError(tx('تعذر فتح الصورة.', 'The image could not be opened.'));
    };
    img.src = url;
  };
  useEffect(() => () => { if (image) URL.revokeObjectURL(image.url); }, [image]);
  return { image, error, inputRef, load, tx };
}

function FilePicker({ onChange, accept = 'image/*' }: { onChange: (event: ChangeEvent<HTMLInputElement>) => void; accept?: string }) {
  const { tx } = useText();
  return <div className="space-y-2"><Label htmlFor="local-image-file">{tx('اختر صورة من جهازك', 'Choose an image from your device')}</Label><Input id="local-image-file" type="file" accept={accept} onChange={onChange} /></div>;
}

function downloadBlob(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = filename;
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1500);
}

function renderToCanvas(image: HTMLImageElement, width: number, height: number, background?: string) {
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const context = canvas.getContext('2d');
  if (!context) throw new Error('Canvas unavailable');
  if (background) { context.fillStyle = background; context.fillRect(0, 0, width, height); }
  context.drawImage(image, 0, 0, width, height);
  return canvas;
}

function canvasBlob(canvas: HTMLCanvasElement, mime: string, quality?: number) {
  return new Promise<Blob>((resolve, reject) => {
    canvas.toBlob((blob) => blob ? resolve(blob) : reject(new Error('Unable to encode image')), mime, quality);
  });
}

function ImageTools({ toolId }: { toolId: string }) {
  const { language, tx } = useText();
  const { image, error, load, tx: imageTx } = useLocalImage();
  const [width, setWidth] = useState(0);
  const [height, setHeight] = useState(0);
  const [keepRatio, setKeepRatio] = useState(true);
  const [quality, setQuality] = useState(0.75);
  const [format, setFormat] = useState('image/webp');
  const [background, setBackground] = useState('#ffffff');
  const [status, setStatus] = useState('');
  const [sampledColor, setSampledColor] = useState('');
  const [palette, setPalette] = useState<string[]>([]);
  const [dataUrl, setDataUrl] = useState('');
  const [sampleX, setSampleX] = useState(0);
  const [sampleY, setSampleY] = useState(0);
  const dataReader = useRef<FileReader | null>(null);
  const dataRequestId = useRef(0);

  useEffect(() => {
    dataRequestId.current += 1;
    dataReader.current?.abort();
    dataReader.current = null;
    if (!image) return;
    setWidth(image.image.naturalWidth);
    setHeight(image.image.naturalHeight);
    setStatus('');
    setSampledColor('');
    setPalette([]);
    setDataUrl('');
  }, [image]);
  useEffect(() => () => {
    dataRequestId.current += 1;
    dataReader.current?.abort();
    dataReader.current = null;
  }, []);

  const localNotice = <p className="rounded-xl border border-blue-100 bg-blue-50 px-4 py-3 text-xs leading-5 text-blue-900">{tx('تُعالج الصورة محلياً داخل متصفحك ولا يتم رفعها.', 'The image is processed locally in your browser and is not uploaded.')}</p>;
  const preview = image ? <div className="overflow-hidden rounded-xl border border-slate-200 bg-slate-50 p-2"><img src={image.url} alt={tx('معاينة الصورة المختارة', 'Selected image preview')} className="mx-auto max-h-64 max-w-full object-contain" /></div> : null;
  const setFailure = () => setStatus(tx('تعذر معالجة الصورة بهذا المتصفح أو التنسيق.', 'This image or format could not be processed by this browser.'));
  const exportImage = async (mode: 'resize' | 'compress' | 'convert' | 'metadata-clean') => {
    if (!image) return;
    const outWidth = mode === 'resize' ? Math.round(width) : image.image.naturalWidth;
    const outHeight = mode === 'resize' ? Math.round(height) : image.image.naturalHeight;
    if (!Number.isFinite(outWidth) || !Number.isFinite(outHeight) || outWidth < 1 || outHeight < 1 || outWidth > 10000 || outHeight > 10000 || outWidth * outHeight > 40000000) {
      setStatus(tx('استخدم أبعاداً بين 1 و10000 بكسل وبإجمالي لا يتجاوز 40 مليون بكسل.', 'Use dimensions from 1 to 10,000 pixels with no more than 40 million total pixels.'));
      return;
    }
    const mime = mode === 'resize' || mode === 'metadata-clean' ? 'image/png' : format;
    try {
      const canvas = renderToCanvas(image.image, outWidth, outHeight, mime === 'image/jpeg' ? background : undefined);
      const blob = await canvasBlob(canvas, mime, mime === 'image/png' ? undefined : quality);
      if (blob.type !== mime) {
        setStatus(tx('هذا التنسيق غير مدعوم؛ اختر WebP أو JPEG أو PNG.', 'That format is unsupported; choose WebP, JPEG, or PNG.'));
        return;
      }
      const extension = mime.split('/')[1].replace('jpeg', 'jpg');
      const stem = image.file.name.replace(/\.[^.]+$/, '');
      const suffix = mode === 'resize' ? '-resized' : mode === 'compress' ? '-compressed' : mode === 'metadata-clean' ? '-metadata-clean' : '-converted';
      downloadBlob(blob, `${stem}${suffix}.${extension}`);
      setStatus(tx(`تم تجهيز ${outWidth}×${outHeight}؛ الحجم الناتج ${blob.size.toLocaleString('ar-EG')} بايت.`, `Ready: ${outWidth}×${outHeight}; output size ${blob.size.toLocaleString('en-US')} bytes.`));
    } catch {
      setFailure();
    }
  };
  const sampleAt = (requestedX: number, requestedY: number) => {
    if (!image) return;
    const x = Math.max(0, Math.min(image.image.naturalWidth - 1, Math.round(requestedX)));
    const y = Math.max(0, Math.min(image.image.naturalHeight - 1, Math.round(requestedY)));
    setSampleX(x);
    setSampleY(y);
    const canvas = document.createElement('canvas');
    canvas.width = 1; canvas.height = 1;
    const context = canvas.getContext('2d');
    if (!context) { setFailure(); return; }
    context.drawImage(image.image, x, y, 1, 1, 0, 0, 1, 1);
    const data = context.getImageData(0, 0, 1, 1).data;
    if (!data) return;
    setSampledColor(`#${[data[0], data[1], data[2]].map((value) => value.toString(16).padStart(2, '0')).join('').toUpperCase()}`);
  };
  const samplePixel = (event: React.MouseEvent<HTMLImageElement>) => {
    if (!image) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const scale = Math.min(rect.width / image.image.naturalWidth, rect.height / image.image.naturalHeight);
    const drawnWidth = image.image.naturalWidth * scale;
    const drawnHeight = image.image.naturalHeight * scale;
    const offsetX = (rect.width - drawnWidth) / 2;
    const offsetY = (rect.height - drawnHeight) / 2;
    const localX = event.clientX - rect.left - offsetX;
    const localY = event.clientY - rect.top - offsetY;
    if (localX < 0 || localY < 0 || localX >= drawnWidth || localY >= drawnHeight) return;
    sampleAt(Math.floor(localX / scale), Math.floor(localY / scale));
  };
  const extractPalette = () => {
    if (!image) return;
    const ratio = Math.min(1, 96 / Math.max(image.image.naturalWidth, image.image.naturalHeight));
    const canvas = renderToCanvas(image.image, Math.max(1, Math.round(image.image.naturalWidth * ratio)), Math.max(1, Math.round(image.image.naturalHeight * ratio)));
    const data = canvas.getContext('2d')?.getImageData(0, 0, canvas.width, canvas.height).data;
    if (!data) { setFailure(); return; }
    const colors = new Map<string, number>();
    for (let i = 0; i < data.length; i += 4) {
      if (data[i + 3] < 100) continue;
      const channels = [data[i], data[i + 1], data[i + 2]].map((value) => Math.round(value / 17) * 17);
      const color = `#${channels.map((value) => Math.min(255, value).toString(16).padStart(2, '0')).join('').toUpperCase()}`;
      colors.set(color, (colors.get(color) || 0) + 1);
    }
    const extracted = [...colors.entries()].sort((a, b) => b[1] - a[1]).slice(0, 8).map(([color]) => color);
    setPalette(extracted);
    setStatus(extracted.length ? '' : tx('لم تُعثر على بكسلات معتمة كافية في الصورة.', 'No sufficiently opaque pixels were found in this image.'));
  };
  const createDataUrl = () => {
    if (!image) return;
    if (image.file.size > 5 * 1024 * 1024) {
      setStatus(tx('اختر صورة أصغر من 5 ميجابايت لتجنّب نص إخراج ضخم.', 'Choose an image smaller than 5 MB to avoid an oversized output.'));
      return;
    }
    dataReader.current?.abort();
    const requestId = dataRequestId.current + 1;
    dataRequestId.current = requestId;
    const requestImage = image;
    const reader = new FileReader();
    dataReader.current = reader;
    const isCurrent = () => requestId === dataRequestId.current && image === requestImage && dataReader.current === reader;
    reader.onerror = () => { if (isCurrent()) setFailure(); };
    reader.onload = () => {
      if (!isCurrent()) return;
      if (typeof reader.result === 'string') {
        setDataUrl(reader.result);
        setStatus(tx('تم إنشاء Data URI محلياً. تحقّق من حدود حجم الصور لدى واجهة API قبل استخدامه.', 'Data URI created locally. Check your API’s image-size limits before using it.'));
      } else setFailure();
      dataReader.current = null;
    };
    reader.readAsDataURL(image.file);
  };

  if (toolId === 'favicon-maker') return <FaviconMaker />;

  return <div className="space-y-4">
    <FilePicker onChange={load} />
    {localNotice}{error && <p role="alert" className="text-sm text-red-700">{error}</p>}{preview}
    {image && toolId === 'image-resizer' && <>
      <div className="grid grid-cols-2 gap-3"><div className="space-y-2"><Label htmlFor="resize-width">{tx('العرض بالبكسل', 'Width in pixels')}</Label><Input id="resize-width" type="number" min="1" max="10000" value={width} onChange={(e) => { const next = Number(e.target.value); setWidth(next); if (keepRatio && image.image.naturalWidth) setHeight(Math.round(next * image.image.naturalHeight / image.image.naturalWidth)); }} /></div><div className="space-y-2"><Label htmlFor="resize-height">{tx('الارتفاع بالبكسل', 'Height in pixels')}</Label><Input id="resize-height" type="number" min="1" max="10000" value={height} onChange={(e) => { const next = Number(e.target.value); setHeight(next); if (keepRatio && image.image.naturalHeight) setWidth(Math.round(next * image.image.naturalWidth / image.image.naturalHeight)); }} /></div></div>
      <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={keepRatio} onChange={(e) => setKeepRatio(e.target.checked)} />{tx('الحفاظ على نسبة الأبعاد', 'Keep aspect ratio')}</label>
      <Button type="button" className="w-full" onClick={() => void exportImage('resize')}>{tx('تغيير الحجم وتنزيل PNG', 'Resize and download PNG')}</Button>
    </>}
    {image && (toolId === 'image-compressor' || toolId === 'image-format-converter') && <>
      {toolId === 'image-compressor' && <div className="space-y-2"><Label htmlFor="image-quality">{tx('جودة الضغط', 'Compression quality')}: {Math.round(quality * 100)}%</Label><input id="image-quality" type="range" min="0.2" max="0.95" step="0.05" value={quality} disabled={format === 'image/png'} onChange={(e) => setQuality(Number(e.target.value))} className="w-full disabled:opacity-50" />{format === 'image/png' && <p className="text-xs text-slate-500">{tx('PNG تنسيق غير فاقد؛ لا يؤثر منزلق الجودة عليه.', 'PNG is lossless; the quality slider does not affect it.')}</p>}</div>}
      <div className="space-y-2"><Label htmlFor="image-format">{tx('تنسيق الإخراج', 'Output format')}</Label><select id="image-format" value={format} onChange={(e) => setFormat(e.target.value)} className="h-10 w-full rounded-xl border border-slate-200 bg-white px-3 text-sm"><option value="image/webp">WebP</option><option value="image/jpeg">JPEG</option><option value="image/png">PNG</option></select></div>
      {format === 'image/jpeg' && <div className="space-y-2"><Label htmlFor="image-bg">{tx('لون الخلفية عند التحويل إلى JPEG', 'Background for JPEG transparency')}</Label><Input id="image-bg" type="color" value={background} onChange={(e) => setBackground(e.target.value)} /></div>}
      <Button type="button" className="w-full" onClick={() => void exportImage(toolId === 'image-compressor' ? 'compress' : 'convert')}>{toolId === 'image-compressor' ? tx('اضغط الصورة ونزّلها', 'Compress and download') : tx('حوّل الصورة ونزّلها', 'Convert and download')}</Button>
    </>}
    {image && toolId === 'image-metadata-cleaner' && <div className="space-y-3">
      <p className="text-sm leading-6 text-slate-600">{tx('أعد ترميز الصورة إلى PNG محلياً لإنشاء نسخة جديدة تُزال منها عادةً بيانات EXIF المضمّنة.', 'Re-encode the image to PNG locally to create a new copy that typically drops embedded EXIF metadata.')}</p>
      <Button type="button" className="w-full" onClick={() => void exportImage('metadata-clean')}>{tx('تنظيف البيانات الوصفية وتنزيل PNG', 'Clean metadata and download PNG')}</Button>
    </div>}
    {image && toolId === 'image-data-url-builder' && <div className="space-y-3">
      <p className="text-sm leading-6 text-slate-600">{tx('حوّل الصورة إلى Data URI محلياً لطلبات الرؤية أو الواجهات التي تقبل الصور المضمنة. الحد الأقصى 5 ميجابايت.', 'Convert the image to a local Data URI for vision requests or APIs that accept inline images. 5 MB maximum.')}</p>
      <Button type="button" className="w-full" onClick={createDataUrl}>{tx('إنشاء Data URI', 'Create Data URI')}</Button>
      {dataUrl && <div className="space-y-2"><Label htmlFor="image-data-url-output">Data URI</Label><textarea id="image-data-url-output" readOnly value={dataUrl} rows={6} className="w-full break-all rounded-xl border border-slate-200 bg-slate-50 p-3 font-mono text-xs" /><CopyButton text={dataUrl}>{tx('نسخ Data URI', 'Copy Data URI')}</CopyButton></div>}
    </div>}
    {image && toolId === 'image-color-sampler' && <>
      <p className="text-sm text-slate-600">{tx('انقر على نقطة في الصورة، أو أدخل إحداثيات البكسل ثم اضغط أخذ العينة.', 'Click a point in the image, or enter pixel coordinates and press Sample.')}</p>
      <div className="grid grid-cols-2 gap-3"><div className="space-y-2"><Label htmlFor="sample-x">{tx('إحداثي X بالبكسل', 'X coordinate in pixels')}</Label><Input id="sample-x" type="number" min="0" max={Math.max(0, image.image.naturalWidth - 1)} value={sampleX} onChange={(event) => setSampleX(Math.max(0, Math.min(image.image.naturalWidth - 1, Number(event.target.value) || 0)))} /></div><div className="space-y-2"><Label htmlFor="sample-y">{tx('إحداثي Y بالبكسل', 'Y coordinate in pixels')}</Label><Input id="sample-y" type="number" min="0" max={Math.max(0, image.image.naturalHeight - 1)} value={sampleY} onChange={(event) => setSampleY(Math.max(0, Math.min(image.image.naturalHeight - 1, Number(event.target.value) || 0)))} /></div></div>
      <Button type="button" className="w-full" onClick={() => sampleAt(sampleX, sampleY)}>{tx('أخذ العينة', 'Sample')}</Button>
      <div className="max-h-72 overflow-auto rounded-xl border border-slate-200 bg-slate-50 p-2"><img src={image.url} alt={tx('انقر لاختيار لون', 'Click to sample a color')} onClick={samplePixel} className="mx-auto max-h-64 max-w-full cursor-crosshair object-contain" /></div>
      {sampledColor && <div className="flex items-center gap-3 rounded-xl border border-slate-200 p-3"><span className="h-10 w-10 rounded-lg border border-slate-200" style={{ backgroundColor: sampledColor }} /><code className="flex-1 font-mono">{sampledColor}</code><CopyButton text={sampledColor}>{tx('نسخ HEX', 'Copy HEX')}</CopyButton></div>}
    </>}
    {image && toolId === 'image-palette-extractor' && <>
      <Button type="button" className="w-full" onClick={extractPalette}>{tx('استخرج لوحة الألوان', 'Extract color palette')}</Button>
      {palette.length > 0 && <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">{palette.map((color) => <button key={color} type="button" className="overflow-hidden rounded-xl border border-slate-200 text-start" onClick={() => void navigator.clipboard?.writeText(color)}><span className="block h-12" style={{ backgroundColor: color }} /><span className="block p-2 font-mono text-xs">{color}</span></button>)}</div>}
    </>}
    {status && <p role="status" className="rounded-xl bg-slate-50 px-4 py-3 text-sm text-slate-700">{status}</p>}
    <p className="text-xs text-slate-500">{tx('لا تُرفع الملفات إلى خادم؛ التنزيل يبدأ على جهازك.', 'Files are not sent to a server; downloads are created on your device.')}</p>
  </div>;
}

function FaviconMaker() {
  const { tx } = useText();
  const [text, setText] = useState('B');
  const [background, setBackground] = useState('#101a32');
  const [foreground, setForeground] = useState('#ffffff');
  const [shape, setShape] = useState<'rounded' | 'circle' | 'square'>('rounded');
  const escapeXml = (value: string) => value.replace(/[&<>"']/g, (character) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&apos;' })[character]!);
  const safeText = Array.from(text.trim()).slice(0, 3).join('');
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="${shape === 'circle' ? '32' : shape === 'square' ? '0' : '14'}" fill="${background}"/><text x="32" y="43" text-anchor="middle" font-family="Arial,sans-serif" font-size="${Array.from(safeText).length > 2 ? '23' : '32'}" font-weight="700" fill="${foreground}">${escapeXml(safeText)}</text></svg>`;
  const dataUrl = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
  const download = () => { if (safeText) downloadBlob(new Blob([svg], { type: 'image/svg+xml' }), 'bmo-favicon.svg'); };
  return <div className="space-y-4">
    <p className="text-xs leading-5 text-slate-500">{tx('أنشئ أيقونة SVG بسيطة بالكامل في متصفحك.', 'Create a simple SVG icon entirely in your browser.')}</p>
    <div className="grid grid-cols-2 gap-3"><div className="space-y-2"><Label htmlFor="favicon-text">{tx('الأحرف (حتى 3 نقاط Unicode)', 'Characters (up to 3 Unicode code points)')}</Label><Input id="favicon-text" maxLength={12} value={text} onChange={(e) => setText(e.target.value)} /></div><div className="space-y-2"><Label htmlFor="favicon-shape">{tx('الشكل', 'Shape')}</Label><select id="favicon-shape" value={shape} onChange={(e) => setShape(e.target.value as typeof shape)} className="h-10 w-full rounded-xl border border-slate-200 bg-white px-3 text-sm"><option value="rounded">{tx('مربع مستدير', 'Rounded square')}</option><option value="circle">{tx('دائرة', 'Circle')}</option><option value="square">{tx('مربع', 'Square')}</option></select></div></div>
    <div className="grid grid-cols-2 gap-3"><div className="space-y-2"><Label htmlFor="favicon-bg">{tx('لون الخلفية', 'Background color')}</Label><Input id="favicon-bg" type="color" value={background} onChange={(e) => setBackground(e.target.value)} /></div><div className="space-y-2"><Label htmlFor="favicon-fg">{tx('لون النص', 'Text color')}</Label><Input id="favicon-fg" type="color" value={foreground} onChange={(e) => setForeground(e.target.value)} /></div></div>
    <div className="flex items-center justify-center rounded-xl bg-slate-50 p-5"><img src={dataUrl} width="96" height="96" alt={tx('معاينة الأيقونة', 'Icon preview')} /></div>
    <Button type="button" className="w-full" disabled={!safeText} onClick={download}>{tx('تنزيل SVG', 'Download SVG')}</Button>
  </div>;
}

function RegexTester() {
  const { tx } = useText();
  const [pattern, setPattern] = useState('\\btool\\b');
  const [flags, setFlags] = useState('gi');
  const [text, setText] = useState('BMO Tools makes everyday tools simple.');
  const [result, setResult] = useState<{ matches: string[]; truncated: boolean }>({ matches: [], truncated: false });
  const [error, setError] = useState('');
  const [hasRun, setHasRun] = useState(false);
  const activeWorker = useRef<Worker | null>(null);
  const activeTimeout = useRef<number | null>(null);
  useEffect(() => () => {
    activeWorker.current?.terminate();
    if (activeTimeout.current !== null) window.clearTimeout(activeTimeout.current);
  }, []);
  const markDirty = () => {
    setHasRun(false);
    setError('');
    setResult({ matches: [], truncated: false });
  };
  const run = () => {
    activeWorker.current?.terminate();
    if (activeTimeout.current !== null) window.clearTimeout(activeTimeout.current);
    setError('');
    setResult({ matches: [], truncated: false });
    setHasRun(true);
    const unsupported = [...flags].filter((flag) => !'dgimsuvy'.includes(flag));
    if (unsupported.length > 0) {
      setError(tx(`خيارات غير مدعومة: ${[...new Set(unsupported)].join('، ')}. الخيارات المدعومة: d g i m s u v y.`, `Unsupported flag(s): ${[...new Set(unsupported)].join(', ')}. Supported flags: d g i m s u v y.`));
      return;
    }
    const duplicates = [...new Set([...flags].filter((flag, index) => flags.indexOf(flag) !== index))];
    if (duplicates.length > 0) {
      setError(tx(`خيارات مكررة: ${duplicates.join('، ')}. احذف التكرار ثم أعد الاختبار.`, `Duplicate flag(s): ${duplicates.join(', ')}. Remove duplicates and try again.`));
      return;
    }
    const workerSource = `self.onmessage = (event) => { try { const { pattern, flags, text } = event.data; const regex = new RegExp(pattern, flags.includes('g') ? flags : flags + 'g'); const allMatches = [...text.matchAll(regex)]; self.postMessage({ matches: allMatches.slice(0, 100).map((match) => match[0]), truncated: allMatches.length > 100 }); } catch (error) { self.postMessage({ error: error instanceof Error ? error.message : 'Invalid regular expression' }); } };`;
    const workerUrl = URL.createObjectURL(new Blob([workerSource], { type: 'text/javascript' }));
    const worker = new Worker(workerUrl);
    activeWorker.current = worker;
    const timeout = window.setTimeout(() => { worker.terminate(); URL.revokeObjectURL(workerUrl); if (activeWorker.current === worker) activeWorker.current = null; if (activeTimeout.current === timeout) activeTimeout.current = null; setError(tx('تجاوز النمط المهلة الزمنية؛ جرّب نمطاً أبسط.', 'Pattern timed out; try a simpler expression.')); }, 300);
    activeTimeout.current = timeout;
    worker.onmessage = (event: MessageEvent<{ matches?: string[]; truncated?: boolean; error?: string }>) => {
      window.clearTimeout(timeout);
      worker.terminate();
      URL.revokeObjectURL(workerUrl);
      if (activeWorker.current === worker) activeWorker.current = null;
      if (activeTimeout.current === timeout) activeTimeout.current = null;
      if (event.data.error) setError(event.data.error);
      else setResult({ matches: event.data.matches || [], truncated: Boolean(event.data.truncated) });
    };
    worker.onerror = () => {
      window.clearTimeout(timeout);
      worker.terminate();
      URL.revokeObjectURL(workerUrl);
      if (activeWorker.current === worker) activeWorker.current = null;
      if (activeTimeout.current === timeout) activeTimeout.current = null;
      setError(tx('تعذر تشغيل اختبار التعبير النمطي.', 'The regular expression test could not run.'));
    };
    worker.postMessage({ pattern: pattern.slice(0, 256), flags, text: text.slice(0, 10000) });
  };
  return <div className="space-y-4">
    <p className="text-xs leading-5 text-slate-500">{tx('الحد الأقصى للنمط 256 محرفًا وللنص 10000 محرف. يُنفّذ الاختبار محليًا؛ تُعرض أول 100 مطابقة، وتنتهي المهلة بعد 300 مللي ثانية.', 'Limits: 256 characters per pattern and 10,000 characters of test text. Tests run locally; the first 100 matches are shown, and execution times out after 300 ms. Supported flags: d g i m s u v y.')}</p>
    <div className="grid grid-cols-[1fr_100px] gap-3"><div className="space-y-2"><Label htmlFor="regex-pattern">{tx('التعبير النمطي', 'Pattern')}</Label><Input id="regex-pattern" value={pattern} onChange={(e) => { setPattern(e.target.value); markDirty(); }} maxLength={256} className="font-mono" /></div><div className="space-y-2"><Label htmlFor="regex-flags">{tx('الخيارات', 'Flags')}</Label><Input id="regex-flags" value={flags} onChange={(e) => { setFlags(e.target.value); markDirty(); }} maxLength={8} className="font-mono" /></div></div>
    <div className="space-y-2"><Label htmlFor="regex-text">{tx('النص المراد اختباره', 'Test text')}</Label><textarea id="regex-text" rows={5} maxLength={10000} value={text} onChange={(e) => { setText(e.target.value); markDirty(); }} className="w-full rounded-xl border border-slate-200 bg-white p-3 font-mono text-sm outline-none focus-visible:ring-2 focus-visible:ring-blue-500" /></div>
    <Button type="button" className="w-full" onClick={run}>{tx('اختبر النمط', 'Test pattern')}</Button>
    {error && <p role="alert" className="text-sm text-red-700">{error}</p>}
    {result.matches.length > 0 && <div role="status" aria-live="polite" className="space-y-2 rounded-xl border border-emerald-100 bg-emerald-50 p-4"><p className="font-semibold text-emerald-900">{tx('التطابقات', 'Matches')}: {result.matches.length}{result.truncated ? tx(' (تُعرض أول 100؛ توجد نتائج إضافية)', ' (showing the first 100; more matches exist)') : ''}</p><ul className="flex flex-wrap gap-2">{result.matches.map((match, index) => <li key={`${index}-${match}`}><code className="rounded bg-white px-2 py-1 text-xs">{match}</code></li>)}</ul></div>}
    {hasRun && !error && result.matches.length === 0 && <p role="status" className="text-sm text-slate-500">{tx('لم يتم العثور على تطابقات.', 'No matches found.')}</p>}
  </div>;
}

export default function SpecialToolContent({ toolId }: SpecialToolContentProps) {
  switch (toolId) {
    case 'pomodoro-timer': return <PomodoroTimer />;
    case 'stopwatch': return <Stopwatch />;
    case 'typing-speed-test': return <TypingSpeedTest />;
    case 'regex-tester': return <RegexTester />;
    case 'image-resizer':
    case 'image-compressor':
    case 'image-format-converter':
    case 'image-color-sampler':
    case 'image-palette-extractor':
    case 'image-metadata-cleaner':
    case 'image-data-url-builder':
    case 'favicon-maker': return <ImageTools key={toolId} toolId={toolId} />;
    default: return null;
  }
}
