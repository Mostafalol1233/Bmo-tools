import { useEffect, useRef, useState, type ChangeEvent } from 'react';
import { Download, FileSignature, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  applyVisualSignature,
  fileBytesToBlob,
  loadPdfForSigning,
  MAX_PDF_BYTES,
  MAX_SIGNATURE_LENGTH,
  MAX_SIGNATURE_WIDTH_PERCENT,
  MIN_SIGNATURE_WIDTH_PERCENT,
} from '@/lib/pdf-sign';
import { useLanguage } from '@/contexts/LanguageContext';

const inputClass = 'block w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-800 file:me-3 file:rounded-lg file:border-0 file:bg-slate-100 file:px-3 file:py-1.5 file:text-sm file:font-semibold';
const selectClass = 'h-11 w-full rounded-xl border border-slate-200 bg-white px-3 text-sm text-slate-800';
const panelClass = 'space-y-4 rounded-2xl border border-slate-200 bg-slate-50 p-4';

type Notice = { kind: 'success' | 'error'; message: string } | null;

function signaturePng(canvas: HTMLCanvasElement): Promise<{ bytes: ArrayBuffer; width: number; height: number }> {
  return new Promise((resolve, reject) => {
    canvas.toBlob(async (blob) => {
      if (!blob) {
        reject(new Error('تعذر إنشاء صورة التوقيع. / Could not create the signature image.'));
        return;
      }
      resolve({ bytes: await blob.arrayBuffer(), width: canvas.width, height: canvas.height });
    }, 'image/png');
  });
}

