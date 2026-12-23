import { makeOutput, type RunResult } from '../second-tools/common';

const API_BASE = 'https://api.frankfurter.dev/v2';
const OUTPUT_MIME = 'text/plain;charset=utf-8';

type CurrencyTool = { id: string; op: string };

function parseAmount(value: string | undefined): number {
  const amount = Number(value);
  if (!Number.isFinite(amount) || amount < 0) throw new Error('Enter a non-negative amount. / أدخل مبلغًا يساوي صفرًا أو أكبر.');
  return amount;
}

function currencyCode(value: string | undefined, label: string): string {
  const code = (value ?? '').trim().toUpperCase();
  if (!/^[A-Z]{3}$/.test(code)) throw new Error(`${label} must be a three-letter currency code. / يجب أن يكون ${label} رمز عملة من ثلاثة أحرف.`);
  return code;
}

function formatMoney(amount: number, code: string, locale: string): string {
  try {
    return new Intl.NumberFormat(locale, { style: 'currency', currency: code, maximumFractionDigits: 4 }).format(amount);
  } catch {
    return `${amount.toLocaleString(locale, { maximumFractionDigits: 4 })} ${code}`;
  }
}

export async function runNextCurrencyTool(
  tool: CurrencyTool,
  _files: File[],
  values: Record<string, string>,
): Promise<RunResult> {
  const operation = tool.op || tool.id;
  if (!/(?:currencyConverter|currency-converter)/i.test(operation)) throw new Error(`Unsupported currency operation: ${operation}`);

  const amount = parseAmount(values.amount);
  const from = currencyCode(values.from, 'Source currency');
  const to = currencyCode(values.to, 'Target currency');
  let rate = 1;
  let rateDate = new Date().toISOString().slice(0, 10);

  if (from !== to) {
    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), 12_000);
    try {
      const response = await fetch(`${API_BASE}/rate/${encodeURIComponent(from.toLowerCase())}/${encodeURIComponent(to.toLowerCase())}`, {
        headers: { Accept: 'application/json' },
        signal: controller.signal,
      });
      if (!response.ok) {
        const detail = response.status === 422
          ? 'Unsupported currency code. / رمز العملة غير مدعوم.'
          : `Rate service returned HTTP ${response.status}. / أعادت خدمة الأسعار حالة HTTP ${response.status}.`;
        throw new Error(detail);
      }
      const payload = await response.json() as { rate?: unknown; date?: unknown; base?: unknown; quote?: unknown };
      const parsedRate = Number(payload.rate);
      if (!Number.isFinite(parsedRate) || parsedRate <= 0) throw new Error('The rate service returned an invalid exchange rate. / أعادت خدمة الأسعار سعر صرف غير صالح.');
      rate = parsedRate;
      if (typeof payload.date === 'string') rateDate = payload.date;
    } catch (error) {
      if (error instanceof Error && error.name === 'AbortError') throw new Error('Currency-rate lookup timed out; try again. / انتهت مهلة جلب سعر العملة؛ حاول مرة أخرى.');
      if (error instanceof Error && error.message.includes(' / ')) throw error;
      const detail = error instanceof Error ? error.message : 'Network request failed.';
      throw new Error(`Could not retrieve currency rates: ${detail}. / تعذّر جلب أسعار العملات؛ تحقّق من الاتصال وحاول مرة أخرى.`);
    } finally {
      window.clearTimeout(timeout);
    }
  }

  const converted = amount * rate;
  if (!Number.isFinite(converted)) throw new Error('The converted amount is outside the supported numeric range. / المبلغ بعد التحويل خارج النطاق الرقمي المدعوم.');
  const englishResultLine = `${formatMoney(amount, from, 'en-US')} = ${formatMoney(converted, to, 'en-US')}`;
  const arabicResultLine = `${formatMoney(amount, from, 'ar-EG')} = ${formatMoney(converted, to, 'ar-EG')}`;
  const details = [
    englishResultLine,
    arabicResultLine,
    `Rate: 1 ${from} = ${rate.toPrecision(8)} ${to}`,
    `Rate date: ${rateDate}`,
    'Source: Frankfurter exchange-rate API (https://frankfurter.dev). Rates are reference data and may differ from bank/card fees or transaction quotes.',
  ].join('\n');

  return {
    files: [makeOutput(`currency-${from.toLowerCase()}-to-${to.toLowerCase()}.txt`, new Blob([details], { type: OUTPUT_MIME }), OUTPUT_MIME)],
    summary: `${englishResultLine} / ${arabicResultLine}`,
    detail: `Rate date: ${rateDate}. Reference rates from Frankfurter; not a bank/card transaction quote. / تاريخ السعر: ${rateDate}. أسعار مرجعية من Frankfurter وليست سعر تنفيذ بنكيًا أو على بطاقة.`,
  };
}
