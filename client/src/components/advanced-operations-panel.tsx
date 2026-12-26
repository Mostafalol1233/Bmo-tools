import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { useLanguage } from '@/contexts/LanguageContext';
import { convertIntegerBase, definiteIntegral, estimateLimit, numericalDerivative, primeFactorization, type AngleUnit, type CustomFunctionDefinition, type LimitDirection } from '@/lib/scientific-calc-engine';

type Tool = 'calculus' | 'prime' | 'base';
const copy = {
  en: {
    calculus: 'Numerical calculus', prime: 'Prime factors', base: 'Base converter', derivative: 'Derivative', integral: 'Definite integral', limit: 'Limit', expression: 'Expression in x', point: 'Point x =', lower: 'Lower bound', upper: 'Upper bound', order: 'Derivative order', direction: 'Approach', both: 'Both sides', left: 'From left', right: 'From right', calculate: 'Calculate', approximate: 'Numerical approximation', result: 'Result', calculusHint: 'Uses numerical sampling; it does not produce symbolic steps.', number: 'Integer', factorize: 'Factorize', factors: 'Prime factorization', primeHint: 'Integer input only; magnitude is limited to 10¹².', from: 'Input base', to: 'Output base', convert: 'Convert', baseHint: 'Converts signed whole numbers in bases 2–36.', invalid: 'Check the input and try again.',
  },
  ar: {
    calculus: 'حساب تفاضلي عددي', prime: 'العوامل الأولية', base: 'تحويل القواعد', derivative: 'مشتقة', integral: 'تكامل محدد', limit: 'نهاية', expression: 'التعبير بدلالة x', point: 'النقطة x =', lower: 'الحد الأدنى', upper: 'الحد الأعلى', order: 'رتبة المشتقة', direction: 'جهة الاقتراب', both: 'من الجهتين', left: 'من اليسار', right: 'من اليمين', calculate: 'احسب', approximate: 'تقريب عددي', result: 'النتيجة', calculusHint: 'يعتمد على عينات عددية ولا يعرض خطوات رمزية.', number: 'عدد صحيح', factorize: 'حلّل إلى عوامل', factors: 'التحليل إلى عوامل أولية', primeHint: 'يقبل الأعداد الصحيحة فقط وحتى 10¹² بالقيمة المطلقة.', from: 'القاعدة الأصلية', to: 'القاعدة المطلوبة', convert: 'حوّل', baseHint: 'يحوّل الأعداد الصحيحة الموجبة والسالبة في قواعد 2–36.', invalid: 'تحقق من المدخلات وحاول مجدداً.',
  },
} as const;
const format = (value: number) => Number.isFinite(value) ? Number(value.toPrecision(12)).toString() : '—';

