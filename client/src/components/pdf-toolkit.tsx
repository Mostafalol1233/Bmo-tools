import { useState, type ChangeEvent } from 'react';
import { PDFDocument, degrees } from 'pdf-lib';
import { ArrowDown, ArrowUp, FilePlus2, Files, ImagePlus, RotateCw, Scissors, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useLanguage } from '@/contexts/LanguageContext';
import { hasInteractiveFormFields } from '@/lib/pdf-safety';

type ToolMode = 'merge' | 'pages' | 'rotate' | 'images';
type Notice = { kind: 'success' | 'error'; message: string } | null;

const inputClass = 'block w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-800 file:me-3 file:rounded-lg file:border-0 file:bg-slate-100 file:px-3 file:py-1.5 file:text-sm file:font-semibold';
const selectClass = 'h-11 w-full rounded-xl border border-slate-200 bg-white px-3 text-sm text-slate-800';
const panelClass = 'space-y-4 rounded-2xl border border-slate-200 bg-slate-50 p-4';

function fileBytesToBlob(bytes: Uint8Array, type: string) {
  const copy = new Uint8Array(bytes);
  return new Blob([copy.buffer], { type });
}

function downloadBytes(bytes: Uint8Array, filename: string, type: string) {
  const url = URL.createObjectURL(fileBytesToBlob(bytes, type));
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = filename;
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function parsePageSelection(specification: string, pageCount: number): number[] {
  const trimmed = specification.trim().toLowerCase();
  if (trimmed === '' || trimmed === 'all') return Array.from({ length: pageCount }, (_, index) => index);

  const chosen: number[] = [];
  const seen = new Set<number>();
  for (const part of trimmed.split(',')) {
    const match = part.trim().match(/^(\d+)(?:\s*-\s*(\d+))?$/);
    if (!match) throw new Error('Enter pages like 1-3, 5.');
    const first = Number(match[1]);
    const last = Number(match[2] ?? match[1]);
    if (first < 1 || last < 1 || first > pageCount || last > pageCount) {
      throw new Error(`Page numbers must be between 1 and ${pageCount}.`);
    }
    const step = first <= last ? 1 : -1;
    for (let page = first; ; page += step) {
      const index = page - 1;
      if (seen.has(index)) throw new Error('A page is listed more than once.');
      seen.add(index);
      chosen.push(index);
      if (page === last) break;
    }
  }
  if (chosen.length === 0) throw new Error('Choose at least one page.');
  return chosen;
}

async function readPdf(file: File) {
  try {
    return await PDFDocument.load(await file.arrayBuffer());
  } catch {
    throw new Error('This PDF could not be opened. It may be damaged or password-protected.');
  }
}

async function imageAsPng(file: File): Promise<ArrayBuffer> {
  const bitmap = await createImageBitmap(file);
  const canvas = document.createElement('canvas');
  canvas.width = bitmap.width;
  canvas.height = bitmap.height;
  const context = canvas.getContext('2d');
  if (!context) {
    bitmap.close();
    throw new Error('Your browser could not prepare this image.');
  }
  context.drawImage(bitmap, 0, 0);
  bitmap.close();
  const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, 'image/png'));
  if (!blob) throw new Error('This image could not be converted.');
  return blob.arrayBuffer();
}

