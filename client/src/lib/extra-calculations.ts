export interface DiscountResult {
  originalPrice: number;
  discountAmount: number;
  finalPrice: number;
  discountPercent: number;
}

export function calculateDiscount(price: number, discountPercent: number): DiscountResult {
  const discountAmount = price * discountPercent / 100;
  return {
    originalPrice: price,
    discountAmount,
    finalPrice: price - discountAmount,
    discountPercent,
  };
}

export interface TipResult {
  bill: number;
  tipAmount: number;
  total: number;
  people: number;
  perPerson: number;
}

export function calculateTip(bill: number, tipPercent: number, people: number): TipResult {
  const tipAmount = bill * tipPercent / 100;
  const total = bill + tipAmount;
  return { bill, tipAmount, total, people, perPerson: total / people };
}

export interface LoanResult {
  monthlyPayment: number;
  totalPaid: number;
  totalInterest: number;
}

export function calculateLoanPayment(principal: number, annualRatePercent: number, months: number): LoanResult {
  const monthlyRate = annualRatePercent / 100 / 12;
  const monthlyPayment = monthlyRate === 0
    ? principal / months
    : principal * monthlyRate * Math.pow(1 + monthlyRate, months) / (Math.pow(1 + monthlyRate, months) - 1);
  const totalPaid = monthlyPayment * months;
  return { monthlyPayment, totalPaid, totalInterest: totalPaid - principal };
}

export interface CompoundInterestResult {
  finalBalance: number;
  totalContributions: number;
  interestEarned: number;
}

export function calculateCompoundInterest(initialAmount: number, monthlyContribution: number, annualRatePercent: number, years: number): CompoundInterestResult {
  const months = Math.round(years * 12);
  const monthlyRate = annualRatePercent / 100 / 12;
  const growth = Math.pow(1 + monthlyRate, months);
  const initialFutureValue = initialAmount * growth;
  const contributionsFutureValue = monthlyRate === 0
    ? monthlyContribution * months
    : monthlyContribution * (growth - 1) / monthlyRate;
  const finalBalance = initialFutureValue + contributionsFutureValue;
  const totalContributions = initialAmount + monthlyContribution * months;
  return { finalBalance, totalContributions, interestEarned: finalBalance - totalContributions };
}

export interface SalaryResult {
  weekly: number;
  monthly: number;
  annual: number;
}

export function calculateSalary(hourlyRate: number, hoursPerWeek: number, weeksPerYear: number): SalaryResult {
  const annual = hourlyRate * hoursPerWeek * weeksPerYear;
  return { weekly: annual / weeksPerYear, monthly: annual / 12, annual };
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
  const values = rawValues
    .trim()
    .split(/[\s,،;؛]+/)
    .filter(Boolean)
    .map(Number);
  if (values.length === 0 || values.some((value) => !Number.isFinite(value))) return null;

  const sorted = [...values].sort((a, b) => a - b);
  const middle = Math.floor(sorted.length / 2);
  const median = sorted.length % 2 === 0
    ? (sorted[middle - 1] + sorted[middle]) / 2
    : sorted[middle];
  const sum = values.reduce((total, value) => total + value, 0);
  const minimum = sorted[0];
  const maximum = sorted[sorted.length - 1];

  return {
    count: values.length,
    sum,
    mean: sum / values.length,
    median,
    minimum,
    maximum,
    range: maximum - minimum,
  };
}

export function calculatePercentageChange(previous: number, current: number): { difference: number; percentChange: number | null } {
  const difference = current - previous;
  return {
    difference,
    percentChange: previous === 0 ? null : difference / Math.abs(previous) * 100,
  };
}

export type DateUnit = 'days' | 'weeks' | 'months' | 'years';

export function shiftDate(dateValue: string, amount: number, unit: DateUnit): Date | null {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(dateValue);
  if (!match || !Number.isInteger(amount)) return null;
  const year = Number(match[1]);
  const month = Number(match[2]) - 1;
  const day = Number(match[3]);
  const date = new Date(year, month, day, 12);
  if (date.getFullYear() !== year || date.getMonth() !== month || date.getDate() !== day) return null;

  const signedAmount = amount;
  if (unit === 'days') date.setDate(date.getDate() + signedAmount);
  if (unit === 'weeks') date.setDate(date.getDate() + signedAmount * 7);
  if (unit === 'months' || unit === 'years') {
    const monthOffset = unit === 'months' ? signedAmount : signedAmount * 12;
    const targetMonth = month + monthOffset;
    const targetYear = year + Math.floor(targetMonth / 12);
    const normalizedMonth = ((targetMonth % 12) + 12) % 12;
    const lastDay = new Date(targetYear, normalizedMonth + 1, 0).getDate();
    return new Date(targetYear, normalizedMonth, Math.min(day, lastDay), 12);
  }
  return date;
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
