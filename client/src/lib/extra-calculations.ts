export interface DiscountResult {
  originalPrice: number;
  discountAmount: number;
  finalPrice: number;
  discountPercent: number;
}

function requireFinite(value: number, name: string): void {
  if (!Number.isFinite(value)) throw new RangeError(`${name} must be finite`);
}

function requireNonNegative(value: number, name: string): void {
  requireFinite(value, name);
  if (value < 0) throw new RangeError(`${name} must be non-negative`);
}

function requireFiniteResult(values: Record<string, number>): void {
  if (Object.values(values).some((value) => !Number.isFinite(value))) {
    throw new RangeError('The result is outside the supported numeric range');
  }
}

export function calculateDiscount(price: number, discountPercent: number): DiscountResult {
  requireNonNegative(price, 'price');
  requireNonNegative(discountPercent, 'discountPercent');
  if (discountPercent > 100) throw new RangeError('discountPercent must be at most 100');
  const discountAmount = price * discountPercent / 100;
  const finalPrice = price - discountAmount;
  requireFiniteResult({ discountAmount, finalPrice });
  return { originalPrice: price, discountAmount, finalPrice, discountPercent };
}

export interface TipResult {
  bill: number;
  tipAmount: number;
  total: number;
  people: number;
  perPerson: number;
}

export function calculateTip(bill: number, tipPercent: number, people: number): TipResult {
  requireNonNegative(bill, 'bill');
  requireNonNegative(tipPercent, 'tipPercent');
  if (tipPercent > 100) throw new RangeError('tipPercent must be at most 100');
  if (!Number.isInteger(people) || people < 1) throw new RangeError('people must be a positive integer');
  const tipAmount = bill * tipPercent / 100;
  const total = bill + tipAmount;
  const perPerson = total / people;
  requireFiniteResult({ tipAmount, total, perPerson });
  return { bill, tipAmount, total, people, perPerson };
}

export interface LoanResult {
  monthlyPayment: number;
  totalPaid: number;
  totalInterest: number;
}

export function calculateLoanPayment(principal: number, annualRatePercent: number, months: number): LoanResult {
  requireFinite(principal, 'principal');
  requireFinite(annualRatePercent, 'annualRatePercent');
  if (principal <= 0 || annualRatePercent < 0 || !Number.isInteger(months) || months < 1 || months > 1200) {
    throw new RangeError('Invalid loan inputs');
  }
  const monthlyRate = annualRatePercent / 100 / 12;
  const growth = Math.pow(1 + monthlyRate, months);
  const monthlyPayment = monthlyRate === 0
    ? principal / months
    : principal * monthlyRate * growth / (growth - 1);
  const totalPaid = monthlyPayment * months;
  const totalInterest = totalPaid - principal;
  requireFiniteResult({ monthlyPayment, totalPaid, totalInterest });
  return { monthlyPayment, totalPaid, totalInterest };
}

export interface CompoundInterestResult {
  finalBalance: number;
  totalContributions: number;
  interestEarned: number;
}

export function calculateCompoundInterest(initialAmount: number, monthlyContribution: number, annualRatePercent: number, years: number): CompoundInterestResult {
  requireNonNegative(initialAmount, 'initialAmount');
  requireNonNegative(monthlyContribution, 'monthlyContribution');
  requireNonNegative(annualRatePercent, 'annualRatePercent');
  requireFinite(years, 'years');
  if (years <= 0 || years > 100) throw new RangeError('years is outside the supported range');
  const months = Math.round(years * 12);
  if (!Number.isSafeInteger(months) || months < 1) throw new RangeError('years is outside the supported range');
  const monthlyRate = annualRatePercent / 100 / 12;
  const growth = Math.pow(1 + monthlyRate, months);
  const initialFutureValue = initialAmount * growth;
  const contributionsFutureValue = monthlyRate === 0
    ? monthlyContribution * months
    : monthlyContribution * (growth - 1) / monthlyRate;
  const finalBalance = initialFutureValue + contributionsFutureValue;
  const totalContributions = initialAmount + monthlyContribution * months;
  const interestEarned = finalBalance - totalContributions;
  requireFiniteResult({ finalBalance, totalContributions, interestEarned });
  return { finalBalance, totalContributions, interestEarned };
}

export interface SalaryResult {
  weekly: number;
  monthly: number;
  annual: number;
}

export function calculateSalary(hourlyRate: number, hoursPerWeek: number, weeksPerYear: number): SalaryResult {
  requireNonNegative(hourlyRate, 'hourlyRate');
  requireNonNegative(hoursPerWeek, 'hoursPerWeek');
  requireFinite(weeksPerYear, 'weeksPerYear');
  if (hoursPerWeek > 168 || weeksPerYear < 1 || weeksPerYear > 52) throw new RangeError('Invalid salary inputs');
  const annual = hourlyRate * hoursPerWeek * weeksPerYear;
  const weekly = annual / weeksPerYear;
  const monthly = annual / 12;
  requireFiniteResult({ weekly, monthly, annual });
  return { weekly, monthly, annual };
}