export default function PdfToolkit() {
  const { language } = useLanguage();
  const isArabic = language === 'ar';
  const tx = (ar: string, en: string) => isArabic ? ar : en;
  const [mode, setMode] = useState<ToolMode>('merge');
  const [mergeFiles, setMergeFiles] = useState<File[]>([]);
  const [pdfFile, setPdfFile] = useState<File | null>(null);
  const [pageSelection, setPageSelection] = useState('all');
  const [pageAction, setPageAction] = useState<'keep' | 'remove'>('keep');
  const [rotation, setRotation] = useState('90');
  const [imageFiles, setImageFiles] = useState<File[]>([]);
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState<Notice>(null);

  const modes: Array<{ id: ToolMode; label: string; icon: typeof Files }> = [
    { id: 'merge', label: tx('دمج', 'Merge'), icon: Files },
    { id: 'pages', label: tx('الصفحات', 'Pages'), icon: Scissors },
    { id: 'rotate', label: tx('تدوير', 'Rotate'), icon: RotateCw },
    { id: 'images', label: tx('صور إلى PDF', 'Images to PDF'), icon: ImagePlus },
  ];

  const runJob = async (job: () => Promise<void>) => {
    setBusy(true);
    setNotice(null);
    try {
      await job();
    } catch (error) {
      setNotice({ kind: 'error', message: error instanceof Error ? error.message : tx('تعذرت معالجة الملف.', 'The file could not be processed.') });
    } finally {
      setBusy(false);
    }
  };

  const addMergeFiles = (event: ChangeEvent<HTMLInputElement>) => {
    const selected = Array.from(event.target.files ?? []).filter((file) => file.type === 'application/pdf' || file.name.toLowerCase().endsWith('.pdf'));
    setMergeFiles((current) => [...current, ...selected]);
    setNotice(null);
    event.target.value = '';
  };

  const moveMergeFile = (index: number, direction: -1 | 1) => {
    setMergeFiles((current) => {
      const nextIndex = index + direction;
      if (nextIndex < 0 || nextIndex >= current.length) return current;
      const reordered = [...current];
      [reordered[index], reordered[nextIndex]] = [reordered[nextIndex], reordered[index]];
      return reordered;
    });
  };

  const mergePdfs = () => runJob(async () => {
    if (mergeFiles.length < 2) throw new Error(tx('اختر ملفي PDF على الأقل.', 'Choose at least two PDF files.'));
    const output = await PDFDocument.create();
    for (const file of mergeFiles) {
      const source = await readPdf(file);
      if (hasInteractiveFormFields(source)) {
        throw new Error(tx(
          `يتضمن الملف "${file.name}" حقول نموذج تفاعلية؛ لا يدعم الدمج الحالي الحفاظ عليها. استخدم محرر PDF يحافظ على النماذج.`,
          `"${file.name}" contains interactive form fields; this merge cannot preserve them. Use a form-preserving PDF editor.`,
        ));
      }
      const pages = await output.copyPages(source, source.getPageIndices());
      pages.forEach((page) => output.addPage(page));
    }
    const bytes = await output.save();
    downloadBytes(bytes, 'bmo-merged.pdf', 'application/pdf');
    setNotice({ kind: 'success', message: tx('تم دمج الملفات وتنزيل النتيجة.', 'PDFs merged; the result has been downloaded.') });
  });

  const organizePages = () => runJob(async () => {
    if (!pdfFile) throw new Error(tx('اختر ملف PDF أولاً.', 'Choose a PDF file first.'));
    const source = await readPdf(pdfFile);
    if (hasInteractiveFormFields(source)) {
      throw new Error(tx(
        'يحتوي ملف PDF على حقول نموذج تفاعلية؛ استخراج الصفحات أو حذفها قد يفقد هذه الحقول. استخدم محرر PDF يحافظ على النماذج.',
        'This PDF contains interactive form fields; extracting or removing pages would lose them. Use a form-preserving PDF editor.',
      ));
    }
    const selected = parsePageSelection(pageSelection, source.getPageCount());
    const pageIndexes = pageAction === 'keep'
      ? selected
      : source.getPageIndices().filter((index) => !selected.includes(index));
    if (pageIndexes.length === 0) throw new Error(tx('لا يمكن إنشاء ملف PDF فارغ. اختر صفحات أقل للحذف.', 'The output cannot be empty. Select fewer pages to remove.'));
    const output = await PDFDocument.create();
    const pages = await output.copyPages(source, pageIndexes);
    pages.forEach((page) => output.addPage(page));
    const bytes = await output.save();
    downloadBytes(bytes, 'bmo-pages.pdf', 'application/pdf');
    setNotice({ kind: 'success', message: tx('تم إنشاء ملف الصفحات المختارة وتنزيله.', 'The organized PDF has been downloaded.') });
  });

  const rotatePdf = () => runJob(async () => {
    if (!pdfFile) throw new Error(tx('اختر ملف PDF أولاً.', 'Choose a PDF file first.'));
    const document = await readPdf(pdfFile);
    const selected = new Set(parsePageSelection(pageSelection, document.getPageCount()));
    const angle = Number(rotation);
    document.getPages().forEach((page, index) => {
      if (selected.has(index)) page.setRotation(degrees((page.getRotation().angle + angle) % 360));
    });
    const bytes = await document.save();
    downloadBytes(bytes, 'bmo-rotated.pdf', 'application/pdf');
    setNotice({ kind: 'success', message: tx('تم تدوير الصفحات المختارة وتنزيل الملف.', 'The selected pages were rotated and downloaded.') });
  });

  const convertImages = () => runJob(async () => {
    if (imageFiles.length === 0) throw new Error(tx('اختر صورة واحدة على الأقل.', 'Choose at least one image.'));
    const output = await PDFDocument.create();
    for (const file of imageFiles) {
      const image = file.type === 'image/jpeg'
        ? await output.embedJpg(await file.arrayBuffer())
        : file.type === 'image/png'
          ? await output.embedPng(await file.arrayBuffer())
          : await output.embedPng(await imageAsPng(file));
      const landscape = image.width > image.height;
      const pageWidth = landscape ? 842 : 595;
      const pageHeight = landscape ? 595 : 842;
      const scale = Math.min((pageWidth - 48) / image.width, (pageHeight - 48) / image.height);
      const width = image.width * scale;
      const height = image.height * scale;
      const page = output.addPage([pageWidth, pageHeight]);
      page.drawImage(image, { x: (pageWidth - width) / 2, y: (pageHeight - height) / 2, width, height });
    }
    const bytes = await output.save();
    downloadBytes(bytes, 'bmo-images.pdf', 'application/pdf');
    setNotice({ kind: 'success', message: tx('تم تحويل الصور إلى PDF وتنزيله.', 'Images converted to PDF and downloaded.') });
  });

  const fileNameList = (files: File[]) => files.map((file) => `${file.name} (${(file.size / 1024 / 1024).toFixed(2)} MB)`);
  const actionButton = (label: string, icon: typeof Files, onClick: () => void, disabled = false) => {
    const Icon = icon;
    return <Button type="button" onClick={onClick} disabled={busy || disabled} className="w-full rounded-xl">
      <Icon size={16} className="me-2" />{busy ? tx('جارٍ المعالجة…', 'Working…') : label}
    </Button>;
  };

  return (
    <div className="space-y-4" dir={isArabic ? 'rtl' : 'ltr'}>
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4" role="tablist" aria-label={tx('أدوات PDF', 'PDF tools')}>
        {modes.map(({ id, label, icon: Icon }) => (
          <button key={id} type="button" role="tab" aria-selected={mode === id} onClick={() => { setMode(id); setNotice(null); }} className={`flex items-center justify-center gap-2 rounded-xl border px-3 py-2.5 text-xs font-semibold transition ${mode === id ? 'border-blue-700 bg-blue-700 text-white shadow-sm' : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300'}`}>
            <Icon size={15} />{label}
          </button>
        ))}
      </div>

      <p className="rounded-xl border border-blue-100 bg-blue-50 px-3 py-2.5 text-xs leading-5 text-blue-900">
        {tx('تُعالَج الملفات على جهازك داخل المتصفح ولا تُرفع إلى خادم. قد تستهلك الملفات الكبيرة ذاكرة الجهاز.', 'Files are processed on your device in the browser and are not uploaded. Large files may use significant device memory.')}
      </p>

      {mode === 'merge' && <section className={panelClass} aria-label={tx('دمج ملفات PDF', 'Merge PDF files')}>
        <div><h3 className="font-semibold text-slate-900">{tx('دمج ملفات PDF', 'Merge PDF files')}</h3><p className="mt-1 text-xs leading-5 text-slate-500">{tx('رتّب الملفات ثم ادمجها في ملف واحد.', 'Arrange the files, then combine them into one PDF.')}</p></div>
        <label className="block space-y-2 text-sm font-medium text-slate-700">
          {tx('أضف ملفات PDF', 'Add PDF files')}
          <input type="file" accept="application/pdf,.pdf" multiple onChange={addMergeFiles} className={inputClass} />
        </label>
        {mergeFiles.length > 0 && <ol className="space-y-2" aria-label={tx('ترتيب الملفات', 'File order')}>
          {mergeFiles.map((file, index) => <li key={`${file.name}-${file.size}-${index}`} className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white p-2.5">
            <span className="min-w-0 flex-1 truncate text-xs text-slate-700" title={file.name}>{index + 1}. {fileNameList([file])[0]}</span>
            <button type="button" onClick={() => moveMergeFile(index, -1)} disabled={index === 0} aria-label={tx('حرّك الملف لأعلى', 'Move file up')} className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 disabled:opacity-30"><ArrowUp size={15} /></button>
            <button type="button" onClick={() => moveMergeFile(index, 1)} disabled={index === mergeFiles.length - 1} aria-label={tx('حرّك الملف لأسفل', 'Move file down')} className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 disabled:opacity-30"><ArrowDown size={15} /></button>
            <button type="button" onClick={() => setMergeFiles((current) => current.filter((_, itemIndex) => itemIndex !== index))} aria-label={tx('إزالة الملف', 'Remove file')} className="rounded-lg p-1.5 text-red-600 hover:bg-red-50"><Trash2 size={15} /></button>
          </li>)}
        </ol>}
        {actionButton(tx('دمج وتنزيل PDF', 'Merge and download PDF'), Files, mergePdfs, mergeFiles.length < 2)}
      </section>}

      {mode === 'pages' && <section className={panelClass} aria-label={tx('إدارة صفحات PDF', 'Organize PDF pages')}>
        <div><h3 className="font-semibold text-slate-900">{tx('استخراج أو حذف صفحات', 'Extract or remove pages')}</h3><p className="mt-1 text-xs leading-5 text-slate-500">{tx('اكتب الصفحات بالترتيب المطلوب، مثل 3، 1-2. اكتب all لاختيار الكل.', 'List pages in the order you want, such as 3, 1-2. Enter all to select every page.')}</p></div>
        <label className="block space-y-2 text-sm font-medium text-slate-700">
          {tx('ملف PDF', 'PDF file')}
          <input type="file" accept="application/pdf,.pdf" onChange={(event) => setPdfFile(event.target.files?.[0] ?? null)} className={inputClass} />
        </label>
        {pdfFile && <p className="truncate text-xs text-slate-500">{pdfFile.name} · {(pdfFile.size / 1024 / 1024).toFixed(2)} MB</p>}
        <label className="block space-y-2 text-sm font-medium text-slate-700">
          {tx('الصفحات', 'Pages')}
          <input value={pageSelection} onChange={(event) => setPageSelection(event.target.value)} placeholder="1-3, 5" dir="ltr" className={inputClass} />
        </label>
        <label className="block space-y-2 text-sm font-medium text-slate-700">
          {tx('العملية', 'Action')}
          <select value={pageAction} onChange={(event) => setPageAction(event.target.value as 'keep' | 'remove')} className={selectClass}>
            <option value="keep">{tx('الاحتفاظ بالصفحات المختارة وترتيبها', 'Keep selected pages in the listed order')}</option>
            <option value="remove">{tx('حذف الصفحات المختارة', 'Remove selected pages')}</option>
          </select>
        </label>
        {actionButton(tx('إنشاء وتنزيل PDF', 'Create and download PDF'), FilePlus2, organizePages, !pdfFile)}
      </section>}

      {mode === 'rotate' && <section className={panelClass} aria-label={tx('تدوير صفحات PDF', 'Rotate PDF pages')}>
        <div><h3 className="font-semibold text-slate-900">{tx('تدوير صفحات PDF', 'Rotate PDF pages')}</h3><p className="mt-1 text-xs leading-5 text-slate-500">{tx('أدخل all لتدوير كل الصفحات أو حدّد صفحات مثل 1-3، 5.', 'Enter all to rotate every page, or select pages such as 1-3, 5.')}</p></div>
        <label className="block space-y-2 text-sm font-medium text-slate-700">
          {tx('ملف PDF', 'PDF file')}
          <input type="file" accept="application/pdf,.pdf" onChange={(event) => setPdfFile(event.target.files?.[0] ?? null)} className={inputClass} />
        </label>
        <label className="block space-y-2 text-sm font-medium text-slate-700">
          {tx('الصفحات', 'Pages')}
          <input value={pageSelection} onChange={(event) => setPageSelection(event.target.value)} placeholder="all" dir="ltr" className={inputClass} />
        </label>
        <label className="block space-y-2 text-sm font-medium text-slate-700">
          {tx('زاوية الدوران', 'Rotation angle')}
          <select value={rotation} onChange={(event) => setRotation(event.target.value)} className={selectClass}>
            <option value="90">90°</option><option value="180">180°</option><option value="270">270°</option>
          </select>
        </label>
        {actionButton(tx('تدوير وتنزيل PDF', 'Rotate and download PDF'), RotateCw, rotatePdf, !pdfFile)}
      </section>}

      {mode === 'images' && <section className={panelClass} aria-label={tx('تحويل الصور إلى PDF', 'Convert images to PDF')}>
        <div><h3 className="font-semibold text-slate-900">{tx('حوّل الصور إلى PDF', 'Convert images to PDF')}</h3><p className="mt-1 text-xs leading-5 text-slate-500">{tx('كل صورة تصبح صفحة، وتحافظ على تناسبها داخل صفحة A4.', 'Each image becomes a page and is fitted proportionally to an A4 page.')}</p></div>
        <label className="block space-y-2 text-sm font-medium text-slate-700">
          {tx('اختر الصور', 'Choose images')}
          <input type="file" accept="image/*" multiple onChange={(event) => setImageFiles(Array.from(event.target.files ?? []))} className={inputClass} />
        </label>
        {imageFiles.length > 0 && <ul className="space-y-1 text-xs text-slate-600">{fileNameList(imageFiles).map((name, index) => <li key={`${name}-${index}`} className="truncate">{index + 1}. {name}</li>)}</ul>}
        {actionButton(tx('تحويل وتنزيل PDF', 'Convert and download PDF'), ImagePlus, convertImages, imageFiles.length === 0)}
      </section>}

      {notice && <p role={notice.kind === 'error' ? 'alert' : 'status'} aria-live="polite" className={`rounded-xl border px-3 py-2.5 text-sm ${notice.kind === 'error' ? 'border-red-200 bg-red-50 text-red-700' : 'border-emerald-200 bg-emerald-50 text-emerald-800'}`}>{notice.message}</p>}
    </div>
  );
}
