import { useEffect, useMemo, useRef, useState, type ChangeEvent, type FormEvent } from 'react';
import { Download, LockKeyhole, Mic, Pause, Play, RotateCcw, ShieldCheck, SlidersHorizontal, Square } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { useLanguage } from '@/contexts/LanguageContext';
import { secondToolById, type Pair, type SecondField, type SecondTool } from '@/lib/second-tool-catalog';
import { downloadOutput, type OutputFile, type RunResult, zipOutputs } from '@/lib/second-tools/common';
import WebcamRecorderTool from '@/components/webcam-recorder-tool';
import ScreenRecorderTool from '@/components/screen-recorder-tool';
import ImageCompareTool from '@/components/image-compare-tool';
import ImagesToGifTool from '@/components/images-to-gif-tool';
import PhotoEditorTool from '@/components/photo-editor-tool';
import PdfSignTool from '@/components/pdf-sign-tool';
import ImagePaletteTool from '@/components/image-palette-tool';
import ImageRedactTool from '@/components/image-redact-tool';

const localized = (value: Pair, language: 'ar' | 'en') => value[language];
const localText = (language: 'ar' | 'en', en: string, ar: string) => language === 'ar' ? ar : en;
const exactTwoOps = new Set(['videoMerge', 'csvMerge', 'imageCollage', 'pdfInterleaveScans']);
const multiFileOps = new Set(['pdfImagesToPdf']);

