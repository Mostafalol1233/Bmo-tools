import { useMemo, useState, type FormEvent, type ReactNode } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useLanguage } from '@/contexts/LanguageContext';
import {
  calculateCompoundInterest,
  calculateDiscount,
  calculateLoanPayment,
  calculatePercentageChange,
  calculateSalary,
  calculateStatistics,
  calculateTip,
  convertCase,
  countText,
  shiftDate,
  type DateUnit,
} from '@/lib/extra-calculations';

interface ExtraToolContentProps {
  toolId: string;
}

interface ResultRow {
  label: string;
  value: ReactNode;
  highlight?: boolean;
}

function ResultPanel({ title, rows, note }: { title: string; rows: ResultRow[]; note?: string }) {
  return (
    <Card className="border-slate-200 bg-white shadow-sm">
      <CardContent className="space-y-3 p-5">
        <h3 className="font-semibold text-slate-900">{title}</h3>
        <div className="divide-y divide-slate-100 rounded-2xl border border-slate-100 bg-slate-50 px-4">
          {rows.map((row) => (
            <div key={row.label} className="flex items-center justify-between gap-4 py-3 text-sm">
              <span className="text-slate-600">{row.label}</span>
              <strong className={row.highlight ? 'text-lg text-blue-700' : 'text-slate-900'}>{row.value}</strong>
            </div>
          ))}
        </div>
        {note && <p className="text-xs leading-6 text-slate-500">{note}</p>}
      </CardContent>
    </Card>
  );
}

function StatTile({ label, value }: { label: string; value: ReactNode }) {
  return (
    <div className="rounded-2xl border border-slate-100 bg-white p-4 text-center shadow-sm">
      <div className="text-2xl font-bold text-slate-900">{value}</div>
      <div className="mt-1 text-xs text-slate-500">{label}</div>
    </div>
  );
}

