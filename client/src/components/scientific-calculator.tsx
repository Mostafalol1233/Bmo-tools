import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Button } from '@/components/ui/button';
import AlgebraOperationsPanel from '@/components/algebra-operations-panel';
import AdvancedOperationsPanel from '@/components/advanced-operations-panel';
import MatrixVectorComplexPanel from '@/components/matrix-vector-complex-panel';
import { useLanguage } from '@/contexts/LanguageContext';
import { appendExpressionText, backspaceExpression, insertVisualFraction, serializeExpressionParts, validateVisualFraction, type ExpressionPart } from '@/lib/scientific-calc-expression';
import { sampleScientificGraph, sampleImplicitContours, sampleSurface3D, type ScientificGraphMode, type CurveGraphMode } from '@/lib/scientific-calc-graph';
import {
  calculateStatistics,
  evaluateExpression,
  formatFractionValue as formatFraction,
  generateTable,
  parseCustomFunctionDefinitions,
  solveEquation,
  type AngleUnit,
  type CustomFunctionDefinition,
} from '@/lib/scientific-calc-engine';

type Mode = 'calculate' | 'graph' | 'solve' | 'algebra' | 'table' | 'statistics' | 'linear-algebra' | 'advanced-operations';
type Keypad = 'classic' | 'advanced';
type HistoryItem = { expression: string; result: string; steps: string[] };

type Copy = {
  title: string; subtitle: string; calculate: string; graph: string; solve: string; algebra: string; table: string; statistics: string; linearAlgebra: string; advancedOperations: string;
  classic: string; advanced: string; angle: string; memory: string; store: string; recall: string; clear: string;
  expression: string; calculateNow: string; clearAll: string; answer: string; history: string; noHistory: string;
  steps: string; noSteps: string; graphTitle: string; function: string; xMin: string; xMax: string; draw: string;
  solveTitle: string; equation: string; solveNow: string; roots: string; noRoots: string; tableTitle: string;
  start: string; end: string; step: string; generate: string; statisticsTitle: string; values: string; calculateStats: string;
  count: string; mean: string; median: string; minimum: string; maximum: string; range: string; variance: string;
  populationStd: string; sampleStd: string; ready: string; invalid: string; empty: string; graphHint: string; enterEquation: string;
  tableHint: string; statsHint: string; result: string; preview: string; fraction: string; decimal: string; recallHistory: string;
  insertFraction: string; fractionBuilder: string; numerator: string; denominator: string; addFraction: string; fractionError: string;
  cartesian: string; polar: string; parametric: string; implicit: string; surface3d: string; radius: string; xOfT: string; yOfT: string; implicitF: string; surfaceF: string; xyMin: string; xyMax: string; thetaStart: string; thetaEnd: string; parameterStart: string; parameterEnd: string; graphBoundsHint: string; customFunctions: string; customFunctionsHint: string; customFunctionsValid: string; customFunctionsInvalid: string;
};