export interface AverageResult {
  count: number;
  sum: number;
  mean: number;
  median: number;
  minimum: number;
  maximum: number;
  range: number;
}

export function calculateStatistics(rawValues: string): AverageResult | null {
  const values = rawValues.trim().split(/[\s,،;؛]+/).filter(Boolean).map(Number);
  if (values.length === 0 || values.some((value) => !Number.isFinite(value))) return null;

  const sorted = [...values].sort((a, b) => a - b);
  const middle = Math.floor(sorted.length / 2);
  const median = sorted.length % 2 === 0
    ? (sorted[middle - 1] + sorted[middle]) / 2
    : sorted[middle];
  const sum = values.reduce((total, value) => total + value, 0);
  const minimum = sorted[0];
  const maximum = sorted[sorted.length - 1];
  const mean = sum / values.length;
  const range = maximum - minimum;
  const result = { count: values.length, sum, mean, median, minimum, maximum, range };
  return Object.values(result).every((value) => Number.isFinite(value)) ? result : null;
}

export function calculatePercentageChange(previous: number, current: number): { difference: number; percentChange: number | null } {
  requireFinite(previous, 'previous');
  requireFinite(current, 'current');
  const difference = current - previous;
  const percentChange = previous === 0 ? null : difference / Math.abs(previous) * 100;
  if (!Number.isFinite(difference) || (percentChange !== null && !Number.isFinite(percentChange))) {
    throw new RangeError('The result is outside the supported numeric range');
  }
  return { difference, percentChange };
}

export type DateUnit = 'days' | 'weeks' | 'months' | 'years';

export function shiftDate(dateValue: string, amount: number, unit: DateUnit): Date | null {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(dateValue);
  if (!match || !Number.isSafeInteger(amount)) return null;
  if (!['days', 'weeks', 'months', 'years'].includes(unit)) return null;
  const year = Number(match[1]);
  const month = Number(match[2]) - 1;
  const day = Number(match[3]);
  const date = new Date(year, month, day, 12);
  if (date.getFullYear() !== year || date.getMonth() !== month || date.getDate() !== day) return null;

  if (unit === 'days' || unit === 'weeks') {
    date.setDate(date.getDate() + (unit === 'weeks' ? amount * 7 : amount));
    return Number.isFinite(date.getTime()) ? date : null;
  }
  const monthOffset = unit === 'months' ? amount : amount * 12;
  if (!Number.isSafeInteger(monthOffset)) return null;
  const targetMonth = month + monthOffset;
  const targetYear = year + Math.floor(targetMonth / 12);
  const normalizedMonth = ((targetMonth % 12) + 12) % 12;
  const lastDay = new Date(targetYear, normalizedMonth + 1, 0).getDate();
  const result = new Date(targetYear, normalizedMonth, Math.min(day, lastDay), 12);
  return Number.isFinite(result.getTime()) ? result : null;
}

export type CaseMode = 'upper' | 'lower' | 'title' | 'sentence';

export function convertCase(text: string, mode: CaseMode): string {
  if (mode === 'upper') return text.toLocaleUpperCase();
  if (mode === 'lower') return text.toLocaleLowerCase();
  const lower = text.toLocaleLowerCase();
  const wordPattern = /[\p{L}\p{N}]+(?:['’][\p{L}\p{N}]+)*/gu;
  if (mode === 'title') {
    return lower.replace(wordPattern, (word) => word.replace(/[\p{L}]/u, (letter) => letter.toLocaleUpperCase()));
  }
  return lower.replace(/(^|[.!?؟。]+)(\s*["“”‘’«»「」『』()[\]{}]*\s*)(\p{L})/gu, (_match, punctuation: string, spacing: string, letter: string) => `${punctuation}${spacing}${letter.toLocaleUpperCase()}`);
}

export interface TextStatistics {
  words: number;
  characters: number;
  charactersWithoutSpaces: number;
  sentences: number;
  paragraphs: number;
  readingMinutes: number;
}

export function countText(text: string): TextStatistics {
  const trimmed = text.trim();
  const words = trimmed ? trimmed.split(/\s+/).length : 0;
  const sentences = trimmed
    ? (trimmed.match(/[^.!?؟。]+[.!?؟。]?/g) || []).filter((sentence) => sentence.trim()).length
    : 0;
  const paragraphs = trimmed
    ? trimmed.split(/\n\s*\n/).filter((paragraph) => paragraph.trim()).length
    : 0;
  return {
    words,
    characters: Array.from(text).length,
    charactersWithoutSpaces: Array.from(text.replace(/\s/g, '')).length,
    sentences,
    paragraphs,
    readingMinutes: words === 0 ? 0 : Math.ceil(words / 200),
  };
}