export default function PdfSignTool() {
  const { language } = useLanguage();
  const isArabic = language === 'ar';
  const tx = (ar: string, en: string) => isArabic ? ar : en;
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const outputUrlRef = useRef<string | null>(null);
  const [signature, setSignature] = useState('');
  const [pdfFile, setPdfFile] = useState<File | null>(null);
  const [pageCount, setPageCount] = useState(0);
  const [page, setPage] = useState(1);
  const [xPercent, setXPercent] = useState(70);
  const [yPercent, setYPercent] = useState(12);
  const [widthPercent, setWidthPercent] = useState(25);
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState<Notice>(null);
  const [outputUrl, setOutputUrl] = useState<string | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const context = canvas.getContext('2d');
    if (!context) return;
    context.clearRect(0, 0, canvas.width, canvas.height);
    context.fillStyle = '#ffffff';
    context.fillRect(0, 0, canvas.width, canvas.height);
    context.fillStyle = '#172554';
    context.textAlign = 'center';
    context.textBaseline = 'middle';
    context.font = 'italic 112px cursive';
    const text = signature.trim() || tx('اكتب توقيعك', 'Type your signature');
    const maxWidth = canvas.width - 48;
    let fontSize = 112;
    while (context.measureText(text).width > maxWidth && fontSize > 28) {
      fontSize -= 4;
      context.font = `italic ${fontSize}px cursive`;
    }
    context.fillText(text, canvas.width / 2, canvas.height / 2);
    context.strokeStyle = '#93c5fd';
    context.lineWidth = 3;
    context.beginPath();
    context.moveTo(70, canvas.height - 42);
    context.lineTo(canvas.width - 70, canvas.height - 42);
    context.stroke();
  }, [signature, isArabic]);

  useEffect(() => () => {
    if (outputUrlRef.current) URL.revokeObjectURL(outputUrlRef.current);
  }, []);

  const choosePdf = async (event: ChangeEvent<HTMLInputElement>) => {
    const selected = event.target.files?.[0] ?? null;
    event.target.value = '';
    setNotice(null);
    setOutputUrl(null);
    if (!selected) return;
    if (selected.size > MAX_PDF_BYTES) {
      setPdfFile(null);
      setPageCount(0);
      setNotice({ kind: 'error', message: tx('حجم الملف يتجاوز 25 MB.', 'The file exceeds the 25 MB limit.') });
      return;
    }
    if (selected.type !== 'application/pdf' && !selected.name.toLowerCase().endsWith('.pdf')) {
      setPdfFile(null);
      setPageCount(0);
      setNotice({ kind: 'error', message: tx('اختر ملف PDF صالحًا.', 'Choose a valid PDF file.') });
      return;
    }
    try {
      const document = await loadPdfForSigning(await selected.arrayBuffer());
      setPdfFile(selected);
      setPageCount(document.getPageCount());
      setPage(1);
    } catch (error) {
      setPdfFile(null);
      setPageCount(0);
      setNotice({ kind: 'error', message: error instanceof Error ? error.message : tx('تعذر فتح PDF.', 'The PDF could not be opened.') });
    }
  };

  const signPdf = async () => {
    if (!pdfFile) throw new Error(tx('اختر ملف PDF أولاً.', 'Choose a PDF first.'));
    if (!signature.trim()) throw new Error(tx('اكتب التوقيع أولاً.', 'Enter a signature first.'));
    const canvas = canvasRef.current;
    if (!canvas) throw new Error(tx('تعذرت معاينة التوقيع.', 'The signature preview is unavailable.'));
    setBusy(true);
    setNotice(null);
    try {
      const image = await signaturePng(canvas);
      const bytes = await applyVisualSignature(await pdfFile.arrayBuffer(), image, {
        signature,
        pageIndex: page - 1,
        xPercent,
        yPercent,
        widthPercent,
      });
      if (outputUrlRef.current) URL.revokeObjectURL(outputUrlRef.current);
      const url = URL.createObjectURL(fileBytesToBlob(bytes));
      outputUrlRef.current = url;
      setOutputUrl(url);
      setNotice({ kind: 'success', message: tx('تم وضع التوقيع المرئي. راجع المعاينة ثم نزّل النسخة الجديدة.', 'The visual signature was placed. Review the preview, then download the new copy.') });
    } catch (error) {
      setNotice({ kind: 'error', message: error instanceof Error ? error.message : tx('تعذرت معالجة PDF.', 'The PDF could not be processed.') });
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="space-y-4" dir={isArabic ? 'rtl' : 'ltr'}>
      <div>
        <h2 className="flex items-center gap-2 text-lg font-bold text-slate-900"><FileSignature size={20} />{tx('التوقيع المرئي على PDF', 'Visual PDF signing')}</h2>
        <p className="mt-1 text-sm leading-6 text-slate-600">{tx('اكتب توقيعًا بخط cursive، ضعه على صفحة محددة، ثم نزّل نسخة PDF جديدة.', 'Type a cursive signature, place it on a selected page, and download a new PDF copy.')}</p>
      </div>
      <p className="rounded-xl border border-amber-200 bg-amber-50 px-3 py-2.5 text-xs leading-5 text-amber-950">{tx('تنبيه: هذا توقيع مرئي كصورة داخل PDF، وليس توقيعًا رقميًا مشفّرًا ولا شهادة هوية أو سلامة.', 'Important: this is a visible image signature inside the PDF, not an encrypted digital signature or a certificate of identity or integrity.')}</p>
      <p className="rounded-xl border border-blue-100 bg-blue-50 px-3 py-2.5 text-xs leading-5 text-blue-900">{tx('تتم المعالجة محليًا داخل المتصفح. لا تُرفع الملفات ولا تُرسل بيانات خارجية. الحد الأقصى 25 MB و200 صفحة.', 'Processing happens locally in your browser. Files are not uploaded or sent externally. The limits are 25 MB and 200 pages.')}</p>

      <section className={panelClass} aria-label={tx('إعداد التوقيع', 'Signature setup')}>
        <label className="block space-y-2 text-sm font-medium text-slate-700">{tx('التوقيع النصي', 'Typed signature')}
          <input value={signature} maxLength={MAX_SIGNATURE_LENGTH} onChange={(event) => setSignature(event.target.value)} placeholder={tx('اكتب اسمك أو توقيعك', 'Type your name or signature')} className={inputClass} />
        </label>
        <div className="rounded-xl border border-slate-200 bg-white p-3"><canvas ref={canvasRef} width={1000} height={300} className="h-auto w-full rounded-lg" aria-label={tx('معاينة التوقيع', 'Signature preview')} /></div>
        <label className="block space-y-2 text-sm font-medium text-slate-700">{tx('ملف PDF', 'PDF file')}
          <input type="file" accept="application/pdf,.pdf" onChange={choosePdf} className={inputClass} />
        </label>
        {pdfFile && <p className="truncate text-xs text-slate-500">{pdfFile.name} · {(pdfFile.size / 1024 / 1024).toFixed(2)} MB · {pageCount} {tx('صفحة', 'pages')}</p>}
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="block space-y-2 text-sm font-medium text-slate-700">{tx('الصفحة', 'Page')}
            <select value={page} onChange={(event) => setPage(Number(event.target.value))} disabled={!pageCount} className={selectClass}>{Array.from({ length: pageCount }, (_, index) => <option key={index + 1} value={index + 1}>{index + 1}</option>)}</select>
          </label>
          <label className="block space-y-2 text-sm font-medium text-slate-700">{tx('عرض التوقيع', 'Signature width')} ({widthPercent}%)
            <input type="range" min={MIN_SIGNATURE_WIDTH_PERCENT} max={MAX_SIGNATURE_WIDTH_PERCENT} value={widthPercent} onChange={(event) => setWidthPercent(Number(event.target.value))} className="w-full accent-blue-700" />
          </label>
          <label className="block space-y-2 text-sm font-medium text-slate-700">{tx('الموضع الأفقي', 'Horizontal position')} ({xPercent}%)
            <input type="range" min="0" max="100" value={xPercent} onChange={(event) => setXPercent(Number(event.target.value))} className="w-full accent-blue-700" />
          </label>
          <label className="block space-y-2 text-sm font-medium text-slate-700">{tx('الموضع الرأسي', 'Vertical position')} ({yPercent}%)
            <input type="range" min="0" max="100" value={yPercent} onChange={(event) => setYPercent(Number(event.target.value))} className="w-full accent-blue-700" />
          </label>
        </div>
        <Button type="button" onClick={signPdf} disabled={busy || !pdfFile || !signature.trim()} className="w-full rounded-xl"><FileSignature size={16} className="me-2" />{busy ? <><Loader2 size={16} className="me-2 animate-spin" />{tx('جارٍ المعالجة…', 'Working…')}</> : tx('وضع التوقيع وإنشاء نسخة', 'Place signature and create copy')}</Button>
      </section>

      {notice && <p role={notice.kind === 'error' ? 'alert' : 'status'} aria-live="polite" className={`rounded-xl border px-3 py-2.5 text-sm ${notice.kind === 'error' ? 'border-red-200 bg-red-50 text-red-700' : 'border-emerald-200 bg-emerald-50 text-emerald-800'}`}>{notice.message}</p>}
      {outputUrl && <section className={panelClass} aria-label={tx('معاينة وتنزيل النتيجة', 'Preview and download result')}><h3 className="font-semibold text-slate-900">{tx('معاينة النسخة الموقعة', 'Signed PDF preview')}</h3><iframe title={tx('معاينة PDF الموقّع', 'Signed PDF preview')} src={outputUrl} className="h-[28rem] w-full rounded-xl border border-slate-200 bg-white" /><a href={outputUrl} download="bmo-visual-signed.pdf" className="inline-flex w-full items-center justify-center rounded-xl bg-blue-700 px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-800"><Download size={16} className="me-2" />{tx('تنزيل PDF الموقّع', 'Download signed PDF')}</a></section>}
    </div>
  );
}