function localDateValue(date = new Date()) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export default function ExtraToolContent({ toolId }: ExtraToolContentProps) {
  const [result, setResult] = useState<Record<string, number> | null>(null);
  const [error, setError] = useState('');
  const [text, setText] = useState('');
  const [convertedText, setConvertedText] = useState('');
  const [dateResult, setDateResult] = useState<Date | null>(null);
  const [today] = useState(() => localDateValue());
  const { language } = useLanguage();
  const tx = (ar: string, en: string) => language === 'ar' ? ar : en;
  const number = (value: number) => new Intl.NumberFormat(language === 'ar' ? 'ar-EG' : 'en-US', { maximumFractionDigits: 2 }).format(value);
  const percent = (value: number) => `${number(value)}%`;
  const statistics = useMemo(() => countText(text), [text]);

  const onSubmit = (event: FormEvent<HTMLFormElement>, calculate: (data: FormData) => Record<string, number> | null) => {
    event.preventDefault();
    let next: Record<string, number> | null;
    try {
      next = calculate(new FormData(event.currentTarget));
    } catch {
      setError(tx('تحقق من القيم المدخلة ثم حاول مرة أخرى.', 'Check the values and try again.'));
      setResult(null);
      return;
    }
    if (!next) {
      setError(tx('تحقق من القيم المدخلة ثم حاول مرة أخرى.', 'Check the values and try again.'));
      setResult(null);
      return;
    }
    setError('');
    setResult(next);
  };

  const renderError = error ? <p role="alert" className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">{error}</p> : null;
  const field = (name: string, label: string, placeholder: string, min = '0', step = 'any') => (
    <div className="space-y-2">
      <Label htmlFor={`${toolId}-${name}`}>{label}</Label>
      <Input id={`${toolId}-${name}`} name={name} type="number" min={min} step={step} placeholder={placeholder} required />
    </div>
  );
  const submitButton = (label: string) => <Button type="submit" className="w-full rounded-xl">{label}</Button>;

  switch (toolId) {
    case 'discount-calculator':
      return (
        <div className="space-y-4">
          <form className="space-y-4" onSubmit={(event) => onSubmit(event, (data) => {
            const price = Number(data.get('price'));
            const discount = Number(data.get('discount'));
            if (!Number.isFinite(price) || price < 0 || !Number.isFinite(discount) || discount < 0 || discount > 100) return null;
            const values = calculateDiscount(price, discount);
            return { ...values };
          })}>
            {field('price', tx('السعر الأصلي', 'Original price'), '100')}
            {field('discount', tx('نسبة الخصم (%)', 'Discount (%)'), '20', '0', '0.1')}
            {renderError}{submitButton(tx('احسب السعر بعد الخصم', 'Calculate discounted price'))}
          </form>
          {result && <ResultPanel title={tx('تفاصيل الخصم', 'Discount breakdown')} rows={[
            { label: tx('السعر الأصلي', 'Original price'), value: number(result.originalPrice) },
            { label: tx('قيمة التوفير', 'You save'), value: number(result.discountAmount) },
            { label: tx('السعر بعد الخصم', 'Final price'), value: number(result.finalPrice), highlight: true },
          ]} />}
        </div>
      );

    case 'tip-calculator':
      return (
        <div className="space-y-4">
          <form className="space-y-4" onSubmit={(event) => onSubmit(event, (data) => {
            const bill = Number(data.get('bill'));
            const tip = Number(data.get('tip'));
            const people = Number(data.get('people'));
            if (!Number.isFinite(bill) || bill < 0 || !Number.isFinite(tip) || tip < 0 || tip > 100 || !Number.isInteger(people) || people < 1) return null;
            return { ...calculateTip(bill, tip, people) };
          })}>
            {field('bill', tx('قيمة الفاتورة', 'Bill amount'), '500')}
            {field('tip', tx('الإكرامية (%)', 'Tip (%)'), '10', '0', '0.1')}
            {field('people', tx('عدد الأشخاص', 'Number of people'), '2', '1', '1')}
            {renderError}{submitButton(tx('قسّم الفاتورة', 'Split the bill'))}
          </form>
          {result && <ResultPanel title={tx('تقسيم الفاتورة', 'Bill split')} rows={[
            { label: tx('قيمة الإكرامية', 'Tip amount'), value: number(result.tipAmount) },
            { label: tx('الإجمالي مع الإكرامية', 'Total with tip'), value: number(result.total) },
            { label: tx('على كل شخص', 'Per person'), value: number(result.perPerson), highlight: true },
          ]} />}
        </div>
      );

    case 'loan-calculator':
      return (
        <div className="space-y-4">
          <form className="space-y-4" onSubmit={(event) => onSubmit(event, (data) => {
            const principal = Number(data.get('principal'));
            const rate = Number(data.get('rate'));
            const months = Number(data.get('months'));
            if (!Number.isFinite(principal) || principal <= 0 || !Number.isFinite(rate) || rate < 0 || !Number.isInteger(months) || months < 1 || months > 1200) return null;
            return { ...calculateLoanPayment(principal, rate, months) };
          })}>
            {field('principal', tx('مبلغ القرض', 'Loan amount'), '100000', '0.01')}
            {field('rate', tx('الفائدة السنوية (%)', 'Annual interest (%)'), '12', '0', '0.01')}
            {field('months', tx('مدة السداد (بالأشهر)', 'Term (months)'), '36', '1', '1')}
            {renderError}{submitButton(tx('احسب القسط', 'Estimate payment'))}
          </form>
          {result && <ResultPanel title={tx('التقدير الشهري', 'Monthly estimate')} rows={[
            { label: tx('القسط الشهري', 'Monthly payment'), value: number(result.monthlyPayment), highlight: true },
            { label: tx('إجمالي السداد', 'Total paid'), value: number(result.totalPaid) },
            { label: tx('إجمالي الفائدة', 'Total interest'), value: number(result.totalInterest) },
          ]} note={tx('تقدير توضيحي فقط؛ قد تختلف التكلفة الفعلية بسبب الرسوم وشروط جهة التمويل.', 'Illustrative estimate only; actual costs vary with fees and lender terms.')} />}
        </div>
      );

    case 'compound-interest':
      return (
        <div className="space-y-4">
          <form className="space-y-4" onSubmit={(event) => onSubmit(event, (data) => {
            const initial = Number(data.get('initial'));
            const contribution = Number(data.get('contribution'));
            const rate = Number(data.get('rate'));
            const years = Number(data.get('years'));
            if (!Number.isFinite(initial) || initial < 0 || !Number.isFinite(contribution) || contribution < 0 || !Number.isFinite(rate) || rate < 0 || !Number.isFinite(years) || years <= 0 || years > 100) return null;
            return { ...calculateCompoundInterest(initial, contribution, rate, years) };
          })}>
            {field('initial', tx('المبلغ المبدئي', 'Starting amount'), '10000')}
            {field('contribution', tx('الإضافة الشهرية', 'Monthly contribution'), '500')}
            {field('rate', tx('العائد السنوي المفترض (%)', 'Assumed annual return (%)'), '5', '0', '0.1')}
            {field('years', tx('المدة (بالسنوات)', 'Duration (years)'), '10', '0.1', '0.5')}
            {renderError}{submitButton(tx('احسب النمو المتوقع', 'Estimate growth'))}
          </form>
          {result && <ResultPanel title={tx('ملخص الادخار', 'Savings summary')} rows={[
            { label: tx('الرصيد النهائي التقديري', 'Estimated ending balance'), value: number(result.finalBalance), highlight: true },
            { label: tx('إجمالي المساهمات', 'Total contributions'), value: number(result.totalContributions) },
            { label: tx('النمو المركب التقديري', 'Estimated growth'), value: number(result.interestEarned) },
          ]} note={tx('حساب افتراضي لا يضمن عائداً؛ لا يشمل الرسوم أو الضرائب أو تغير الأسعار.', 'Projection only; returns are not guaranteed and fees, taxes, and price changes are excluded.')} />}
        </div>
      );

    case 'salary-calculator':
      return (
        <div className="space-y-4">
          <form className="space-y-4" onSubmit={(event) => onSubmit(event, (data) => {
            const rate = Number(data.get('rate'));
            const hours = Number(data.get('hours'));
            const weeks = Number(data.get('weeks'));
            if (!Number.isFinite(rate) || rate < 0 || !Number.isFinite(hours) || hours < 0 || hours > 168 || !Number.isFinite(weeks) || weeks < 1 || weeks > 52) return null;
            return { ...calculateSalary(rate, hours, weeks) };
          })}>
            {field('rate', tx('الأجر لكل ساعة', 'Hourly rate'), '100')}
            {field('hours', tx('ساعات العمل أسبوعياً', 'Hours per week'), '40', '0', '0.5')}
            {field('weeks', tx('أسابيع العمل سنوياً', 'Working weeks per year'), '52', '1', '1')}
            {renderError}{submitButton(tx('احسب الدخل الإجمالي', 'Estimate gross pay'))}
          </form>
          {result && <ResultPanel title={tx('الدخل قبل الخصومات', 'Gross income before deductions')} rows={[
            { label: tx('أسبوعياً', 'Weekly'), value: number(result.weekly) },
            { label: tx('شهرياً', 'Monthly average'), value: number(result.monthly) },
            { label: tx('سنوياً', 'Yearly'), value: number(result.annual), highlight: true },
          ]} note={tx('تقدير إجمالي لا يشمل الضرائب أو الخصومات أو العمل الإضافي.', 'Gross estimate; excludes taxes, deductions, and overtime.')} />}
        </div>
      );

    case 'text-counter': {
      const stats = statistics;
      return (
        <div className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="text-counter-input">{tx('اكتب النص أو الصقه هنا', 'Type or paste your text')}</Label>
            <textarea id="text-counter-input" value={text} onChange={(event) => setText(event.target.value)} rows={7} className="flex w-full rounded-xl border border-slate-200 bg-white px-3 py-3 text-sm outline-none transition focus-visible:ring-2 focus-visible:ring-blue-500" placeholder={tx('ابدأ الكتابة لعرض الإحصاءات فوراً…', 'Start typing to see live statistics…')} />
          </div>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            <StatTile label={tx('كلمة', 'Words')} value={number(stats.words)} />
            <StatTile label={tx('حرف', 'Characters')} value={number(stats.characters)} />
            <StatTile label={tx('حرف دون مسافات', 'Characters, no spaces')} value={number(stats.charactersWithoutSpaces)} />
            <StatTile label={tx('جملة', 'Sentences')} value={number(stats.sentences)} />
            <StatTile label={tx('فقرة', 'Paragraphs')} value={number(stats.paragraphs)} />
            <StatTile label={tx('دقيقة قراءة تقريباً', 'Approx. reading minutes')} value={number(stats.readingMinutes)} />
          </div>
        </div>
      );
    }

    case 'case-converter': {
      return (
        <div className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="case-converter-input">{tx('النص', 'Text')}</Label>
            <textarea id="case-converter-input" value={text} onChange={(event) => setText(event.target.value)} rows={5} className="flex w-full rounded-xl border border-slate-200 bg-white px-3 py-3 text-sm outline-none focus-visible:ring-2 focus-visible:ring-blue-500" placeholder={tx('أدخل النص المراد تنسيقه…', 'Enter text to transform…')} />
          </div>
          <div className="grid grid-cols-2 gap-2">
            {[
              ['upper', tx('أحرف كبيرة', 'UPPERCASE')],
              ['lower', tx('أحرف صغيرة', 'lowercase')],
              ['title', tx('أول كل كلمة كبير', 'Title Case')],
              ['sentence', tx('بداية الجملة كبيرة', 'Sentence case')],
            ].map(([mode, label]) => <Button key={mode} type="button" variant="outline" className="rounded-xl" onClick={() => setConvertedText(convertCase(text, mode as 'upper' | 'lower' | 'title' | 'sentence'))}>{label}</Button>)}
          </div>
          {convertedText && <div className="space-y-2">
            <Label htmlFor="case-converter-output">{tx('النص بعد التنسيق', 'Transformed text')}</Label>
            <textarea id="case-converter-output" readOnly value={convertedText} rows={5} className="flex w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-3 text-sm" />
            <Button type="button" variant="secondary" className="w-full rounded-xl" onClick={() => void navigator.clipboard?.writeText(convertedText)}>{tx('نسخ النص', 'Copy text')}</Button>
          </div>}
        </div>
      );
    }

    case 'average-calculator':
      return (
        <div className="space-y-4">
          <form className="space-y-4" onSubmit={(event) => onSubmit(event, (data) => {
            const stats = calculateStatistics(String(data.get('values') || ''));
            return stats ? { ...stats } : null;
          })}>
            <div className="space-y-2">
              <Label htmlFor="average-values">{tx('الأرقام', 'Numbers')}</Label>
              <textarea id="average-values" name="values" rows={4} required className="flex w-full rounded-xl border border-slate-200 bg-white px-3 py-3 text-sm outline-none focus-visible:ring-2 focus-visible:ring-blue-500" placeholder={tx('مثال: 12، 18، 25، 30', 'Example: 12, 18, 25, 30')} />
              <p className="text-xs text-slate-500">{tx('افصل الأرقام بفاصلة أو مسافة أو سطر جديد.', 'Separate values with commas, spaces, or new lines.')}</p>
            </div>
            {renderError}{submitButton(tx('احسب الإحصاءات', 'Calculate statistics'))}
          </form>
          {result && <ResultPanel title={tx('ملخص البيانات', 'Data summary')} rows={[
            { label: tx('عدد القيم', 'Number of values'), value: number(result.count) },
            { label: tx('المجموع', 'Sum'), value: number(result.sum) },
            { label: tx('المتوسط الحسابي', 'Mean'), value: number(result.mean), highlight: true },
            { label: tx('الوسيط', 'Median'), value: number(result.median) },
            { label: tx('الأصغر / الأكبر', 'Minimum / maximum'), value: `${number(result.minimum)} / ${number(result.maximum)}` },
            { label: tx('المدى', 'Range'), value: number(result.range) },
          ]} />}
        </div>
      );

    case 'date-calculator':
      return (
        <div className="space-y-4">
          <form className="space-y-4" onSubmit={(event) => {
            event.preventDefault();
            const data = new FormData(event.currentTarget);
            const date = String(data.get('date') || '');
            const amount = Number(data.get('amount'));
            const direction = data.get('direction') === 'subtract' ? -1 : 1;
            const unit = String(data.get('unit')) as DateUnit;
            let nextDate: Date | null = null;
            try {
              nextDate = shiftDate(date, amount * direction, unit);
            } catch {
              nextDate = null;
            }
            if (!nextDate || !Number.isInteger(amount) || amount < 0 || !Number.isFinite(nextDate.getTime())) {
              setError(tx('أدخل تاريخاً ومقداراً صحيحين.', 'Enter a valid date and whole-number amount.'));
              setDateResult(null);
              return;
            }
            setError('');
            setDateResult(nextDate);
          }}>
            <div className="space-y-2">
              <Label htmlFor="date-calculator-date">{tx('تاريخ البداية', 'Starting date')}</Label>
              <Input id="date-calculator-date" name="date" type="date" defaultValue={today} required />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-2">
                <Label htmlFor="date-calculator-direction">{tx('العملية', 'Action')}</Label>
                <select id="date-calculator-direction" name="direction" className="h-10 w-full rounded-xl border border-slate-200 bg-white px-3 text-sm">
                  <option value="add">{tx('إضافة', 'Add')}</option>
                  <option value="subtract">{tx('طرح', 'Subtract')}</option>
                </select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="date-calculator-amount">{tx('العدد', 'Amount')}</Label>
                <Input id="date-calculator-amount" name="amount" type="number" min="0" step="1" defaultValue="7" required />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="date-calculator-unit">{tx('الوحدة', 'Unit')}</Label>
              <select id="date-calculator-unit" name="unit" className="h-10 w-full rounded-xl border border-slate-200 bg-white px-3 text-sm">
                <option value="days">{tx('أيام', 'Days')}</option>
                <option value="weeks">{tx('أسابيع', 'Weeks')}</option>
                <option value="months">{tx('أشهر', 'Months')}</option>
                <option value="years">{tx('سنوات', 'Years')}</option>
              </select>
            </div>
            {renderError}{submitButton(tx('احسب التاريخ الجديد', 'Calculate new date'))}
          </form>
          {dateResult && <ResultPanel title={tx('التاريخ الناتج', 'Resulting date')} rows={[
            { label: tx('التاريخ', 'Date'), value: new Intl.DateTimeFormat(language === 'ar' ? 'ar-EG-u-ca-gregory' : 'en-US', { dateStyle: 'full' }).format(dateResult), highlight: true },
          ]} />}
        </div>
      );

    case 'percentage-change':
      return (
        <div className="space-y-4">
          <form className="space-y-4" onSubmit={(event) => onSubmit(event, (data) => {
            const previous = Number(data.get('previous'));
            const current = Number(data.get('current'));
            if (!Number.isFinite(previous) || !Number.isFinite(current)) return null;
            const values = calculatePercentageChange(previous, current);
            return { difference: values.difference, percentChange: values.percentChange ?? 0, zeroBase: values.percentChange === null ? 1 : 0 };
          })}>
            {field('previous', tx('القيمة السابقة', 'Previous value'), '80')}
            {field('current', tx('القيمة الحالية', 'Current value'), '100')}
            {renderError}{submitButton(tx('احسب التغير', 'Calculate change'))}
          </form>
          {result && <ResultPanel title={tx('مقدار التغير', 'Change summary')} rows={[
            { label: tx('التغير العددي', 'Absolute change'), value: number(result.difference), highlight: true },
            { label: tx('التغير النسبي', 'Percentage change'), value: result.zeroBase ? tx('غير متاح عندما تكون القيمة السابقة صفراً', 'N/A when the previous value is zero') : percent(result.percentChange) },
            { label: tx('الاتجاه', 'Direction'), value: result.difference > 0 ? tx('زيادة', 'Increase') : result.difference < 0 ? tx('انخفاض', 'Decrease') : tx('لا تغيير', 'No change') },
          ]} />}
        </div>
      );

    default:
      return null;
  }
}