export default function AdvancedOperationsPanel({ angleUnit, customFunctions }: { angleUnit: AngleUnit; customFunctions: Record<string, CustomFunctionDefinition> }) {
  const { language } = useLanguage();
  const t = copy[language];
  const [tool, setTool] = useState<Tool>('calculus');
  const [operation, setOperation] = useState<'derivative' | 'integral' | 'limit'>('derivative');
  const [expression, setExpression] = useState('x^2');
  const [point, setPoint] = useState('3');
  const [lower, setLower] = useState('0');
  const [upper, setUpper] = useState('3');
  const [order, setOrder] = useState<'1' | '2'>('1');
  const [direction, setDirection] = useState<LimitDirection>('both');
  const [number, setNumber] = useState('360');
  const [factorResult, setFactorResult] = useState('');
  const [baseInput, setBaseInput] = useState('255');
  const [fromBase, setFromBase] = useState('10');
  const [toBase, setToBase] = useState('16');
  const [baseResult, setBaseResult] = useState('');
  const [result, setResult] = useState('');
  const [error, setError] = useState('');
  const runCalculus = () => {
    try {
      const value = operation === 'derivative'
        ? numericalDerivative(expression, Number(point), { angleUnit, order: Number(order) as 1 | 2, customFunctions })
        : operation === 'integral'
          ? definiteIntegral(expression, Number(lower), Number(upper), { angleUnit, customFunctions })
          : estimateLimit(expression, Number(point), direction, { angleUnit, customFunctions });
      setResult(format(value)); setError('');
    } catch { setResult(''); setError(t.invalid); }
  };
  const runFactorization = () => {
    try {
      const factors = primeFactorization(number);
      setFactorResult(factors.length ? factors.map(({ prime, exponent }) => exponent === 1 ? prime : `${prime}^${exponent}`).join(' × ') : number.trim().startsWith('-') ? '-1' : '1'); setError('');
    } catch { setFactorResult(''); setError(t.invalid); }
  };
  const runBaseConversion = () => {
    try { setBaseResult(convertIntegerBase(baseInput, Number(fromBase), Number(toBase))); setError(''); }
    catch { setBaseResult(''); setError(t.invalid); }
  };
  const changeTool = (next: Tool) => { setTool(next); setError(''); setResult(''); setFactorResult(''); setBaseResult(''); };
  const field = (label: string, value: string, onChange: (value: string) => void) => <label className="block"><span className="mb-2 block text-sm font-semibold">{label}</span><input value={value} onChange={(event) => onChange(event.target.value)} className="h-11 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 font-mono outline-none focus:border-[#11a9a1] dark:border-slate-700 dark:bg-slate-950" dir="ltr" /></label>;
  const select = (label: string, value: string, onChange: (value: string) => void, options: Array<[string, string]>) => <label className="block"><span className="mb-2 block text-sm font-semibold">{label}</span><select value={value} onChange={(event) => onChange(event.target.value)} className="h-11 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 dark:border-slate-700 dark:bg-slate-950">{options.map(([key, text]) => <option key={key} value={key}>{text}</option>)}</select></label>;
  return <div className="rounded-2xl bg-white p-5 shadow-sm sm:p-7 dark:bg-slate-900">
    <div className="mb-5 flex flex-wrap gap-2">{(['calculus', 'prime', 'base'] as Tool[]).map((item) => <Button key={item} variant={tool === item ? 'default' : 'outline'} onClick={() => changeTool(item)}>{t[item]}</Button>)}</div>
    {tool === 'calculus' && <>
      <p className="mb-4 text-sm text-slate-500">{t.calculusHint}</p>
      <div className="mb-4 flex flex-wrap gap-2">{(['derivative', 'integral', 'limit'] as const).map((item) => <Button key={item} size="sm" variant={operation === item ? 'secondary' : 'ghost'} onClick={() => { setOperation(item); setResult(''); setError(''); }}>{t[item]}</Button>)}</div>
      <div className="grid gap-3 sm:grid-cols-2">{field(t.expression, expression, setExpression)}
        {operation === 'integral' ? <>{field(t.lower, lower, setLower)}{field(t.upper, upper, setUpper)}</> : <>{field(t.point, point, setPoint)}{operation === 'derivative' ? select(t.order, order, (value) => setOrder(value as '1' | '2'), [['1', '1'], ['2', '2']]) : select(t.direction, direction, (value) => setDirection(value as LimitDirection), [['both', t.both], ['left', t.left], ['right', t.right]])}</>}
      </div>
      <Button className="mt-4 h-11 bg-[#174e63]" onClick={runCalculus}>{t.calculate}</Button>
      {result && <div className="mt-5 rounded-2xl bg-teal-50 p-4 dark:bg-teal-950/30"><p className="text-xs text-teal-800 dark:text-teal-200">{t.approximate}</p><p dir="ltr" className="mt-1 font-mono text-xl font-bold text-[#0e918c]">{result}</p></div>}
    </>}
    {tool === 'prime' && <><p className="mb-4 text-sm text-slate-500">{t.primeHint}</p>{field(t.number, number, setNumber)}<Button className="mt-4 h-11 bg-[#174e63]" onClick={runFactorization}>{t.factorize}</Button>{factorResult && <div className="mt-5 rounded-2xl bg-teal-50 p-4 dark:bg-teal-950/30"><p className="text-xs text-teal-800 dark:text-teal-200">{t.factors}</p><p dir="ltr" className="mt-1 font-mono text-xl font-bold text-[#0e918c]">{factorResult}</p></div>}</>}
    {tool === 'base' && <><p className="mb-4 text-sm text-slate-500">{t.baseHint}</p><div className="grid gap-3 sm:grid-cols-3">{field(t.number, baseInput, setBaseInput)}{select(t.from, fromBase, setFromBase, Array.from({ length: 35 }, (_, i) => [String(i + 2), String(i + 2)]))}{select(t.to, toBase, setToBase, Array.from({ length: 35 }, (_, i) => [String(i + 2), String(i + 2)]))}</div><Button className="mt-4 h-11 bg-[#174e63]" onClick={runBaseConversion}>{t.convert}</Button>{baseResult && <div className="mt-5 rounded-2xl bg-teal-50 p-4 dark:bg-teal-950/30"><p className="text-xs text-teal-800 dark:text-teal-200">{t.result}</p><p dir="ltr" className="mt-1 font-mono text-xl font-bold text-[#0e918c]">{baseResult}</p></div>}</>}
    {error && <p role="alert" className="mt-4 rounded-xl bg-rose-50 px-3 py-2 text-sm text-rose-700 dark:bg-rose-950/40 dark:text-rose-300">{error}</p>}
  </div>;
}
