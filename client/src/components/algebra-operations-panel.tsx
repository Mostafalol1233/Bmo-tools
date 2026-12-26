import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { useLanguage } from '@/contexts/LanguageContext';
import type { AngleUnit } from '@/lib/scientific-calc-engine';
import {
  simplifyExpression,
  solveEquationAlgebraically,
  solveInequality,
  solveLinearSystem,
  symbolicDerivative,
  type EquationSolveResult,
  type InequalityResult,
  type LinearSystemResult,
} from '@/lib/scientific-calc-algebra';

type Tool = 'equation' | 'system' | 'inequality' | 'simplify' | 'derivative';
const copy = {
  en: {
    title: 'Symbolic algebra', equation: 'Equation', system: 'Linear systems', inequality: 'Inequalities', simplify: 'Simplify', derivative: 'Symbolic derivative',
    equationHint: 'Polynomial equations in x through degree 8 use numerical real roots. Other expressions are scanned on [-100, 100]; this can miss tangencies or roots outside the range. No detected root is inconclusive.', equationLabel: 'Equation', solve: 'Solve',
    systemHint: 'One equation per line. Supports up to 16 equations and 8 variables; every equation must be linear.', systemLabel: 'Equations',
    inequalityHint: 'Polynomial inequalities in x through degree 8. Interval endpoints reflect strict or inclusive signs.', inequalityLabel: 'Inequality',
    expression: 'Expression', variable: 'Variable', simplifyHint: 'Combines polynomial terms and constants and applies a small set of identities. It is not a full CAS and may not preserve every original domain restriction.', derivativeHint: 'Supports common arithmetic and elementary functions where defined. Factorial, piecewise functions, and selected integer/discrete functions are unsupported.',
    calculate: 'Calculate', allReal: 'Every real number is a solution.', noSolution: 'No real solution.', unknown: 'The numeric scan detected no root; this does not prove there is none.', roots: 'Real roots', unique: 'Unique solution', infinite: 'Infinitely many solutions', inconsistent: 'Inconsistent system: no solution.', free: 'Free variables', rank: 'Rank', allValues: 'All real values', noValues: 'No values', error: 'Check the input and supported operation.',
  },
  ar: {
    title: 'الجبر الرمزي', equation: 'معادلة', system: 'أنظمة خطية', inequality: 'متباينات', simplify: 'تبسيط', derivative: 'اشتقاق رمزي',
    equationHint: 'جذور كثيرات الحدود في x حتى الدرجة 8 تقريبية عدديًا. تُمسح التعبيرات الأخرى ضمن [-100، 100]؛ وقد يفوت ذلك الجذور المماسية أو الواقعة خارج المجال. عدم العثور على جذر نتيجة غير حاسمة.', equationLabel: 'المعادلة', solve: 'حل',
    systemHint: 'معادلة واحدة في كل سطر. يدعم حتى 16 معادلة و8 متغيرات، على أن تكون المعادلات خطية.', systemLabel: 'المعادلات',
    inequalityHint: 'متباينات كثيرات الحدود في x حتى الدرجة 8. تُراعى شمولية حدود الفترات أو انفتاحها.', inequalityLabel: 'المتباينة',
    expression: 'التعبير', variable: 'المتغير', simplifyHint: 'يجمع حدود كثيرات الحدود والثوابت ويطبق هويات محدودة؛ ليس نظام جبر شاملًا وقد لا يحافظ على كل قيود مجال التعبير الأصلي.', derivativeHint: 'يدعم العمليات والدوال الأولية الشائعة حيث تكون معرفة. لا يدعم العاملي والدوال متعددة الفروع وبعض الدوال الصحيحة/المتقطعة.',
    calculate: 'احسب', allReal: 'كل الأعداد الحقيقية حلول.', noSolution: 'لا يوجد حل حقيقي.', unknown: 'لم يعثر المسح العددي على جذر؛ وهذا لا يثبت عدم وجوده.', roots: 'الجذور الحقيقية', unique: 'حل وحيد', infinite: 'عدد لا نهائي من الحلول', inconsistent: 'النظام متناقض: لا يوجد حل.', free: 'المتغيرات الحرة', rank: 'الرتبة', allValues: 'كل الأعداد الحقيقية', noValues: 'لا توجد قيم', error: 'تحقق من المدخلات ونوع العملية المدعومة.',
  },
} as const;
const format = (value: number) => Number.isFinite(value) ? Number(value.toPrecision(12)).toString() : '—';
function intervalText(result: InequalityResult, language: 'en' | 'ar'): string[] {
  if (result.status === 'all') return [language === 'ar' ? 'كل الأعداد الحقيقية' : 'All real numbers'];
  if (result.status === 'none') return [language === 'ar' ? 'لا توجد قيم' : 'No values'];
  return result.intervals.map(({ lower, upper, lowerInclusive, upperInclusive }) => `${lowerInclusive ? '[' : '('}${lower === null ? '-∞' : format(lower)}, ${upper === null ? '∞' : format(upper)}${upperInclusive ? ']' : ')'}`);
}

