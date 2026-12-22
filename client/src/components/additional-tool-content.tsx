import { useEffect, useMemo, useState, type FormEvent } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useLanguage } from '@/contexts/LanguageContext';
import { additionalToolSpecs, type ToolInput, type ToolResult } from '@/lib/additional-tool-specs';

interface AdditionalToolContentProps {
  toolId: string;
}

export default function AdditionalToolContent({ toolId }: AdditionalToolContentProps) {
  const { language } = useLanguage();
  const spec = additionalToolSpecs[toolId];
  const [values, setValues] = useState<ToolInput>(() => spec?.smokeValues ?? {});
  const [result, setResult] = useState<ToolResult | null>(null);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const tx = (ar: string, en: string) => language === 'ar' ? ar : en;
  const outputText = useMemo(() => result?.rows.map((row) => `${row.label[language]}: ${row.value}`).join('\n\n') ?? '', [result, language]);

  useEffect(() => {
    setValues(spec?.smokeValues ?? {});
    setResult(null);
    setError('');
  }, [toolId, spec]);

  if (!spec) return null;

  const setValue = (key: string, value: string) => setValues((current) => ({ ...current, [key]: value }));
  const run = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setBusy(true);
    setError('');
    try {
      setResult(await spec.run(values, language));
    } catch (cause) {
      console.error(`Local tool ${toolId} failed`, cause);
      setResult(null);
      setError(tx('تعذرت معالجة الإدخال. تحقّق من التنسيق والقيم ثم حاول مرة أخرى.', 'Could not process this input. Check its format and values, then try again.'));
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

      {result && <section className="space-y-3 rounded-2xl border border-slate-200 bg-white p-4" aria-live="polite">
        <div className="flex items-center justify-between gap-3">
          <h3 className="font-semibold text-slate-900">{tx('النتيجة', 'Result')}</h3>
          <Button type="button" variant="outline" size="sm" onClick={() => void copy()}>{tx('نسخ النتيجة', 'Copy result')}</Button>
        </div>
        <div className="divide-y divide-slate-100 rounded-xl border border-slate-100 bg-slate-50 px-3">
          {result.rows.map((row, index) => <div key={`${index}-${row.label.en}`} className="py-3">
            <p className="mb-1 text-xs font-semibold text-slate-500">{row.label[language]}</p>
            {row.block ? <pre className="max-h-80 overflow-auto whitespace-pre-wrap break-words rounded-lg bg-white p-3 font-mono text-xs leading-5 text-slate-800" dir="auto">{row.value}</pre> : <p className="break-words text-sm font-medium text-slate-900" dir="auto">{row.value}</p>}
          </div>)}
        </div>
        {result.note && <p className="text-xs leading-5 text-slate-500">{result.note[language]}</p>}
      </section>}
    </div>
  );
}