function initialValues(tool: SecondTool) {
  return Object.fromEntries(tool.fields.map((field) => [field.key, field.defaultValue ?? ''])) as Record<string, string>;
}
function formatBytes(bytes: number) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / 1024 / 1024).toFixed(2)} MB`;
}
function fileCountLabel(tool: SecondTool, language: 'ar' | 'en') {
  if (tool.op === 'pdfInterleaveScans') return localText(language, 'Choose the front-side scan PDF and the back-side scan PDF below.', 'اختر أدناه ملف مسح الوجه الأمامي وملف مسح الوجه الخلفي.');
  if (multiFileOps.has(tool.op)) return localText(language, 'Choose one or more PNG or JPEG images.', 'اختر صورة PNG أو JPEG واحدة أو أكثر.');
  if (tool.op === 'imagePlaceholder') return localText(language, 'Set the image dimensions, colors and optional caption below.', 'حدّد أبعاد الصورة وألوانها والتعليق الاختياري أدناه.');
  if (!tool.files) return localText(language, 'Paste or enter the content below.', 'الصق المحتوى أو أدخله في الحقول أدناه.');
  if (tool.files === 1) return localText(language, 'Choose one file.', 'اختر ملفًا واحدًا.');
  if (exactTwoOps.has(tool.op)) return localText(language, 'Choose exactly two files.', 'اختر ملفين بالضبط.');
  return localText(language, 'Choose at least two files.', 'اختر ملفين على الأقل.');
}

function ToolField({ field, value, onChange, language, id }: { field: SecondField; value: string; onChange: (value: string) => void; language: 'ar' | 'en'; id: string }) {
  const label = localized(field.label, language);
  return <div className="space-y-2">
    <Label htmlFor={id}>{label}</Label>
    {field.type === 'textarea' ? <Textarea id={id} value={value} onChange={(event) => onChange(event.target.value)} placeholder={field.placeholder ? localized(field.placeholder, language) : undefined} rows={5} className="min-h-28 resize-y" />
      : field.type === 'select' ? <select id={id} value={value} onChange={(event) => onChange(event.target.value)} className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
        {(field.options ?? []).map((option) => <option key={option.value} value={option.value}>{localized(option.label, language)}</option>)}
      </select>
        : <Input id={id} type={field.type === 'password' ? 'password' : field.type === 'color' ? 'color' : field.type === 'number' ? 'number' : 'text'} autoComplete={field.autoComplete} value={value} onChange={(event) => onChange(event.target.value)} min={field.min} max={field.max} step={field.step} placeholder={field.placeholder ? localized(field.placeholder, language) : undefined} className={field.type === 'color' ? 'h-11 cursor-pointer p-1' : ''} />}
  </div>;
}

function ToolRunner({ tool }: { tool: SecondTool }) {
  const { language } = useLanguage();
  const [files, setFiles] = useState<File[]>([]);
  const [qrLogo, setQrLogo] = useState<File | null>(null);
  const [values, setValues] = useState<Record<string, string>>(() => initialValues(tool));
  const [busy, setBusy] = useState(false);
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState('');
  const [result, setResult] = useState<RunResult | null>(null);
  const [pdfSides, setPdfSides] = useState<{ front: File | null; back: File | null }>({ front: null, back: null });
  const fileInput = useRef<HTMLInputElement>(null);
  const qrLogoInput = useRef<HTMLInputElement>(null);
  const frontPdfInput = useRef<HTMLInputElement>(null);
  const backPdfInput = useRef<HTMLInputElement>(null);
  const selectedFilesText = useMemo(() => files.map((file) => `${file.name} · ${formatBytes(file.size)}`), [files]);

  const onSelectFiles = (event: ChangeEvent<HTMLInputElement>) => {
    const selected = Array.from(event.target.files ?? []);
    setFiles(selected);
    setResult(null);
    setError('');
  };
  const onSelectPdfSide = (side: 'front' | 'back', event: ChangeEvent<HTMLInputElement>) => {
    const selected = event.target.files?.[0] ?? null;
    const next = { ...pdfSides, [side]: selected };
    setPdfSides(next);
    setFiles([next.front, next.back].filter((file): file is File => file !== null));
    setResult(null);
    setError('');
  };
  const onSelectQrLogo = (event: ChangeEvent<HTMLInputElement>) => {
    const selected = event.target.files?.[0] ?? null;
    setQrLogo(selected);
    setResult(null);
    setError('');
  };
  const setField = (key: string, value: string) => {
    setValues((current) => ({ ...current, [key]: value }));
    setResult(null);
    setError('');
  };

  const run = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(''); setResult(null); setProgress(0);
    if (tool.files && files.length < tool.files) {
      setError(fileCountLabel(tool, language));
      return;
    }
    if (exactTwoOps.has(tool.op) && files.length !== 2) {
      setError(fileCountLabel(tool, language));
      return;
    }
    if (tool.op === 'videoMerge' && files.some((file) => !file.type.startsWith('video/'))) {
      setError(localText(language, 'Select two video files.', 'اختر ملفي فيديو.'));
      return;
    }
    setBusy(true);
    try {
      let output: RunResult | null = null;
      const onProgress = (value: number) => setProgress(Math.max(0, Math.min(100, value)));
      if (tool.op === 'pdfToExcel' || tool.op === 'bankStatementToCsv') {
        output = await (await import('@/lib/next-tools/pdf-tables')).runNextPdfTableTool(tool, files, values, onProgress);
      } else if (tool.op === 'pdfToPptx') {
        output = await (await import('@/lib/next-tools/pdf-to-pptx')).runNextPdfPptxTool(tool, files, values, onProgress);
      } else if (tool.op === 'pdfProtect' || tool.op === 'pdfUnlock') {
        if (tool.op === 'pdfProtect' && values.password !== values.confirmPassword) throw new Error(localText(language, 'The passwords do not match.', 'كلمتا المرور غير متطابقتين.'));
        const securityValues = tool.op === 'pdfProtect'
          ? { userPassword: values.password, ownerPassword: Array.from(crypto.getRandomValues(new Uint8Array(32)), (byte) => byte.toString(16).padStart(2, '0')).join('') }
          : { password: values.password };
        output = await (await import('@/lib/next-tools/pdf-security')).runPdfSecurityTool(tool.op === 'pdfProtect' ? 'protect' : 'unlock', files[0], securityValues, onProgress);
      } else if (tool.op === 'imageUpscale') {
        output = await (await import('@/lib/next-tools/image-upscale')).runImageUpscaler(files[0], onProgress);
      } else if (tool.op === 'speechToText') {
        output = await (await import('@/lib/next-tools/speech-to-text')).runSpeechToTextTool(files[0], onProgress);
      } else if (tool.op === 'fileInspector') {
        output = await (await import('@/lib/next-tools/file-inspector')).runFileInspectorTool(files);
      } else if (tool.op === 'heicToJpg' || tool.op === 'heicToPdf' || tool.op === 'videoToGif') {
        output = await (await import('@/lib/next-tools/media-conversion')).runNextMediaConversionTool(tool, files, values, onProgress);
      } else if (['mp3ToWav', 'audioCutter', 'audioFade', 'audioCompressor', 'audioNoiseFilter', 'audioPeakNormalize', 'audioToMono', 'audioSplitStereo', 'audioSilenceReport', 'audioInfoStatistics', 'audioWaveform', 'audioVolumeAdjust', 'audioMerge', 'audioReverse', 'audioSpeedChange', 'audioSilenceRemove'].includes(tool.op)) {
        output = await (await import('@/lib/next-tools/audio')).runNextAudioTool(tool, files, values, onProgress);
      } else if (tool.group === 'useful-tools') {
        output = (await import('@/lib/useful-tool-expansion')).runUsefulTool(tool, values);
      } else if (tool.op === 'm4aToMp3' || tool.op === 'videoToMp3') {
        output = await (await import('@/lib/next-tools/mp3-conversion')).runNextMp3Tool(tool, files, values, onProgress);
      } else if (tool.op === 'ocrLocal') {
        output = await (await import('@/lib/next-tools/ocr')).runNextOcrTool(tool, files, values, onProgress);
      } else if (tool.op === 'dxfToSvg') {
        output = await (await import('@/lib/next-tools/cad-dxf')).runNextCadTool(tool, files, values);
      } else if (tool.op === 'modelConvert') {
        output = await (await import('@/lib/next-tools/three-convert')).runNextThreeTool(tool, files, values);
      } else if (tool.op === 'currencyConverter') {
        output = await (await import('@/lib/next-tools/currency')).runNextCurrencyTool(tool, files, values);
      } else if (['jsonToXml', 'htmlFormatter', 'cssMinifier', 'sqlFormatter', 'qrGenerator', 'barcodeGenerator', 'invoiceGenerator', 'resumeGenerator'].includes(tool.op)) {
        const inputFiles = tool.op === 'qrGenerator' ? (qrLogo ? [qrLogo] : []) : files;
        output = await (await import('@/lib/next-tools/developer-generators')).runNextDevGeneratorTool(tool, inputFiles, values);
      } else if (tool.group === 'documents') {
        output = tool.op.startsWith('pdf') ? await (await import('@/lib/second-tools/pdf')).runPdfTool(tool, files, values, onProgress) : await (await import('@/lib/second-tools/office')).runOfficeTool(tool, files, values);
      } else if (tool.group === 'spreadsheets') {
        output = await (await import('@/lib/second-tools/spreadsheets')).runSpreadsheetTool(tool, files, values);
      } else if (tool.group === 'image-editing') {
        output = await (await import('@/lib/second-tools/images')).runImageTool(tool, files, values);
      } else if (tool.group === 'video-editing') {
        output = await (await import('@/lib/second-tools/video')).runVideoTool(tool, files, values, onProgress);
      }
      if (!output || !output.files.length) throw new Error(localText(language, 'No output was produced for this operation.', 'لم تُنشأ نتيجة لهذه العملية.'));
      setResult(output); setProgress(100);
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : localText(language, 'The operation could not be completed.', 'تعذر إكمال العملية.'));
    } finally { setBusy(false); }
  };

  const reset = () => {
    setFiles([]); setValues(initialValues(tool)); setResult(null); setError(''); setProgress(0);
    setQrLogo(null);
    setPdfSides({ front: null, back: null });
    if (fileInput.current) fileInput.current.value = '';
    if (qrLogoInput.current) qrLogoInput.current.value = '';
    if (frontPdfInput.current) frontPdfInput.current.value = '';
    if (backPdfInput.current) backPdfInput.current.value = '';
  };
  const downloadZip = async () => {
    if (!result || result.files.length < 2) return;
    const archive = await zipOutputs(result.files, `${tool.id}-results.zip`);
    downloadOutput(archive);
  };

  return <section className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-8" aria-labelledby="tool-runner-title">
    <div className="mb-6 flex items-start gap-3">
      <span className="mt-0.5 flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-blue-50 text-blue-700"><SlidersHorizontal size={20} /></span>
      <div><h2 id="tool-runner-title" className="text-lg font-bold text-slate-950">{localText(language, 'Use this tool', 'استخدم الأداة')}</h2><p className="mt-1 text-sm leading-6 text-slate-500">{fileCountLabel(tool, language)}</p></div>
    </div>
    {(tool.op === 'speechToText' || tool.op === 'pdfProtect' || tool.op === 'pdfUnlock' || tool.op === 'videoConvert' || tool.op === 'videoPanZoom' || tool.op === 'pdfExtractAttachments' || tool.op === 'videoExtractFrames' || tool.op === 'imageBatchWatermark') && <p className="mb-5 rounded-xl border border-blue-100 bg-blue-50 px-4 py-3 text-xs leading-5 text-blue-900">
      {tool.op === 'speechToText' ? localText(language, 'First use downloads a public multilingual Whisper model into browser cache. Audio stays on your device; the generated transcript may need corrections.', 'ينزّل أول استخدام نموذج Whisper متعدد اللغات إلى ذاكرة المتصفح. يبقى الصوت على جهازك، وقد يحتاج التفريغ الآلي إلى تصحيح.')
        : tool.op === 'videoConvert' ? localText(language, 'MP4 export appears only when this browser supports the required MediaRecorder codec. WebM is the portable fallback; the source must also be playable in this browser.', 'يعمل إخراج MP4 فقط إذا دعم هذا المتصفح ترميز MediaRecorder المطلوب. WebM هو الخيار الأكثر توافقًا، ويجب أن يكون المصدر قابلًا للتشغيل في المتصفح.')
        : tool.op === 'videoPanZoom' ? localText(language, 'Pan and zoom are interpolated from the first to last frame. Limits: 512 MiB, 180 seconds and 16 megapixels per source frame. Audio is retained when the browser supports capture; otherwise output may be silent. Rendering takes about as long as the clip.', 'يتحرك القص والتكبير تدريجيًا من أول إطار لآخره. الحدود: 512 ميبيبايت و180 ثانية و16 ميغابكسل لكل إطار مصدر. يُحفظ الصوت إذا دعم المتصفح التقاطه؛ وإلا فقد يكون الناتج صامتًا. تستغرق المعالجة مدة قريبة من مدة المقطع.')
          : tool.op === 'pdfExtractAttachments' ? localText(language, 'Supports files in the PDF EmbeddedFiles name tree, not file-attachment annotations. Encrypted PDFs and unsupported filters are rejected. Parsing may use additional memory or CPU. Attachments are not scanned; do not open unexpected files.', 'تدعم الملفات الموجودة في شجرة EmbeddedFiles داخل PDF، لا مرفقات التعليقات. تُرفض ملفات PDF المشفّرة والمرشحات غير المدعومة. قد يستهلك التحليل ذاكرة أو معالجة إضافية. لا تُفحص المرفقات؛ لا تفتح ملفات غير متوقعة.')
            : tool.op === 'videoExtractFrames' ? localText(language, 'Frames are timestamped PNGs. Limits: 512 MiB input, 30-minute video, 120 frames, 4096 px per side and 64 MiB combined output. Processing stays in this browser.', 'الإطارات ملفات PNG مؤرخة. الحدود: 512 ميبيبايت للإدخال، وفيديو مدته 30 دقيقة، و120 إطارًا، و4096 بكسل لكل جانب، و64 ميبيبايت لإجمالي الإخراج. المعالجة في هذا المتصفح.')
              : tool.op === 'imageBatchWatermark' ? localText(language, 'Choose at least two images. PNG copies preserve decoded dimensions and transparency; animation and metadata are not preserved. Limits: 100 images, 64 MiB per input, 128 MiB total input/output, 10,000 px per side, 40 megapixels per image and 256 MiB estimated working memory. Processing is local.', 'اختر صورتين على الأقل. تحافظ نسخ PNG على الأبعاد المفكوكة والشفافية؛ ولا تُحفظ الحركة أو البيانات الوصفية. الحدود: 100 صورة، و64 ميبيبايت لكل إدخال، و128 ميبيبايت لإجمالي الإدخال والإخراج، و10,000 بكسل لكل جانب، و40 ميغابكسل للصورة، و256 ميبيبايت لذاكرة العمل المقدّرة. المعالجة محلية.')
          : localText(language, 'The PDF is rewritten locally. Existing digital signatures may become invalid after rewriting.', 'يُعاد إنشاء ملف PDF محليًا. وقد تصبح التوقيعات الرقمية الموجودة غير صالحة بعد إعادة الكتابة.')}
    </p>}
    {['audioInfoStatistics', 'audioWaveform', 'audioVolumeAdjust', 'audioMerge', 'audioReverse', 'audioSpeedChange', 'audioSilenceRemove'].includes(tool.op) && <p className="mb-5 rounded-xl border border-blue-100 bg-blue-50 px-4 py-3 text-xs leading-5 text-blue-900">
      {tool.op === 'audioVolumeAdjust'
        ? localText(language, 'Audio stays in this browser. Limits: 100 MiB per input and 60 minutes; increasing gain can clip peaks and distort the sound.', 'يبقى الصوت داخل هذا المتصفح. الحدود: 100 ميبيبايت و60 دقيقة؛ رفع الكسب قد يسبب قص القمم وتشويه الصوت.')
        : tool.op === 'audioMerge' ? localText(language, 'Choose 2–8 files in the order to join. Inputs must share the same sample rate and channel count. Limits: 100 MiB total input, 60 minutes combined and 96 MiB decoded PCM.', 'اختر من ملفين إلى 8 ملفات بالترتيب المطلوب. يجب تطابق معدل العينات وعدد القنوات. الحدود: 100 ميبيبايت إجمالًا و60 دقيقة و96 ميبيبايت لذاكرة PCM المفكوكة.')
          : tool.op === 'audioSpeedChange' ? localText(language, 'Speed changes from 0.5× to 2× by altering the WAV sample rate, so pitch changes too. Limits: 100 MiB input and 60 minutes.', 'تتغير السرعة من 0.5× إلى 2× بتعديل معدل عينات WAV، ولذلك تتغير طبقة الصوت أيضًا. الحدود: 100 ميبيبايت و60 دقيقة.')
            : tool.op === 'audioSilenceRemove' ? localText(language, 'Detection uses 100 ms RMS windows; cut points are approximate and low-level wanted speech may be removed. Review the result. Limits: 100 MiB and 60 minutes.', 'يعتمد الاكتشاف على نوافذ RMS مدتها 100 مللي ثانية؛ نقاط القص تقريبية وقد يُحذف كلام هادئ مرغوب. راجع النتيجة. الحدود: 100 ميبيبايت و60 دقيقة.')
              : localText(language, 'Audio is processed locally in this browser; limits are 100 MiB input and 60 minutes. Level statistics are sampled, and waveform output is an amplitude envelope rather than a spectrogram.', 'تتم معالجة الصوت محليًا في هذا المتصفح؛ الحدود 100 ميبيبايت و60 دقيقة. تُؤخذ مستويات الصوت بالعينات، والموجة غلاف للسعة وليست مخططًا طيفيًا.')}
    </p>}
    {tool.op === 'imageBatchResize' && <p className="mb-5 rounded-xl border border-blue-100 bg-blue-50 px-4 py-3 text-xs leading-5 text-blue-900">
      {localText(language, 'JPG uses a white background because it cannot store transparency. PNG and WebP retain canvas transparency when supported. Quality affects JPG/WebP; PNG ignores it. Maximum dimensions are 1–10,000 px per side. Canvas export may not preserve animation, metadata, or source-specific features, and the selected browser must support the requested encoder.', 'يستخدم JPG خلفية بيضاء لأنه لا يدعم الشفافية. يحافظ PNG وWebP على شفافية Canvas عند دعمهما. تؤثر الجودة في JPG وWebP ولا تُستخدم مع PNG. الأبعاد القصوى من 1 إلى 10,000 بكسل لكل جانب. قد لا يحافظ تصدير Canvas على الحركة أو البيانات الوصفية أو الميزات الخاصة بالمصدر، ويجب أن يدعم المتصفح الترميز المطلوب.')}
    </p>}
    {tool.op === 'imageWebpOptimizer' && <p className="mb-5 rounded-xl border border-amber-100 bg-amber-50 px-4 py-3 text-xs leading-5 text-amber-950">
      {localText(language, 'WebP is not guaranteed to be smaller: for some images the output can be larger than the original. This tool requires browser support for image decoding, Canvas, and WebP export.', 'لا يضمن WebP أن يكون أصغر: قد يكون الناتج أكبر من الملف الأصلي لبعض الصور. تتطلب هذه الأداة دعم المتصفح لفك الصور وCanvas وتصدير WebP.')}
    </p>}
    {tool.op === 'imageCircleCrop' && <p className="mb-5 rounded-xl border border-blue-100 bg-blue-50 px-4 py-3 text-xs leading-5 text-blue-900">
      {localText(language, 'The crop is centered and uses the shorter decoded side as the circle diameter. PNG output keeps the source alpha and transparent pixels outside the circle. Limits: 64 MiB input, 20,000 px per decoded side, and 100 megapixels after decoding. Animation and metadata are not preserved.', 'القص متمركز ويستخدم أقصر ضلع مفكوك كقطر للدائرة. يحافظ PNG على شفافية المصدر والبكسلات الشفافة خارج الدائرة. الحدود: 64 ميبيبايت للإدخال، و20,000 بكسل لكل ضلع مفكوك، و100 ميغابكسل بعد فك الترميز. لا تُحفظ الحركة أو البيانات الوصفية.')}
    </p>}
    {(tool.op === 'imageBatchRotate' || tool.op === 'imageBatchFlip' || tool.op === 'imageBatchCrop') && <p className="mb-5 rounded-xl border border-blue-100 bg-blue-50 px-4 py-3 text-xs leading-5 text-blue-900">
      {localText(language, 'Choose at least two images. PNG preserves transparency; images are processed one at a time locally. Animation and metadata are not preserved. Limits: 100 images; 64 MiB per input and 128 MiB total; 10,000 px per side and 40 megapixels per image after decoding, subject to a stricter 256 MiB estimated working-memory ceiling; 128 MiB per PNG and combined output.', 'اختر صورتين على الأقل. يحافظ PNG على الشفافية؛ وتُعالج الصور واحدة تلو الأخرى محليًا. لا تُحفظ الحركة أو البيانات الوصفية. الحدود: 100 صورة؛ و64 ميبيبايت لكل إدخال و128 ميبيبايت إجمالًا؛ و10,000 بكسل لكل جانب و40 ميغابكسل للصورة بعد فك الترميز، مع حد ذاكرة عمل مقدّرة قد يكون أشد تقييدًا قدره 256 ميبيبايت؛ و128 ميبيبايت لكل PNG ولإجمالي الإخراج.')}
    </p>}
    {['imageBatchRotateFree', 'imageBatchFilter', 'imageBatchPadding', 'imageBatchRounded', 'imageBatchFillBackground'].includes(tool.op) && <p className="mb-5 rounded-xl border border-blue-100 bg-blue-50 px-4 py-3 text-xs leading-5 text-blue-900">
      {tool.op === 'imageBatchFillBackground'
        ? localText(language, 'Choose 2–100 images. The selected color is placed behind each image, so the PNG copies have an opaque background. Processing is local and sequential; animation and metadata are not preserved. Limits: 64 MiB per input, 128 MiB total input and 128 MiB total PNG output, 10,000 px per source side and 40 megapixels per decoded source/output; estimated browser memory may be more restrictive.', 'اختر من صورتين إلى 100 صورة. يوضع اللون المحدد خلف كل صورة، لذلك تكون نسخ PNG ذات خلفية معتمة. تتم المعالجة محليًا وبالتتابع؛ ولا تُحفظ الحركة أو البيانات الوصفية. الحدود: 64 ميبيبايت لكل إدخال، و128 ميبيبايت إجمالًا للإدخال و128 ميبيبايت لإخراج PNG، و10,000 بكسل لكل ضلع مصدر و40 ميغابكسل لكل صورة مفكوكة أو ناتجة؛ وقد تكون ذاكرة المتصفح أكثر تقييدًا.')
        : localText(language, 'Choose 2–100 images. PNG copies are processed one at a time locally; animation and metadata are not preserved. Transparency is retained where the selected edit allows it. Limits: 64 MiB per input, 128 MiB total input and 128 MiB total PNG output, 10,000 px per source side and 40 megapixels per decoded source/output; estimated browser memory may be more restrictive.', 'اختر من صورتين إلى 100 صورة. تُعالج نسخ PNG واحدة تلو الأخرى محليًا؛ ولا تُحفظ الحركة أو البيانات الوصفية. تُحفظ الشفافية حيثما يسمح التعديل المحدد. الحدود: 64 ميبيبايت لكل إدخال، و128 ميبيبايت إجمالًا للإدخال و128 ميبيبايت لإخراج PNG، و10,000 بكسل لكل ضلع مصدر و40 ميغابكسل لكل صورة مفكوكة أو ناتجة؛ وقد تكون ذاكرة المتصفح أكثر تقييدًا.')}
    </p>}
    {['imageBatchBrightness', 'imageBatchContrast', 'imageBatchSaturation', 'imageBatchHue', 'imageBatchBlur', 'imageBatchPixelate', 'imageBatchTrimTransparent', 'imageBatchRemoveMetadata', 'imageBatchAlphaMask'].includes(tool.op) && <p className="mb-5 rounded-xl border border-blue-100 bg-blue-50 px-4 py-3 text-xs leading-5 text-blue-900">
      {localText(language, 'Choose 2–100 images. These tools process images one at a time locally and produce PNG files; animation is reduced to one decoded frame and original metadata is not retained. Transparency is kept except for alpha-mask output. Most operations allow 40 megapixels per image; transparent-border trimming and alpha masks are limited to 10 megapixels. Limits: 64 MiB per input, 128 MiB total input and PNG output, 10,000 px per side; browser memory may be more restrictive.', 'اختر من صورتين إلى 100 صورة. تُعالج هذه الأدوات الصور واحدة تلو الأخرى محليًا وتنتج ملفات PNG؛ وتُختزل الحركة إلى إطار واحد يفكّه المتصفح ولا تُحفظ البيانات الوصفية الأصلية. تُحفظ الشفافية باستثناء أقنعة ألفا. الحد الأقصى لمعظم العمليات 40 ميغابكسل للصورة؛ أما قص الحواف الشفافة وأقنعة ألفا فحدهما 10 ميغابكسل. الحدود: 64 ميبيبايت لكل إدخال، و128 ميبيبايت إجمالًا للإدخال وإخراج PNG، و10,000 بكسل لكل ضلع؛ وقد تكون ذاكرة المتصفح أكثر تقييدًا.')}
    </p>}
    {tool.op === 'pdfPageReport' && <p className="mb-5 rounded-xl border border-amber-100 bg-amber-50 px-4 py-3 text-xs leading-5 text-amber-950">
      {localText(language, 'MediaBox and CropBox can differ; the report shows both boxes and only labels a standard paper size when the measured box matches within the stated tolerance.', 'قد يختلف MediaBox عن CropBox؛ يعرض التقرير المربعين ولا يذكر اسم ورق قياسيًا إلا عند مطابقة أبعاد المربع ضمن السماحية المحددة.')}
    </p>}
    {tool.op === 'pdfNUp' && <p className="mb-5 rounded-xl border border-amber-100 bg-amber-50 px-4 py-3 text-xs leading-5 text-amber-950">
      {localText(language, 'Encrypted PDFs are rejected. Pages are embedded as visual content, so hyperlinks, annotations, interactive forms, and digital signatures are not preserved. Limits: 64 MiB input, 10,000 pages, and a gap of 0–72 PDF points.', 'تُرفض ملفات PDF المشفرة. تُضمّن الصفحات كمحتوى مرئي، لذلك لا تُحفظ الروابط أو التعليقات أو النماذج التفاعلية أو التوقيعات الرقمية. الحدود: 64 ميبيبايت للإدخال، و10000 صفحة، وفاصل من 0 إلى 72 نقطة PDF.')}
    </p>}
    <form onSubmit={run}>
      <fieldset disabled={busy} className="space-y-6">
      {!!tool.files && tool.op === 'pdfInterleaveScans' ? <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor={`front-file-${tool.id}`}>{localText(language, 'Front-side scan PDF', 'ملف مسح الوجه الأمامي')}</Label>
          <input ref={frontPdfInput} id={`front-file-${tool.id}`} type="file" accept={tool.accept || undefined} onChange={(event) => onSelectPdfSide('front', event)} className="block w-full cursor-pointer text-sm text-slate-600 file:me-3 file:rounded-xl file:border-0 file:bg-blue-700 file:px-4 file:py-2.5 file:font-semibold file:text-white hover:file:bg-blue-800" />
          <p className="truncate text-xs text-slate-500">{pdfSides.front ? `${pdfSides.front.name} · ${formatBytes(pdfSides.front.size)}` : localText(language, 'The PDF containing the front sides.', 'ملف PDF الذي يحتوي على أوجه الصفحات الأمامية.')}</p>
        </div>
        <div className="space-y-2">
          <Label htmlFor={`back-file-${tool.id}`}>{localText(language, 'Back-side scan PDF', 'ملف مسح الوجه الخلفي')}</Label>
          <input ref={backPdfInput} id={`back-file-${tool.id}`} type="file" accept={tool.accept || undefined} onChange={(event) => onSelectPdfSide('back', event)} className="block w-full cursor-pointer text-sm text-slate-600 file:me-3 file:rounded-xl file:border-0 file:bg-blue-700 file:px-4 file:py-2.5 file:font-semibold file:text-white hover:file:bg-blue-800" />
          <p className="truncate text-xs text-slate-500">{pdfSides.back ? `${pdfSides.back.name} · ${formatBytes(pdfSides.back.size)}` : localText(language, 'The PDF containing the back sides.', 'ملف PDF الذي يحتوي على أوجه الصفحات الخلفية.')}</p>
        </div>
        <p className="text-xs text-slate-500 sm:col-span-2">{localText(language, 'Files stay on your device and are processed in this browser.', 'تبقى الملفات على جهازك وتُعالج داخل هذا المتصفح.')}</p>
      </div> : !!tool.files && <div className="space-y-2">
        <Label htmlFor={`file-${tool.id}`}>{localText(language, 'Select file(s)', 'اختر الملف أو الملفات')}</Label>
        <div className="rounded-2xl border border-dashed border-slate-300 bg-slate-50 p-4 sm:p-5">
          <input ref={fileInput} id={`file-${tool.id}`} type="file" accept={tool.accept || undefined} multiple={tool.files > 1 || multiFileOps.has(tool.op)} onChange={onSelectFiles} className="block w-full cursor-pointer text-sm text-slate-600 file:me-3 file:rounded-xl file:border-0 file:bg-blue-700 file:px-4 file:py-2.5 file:font-semibold file:text-white hover:file:bg-blue-800" />
          <p className="mt-2 text-xs text-slate-500">{localText(language, 'Files stay on your device and are processed in this browser.', 'تبقى الملفات على جهازك وتُعالج داخل هذا المتصفح.')}</p>
          {selectedFilesText.length > 0 && <ul className="mt-3 space-y-1 text-xs text-slate-600">{selectedFilesText.map((item, index) => <li key={`${item}-${index}`} className="truncate">{item}</li>)}</ul>}
        </div>
      </div>}
      {tool.op === 'qrGenerator' && <div className="space-y-2">
        <Label htmlFor={`qr-logo-${tool.id}`}>{localText(language, 'Add a photo or company logo (optional)', 'أضف صورتك أو شعار شركتك (اختياري)')}</Label>
        <div className="rounded-2xl border border-dashed border-slate-300 bg-slate-50 p-4">
          <input ref={qrLogoInput} id={`qr-logo-${tool.id}`} type="file" accept="image/png,image/jpeg,image/webp,.png,.jpg,.jpeg,.webp" onChange={onSelectQrLogo} className="block w-full cursor-pointer text-sm text-slate-600 file:me-3 file:rounded-xl file:border-0 file:bg-blue-700 file:px-4 file:py-2.5 file:font-semibold file:text-white hover:file:bg-blue-800" />
          <p className="mt-2 text-xs leading-5 text-slate-500">{qrLogo ? `${qrLogo.name} · ${formatBytes(qrLogo.size)}` : localText(language, 'PNG, JPG or WebP; up to 5 MiB. The image is embedded in the QR and processed only in this browser. Test scanning before printing.', 'PNG أو JPG أو WebP؛ حتى 5 ميبيبايت. تُضمّن الصورة في رمز QR وتُعالج داخل هذا المتصفح فقط. اختبر مسحه قبل الطباعة.')}</p>
        </div>
      </div>}
      {tool.fields.length > 0 && <div className="grid gap-4 sm:grid-cols-2">
        {tool.fields.map((field) => <div key={field.key} className={field.type === 'textarea' ? 'sm:col-span-2' : ''}>
          <ToolField id={`${tool.id}-${field.key}`} field={field} value={values[field.key] ?? ''} onChange={(value) => setField(field.key, value)} language={language} />
        </div>)}
      </div>}
      <div className="flex flex-col gap-3 sm:flex-row">
        <Button type="submit" disabled={busy} className="min-h-11 flex-1 rounded-xl">
          {busy ? localText(language, 'Processing…', 'جارٍ التنفيذ…') : localText(language, 'Run tool', 'تشغيل الأداة')}
        </Button>
        <Button type="button" variant="outline" disabled={busy} onClick={reset} className="min-h-11 rounded-xl"><RotateCcw size={16} className="me-2" />{localText(language, 'Reset', 'إعادة ضبط')}</Button>
      </div>
      </fieldset>
    </form>
    {busy && <div className="mt-5 space-y-2" role="status" aria-live="polite">
      <div className="flex justify-between text-xs font-medium text-slate-600"><span>{localText(language, 'Working locally in your browser', 'تتم المعالجة محليًا في المتصفح')}</span><span>{progress}%</span></div>
      <progress className="h-2 w-full overflow-hidden rounded-full accent-blue-700" max={100} value={progress} />
      {tool.group === 'video-editing' && <p className="text-xs leading-5 text-slate-500">{localText(language, 'Short clips work best; browser rendering can take about as long as the clip.', 'المقاطع القصيرة أفضل؛ وقد تستغرق معالجة المتصفح مدة قريبة من مدة المقطع.')}</p>}
    </div>}
    {error && <p role="alert" className="mt-5 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm leading-6 text-rose-800">{error}</p>}
    {result && <div className="mt-6 rounded-2xl border border-emerald-200 bg-emerald-50/70 p-4 sm:p-5" role="status" aria-live="polite">
      <div className="flex items-start gap-3"><ShieldCheck size={19} className="mt-0.5 shrink-0 text-emerald-700" /><div className="min-w-0 flex-1"><h3 className="font-bold text-emerald-950">{localText(language, 'Done', 'اكتمل التنفيذ')}</h3><p className="mt-1 text-sm leading-6 text-emerald-900">{result.summary}</p></div></div>
      {result.detail && <details className="mt-3"><summary className="cursor-pointer text-sm font-semibold text-emerald-900">{localText(language, 'Show details', 'عرض التفاصيل')}</summary><pre className="mt-2 max-h-72 overflow-auto whitespace-pre-wrap rounded-xl bg-white/80 p-3 text-xs leading-5 text-slate-700">{result.detail}</pre></details>}
      <ul className="mt-4 space-y-2">{result.files.map((output: OutputFile, index: number) => <li key={`${output.name}-${index}`} className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-emerald-100 bg-white px-3 py-2.5">
        <span className="min-w-0 flex-1 truncate text-sm font-medium text-slate-700">{output.name}<span className="ms-2 text-xs text-slate-400">{formatBytes(output.blob.size)}</span></span>
        <Button type="button" variant="outline" size="sm" onClick={() => downloadOutput(output)} className="rounded-lg"><Download size={15} className="me-1.5" />{localText(language, 'Download', 'تنزيل')}</Button>
      </li>)}</ul>
      {result.files.length > 1 && <Button type="button" variant="outline" onClick={() => void downloadZip()} className="mt-3 w-full rounded-xl border-emerald-300 bg-white">{localText(language, 'Download all as ZIP', 'تنزيل الكل كملف ZIP')}</Button>}
    </div>}
    <div className="mt-5 flex items-start gap-2 rounded-xl bg-slate-50 px-3 py-3 text-xs leading-5 text-slate-600"><LockKeyhole size={15} className="mt-0.5 shrink-0 text-slate-500" /><p>{localText(language, 'Processing runs locally in your browser. Output format and feature support depend on your browser.', 'تُجرى المعالجة محليًا في متصفحك. وتعتمد صيغة الإخراج ودعم الميزات على المتصفح.')}</p></div>
  </section>;
}

type Phase = 'idle' | 'recording' | 'paused' | 'finalizing' | 'done';
type RecorderCopy = {
  title: string; intro: string; start: string; pause: string; resume: string; stop: string;
  newTake: string; download: string; elapsed: string; privateNote: string; unsupported: string;
  denied: string; noDevice: string; failed: string; finishing: string; ready: string;
};

const copy: Record<'en' | 'ar', RecorderCopy> = {
  en: {
    title: 'Record audio from your microphone',
    intro: 'Allow microphone access when asked, then record a voice note. Pause, resume, preview, and download the recording.',
    start: 'Start recording', pause: 'Pause', resume: 'Resume', stop: 'Stop', newTake: 'New recording',
    download: 'Download recording', elapsed: 'Elapsed time',
    privateNote: 'Recording is created in this browser and is not uploaded. Your browser may store microphone permission for this site.',
    unsupported: 'This browser does not support microphone recording with MediaRecorder.',
    denied: 'Microphone permission was denied. Allow microphone access in your browser and try again.',
    noDevice: 'No microphone was found or it is unavailable.', failed: 'The recording could not be started. Check your microphone and try again.',
    finishing: 'Preparing your recording…', ready: 'Recording is ready. Preview it or download the local audio file.',
  },
  ar: {
    title: 'سجّل الصوت من الميكروفون',
    intro: 'اسمح باستخدام الميكروفون عند ظهور الطلب، ثم سجّل ملاحظة صوتية. يمكنك الإيقاف المؤقت والاستئناف والمعاينة والتنزيل.',
    start: 'بدء التسجيل', pause: 'إيقاف مؤقت', resume: 'استئناف', stop: 'إيقاف التسجيل', newTake: 'تسجيل جديد',
    download: 'تنزيل التسجيل', elapsed: 'الوقت المنقضي',
    privateNote: 'يُنشأ التسجيل داخل هذا المتصفح ولا يُرفع إلى خادم. قد يحفظ المتصفح إذن استخدام الميكروفون لهذا الموقع.',
    unsupported: 'هذا المتصفح لا يدعم التسجيل من الميكروفون باستخدام MediaRecorder.',
    denied: 'لم يُسمح باستخدام الميكروفون. اسمح بالوصول إليه في المتصفح ثم حاول مرة أخرى.',
    noDevice: 'لم يتم العثور على ميكروفون أو أنه غير متاح.', failed: 'تعذر بدء التسجيل. تحقق من الميكروفون ثم حاول مرة أخرى.',
    finishing: 'جارٍ تجهيز التسجيل…', ready: 'التسجيل جاهز. استمع إليه أو نزّل الملف الصوتي المحلي.',
  },
};

function preferredMimeType(): string | undefined {
  if (typeof MediaRecorder === 'undefined') return undefined;
  return ['audio/webm;codecs=opus', 'audio/ogg;codecs=opus', 'audio/mp4']
    .find((type) => MediaRecorder.isTypeSupported(type));
}
function extensionFor(type: string): string {
  if (type.includes('ogg')) return 'ogg';
  if (type.includes('mp4')) return 'm4a';
  return 'webm';
}
function formatDuration(ms: number, language: 'en' | 'ar') {
  const total = Math.floor(ms / 1000);
  const minutes = Math.floor(total / 60).toString().padStart(2, '0');
  const seconds = (total % 60).toString().padStart(2, '0');
  return language === 'ar' ? `${minutes}:${seconds}` : `${minutes}:${seconds}`;
}

function VoiceRecorderTool() {
  const { language } = useLanguage();
  const t = copy[language];
  const [phase, setPhase] = useState<Phase>('idle');
  const [elapsedMs, setElapsedMs] = useState(0);
  const [audioUrl, setAudioUrl] = useState('');
  const [audioType, setAudioType] = useState('audio/webm');
  const [error, setError] = useState('');
  const streamRef = useRef<MediaStream | null>(null);
  const recorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<BlobPart[]>([]);
  const urlRef = useRef('');
  const startedAtRef = useRef(0);
  const accumulatedMsRef = useRef(0);
  const mountedRef = useRef(true);

  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
      const recorder = recorderRef.current;
      if (recorder && recorder.state !== 'inactive') {
        try { recorder.stop(); } catch { /* already stopped */ }
      }
      streamRef.current?.getTracks().forEach((track) => track.stop());
      if (urlRef.current) URL.revokeObjectURL(urlRef.current);
    };
  }, []);

  useEffect(() => {
    if (phase !== 'recording') return;
    const timer = window.setInterval(() => setElapsedMs(accumulatedMsRef.current + Date.now() - startedAtRef.current), 200);
    return () => window.clearInterval(timer);
  }, [phase]);

  const clearRecording = () => {
    if (urlRef.current) URL.revokeObjectURL(urlRef.current);
    urlRef.current = '';
    setAudioUrl(''); setError(''); setElapsedMs(0); accumulatedMsRef.current = 0; startedAtRef.current = 0;
    chunksRef.current = []; setPhase('idle');
  };

  const stopTracks = () => {
    streamRef.current?.getTracks().forEach((track) => track.stop());
    streamRef.current = null;
  };

  const startRecording = async () => {
    setError('');
    if (!navigator.mediaDevices?.getUserMedia || typeof MediaRecorder === 'undefined') {
      setError(t.unsupported); return;
    }
    clearRecording();
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true },
      });
      if (!mountedRef.current) {
        stream.getTracks().forEach((track) => track.stop());
        return;
      }
      streamRef.current = stream;
      const mimeType = preferredMimeType();
      const recorder = mimeType ? new MediaRecorder(stream, { mimeType }) : new MediaRecorder(stream);
      chunksRef.current = [];
      recorderRef.current = recorder;
      recorder.addEventListener('dataavailable', (event) => {
        if (event.data.size) chunksRef.current.push(event.data);
      });
      recorder.addEventListener('error', () => {
        stopTracks();
        if (mountedRef.current) { setError(t.failed); setPhase('idle'); }
      });
      recorder.addEventListener('stop', () => {
        stopTracks();
        const type = recorder.mimeType || mimeType || 'audio/webm';
        const blob = new Blob(chunksRef.current, { type });
        if (!mountedRef.current) return;
        if (!blob.size) {
          setError(t.failed); setPhase('idle'); return;
        }
        const url = URL.createObjectURL(blob);
        urlRef.current = url;
        setAudioType(type); setAudioUrl(url); setPhase('done');
      }, { once: true });
      accumulatedMsRef.current = 0;
      startedAtRef.current = Date.now();
      setElapsedMs(0);
      recorder.start(250);
      setPhase('recording');
    } catch (cause) {
      stopTracks();
      const name = cause instanceof DOMException ? cause.name : '';
      setError(name === 'NotAllowedError' || name === 'SecurityError' ? t.denied : name === 'NotFoundError' || name === 'DevicesNotFoundError' ? t.noDevice : t.failed);
      setPhase('idle');
    }
  };

  const pauseRecording = () => {
    const recorder = recorderRef.current;
    if (!recorder || recorder.state !== 'recording') return;
    accumulatedMsRef.current += Date.now() - startedAtRef.current;
    setElapsedMs(accumulatedMsRef.current);
    recorder.pause(); setPhase('paused');
  };

  const resumeRecording = () => {
    const recorder = recorderRef.current;
    if (!recorder || recorder.state !== 'paused') return;
    startedAtRef.current = Date.now();
    recorder.resume(); setPhase('recording');
  };

  const stopRecording = () => {
    const recorder = recorderRef.current;
    if (!recorder || recorder.state === 'inactive') return;
    if (recorder.state === 'recording') accumulatedMsRef.current += Date.now() - startedAtRef.current;
    setElapsedMs(accumulatedMsRef.current); setPhase('finalizing');
    recorder.stop();
  };

  const download = () => {
    if (!audioUrl) return;
    const anchor = document.createElement('a');
    anchor.href = audioUrl;
    anchor.download = `bmo-voice-recording.${extensionFor(audioType)}`;
    document.body.appendChild(anchor); anchor.click(); anchor.remove();
  };

  return <section className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-8" aria-labelledby="voice-recorder-title" dir={language === 'ar' ? 'rtl' : 'ltr'}>
    <div className="mb-6 flex items-start gap-3">
      <span className="mt-0.5 flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-rose-50 text-rose-700"><Mic size={20} /></span>
      <div>
        <h2 id="voice-recorder-title" className="text-lg font-bold text-slate-950">{t.title}</h2>
        <p className="mt-1 text-sm leading-6 text-slate-500">{t.intro}</p>
      </div>
    </div>
    <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5 text-center">
      <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">{t.elapsed}</p>
      <p className="mt-2 font-mono text-4xl font-bold tabular-nums text-slate-900" aria-live="off">{formatDuration(elapsedMs, language)}</p>
      <div className="mt-5 flex flex-wrap justify-center gap-3">
        {phase === 'idle' && <Button type="button" onClick={() => void startRecording()} className="min-h-11 rounded-xl bg-rose-600 hover:bg-rose-700"><Mic size={17} className="me-2" />{t.start}</Button>}
        {phase === 'recording' && <>
          <Button type="button" variant="outline" onClick={pauseRecording} className="min-h-11 rounded-xl"><Pause size={17} className="me-2" />{t.pause}</Button>
          <Button type="button" onClick={stopRecording} className="min-h-11 rounded-xl bg-rose-600 hover:bg-rose-700"><Square size={16} className="me-2" />{t.stop}</Button>
        </>}
        {phase === 'paused' && <>
          <Button type="button" onClick={resumeRecording} className="min-h-11 rounded-xl"><Play size={17} className="me-2" />{t.resume}</Button>
          <Button type="button" variant="outline" onClick={stopRecording} className="min-h-11 rounded-xl"><Square size={16} className="me-2" />{t.stop}</Button>
        </>}
        {phase === 'done' && <>
          <Button type="button" onClick={download} className="min-h-11 rounded-xl"><Download size={17} className="me-2" />{t.download}</Button>
          <Button type="button" variant="outline" onClick={clearRecording} className="min-h-11 rounded-xl"><RotateCcw size={17} className="me-2" />{t.newTake}</Button>
        </>}
        {phase === 'finalizing' && <p role="status" className="py-3 text-sm font-medium text-slate-600">{t.finishing}</p>}
      </div>
      {phase === 'recording' && <p role="status" className="mt-4 text-sm font-medium text-rose-700">{language === 'ar' ? 'جارٍ التسجيل' : 'Recording'}</p>}
      {phase === 'paused' && <p role="status" className="mt-4 text-sm font-medium text-amber-700">{language === 'ar' ? 'التسجيل متوقف مؤقتًا' : 'Recording paused'}</p>}
    </div>
    {audioUrl && <div className="mt-5 space-y-3 rounded-2xl border border-emerald-200 bg-emerald-50/70 p-4" role="status">
      <p className="text-sm font-semibold text-emerald-900">{t.ready}</p>
      <audio controls preload="metadata" src={audioUrl} className="w-full" />
      <Button type="button" variant="outline" onClick={download} className="w-full rounded-xl border-emerald-300 bg-white"><Download size={16} className="me-2" />{t.download}</Button>
    </div>}
    {error && <p role="alert" className="mt-5 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm leading-6 text-rose-800">{error}</p>}
    <p className="mt-5 rounded-xl bg-slate-50 px-3 py-3 text-xs leading-5 text-slate-600">{t.privateNote}</p>
  </section>;
}

export type SecondToolContentProps = { toolId: string };

/** Renders only the selected donor operation; it does not render donor navigation or listings. */
export default function SecondToolContent({ toolId }: SecondToolContentProps) {
  const tool = secondToolById[toolId];
  const { language } = useLanguage();
  if (!tool) {
    return <section className="rounded-3xl border border-amber-200 bg-amber-50 p-5 text-sm text-amber-900" role="alert">{language === 'ar' ? 'الأداة غير موجودة.' : 'Tool not found.'}</section>;
  }
  if (tool.op === 'voiceRecorder') return <VoiceRecorderTool />;
  if (tool.op === 'pdfSign') return <PdfSignTool />;
  if (tool.op === 'imagePalette') return <ImagePaletteTool />;
  if (tool.op === 'imageRedact') return <ImageRedactTool />;
  if (tool.op === 'webcamRecorder') return <WebcamRecorderTool />;
  if (tool.op === 'screenRecorder') return <ScreenRecorderTool />;
  if (tool.op === 'photoEditor') return <PhotoEditorTool />;
  if (tool.op === 'imageCompare') return <ImageCompareTool />;
  if (tool.op === 'imagesToGif') return <ImagesToGifTool />;
  return <ToolRunner key={tool.id} tool={tool} />;
}