export default function AlgebraOperationsPanel({ angleUnit }: { angleUnit: AngleUnit }) {
  const { language } = useLanguage();
  const lang = language === 'ar' ? 'ar' : 'en';
  const t = copy[lang];
  const [tool, setTool] = useState<Tool>('equation');
  const [equation, setEquation] = useState('x^2 - 5x + 6 = 0');
  const [system, setSystem] = useState('x + y = 5\n2x - y = 1');
  const [inequality, setInequality] = useState('x^2 - 4 <= 0');
  const [expression, setExpression] = useState('x + x + 2 * 3');
  const [variable, setVariable] = useState('x');
  const [equationResult, setEquationResult] = useState<EquationSolveResult | null>(null);
  const [systemResult, setSystemResult] = useState<LinearSystemResult | null>(null);
  const [inequalityResult, setInequalityResult] = useState<InequalityResult | null>(null);
  const [textResult, setTextResult] = useState('');
  const [error, setError] = useState('');
  const clear = (next: Tool) => { setTool(next); setError(''); setEquationResult(null); setSystemResult(null); setInequalityResult(null); setTextResult(''); };
  const run = () => {
    setError(''); setEquationResult(null); setSystemResult(null); setInequalityResult(null); setTextResult('');
    try {
      if (tool === 'equation') setEquationResult(solveEquationAlgebraically(equation, { angleUnit }));
      else if (tool === 'system') setSystemResult(solveLinearSystem(system, { angleUnit }));
      else if (tool === 'inequality') setInequalityResult(solveInequality(inequality, { angleUnit }));
      else if (tool === 'simplify') setTextResult(simplifyExpression(expression));
      else setTextResult(symbolicDerivative(expression, variable, { angleUnit }));
    } catch (cause) { setError(cause instanceof Error ? cause.message : t.error); }
  };
  const field = (label: string, value: string, onChange: (value: string) => void, multiline = false, placeholder = '') => <label className="block"><span className="mb-2 block text-sm font-semibold">{label}</span>{multiline ? <textarea value={value} onChange={(event) => onChange(event.target.value)} placeholder={placeholder} rows={4} className="w-full rounded-xl border border-slate-200 bg-slate-50 p-3 font-mono outline-none focus:border-[#11a9a1] dark:border-slate-700 dark:bg-slate-950" dir="ltr" /> : <input value={value} onChange={(event) => onChange(event.target.value)} placeholder={placeholder} className="h-11 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 font-mono outline-none focus:border-[#11a9a1] dark:border-slate-700 dark:bg-slate-950" dir="ltr" />}</label>;
  const tabs: Tool[] = ['equation', 'system', 'inequality', 'simplify', 'derivative'];
  return <section className="rounded-2xl bg-white p-5 shadow-sm sm:p-7 dark:bg-slate-900">
    <h2 className="mb-4 text-xl font-bold">{t.title}</h2>
    <div className="mb-5 flex flex-wrap gap-2">{tabs.map((item) => <Button key={item} variant={tool === item ? 'default' : 'outline'} className={tool === item ? 'bg-[#174e63]' : ''} onClick={() => clear(item)}>{t[item]}</Button>)}</div>
    <p className="mb-4 text-sm text-slate-500">{tool === 'equation' ? t.equationHint : tool === 'system' ? t.systemHint : tool === 'inequality' ? t.inequalityHint : tool === 'simplify' ? t.simplifyHint : t.derivativeHint}</p>
    {tool === 'equation' && field(t.equationLabel, equation, setEquation, false, 'x^2 - 5x + 6 = 0')}
    {tool === 'system' && field(t.systemLabel, system, setSystem, true, 'x + y = 5\n2x - y = 1')}
    {tool === 'inequality' && field(t.inequalityLabel, inequality, setInequality, false, 'x^2 - 4 <= 0')}
    {(tool === 'simplify' || tool === 'derivative') && <div className="grid gap-3 sm:grid-cols-[1fr_12rem]">{field(t.expression, expression, setExpression)}{tool === 'derivative' && field(t.variable, variable, setVariable)}</div>}
    <Button className="mt-4 h-11 bg-[#174e63]" onClick={run}>{tool === 'equation' || tool === 'system' || tool === 'inequality' ? t.solve : t.calculate}</Button>
    {error && <p role="alert" className="mt-4 rounded-xl bg-rose-50 px-3 py-2 text-sm text-rose-700 dark:bg-rose-950/40 dark:text-rose-300">{error}</p>}
    {equationResult && <div className="mt-5 rounded-2xl bg-teal-50 p-4 dark:bg-teal-950/30">{equationResult.status === 'all-real' ? <p className="font-semibold">{t.allReal}</p> : equationResult.status === 'none' ? <p className="font-semibold">{t.noSolution}</p> : equationResult.status === 'unknown' ? <p className="font-semibold">{t.unknown}</p> : <><h3 className="mb-2 font-bold">{t.roots}</h3><div className="flex flex-wrap gap-2">{equationResult.roots.map((root, index) => <span key={`${root}-${index}`} dir="ltr" className="rounded-xl bg-white px-4 py-2 font-mono font-bold text-[#0e918c] dark:bg-slate-900">x{index + 1} = {format(root)}</span>)}</div></>}<p className="mt-3 text-xs text-slate-600 dark:text-slate-300">{equationResult.steps.join(' · ')}</p></div>}
    {systemResult && <div className="mt-5 rounded-2xl bg-teal-50 p-4 dark:bg-teal-950/30">{systemResult.status === 'inconsistent' ? <p className="font-semibold">{t.inconsistent}</p> : systemResult.status === 'infinite' ? <><p className="font-semibold">{t.infinite}</p><p className="mt-2 text-sm">{t.free}: <span dir="ltr" className="font-mono">{systemResult.freeVariables.join(', ')}</span></p></> : <><h3 className="mb-2 font-bold">{t.unique}</h3><div className="flex flex-wrap gap-2">{Object.entries(systemResult.solution ?? {}).map(([name, value]) => <span key={name} dir="ltr" className="rounded-xl bg-white px-4 py-2 font-mono font-bold text-[#0e918c] dark:bg-slate-900">{name} = {format(value)}</span>)}</div></>}<p className="mt-3 text-xs text-slate-600 dark:text-slate-300">{t.rank}: {systemResult.rank}</p></div>}
    {inequalityResult && <div className="mt-5 rounded-2xl bg-teal-50 p-4 dark:bg-teal-950/30"><h3 className="mb-2 font-bold">{inequalityResult.status === 'all' ? t.allValues : inequalityResult.status === 'none' ? t.noValues : t.roots}</h3><div className="flex flex-wrap gap-2">{intervalText(inequalityResult, lang).map((text, index) => <span key={`${text}-${index}`} dir="ltr" className="rounded-xl bg-white px-4 py-2 font-mono font-bold text-[#0e918c] dark:bg-slate-900">{text}</span>)}</div></div>}
    {textResult && <div className="mt-5 rounded-2xl bg-teal-50 p-4 dark:bg-teal-950/30"><p className="text-xs text-teal-800 dark:text-teal-200">{tool === 'simplify' ? t.simplify : t.derivative}</p><p dir="ltr" className="mt-1 break-all font-mono text-xl font-bold text-[#0e918c]">{textResult}</p></div>}
  </section>;
}