const copy: Record<'en' | 'ar', Copy> = {
  en: {
    title: 'Scientific Calculator', subtitle: 'A precise workspace for curious minds', calculate: 'Calculate', graph: 'Graph', solve: 'Solve', algebra: 'Symbolic algebra', table: 'Table', statistics: 'Statistics', linearAlgebra: 'Matrices · Vectors · Complex', advancedOperations: 'Advanced operations',
    classic: 'Classic', advanced: 'Advanced', angle: 'Angle', memory: 'Memory', store: 'MS', recall: 'MR', clear: 'MC', expression: 'Expression', calculateNow: 'Calculate', clearAll: 'Clear', answer: 'Ans', history: 'History', noHistory: 'Your calculations will appear here.', steps: 'Step-by-step', noSteps: 'Run a supported expression to see the working.', graphTitle: 'Plot a function', function: 'Function', xOfT: 'x(t)', yOfT: 'y(t)', radius: 'Radius r(θ)', cartesian: 'Cartesian', polar: 'Polar', parametric: 'Parametric', implicit: 'Implicit F(x,y)=0', surface3d: '3D surface', implicitF: 'F(x,y)=0', surfaceF: 'z=f(x,y)', xyMin: 'x/y minimum', xyMax: 'x/y maximum', customFunctions: 'Custom functions', customFunctionsHint: 'Define up to 16 functions, one per line or separated by semicolons (for example f(x)=x^2; g(x,y)=f(x)+y). Each needs 1–8 parameters. Recursion is capped at 16 calls. Definitions are used by calculation, graphing, equation solving, tables, and numerical calculus.', customFunctionsValid: 'Definitions are valid and ready to use.', customFunctionsInvalid: 'Definitions are invalid. Check the format, names, parameters, and limits.', thetaStart: 'θ minimum', thetaEnd: 'θ maximum', parameterStart: 'Parameter minimum', parameterEnd: 'Parameter maximum', graphBoundsHint: 'Polar and parametric curves are clipped to ±10. Implicit contours use a grid of at most 101×101 points; 3D uses a square z=f(x,y) mesh with at most 81×81 points and clips displayed z to ±10. Domains span at most 1,000,000; curves use at most 1,600 samples.', xMin: 'X minimum', xMax: 'X maximum', draw: 'Draw graph', solveTitle: 'Find equation roots', equation: 'Equation', solveNow: 'Solve equation', roots: 'Roots', noRoots: 'No real roots found.', tableTitle: 'Generate a value table', start: 'Start', end: 'End', step: 'Step', generate: 'Generate table', statisticsTitle: 'Explore a dataset', values: 'Values', calculateStats: 'Analyze values', count: 'Count', mean: 'Mean', median: 'Median', minimum: 'Minimum', maximum: 'Maximum', range: 'Range', variance: 'Population variance', populationStd: 'Population std. dev.', sampleStd: 'Sample std. dev.', ready: 'Ready when you are.', invalid: 'Please check the input and try again.', empty: 'Enter a value first.', graphHint: 'Try sin(x), x^2 / 5, or 2x + 1. The graph uses your angle setting.', enterEquation: 'Try x^2 - 5x + 6 = 0', tableHint: 'Create x / y pairs from any supported expression.', statsHint: 'Separate values with commas, spaces, or new lines.', result: 'Result', preview: 'Preview', fraction: 'Fraction', decimal: 'Decimal', recallHistory: 'Use result', insertFraction: 'Insert fraction', fractionBuilder: 'Build a fraction visually', numerator: 'Numerator', denominator: 'Denominator', addFraction: 'Insert into expression', fractionError: 'Enter valid numerator and non-zero denominator expressions.',
  },
  ar: {
    title: 'الحاسبة العلمية', subtitle: 'مساحة دقيقة لعقول فضولية', calculate: 'حساب', graph: 'رسم بياني', solve: 'حل المعادلات', algebra: 'جبر رمزي', table: 'جدول', statistics: 'إحصاء', linearAlgebra: 'مصفوفات · متجهات · مركبة', advancedOperations: 'عمليات متقدمة',
    classic: 'كلاسيكي', advanced: 'متقدم', angle: 'الزاوية', memory: 'الذاكرة', store: 'حفظ', recall: 'استدعاء', clear: 'مسح', expression: 'التعبير', calculateNow: 'احسب', clearAll: 'مسح الكل', answer: 'الإجابة', history: 'السجل', noHistory: 'ستظهر حساباتك هنا.', steps: 'خطوات الحل', noSteps: 'نفّذ تعبيراً مدعوماً لرؤية خطوات الحل.', graphTitle: 'رسم دالة', function: 'الدالة', xOfT: 'x(t)', yOfT: 'y(t)', radius: 'نصف القطر r(θ)', cartesian: 'كارتيسي', polar: 'قطبي', parametric: 'بارامتري', implicit: 'ضمني F(x,y)=0', surface3d: 'سطح ثلاثي الأبعاد', implicitF: 'F(x,y)=0', surfaceF: 'z=f(x,y)', xyMin: 'أدنى x/y', xyMax: 'أقصى x/y', customFunctions: 'دوال مخصصة', customFunctionsHint: 'عرّف حتى 16 دالة، كل واحدة في سطر أو افصل بينها بفاصلة منقوطة (مثال: f(x)=x^2; g(x,y)=f(x)+y). لكل دالة 1–8 معاملات. حد الاستدعاء المتكرر 16 مرة. تُستخدم التعريفات في الحساب والرسم وحل المعادلات والجداول والحساب العددي للتفاضل والتكامل.', customFunctionsValid: 'التعريفات صالحة وجاهزة للاستخدام.', customFunctionsInvalid: 'التعريفات غير صالحة؛ تحقق من الصيغة والأسماء والمعاملات والحدود.', thetaStart: 'أدنى θ', thetaEnd: 'أقصى θ', parameterStart: 'أدنى معامل', parameterEnd: 'أقصى معامل', graphBoundsHint: 'يُقص الرسم القطبي والبارامتري عند ±10. يستخدم الضمني شبكة حتى 101×101، والسطح ثلاثي الأبعاد شبكة مربعة z=f(x,y) حتى 81×81 مع قص z المعروض إلى ±10. النطاق الأقصى مليون وحدة، والمنحنيات حتى 1,600 عينة.', xMin: 'أدنى X', xMax: 'أقصى X', draw: 'ارسم الدالة', solveTitle: 'إيجاد جذور المعادلة', equation: 'المعادلة', solveNow: 'حل المعادلة', roots: 'الجذور', noRoots: 'لم يتم العثور على جذور حقيقية.', tableTitle: 'إنشاء جدول قيم', start: 'البداية', end: 'النهاية', step: 'الخطوة', generate: 'أنشئ الجدول', statisticsTitle: 'استكشف مجموعة بيانات', values: 'القيم', calculateStats: 'حلل القيم', count: 'العدد', mean: 'المتوسط', median: 'الوسيط', minimum: 'الأدنى', maximum: 'الأقصى', range: 'المدى', variance: 'التباين السكاني', populationStd: 'الانحراف المعياري السكاني', sampleStd: 'الانحراف المعياري للعينة', ready: 'جاهز عندما تكون مستعداً.', invalid: 'تحقق من المدخلات وحاول مجدداً.', empty: 'أدخل قيمة أولاً.', graphHint: 'جرّب sin(x) أو x^2 / 5 أو 2x + 1. يستخدم الرسم إعداد الزاوية.', enterEquation: 'جرّب x^2 - 5x + 6 = 0', tableHint: 'أنشئ أزواج x و y من أي تعبير مدعوم.', statsHint: 'افصل القيم بفواصل أو مسافات أو أسطر جديدة.', result: 'النتيجة', preview: 'معاينة', fraction: 'كسر', decimal: 'عشري', recallHistory: 'استخدم النتيجة', insertFraction: 'إدراج كسر', fractionBuilder: 'أنشئ الكسر بصريًا', numerator: 'البسط', denominator: 'المقام', addFraction: 'أدرجه في التعبير', fractionError: 'أدخل تعبيرين صالحين للبسط والمقام، على أن يكون المقام غير صفر.',
  },
};

const cn = (...classes: Array<string | false | null | undefined>) => classes.filter(Boolean).join(' ');
const formatNumber = (value: number) => Number.isFinite(value) ? Number(value.toPrecision(10)).toString() : '—';
function FractionDisplay({ value }: { value: string }) {
  const mixed = value.match(/^(-?)(\d+)\s+(\d+)\/(\d+)$/);
  const simple = value.match(/^(-?)(\d+)\/(\d+)$/);
  const sign = mixed?.[1] ?? simple?.[1] ?? '';
  const whole = mixed?.[2] ?? '';
  const numerator = mixed?.[3] ?? simple?.[2];
  const denominator = mixed?.[4] ?? simple?.[3];
  if (!numerator || !denominator) return <span dir="ltr">{value}</span>;
  return <span dir="ltr" className="inline-flex items-center gap-1.5"><span>{sign}{whole}</span><span className="inline-grid min-w-5 grid-rows-2 text-center font-mono text-base leading-tight"><span className="px-1">{numerator}</span><span className="border-t border-current px-1">{denominator}</span></span></span>;
}

