import { useEffect, useMemo, useRef, useState, type FormEvent } from 'react';
import { Bar, BarChart, CartesianGrid, Cell, Line, LineChart, Pie, PieChart, ResponsiveContainer, Scatter, ScatterChart, Tooltip, XAxis, YAxis } from 'recharts';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useLanguage } from '@/contexts/LanguageContext';
import { additionalToolSpecs, type ToolInput, type ToolResult } from '@/lib/additional-tool-specs';
import { buildCsvChartData, type CsvChartData } from '@/lib/csv-chart';

interface AdditionalToolContentProps {
  toolId: string;
}

function CsvChartPreview({ data, language }: { data: CsvChartData; language: 'ar' | 'en' }) {
  const colors = ['#2563eb', '#7c3aed', '#059669', '#ea580c', '#db2777', '#0891b2'];
  const label = (en: string, ar: string) => language === 'ar' ? ar : en;
  return <section className="space-y-3 rounded-2xl border border-blue-100 bg-blue-50/40 p-4" aria-label={label('Interactive chart preview', 'معاينة الرسم التفاعلي')}>
    <h3 className="font-semibold text-slate-900">{label('Interactive chart preview', 'معاينة الرسم التفاعلي')}</h3>
    <div className="h-80 w-full rounded-xl bg-white p-2">
      <ResponsiveContainer width="100%" height="100%">
        {data.kind === 'bar' ? <BarChart data={data.points}><CartesianGrid strokeDasharray="3 3" /><XAxis dataKey="name" /><YAxis /><Tooltip /><Bar dataKey="value" fill="#2563eb" /></BarChart>
          : data.kind === 'line' ? <LineChart data={data.points}><CartesianGrid strokeDasharray="3 3" /><XAxis dataKey="name" /><YAxis /><Tooltip /><Line type="monotone" dataKey="value" stroke="#7c3aed" strokeWidth={2} dot={false} /></LineChart>
          : data.kind === 'scatter' ? <ScatterChart><CartesianGrid /><XAxis type="number" dataKey="x" name="x" /><YAxis type="number" dataKey="value" name="y" /><Tooltip cursor={{ strokeDasharray: '3 3' }} /><Scatter data={data.points} fill="#059669" /></ScatterChart>
          : data.kind === 'pie' ? <PieChart><Tooltip /><Pie data={data.points} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={105} label>{data.points.map((point, index) => <Cell key={`${point.name}-${index}`} fill={colors[index % colors.length]} />)}</Pie></PieChart>
          : <BarChart data={data.points}><CartesianGrid strokeDasharray="3 3" /><XAxis dataKey="name" angle={-25} textAnchor="end" height={70} /><YAxis /><Tooltip /><Bar dataKey="value" fill="#ea580c" /></BarChart>}
      </ResponsiveContainer>
    </div>
    <p className="text-xs leading-5 text-slate-600">{label(`Excluded — missing: ${data.excluded.missing}, non-numeric: ${data.excluded.nonNumeric}, malformed: ${data.excluded.malformed}, over point limit: ${data.excluded.overPointLimit}.`, `المستبعد — فارغة: ${data.excluded.missing}، غير رقمية: ${data.excluded.nonNumeric}، صفوف غير مستطيلة: ${data.excluded.malformed}، متجاوزة حد النقاط: ${data.excluded.overPointLimit}.`)}</p>
    <p className="text-xs leading-5 text-slate-600">{label('All values are rendered locally. The chart is limited to the displayed points and is not exported.', 'تُعرض القيم محليًا. يقتصر الرسم على النقاط المعروضة ولا يتضمن تصديرًا.')}</p>
  </section>;
}

