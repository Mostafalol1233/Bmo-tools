import { useRef, useState, type ChangeEvent, type FormEvent } from 'react';
import { Download, FileUp, LockKeyhole, RotateCcw, ShieldCheck } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { useLanguage } from '@/contexts/LanguageContext';
import { convertDelimited, parseDelimited, stringifyDelimited, type DelimitedFormat } from '@/lib/delimited';

export default function DelimitedConverter({ from, to }: { from: DelimitedFormat; to: DelimitedFormat }) {
  const { language } = useLanguage();
  const ar = language === 'ar';
  const [input, setInput] = useState('');
  const [output, setOutput] = useState('');
  const [safe, setSafe] = useState(true);
  const [error, setError] = useState('');
  const [stats, setStats] = useState<{ rows: number; columns: number } | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);
  const label = (en: string, arabic: string) => ar ? arabic : en;
  const sourceName = from.toUpperCase();
  const targetName = to.toUpperCase();

  const loadFile = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    setInput(await file.text()); setOutput(''); setError(''); setStats(null);
  };
  const convert = (event: FormEvent) => {
    event.preventDefault(); setError(''); setOutput(''); setStats(null);
    if (!input) { setError(label('Paste data or choose a file first.', 'الصق البيانات أو اختر ملفًا أولاً.')); return; }
    try {
      const rows = parseDelimited(input, from === 'csv' ? ',' : '\t');
      if (!rows.length) throw new Error(label('No rows found.', 'لم يتم العثور على صفوف.'));
      setOutput(stringifyDelimited(rows, to, safe)); setStats({ rows: rows.length, columns: Math.max(...rows.map((row) => row.length)) });
    } catch (cause) { setError(cause instanceof Error ? cause.message : label('Could not parse the input.', 'تعذر تحليل الإدخال.')); }
  };
  const download = () => {
    const blob = new Blob([output], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob); const anchor = document.createElement('a');
    anchor.href = url; anchor.download = `bmo-converted.${to}`; anchor.click(); URL.revokeObjectURL(url);
  };
  const reset = () => { setInput(''); setOutput(''); setError(''); setStats(null); if (fileRef.current) fileRef.current.value = ''; };

  return <section dir={ar ? 'rtl' : 'ltr'} className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-8">
    <form onSubmit={convert} className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <label className="text-sm font-semibold text-slate-800" htmlFor={`input-${from}`}>{label(`${sourceName} input`, `إدخال ${sourceName}`)}</label>
        <div><input ref={fileRef} id={`file-${from}`} type="file" accept={from === 'csv' ? '.csv,text/csv' : '.tsv,.txt,text/tab-separated-values'} onChange={(event) => void loadFile(event)} className="sr-only" /><Button type="button" variant="outline" className="rounded-xl" onClick={() => fileRef.current?.click()}><FileUp size={16} className="me-2" />{label('Choose file', 'اختيار ملف')}</Button></div>
      </div>
      <Textarea id={`input-${from}`} value={input} onChange={(event) => setInput(event.target.value)} rows={10} className="font-mono text-sm" placeholder={label(`Paste ${sourceName} with quoted fields, delimiters, or newlines…`, `الصق ${sourceName} مع الخانات المقتبسة أو الفواصل أو الأسطر الجديدة…`)} />
      <label className="flex items-start gap-3 rounded-2xl border border-amber-200 bg-amber-50 p-4 text-sm leading-6 text-amber-950"><input type="checkbox" checked={safe} onChange={(event) => setSafe(event.target.checked)} className="mt-1 h-4 w-4 accent-amber-700" /><span><strong>{label('Safe spreadsheet output', 'إخراج آمن لجداول البيانات')}</strong><br />{label('Prefix values beginning with =, +, - or @ with an apostrophe to reduce formula injection risk. Disable only when you explicitly need formulas.', 'تُسبق القيم التي تبدأ بـ = أو + أو - أو @ بعلامة اقتباس مفردة لتقليل خطر حقن الصيغ. عطّل الخيار فقط عند الحاجة الصريحة إلى صيغ.')}</span></label>
      <div className="flex flex-col gap-3 sm:flex-row"><Button type="submit" className="min-h-11 flex-1 rounded-xl">{label(`Convert ${sourceName} to ${targetName}`, `تحويل ${sourceName} إلى ${targetName}`)}</Button><Button type="button" variant="outline" onClick={reset} className="min-h-11 rounded-xl"><RotateCcw size={16} className="me-2" />{label('Reset', 'إعادة ضبط')}</Button></div>
    </form>
    {error && <p role="alert" className="mt-5 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-800">{error}</p>}
    {output && <div className="mt-6 space-y-3"><div className="flex flex-wrap items-center justify-between gap-3"><label className="text-sm font-semibold text-slate-800" htmlFor={`output-${to}`}>{label(`${targetName} output`, `إخراج ${targetName}`)}</label>{stats && <span className="text-xs text-slate-500">{stats.rows} {label('rows', 'صفوف')} · {stats.columns} {label('columns', 'أعمدة')}</span>}</div><Textarea id={`output-${to}`} readOnly value={output} rows={10} className="font-mono text-sm" /><Button type="button" onClick={download} className="w-full rounded-xl"><Download size={16} className="me-2" />{label(`Download ${targetName}`, `تنزيل ${targetName}`)}</Button></div>}
    <div className="mt-5 flex items-start gap-2 rounded-xl bg-slate-50 px-3 py-3 text-xs leading-5 text-slate-600"><ShieldCheck size={15} className="mt-0.5 shrink-0 text-emerald-600" /><p>{label('Parsed and converted locally in your browser. Quoted delimiters, embedded line breaks, Unicode, and empty cells are preserved.', 'تُحلل البيانات وتُحوّل محليًا في متصفحك. تُحفظ الفواصل المقتبسة والأسطر الجديدة داخل الخانات ويونيكود والخانات الفارغة.')}</p></div>
    <p className="mt-3 flex items-start gap-2 text-xs leading-5 text-slate-500"><LockKeyhole size={14} className="mt-0.5 shrink-0" />{label('Do not open untrusted output in a spreadsheet with protection disabled. Safe mode is enabled by default.', 'لا تفتح مخرجات غير موثوقة في جدول بيانات مع تعطيل الحماية. الوضع الآمن مفعّل افتراضيًا.')}</p>
  </section>;
}