export default function ScientificCalculator() {
  const { language } = useLanguage();
  const isArabic = language === 'ar';
  const t = copy[language];
  const [mode, setMode] = useState<Mode>('calculate');
  const [keypad, setKeypad] = useState<Keypad>('classic');
  const [angleUnit, setAngleUnit] = useState<AngleUnit>('DEG');
  const [expressionParts, setExpressionParts] = useState<ExpressionPart[]>([{ kind: 'text', value: '' }]);
  const expression = serializeExpressionParts(expressionParts);
  const setExpression = (value: string) => setExpressionParts([{ kind: 'text', value }]);
  const [result, setResult] = useState('');
  const [displayAsFraction, setDisplayAsFraction] = useState(false);
  const [showFractionBuilder, setShowFractionBuilder] = useState(false);
  const [fractionNumerator, setFractionNumerator] = useState('');
  const [fractionDenominator, setFractionDenominator] = useState('');
  const [steps, setSteps] = useState<string[]>([]);
  const [error, setError] = useState('');
  const [ans, setAns] = useState(0);
  const [memory, setMemory] = useState<number | null>(null);
  const [history, setHistory] = useState<HistoryItem[]>([]);
  const [customFunctionText, setCustomFunctionText] = useState('');
  const customFunctionDefinitions = useMemo(() => {
    if (!customFunctionText.trim()) return {} as Record<string, CustomFunctionDefinition>;
    try { return parseCustomFunctionDefinitions(customFunctionText); } catch { return null; }
  }, [customFunctionText]);
  const [graphExpr, setGraphExpr] = useState('sin(x)');
  const [xMin, setXMin] = useState('-10');
  const [xMax, setXMax] = useState('10');
  const [graphNonce, setGraphNonce] = useState(0);
  const [equation, setEquation] = useState('x^2 - 5x + 6 = 0');
  const [roots, setRoots] = useState<number[]>([]);
  const [solverSteps, setSolverSteps] = useState<string[]>([]);
  const [tableExpr, setTableExpr] = useState('x^2');
  const [tableStart, setTableStart] = useState('-3');
  const [tableEnd, setTableEnd] = useState('3');
  const [tableStep, setTableStep] = useState('1');
  const [tableRows, setTableRows] = useState<Array<{ x: number; y: number }>>([]);
  const [statInput, setStatInput] = useState('12, 18, 7, 14, 21');
  const [statResult, setStatResult] = useState<ReturnType<typeof calculateStatistics> | null>(null);
  const expressionInputRefs = useRef<Array<HTMLInputElement | null>>([]);
  const cursorRef = useRef({ segment: 0, start: 0, end: 0 });
  const livePreview = useMemo(() => {
    if (!expression.trim()) return '';
    if (!customFunctionDefinitions) return '';
    try { const value = evaluateExpression(expression, { angleUnit, variables: {}, ans, customFunctions: customFunctionDefinitions }).value; return displayAsFraction ? formatFraction(value) : formatNumber(value); }
    catch { return ''; }
  }, [angleUnit, ans, customFunctionDefinitions, displayAsFraction, expression]);

  const runCalculation = useCallback((value = expression) => {
    if (!value.trim()) { setError(t.empty); return; }
    try {
      if (!customFunctionDefinitions) { setResult(''); setSteps([]); setError(t.invalid); return; }
      const calculated = evaluateExpression(value, { angleUnit, variables: {}, ans, customFunctions: customFunctionDefinitions });
      const formatted = formatNumber(calculated.value);
      setResult(displayAsFraction ? formatFraction(calculated.value) : formatted); setAns(calculated.value); setSteps(calculated.steps || []); setError('');
      setHistory((items) => [{ expression: value, result: formatted, steps: calculated.steps || [] }, ...items].slice(0, 8));
    } catch { setResult(''); setSteps([]); setError(t.invalid); }
  }, [angleUnit, ans, customFunctionDefinitions, displayAsFraction, expression, t]);

  const press = (key: string) => {
    if (key === '=') { runCalculation(); return; }
    if (key === 'Back') { setExpressionParts(backspaceExpression); return; }
    if (key === 'AC') { setExpression(''); setResult(''); setError(''); setSteps([]); return; }
    const insertion = key === 'Ans' ? 'Ans' : key;
    setExpressionParts((parts) => appendExpressionText(parts, insertion));
    requestAnimationFrame(() => expressionInputRefs.current[expressionInputRefs.current.length - 1]?.focus());
  };

  const insertFraction = () => {
    if (!fractionNumerator.trim() || !fractionDenominator.trim()) { setError(t.fractionError); return; }
    try {
      validateVisualFraction(fractionNumerator, fractionDenominator, { angleUnit, ans });
      const { parts, focusSegment } = insertVisualFraction(expressionParts, cursorRef.current, fractionNumerator, fractionDenominator);
      setExpressionParts(parts);
      cursorRef.current = { segment: focusSegment, start: 0, end: 0 };
      setError(''); setShowFractionBuilder(false);
      requestAnimationFrame(() => { const input = expressionInputRefs.current[focusSegment]; input?.focus(); input?.setSelectionRange(0, 0); });
    } catch { setError(t.fractionError); }
  };

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (mode !== 'calculate') return;
      if (event.target instanceof HTMLInputElement && event.target.dataset.expressionSegment === 'true') return;
      if (event.key === 'Enter') { event.preventDefault(); runCalculation(); }
      if (event.key === 'Escape') { setExpression(''); setResult(''); setError(''); }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mode, runCalculation]);

  const calculateGraph = (minimum = Number(xMin), maximum = Number(xMax)) => {
    if (!Number.isFinite(minimum) || !Number.isFinite(maximum) || maximum <= minimum) { setError(t.invalid); return; }
    setError(''); setGraphNonce((n) => n + 1);
  };
  const solve = () => {
    if (!equation.trim()) { setError(t.empty); return; }
    if (!customFunctionDefinitions) { setRoots([]); setSolverSteps([]); setError(t.invalid); return; }
    try { const solved = solveEquation(equation, { angleUnit, customFunctions: customFunctionDefinitions }); setRoots(solved.roots); setSolverSteps(solved.steps || []); setError(''); }
    catch { setRoots([]); setSolverSteps([]); setError(t.invalid); }
  };
  const makeTable = () => {
    if (!customFunctionDefinitions) { setTableRows([]); setError(t.invalid); return; }
    try { setTableRows(generateTable(tableExpr, Number(tableStart), Number(tableEnd), Number(tableStep), { angleUnit, customFunctions: customFunctionDefinitions })); setError(''); }
    catch { setTableRows([]); setError(t.invalid); }
  };
  const makeStats = () => {
    if (!statInput.trim()) { setStatResult(null); setError(t.empty); return; }
    try { setStatResult(calculateStatistics(statInput)); setError(''); } catch { setStatResult(null); setError(t.invalid); }
  };

  const tabs: Array<[Mode, string]> = [['calculate', t.calculate], ['graph', t.graph], ['solve', t.solve], ['algebra', t.algebra], ['table', t.table], ['statistics', t.statistics], ['linear-algebra', t.linearAlgebra], ['advanced-operations', t.advancedOperations]];
  const keys = useMemo(() => keypad === 'classic'
    ? [['sin(', 'cos(', 'tan(', '(', ')'], ['7', '8', '9', '/', 'Back'], ['4', '5', '6', '*', '-'], ['1', '2', '3', '+', '^'], ['0', '.', 'pi', 'Ans', '=']]
    : [['sin(', 'cos(', 'tan(', 'sec(', 'csc(', 'cot('], ['asin(', 'acos(', 'atan(', 'asinh(', 'acosh(', 'atanh('], ['sinh(', 'cosh(', 'tanh(', 'log(', 'log2(', 'log10('], ['ln(', 'sqrt(', 'cbrt(', 'root(', 'abs(', 'exp('], ['gcd(', 'lcm(', 'mod(', 'ncr(', 'npr(', ','], ['7', '8', '9', '/', '^', 'Back'], ['4', '5', '6', '*', '-', '!'], ['1', '2', '3', '+', '%', '(', ')'], ['0', '.', 'pi', 'e', 'Ans', '=']], [keypad]);

  return (
    <section dir={isArabic ? 'rtl' : 'ltr'} className="w-full rounded-[2rem] border border-slate-200/80 bg-[#f6f8fc] p-3 text-slate-900 shadow-[0_24px_80px_-32px_rgba(15,23,42,.35)] sm:p-5 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-100">
      <div className="mx-auto max-w-6xl">
        <header className="mb-5 flex flex-col justify-between gap-4 rounded-[1.5rem] bg-gradient-to-br from-[#172b4d] via-[#174e63] to-[#11a9a1] p-5 text-white sm:flex-row sm:items-end sm:p-7">
          <div><div className="mb-2 flex items-center gap-3"><span className="grid h-10 w-10 place-items-center rounded-xl bg-[#f3cf5b] text-lg font-black text-[#172b4d]">B</span><span className="text-xs font-semibold uppercase tracking-[.25em] text-cyan-100">BMO / LAB</span></div><h1 className="text-2xl font-bold tracking-tight sm:text-3xl">{t.title}</h1><p className="mt-1 text-sm text-cyan-50/80">{t.subtitle}</p></div>
          <div className="flex flex-wrap gap-2 text-xs"><span className="rounded-full border border-white/20 bg-white/10 px-3 py-1.5">{t.ready}</span><span className="rounded-full bg-[#f3cf5b] px-3 py-1.5 font-bold text-[#172b4d]">{angleUnit}</span></div>
        </header>

        <nav className="mb-4 grid grid-cols-2 gap-2 rounded-2xl bg-white p-2 shadow-sm sm:grid-cols-3 lg:grid-cols-6 xl:grid-cols-8 dark:bg-slate-900" aria-label={isArabic ? 'أوضاع الآلة الحاسبة' : 'Calculator modes'}>
          {tabs.map(([value, label]) => <Button key={value} variant={mode === value ? 'default' : 'ghost'} className={cn('min-h-11 rounded-xl text-sm', mode === value && 'bg-[#174e63] hover:bg-[#123e4f]')} onClick={() => { setMode(value); setError(''); }}>{label}</Button>)}
        </nav>

        <details className="mb-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <summary className="cursor-pointer font-semibold">{t.customFunctions}</summary>
          <p className="mt-2 text-sm text-slate-500">{t.customFunctionsHint}</p>
          <textarea aria-label={t.customFunctions} value={customFunctionText} onChange={(event) => setCustomFunctionText(event.target.value)} rows={3} dir="ltr" placeholder="f(x)=x^2; g(x,y)=f(x)+y" className="mt-3 w-full rounded-xl border border-slate-200 bg-slate-50 p-3 font-mono text-sm outline-none focus:border-[#11a9a1] dark:border-slate-700 dark:bg-slate-950" />
          <p role={customFunctionDefinitions ? 'status' : 'alert'} className={cn('mt-2 text-sm', customFunctionDefinitions ? 'text-teal-700 dark:text-teal-300' : 'text-rose-700 dark:text-rose-300')}>{customFunctionDefinitions ? `${Object.keys(customFunctionDefinitions).length}: ${t.customFunctionsValid}` : t.customFunctionsInvalid}</p>
        </details>

        {mode === 'calculate' && <div className="grid gap-4 lg:grid-cols-[1.1fr_.9fr]">
          <div className="rounded-2xl bg-white p-4 shadow-sm sm:p-6 dark:bg-slate-900">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3"><div className="flex rounded-xl bg-slate-100 p-1 dark:bg-slate-800"><Button variant={keypad === 'classic' ? 'default' : 'ghost'} size="sm" onClick={() => setKeypad('classic')}>{t.classic}</Button><Button variant={keypad === 'advanced' ? 'default' : 'ghost'} size="sm" onClick={() => setKeypad('advanced')}>{t.advanced}</Button></div><div className="flex items-center gap-1 rounded-xl bg-slate-100 p-1 dark:bg-slate-800"><span className="px-2 text-xs font-semibold text-slate-500">{t.angle}</span>{(['DEG', 'RAD', 'GRAD'] as AngleUnit[]).map((unit) => <Button key={unit} size="sm" variant={angleUnit === unit ? 'default' : 'ghost'} className="h-8 px-2.5 text-xs" onClick={() => setAngleUnit(unit)}>{unit}</Button>)}</div></div>
            <label className="mb-2 block text-xs font-semibold uppercase tracking-wider text-slate-500" htmlFor="bmo-expression">{t.expression}</label>
            <div className="rounded-2xl border-2 border-slate-200 bg-slate-50 p-3 focus-within:border-[#11a9a1] dark:border-slate-700 dark:bg-slate-950"><div id="bmo-expression" role="group" aria-label={t.expression} className="flex min-h-9 flex-wrap items-center gap-y-1 font-mono text-xl sm:text-2xl" dir="ltr">{expressionParts.map((part, index) => part.kind === 'text' ? <input key={`text-${index}`} ref={(element) => { expressionInputRefs.current[index] = element; }} data-expression-segment="true" aria-label={t.expression} value={part.value} onChange={(event) => { const value = event.target.value; cursorRef.current = { segment: index, start: event.target.selectionStart ?? value.length, end: event.target.selectionEnd ?? value.length }; setExpressionParts((current) => current.map((item, itemIndex) => itemIndex === index && item.kind === 'text' ? { kind: 'text', value } : item)); }} onSelect={(event) => { cursorRef.current = { segment: index, start: event.currentTarget.selectionStart ?? 0, end: event.currentTarget.selectionEnd ?? 0 }; }} onFocus={(event) => { cursorRef.current = { segment: index, start: event.currentTarget.selectionStart ?? 0, end: event.currentTarget.selectionEnd ?? 0 }; }} onKeyDown={(event) => { if (event.key === 'Enter') { event.preventDefault(); runCalculation(); } }} placeholder={expressionParts.length === 1 ? '2 * sin(45) + sqrt(9)' : ''} className="min-w-[2ch] bg-transparent py-1 outline-none" style={{ width: `${Math.max(2, Math.min(80, part.value.length + 1))}ch` }} /> : <span key={`fraction-${index}`} role="group" aria-label={t.fraction} className="mx-1 inline-grid min-w-14 grid-rows-[1fr_auto_1fr] items-center text-center align-middle text-base leading-tight"><input aria-label={t.numerator} value={part.numerator} onChange={(event) => setExpressionParts((current) => current.map((item, itemIndex) => itemIndex === index && item.kind === 'fraction' ? { ...item, numerator: event.target.value } : item))} className="w-full min-w-12 bg-transparent px-1 text-center outline-none" dir="ltr" /><span aria-hidden="true" className="border-t border-current" /><input aria-label={t.denominator} value={part.denominator} onChange={(event) => setExpressionParts((current) => current.map((item, itemIndex) => itemIndex === index && item.kind === 'fraction' ? { ...item, denominator: event.target.value } : item))} className="w-full min-w-12 bg-transparent px-1 text-center outline-none" dir="ltr" /></span>)}</div><div className="mt-2 min-h-8 text-right font-mono text-2xl font-bold text-[#0e918c]" dir="ltr">{(livePreview || result) && <><span className="mr-2 text-xs font-sans font-normal text-slate-400">{livePreview ? t.preview : t.result}</span>{displayAsFraction ? <FractionDisplay value={livePreview || result} /> : livePreview || result}</>}</div></div>
            {showFractionBuilder && <div className="mt-3 flex flex-col items-center gap-3 rounded-2xl border border-teal-200 bg-teal-50/70 p-4 dark:border-teal-900 dark:bg-teal-950/20"><p className="text-sm font-semibold">{t.fractionBuilder}</p><div className="grid w-40 grid-rows-[1fr_auto_1fr] gap-1"><input aria-label={t.numerator} value={fractionNumerator} onChange={(event) => setFractionNumerator(event.target.value)} placeholder={t.numerator} className="h-10 rounded-lg border border-slate-300 bg-white px-2 text-center font-mono outline-none focus:border-[#11a9a1] dark:border-slate-700 dark:bg-slate-900" dir="ltr" /><span aria-hidden="true" className="border-t-2 border-slate-600 dark:border-slate-300" /><input aria-label={t.denominator} value={fractionDenominator} onChange={(event) => setFractionDenominator(event.target.value)} placeholder={t.denominator} className="h-10 rounded-lg border border-slate-300 bg-white px-2 text-center font-mono outline-none focus:border-[#11a9a1] dark:border-slate-700 dark:bg-slate-900" dir="ltr" /></div><Button size="sm" className="bg-[#174e63]" onClick={insertFraction}>{t.addFraction}</Button></div>}
            {error && <p role="alert" className="mt-3 rounded-xl bg-rose-50 px-3 py-2 text-sm text-rose-700 dark:bg-rose-950/40 dark:text-rose-300">{error}</p>}
            <div className="mt-4 grid gap-2" style={{ gridTemplateColumns: `repeat(${keys[0].length}, minmax(0, 1fr))` }}>{keys.flat().map((key, index) => <Button key={`${key}-${index}`} variant={key === '=' ? 'default' : 'outline'} className={cn('h-12 min-w-0 rounded-xl px-1 font-mono text-base sm:h-14 sm:text-lg', key === '=' && 'bg-[#f3cf5b] text-[#172b4d] hover:bg-[#e5bd3f]', ['sin(', 'cos(', 'tan(', 'sec(', 'csc(', 'cot(', 'asin(', 'acos(', 'atan(', 'sinh(', 'cosh(', 'tanh(', 'asinh(', 'acosh(', 'atanh(', 'log(', 'log2(', 'log10(', 'ln(', 'sqrt(', 'cbrt(', 'root(', 'abs(', 'exp(', 'gcd(', 'lcm(', 'mod(', 'ncr(', 'npr(', 'pi', 'e'].includes(key) && 'text-[#0e918c]')} onClick={() => press(key)}>{key}</Button>)}</div>
            <div className="mt-3 grid gap-2 sm:grid-cols-3"><Button variant="secondary" className="h-10" onClick={() => setDisplayAsFraction((value) => !value)}>{displayAsFraction ? t.decimal : t.fraction}</Button><Button variant="secondary" className="h-10" onClick={() => setShowFractionBuilder((value) => !value)}>{t.insertFraction}</Button><Button variant="secondary" className="h-10" onClick={() => { setExpression(''); setResult(''); setError(''); setSteps([]); }}>{t.clearAll}</Button></div>
            <div className="mt-3 grid grid-cols-3 gap-2"><Button variant="secondary" className="h-10" onClick={() => setMemory(ans)}>{t.store}</Button><Button variant="secondary" className="h-10" onClick={() => { if (memory !== null) setExpressionParts((parts) => { const next = parts.slice(), last = next[next.length - 1]; if (last?.kind === 'text') next[next.length - 1] = { kind: 'text', value: last.value + formatNumber(memory) }; else next.push({ kind: 'text', value: formatNumber(memory) }); return next; }); }}>{t.recall}</Button><Button variant="secondary" className="h-10" onClick={() => setMemory(null)}>{t.clear}</Button></div>
          </div>
          <aside className="space-y-4"><div className="rounded-2xl bg-white p-5 shadow-sm dark:bg-slate-900"><div className="mb-3 flex items-center justify-between"><h2 className="font-bold">{t.steps}</h2>{steps.length > 0 && <span className="rounded-full bg-teal-50 px-2 py-1 text-xs text-teal-700 dark:bg-teal-950/50 dark:text-teal-300">{steps.length}</span>}</div>{steps.length ? <ol className="space-y-2 text-sm text-slate-600 dark:text-slate-300">{steps.map((step, i) => <li key={`${step}-${i}`} className="flex gap-2"><span className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-[#d8f3ef] text-xs font-bold text-[#0e716d]">{i + 1}</span><span dir="ltr" className="font-mono">{step}</span></li>)}</ol> : <p className="text-sm text-slate-500">{t.noSteps}</p>}</div><div className="rounded-2xl bg-white p-5 shadow-sm dark:bg-slate-900"><h2 className="mb-3 font-bold">{t.history}</h2>{history.length ? <div className="space-y-2">{history.map((item, i) => <button key={`${item.expression}-${i}`} className="flex w-full items-center justify-between rounded-xl bg-slate-50 p-3 text-left transition hover:bg-teal-50 dark:bg-slate-800" onClick={() => { setExpression(item.expression); setResult(item.result); setSteps(item.steps); }}><span dir="ltr" className="truncate font-mono text-sm">{item.expression}</span><span dir="ltr" className="ml-2 font-mono font-bold text-[#0e918c]">{item.result}</span></button>)}</div> : <p className="text-sm text-slate-500">{t.noHistory}</p>}</div></aside>
        </div>}

        {mode === 'linear-algebra' && <MatrixVectorComplexPanel />}
        {mode === 'algebra' && <AlgebraOperationsPanel angleUnit={angleUnit} />}
        {mode === 'advanced-operations' && <AdvancedOperationsPanel angleUnit={angleUnit} customFunctions={customFunctionDefinitions ?? {}} />}
        {mode === 'graph' && <GraphPanel t={t} expression={graphExpr} setExpression={setGraphExpr} xMin={xMin} setXMin={setXMin} xMax={xMax} setXMax={setXMax} angleUnit={angleUnit} nonce={graphNonce} onDraw={calculateGraph} error={error} customFunctions={customFunctionDefinitions ?? {}} />}
        {mode === 'solve' && <ToolPanel title={t.solveTitle} hint={t.enterEquation}><Field label={t.equation} value={equation} onChange={setEquation} placeholder={t.enterEquation} /><Button className="mt-4 h-11 bg-[#174e63]" onClick={solve}>{t.solveNow}</Button>{error && <Error text={error} />}{roots.length > 0 && <div className="mt-5 rounded-2xl bg-teal-50 p-4 dark:bg-teal-950/30"><h3 className="mb-3 font-bold text-teal-900 dark:text-teal-100">{t.roots}</h3><div className="flex flex-wrap gap-2">{roots.map((root, i) => <span key={i} dir="ltr" className="rounded-xl bg-white px-4 py-2 font-mono font-bold text-[#0e918c] shadow-sm dark:bg-slate-900">x{i + 1} = {formatNumber(root)}</span>)}</div></div>}</ToolPanel>}
        {mode === 'table' && <ToolPanel title={t.tableTitle} hint={t.tableHint}><div className="grid gap-3 sm:grid-cols-2"><Field label={t.expression} value={tableExpr} onChange={setTableExpr} /><Field label={t.start} value={tableStart} onChange={setTableStart} type="number" /><Field label={t.end} value={tableEnd} onChange={setTableEnd} type="number" /><Field label={t.step} value={tableStep} onChange={setTableStep} type="number" /></div><Button className="mt-4 h-11 bg-[#174e63]" onClick={makeTable}>{t.generate}</Button>{error && <Error text={error} />}{tableRows.length > 0 && <DataTable rows={tableRows} />}</ToolPanel>}
        {mode === 'statistics' && <ToolPanel title={t.statisticsTitle} hint={t.statsHint}><label className="mb-2 block text-sm font-semibold" htmlFor="bmo-values">{t.values}</label><textarea id="bmo-values" value={statInput} onChange={(e) => setStatInput(e.target.value)} rows={4} className="w-full rounded-2xl border border-slate-200 bg-slate-50 p-4 font-mono outline-none focus:border-[#11a9a1] dark:border-slate-700 dark:bg-slate-950" dir="ltr" /><Button className="mt-4 h-11 bg-[#174e63]" onClick={makeStats}>{t.calculateStats}</Button>{error && <Error text={error} />}{statResult && <StatsGrid t={t} stats={statResult} />}</ToolPanel>}
        {mode === 'solve' && solverSteps.length > 0 && <div className="rounded-2xl bg-white p-5 shadow-sm dark:bg-slate-900"><h2 className="mb-3 font-bold">{t.steps}</h2><ol className="space-y-2 text-sm text-slate-600 dark:text-slate-300">{solverSteps.map((step, i) => <li key={`${step}-${i}`} className="flex gap-2"><span className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-[#d8f3ef] text-xs font-bold text-[#0e716d]">{i + 1}</span><span dir="ltr" className="font-mono">{step}</span></li>)}</ol></div>}
      </div>
    </section>
  );
}

function Field({ label, value, onChange, placeholder, type = 'text' }: { label: string; value: string; onChange: (value: string) => void; placeholder?: string; type?: string }) { return <label className="block"><span className="mb-2 block text-sm font-semibold">{label}</span><input type={type} value={value} placeholder={placeholder} onChange={(e) => onChange(e.target.value)} className="h-11 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 outline-none focus:border-[#11a9a1] dark:border-slate-700 dark:bg-slate-950" dir="ltr" /></label>; }
function Error({ text }: { text: string }) { return <p role="alert" className="mt-3 rounded-xl bg-rose-50 px-3 py-2 text-sm text-rose-700 dark:bg-rose-950/40 dark:text-rose-300">{text}</p>; }
function ToolPanel({ title, hint, children }: { title: string; hint: string; children: React.ReactNode }) { return <div className="rounded-2xl bg-white p-5 shadow-sm sm:p-7 dark:bg-slate-900"><h2 className="text-xl font-bold">{title}</h2><p className="mt-1 text-sm text-slate-500">{hint}</p><div className="mt-5">{children}</div></div>; }
function DataTable({ rows }: { rows: Array<{ x: number; y: number }> }) { return <div className="mt-5 max-h-80 overflow-auto rounded-2xl border border-slate-200 dark:border-slate-700"><table className="w-full text-sm"><thead className="sticky top-0 bg-slate-100 dark:bg-slate-800"><tr><th className="px-4 py-3 text-left">x</th><th className="px-4 py-3 text-left">y</th></tr></thead><tbody>{rows.map((row, i) => <tr key={i} className="border-t border-slate-100 dark:border-slate-800"><td className="px-4 py-2 font-mono">{formatNumber(row.x)}</td><td className="px-4 py-2 font-mono">{formatNumber(row.y)}</td></tr>)}</tbody></table></div>; }
function StatsGrid({ t, stats }: { t: Copy; stats: ReturnType<typeof calculateStatistics> }) { const items: Array<[string, number]> = [[t.count, stats.count], [t.mean, stats.mean], [t.median, stats.median], [t.minimum, stats.min], [t.maximum, stats.max], [t.range, stats.range], [t.variance, stats.populationVariance], [t.populationStd, stats.populationStdDev], [t.sampleStd, stats.sampleStdDev]]; return <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">{items.map(([label, value]) => <div key={label} className="rounded-xl bg-slate-50 p-4 dark:bg-slate-800"><p className="text-xs text-slate-500">{label}</p><p dir="ltr" className="mt-1 font-mono text-lg font-bold text-[#0e918c]">{formatNumber(value)}</p></div>)}</div>; }

function GraphPanel({ t, expression, setExpression, xMin, setXMin, xMax, setXMax, angleUnit, nonce, onDraw, error, customFunctions }: { t: Copy; expression: string; setExpression: (v: string) => void; xMin: string; setXMin: (v: string) => void; xMax: string; setXMax: (v: string) => void; angleUnit: AngleUnit; nonce: number; onDraw: (minimum: number, maximum: number) => void; error: string; customFunctions: Record<string, CustomFunctionDefinition> }) {
  const [plotMode, setPlotMode] = useState<ScientificGraphMode>('cartesian');
  const [secondExpression, setSecondExpression] = useState('cos(t)');
  const [parameterStart, setParameterStart] = useState('0');
  const initialParameterEnd = angleUnit === 'DEG' ? '360' : angleUnit === 'GRAD' ? '400' : String(2 * Math.PI);
  const [parameterEnd, setParameterEnd] = useState(initialParameterEnd);
  const previousDefaultEnd = useRef(initialParameterEnd);
  const [localError, setLocalError] = useState('');
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const wrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const nextDefault = angleUnit === 'DEG' ? '360' : angleUnit === 'GRAD' ? '400' : String(2 * Math.PI);
    setParameterEnd((current) => current === previousDefaultEnd.current ? nextDefault : current);
    previousDefaultEnd.current = nextDefault;
  }, [angleUnit]);

  const domainMode = plotMode === 'implicit' || plotMode === 'surface3d';
  const start = plotMode === 'cartesian' || domainMode ? Number(xMin) : Number(parameterStart);
  const end = plotMode === 'cartesian' || domainMode ? Number(xMax) : Number(parameterEnd);

  useEffect(() => {
    const canvas = canvasRef.current;
    const wrap = wrapRef.current;
    if (!canvas || !wrap) return;
    const draw = () => {
      const rect = wrap.getBoundingClientRect();
      const dpr = window.devicePixelRatio || 1;
      const width = Math.max(280, rect.width);
      const height = Math.min(430, Math.max(280, width * .58));
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;
      ctx.scale(dpr, dpr);
      ctx.fillStyle = '#f8fafc';
      ctx.fillRect(0, 0, width, height);
      if (!Number.isFinite(start) || !Number.isFinite(end) || end <= start || !Number.isFinite(end - start) || end - start > 1_000_000) return;

      if (plotMode === 'surface3d') {
        let mesh;
        try { mesh = sampleSurface3D(expression, start, end, Math.min(72, Math.max(20, Math.floor(Math.min(width, height) / 7))), angleUnit, customFunctions); }
        catch { return; }
        const project = (point: NonNullable<(typeof mesh)[number][number]>) => {
          const span = end - start;
          const nx = 2 * (point.x - start) / span - 1;
          const ny = 2 * (point.y - start) / span - 1;
          const z = Math.max(-10, Math.min(10, point.z)) / 10;
          const size = Math.min(width, height);
          return { x: width / 2 + (nx - ny) * size * .31, y: height * .60 + (nx + ny) * size * .16 - z * size * .28 };
        };
        const stroke = (points: typeof mesh[number]) => {
          ctx.beginPath();
          let drawing = false;
          let previousZ = 0;
          for (const point of points) {
            if (!point || (drawing && Math.abs(point.z - previousZ) > 5)) { drawing = false; if (!point) continue; }
            const projected = project(point);
            if (drawing) ctx.lineTo(projected.x, projected.y); else ctx.moveTo(projected.x, projected.y);
            drawing = true; previousZ = point.z;
          }
          ctx.stroke();
        };
        ctx.strokeStyle = '#0e918c'; ctx.lineWidth = 1.2;
        mesh.forEach(stroke);
        for (let i = 0; i < mesh.length; i++) stroke(mesh.map((row) => row[i]));
        return;
      }

      const xLower = plotMode === 'cartesian' || plotMode === 'implicit' ? start : -10;
      const xUpper = plotMode === 'cartesian' || plotMode === 'implicit' ? end : 10;
      const yLower = plotMode === 'implicit' ? start : -10;
      const yUpper = plotMode === 'implicit' ? end : 10;
      const equalAspect = plotMode !== 'cartesian';
      const scale = Math.min(width / (xUpper - xLower), height / (yUpper - yLower));
      const toX = (x: number) => equalAspect ? width / 2 + (x - (xLower + xUpper) / 2) * scale : (x - xLower) / (xUpper - xLower) * width;
      const toY = (y: number) => equalAspect ? height / 2 - (y - (yLower + yUpper) / 2) * scale : height - (y - yLower) / (yUpper - yLower) * height;
      ctx.strokeStyle = '#dbe5ed'; ctx.lineWidth = 1;
      const xStep = Math.max(1, Math.ceil((xUpper - xLower) / 20));
      for (let x = Math.ceil(xLower / xStep) * xStep; x <= xUpper; x += xStep) { const px = toX(x); ctx.beginPath(); ctx.moveTo(px, 0); ctx.lineTo(px, height); ctx.stroke(); }
      const yStep = Math.max(1, Math.ceil((yUpper - yLower) / 10));
      for (let y = Math.ceil(yLower / yStep) * yStep; y <= yUpper; y += yStep) { const py = toY(y); ctx.beginPath(); ctx.moveTo(0, py); ctx.lineTo(width, py); ctx.stroke(); }
      ctx.strokeStyle = '#7c93a0'; ctx.beginPath();
      if (xLower <= 0 && xUpper >= 0) { ctx.moveTo(toX(0), 0); ctx.lineTo(toX(0), height); }
      if (yLower <= 0 && yUpper >= 0) { ctx.moveTo(0, toY(0)); ctx.lineTo(width, toY(0)); }
      ctx.stroke();

      if (plotMode === 'implicit') {
        let segments;
        try { segments = sampleImplicitContours(expression, start, end, start, end, Math.min(100, Math.max(40, Math.floor(width / 10))), angleUnit, customFunctions); }
        catch { return; }
        ctx.strokeStyle = '#0e918c'; ctx.lineWidth = 2;
        for (const segment of segments) { ctx.beginPath(); ctx.moveTo(toX(segment.start.x), toY(segment.start.y)); ctx.lineTo(toX(segment.end.x), toY(segment.end.y)); ctx.stroke(); }
        return;
      }

      let points;
      try {
        const sampleCount = Math.min(1600, Math.max(200, Math.ceil(width * 1.25) + 1));
        points = sampleScientificGraph(plotMode as CurveGraphMode, expression, secondExpression, start, end, sampleCount, angleUnit, customFunctions);
      } catch { return; }
      ctx.strokeStyle = '#0e918c'; ctx.lineWidth = 3; ctx.beginPath();
      let drawing = false; let previousX = 0, previousY = 0;
      for (const point of points) {
        if (!point || point.x < xLower || point.x > xUpper || point.y < yLower || point.y > yUpper) { drawing = false; continue; }
        const px = toX(point.x), py = toY(point.y);
        if (drawing && Math.hypot(px - previousX, py - previousY) > Math.min(width, height) * .25) drawing = false;
        if (drawing) ctx.lineTo(px, py); else ctx.moveTo(px, py);
        drawing = true; previousX = px; previousY = py;
      }
      ctx.stroke();
    };
    draw();
    const observer = new ResizeObserver(draw);
    observer.observe(wrap);
    return () => observer.disconnect();
  }, [angleUnit, customFunctions, end, expression, nonce, parameterEnd, parameterStart, plotMode, secondExpression, start, xMax, xMin]);

  const drawNow = () => {
    if (!expression.trim() || !Number.isFinite(start) || !Number.isFinite(end) || end <= start || !Number.isFinite(end - start) || end - start > 1_000_000) {
      setLocalError(t.invalid);
      return;
    }
    try {
      if (plotMode === 'implicit') sampleImplicitContours(expression, start, end, start, end, 24, angleUnit, customFunctions);
      else if (plotMode === 'surface3d') {
        const grid = sampleSurface3D(expression, start, end, 8, angleUnit, customFunctions);
        if (!grid.some((row) => row.some((point) => point !== null))) { setLocalError(t.invalid); return; }
      } else {
        const preview = sampleScientificGraph(plotMode, expression, secondExpression, start, end, 25, angleUnit, customFunctions);
        if (!preview.some((point) => point !== null)) { setLocalError(t.invalid); return; }
      }
    } catch { setLocalError(t.invalid); return; }
    setLocalError('');
    onDraw(start, end);
  };
  const rangeStartLabel = plotMode === 'polar' ? t.thetaStart : plotMode === 'parametric' ? t.parameterStart : domainMode ? t.xyMin : t.xMin;
  const rangeEndLabel = plotMode === 'polar' ? t.thetaEnd : plotMode === 'parametric' ? t.parameterEnd : domainMode ? t.xyMax : t.xMax;
  const mainExpressionLabel = plotMode === 'polar' ? t.radius : plotMode === 'parametric' ? t.xOfT : plotMode === 'implicit' ? t.implicitF : plotMode === 'surface3d' ? t.surfaceF : t.function;

  return <div className="grid gap-4 lg:grid-cols-[.72fr_1.28fr]">
    <div className="rounded-2xl bg-white p-5 shadow-sm dark:bg-slate-900">
      <h2 className="text-xl font-bold">{t.graphTitle}</h2>
      <p className="mt-1 text-sm text-slate-500">{t.graphHint}</p>
      <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label={t.graphTitle}>
        {(['cartesian', 'polar', 'parametric', 'implicit', 'surface3d'] as ScientificGraphMode[]).map((mode) => <Button key={mode} size="sm" variant={plotMode === mode ? 'default' : 'outline'} onClick={() => { setPlotMode(mode); setLocalError(''); }}>{t[mode]}</Button>)}
      </div>
      <div className="mt-4 space-y-3">
        <Field label={mainExpressionLabel} value={expression} onChange={setExpression} />
        {plotMode === 'parametric' && <Field label={t.yOfT} value={secondExpression} onChange={setSecondExpression} />}
        <div className="grid gap-3 sm:grid-cols-2">
          {plotMode === 'cartesian' || domainMode
            ? <><Field label={rangeStartLabel} value={xMin} onChange={setXMin} type="number" /><Field label={rangeEndLabel} value={xMax} onChange={setXMax} type="number" /></>
            : <><Field label={rangeStartLabel} value={parameterStart} onChange={setParameterStart} type="number" /><Field label={rangeEndLabel} value={parameterEnd} onChange={setParameterEnd} type="number" /></>}
        </div>
        <p className="text-xs text-slate-500">{t.graphBoundsHint}</p>
        <Button className="h-11 w-full bg-[#174e63]" onClick={drawNow}>{t.draw}</Button>
        {(localError || error) && <Error text={localError || error} />}
      </div>
    </div>
    <div ref={wrapRef} className="overflow-hidden rounded-2xl bg-white p-3 shadow-sm dark:bg-slate-900"><canvas ref={canvasRef} aria-label={t.graphTitle} role="img" className="w-full rounded-xl" /></div>
  </div>;
}