export default function AdditionalToolContent({ toolId }: AdditionalToolContentProps) {
  const { language } = useLanguage();
  const spec = additionalToolSpecs[toolId];
  const [values, setValues] = useState<ToolInput>(() => spec?.smokeValues ?? {});
  const [result, setResult] = useState<ToolResult | null>(null);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const [chartData, setChartData] = useState<CsvChartData | null>(null);
  const tokenWorker = useRef<Worker | null>(null);
  const tx = (ar: string, en: string) => language === 'ar' ? ar : en;
  const outputText = useMemo(() => result?.rows.map((row) => {
    const value = row.localizedValue?.[language] ?? row.value;
    return row.block ? value : `${row.label[language]}: ${value}`;
  }).join('\n\n') ?? '', [result, language]);

  useEffect(() => {
    tokenWorker.current?.terminate();
    tokenWorker.current = null;
    setValues(spec?.smokeValues ?? {});
    setResult(null);
    setError('');
    setBusy(false);
    setChartData(null);
    return () => {
      tokenWorker.current?.terminate();
      tokenWorker.current = null;
    };
  }, [toolId, spec]);

  if (!spec) return null;

  const setValue = (key: string, value: string) => {
    setValues((current) => ({ ...current, [key]: value }));
    if (toolId === 'csv-chart') { setChartData(null); setResult(null); setError(''); }
  };
  const runTokenEstimatorInWorker = (input: ToolInput): Promise<ToolResult> => {
    tokenWorker.current?.terminate();
    const worker = new Worker(new URL('../workers/prompt-token-estimator.worker.ts', import.meta.url), { type: 'module' });
    tokenWorker.current = worker;
    return new Promise((resolve, reject) => {
      const finish = () => {
        worker.terminate();
        if (tokenWorker.current === worker) tokenWorker.current = null;
      };
      worker.onmessage = (event: MessageEvent<{ count?: number; error?: string }>) => {
        finish();
        if (typeof event.data.count === 'number') {
          resolve({
            rows: [
              { label: { en: 'Exact token count', ar: 'عدد الرموز الدقيق' }, value: String(event.data.count) },
              { label: { en: 'Encoding', ar: 'الترميز' }, value: input.encoding ?? '' },
            ],
            note: { en: 'Counted exactly in a background browser worker; no data is uploaded.', ar: 'حُسبت بدقة في عامل خلفي داخل المتصفح؛ لا يتم رفع البيانات.' },
          });
        } else {
          reject(new Error(event.data.error ?? 'Could not process this input / تعذرت معالجة هذا الإدخال'));
        }
      };
      worker.onerror = () => {
        finish();
        reject(new Error('Token estimation worker failed / تعذر تشغيل عامل تقدير الرموز'));
      };
      worker.onmessageerror = () => {
        finish();
        reject(new Error('Token estimation worker returned invalid data / أعاد عامل تقدير الرموز بيانات غير صالحة'));
      };
      worker.postMessage({ text: input.text ?? '', encoding: input.encoding ?? '' });
    });
  };
  const run = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setBusy(true);
    setError('');
    setChartData(null);
    try {
      const nextResult = toolId === 'prompt-token-estimator'
        ? await runTokenEstimatorInWorker(values)
        : await spec.run(values, language);
      setResult(nextResult);
      setChartData(toolId === 'csv-chart' ? buildCsvChartData({ text: values.text ?? '', delimiter: values.delimiter as any, chartType: values.chartType ?? '', xColumn: values.xColumn, yColumn: values.yColumn }) : null);
    } catch (cause) {
      console.error(`Local tool ${toolId} failed`, cause);
      setResult(null);
      setChartData(null);
      const message = cause instanceof Error ? cause.message : tx('تعذرت معالجة الإدخال.', 'Could not process this input.');
      const [english, arabic] = message.split(' / ');
      setError(language === 'ar' ? arabic || english : english);
    } finally {
      setBusy(false);
    }
  };

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(outputText);
    } catch {
      setError(tx('تعذر النسخ. حدّد النتيجة وانسخها يدوياً.', 'Copy was unavailable. Select the result and copy it manually.'));
    }
  };

  return (
    <div className="space-y-4">
      <p className="rounded-xl border border-blue-100 bg-blue-50 px-4 py-3 text-xs leading-5 text-blue-900">
        {tx('تعمل هذه الأداة داخل المتصفح فقط؛ لا تُرسل طلبات إلى نموذج ذكاء اصطناعي ولا ترفع بياناتك.', 'This tool runs in your browser; it does not call an AI model or upload your data.')}
      </p>
      <form className="space-y-4" onSubmit={(event) => void run(event)}>
        {spec.fields.map((field) => {
          const id = `${toolId}-${field.key}`;
          const value = values[field.key] ?? field.defaultValue ?? '';
          const label = field.label[language];
          const placeholder = field.placeholder?.[language];
          return (
            <div key={field.key} className="space-y-2">
              <Label htmlFor={id}>{label}</Label>
              {field.type === 'textarea' ? (
                <textarea
                  id={id}
                  value={value}
                  onChange={(event) => setValue(field.key, event.target.value)}
                  placeholder={placeholder}
                  rows={field.rows ?? 5}
                  maxLength={field.max}
                  className="w-full rounded-xl border border-slate-200 bg-white px-3 py-3 text-sm leading-6 outline-none transition focus-visible:ring-2 focus-visible:ring-blue-500"
                  dir="auto"
                />
              ) : field.type === 'select' ? (
                <select
                  id={id}
                  value={value || field.options?.[0]?.value || ''}
                  onChange={(event) => setValue(field.key, event.target.value)}
                  className="h-10 w-full rounded-xl border border-slate-200 bg-white px-3 text-sm outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
                >
                  {field.options?.map((option) => <option key={option.value} value={option.value}>{option.label[language]}</option>)}
                </select>
              ) : (
                <Input
                  id={id}
                  type={field.type}
                  value={value}
                  onChange={(event) => setValue(field.key, event.target.value)}
                  placeholder={placeholder}
                  min={field.min}
                  max={field.max}
                  maxLength={field.type === 'text' ? field.max : undefined}
                  step={field.step}
                  dir={field.type === 'text' ? 'auto' : undefined}
                />
              )}
            </div>
          );
        })}
        {error && <p role="alert" className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">{error}</p>}
        <Button type="submit" className="w-full rounded-xl" disabled={busy}>
          {busy ? tx('جارٍ التشغيل…', 'Running…') : spec.submit[language]}
        </Button>
      </form>

      {chartData && <CsvChartPreview data={chartData} language={language} />}

      {result && <section className="space-y-3 rounded-2xl border border-slate-200 bg-white p-4" aria-live="polite">
        <div className="flex items-center justify-between gap-3">
          <h3 className="font-semibold text-slate-900">{tx('النتيجة', 'Result')}</h3>
          <Button type="button" variant="outline" size="sm" onClick={() => void copy()}>{tx('نسخ النتيجة', 'Copy result')}</Button>
        </div>
        <div className="divide-y divide-slate-100 rounded-xl border border-slate-100 bg-slate-50 px-3">
          {result.rows.map((row, index) => <div key={`${index}-${row.label.en}`} className="py-3">
            <p className="mb-1 text-xs font-semibold text-slate-500">{row.label[language]}</p>
            {row.block ? <pre className="max-h-80 overflow-auto whitespace-pre-wrap break-words rounded-lg bg-white p-3 font-mono text-xs leading-5 text-slate-800" dir="auto">{row.localizedValue?.[language] ?? row.value}</pre> : <p className="break-words text-sm font-medium text-slate-900" dir="auto">{row.localizedValue?.[language] ?? row.value}</p>}
          </div>)}
        </div>
        {result.note && <p className="text-xs leading-5 text-slate-500">{result.note[language]}</p>}
      </section>}
    </div>
  );
}
