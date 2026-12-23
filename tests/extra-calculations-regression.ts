import assert from 'node:assert/strict';
import {
  calculateCompoundInterest,
  calculateLoanPayment,
  calculatePercentageChange,
  calculateSalary,
  calculateStatistics,
  calculateTip,
  convertCase,
  shiftDate,
} from '../client/src/lib/extra-calculations';

const pass = (name: string, fn: () => void) => {
  fn();
  console.log(`PASS ${name}`);
};

pass('tip, loan, compound interest, and salary helpers stay finite', () => {
  assert.equal(calculateTip(100, 10, 2).perPerson, 55);
  assert.throws(() => calculateTip(100, 10, 0));
  assert.throws(() => calculateTip(Number.MAX_VALUE, 100, 1));
  assert.equal(Math.round(calculateLoanPayment(100000, 12, 36).monthlyPayment), 3321);
  assert.throws(() => calculateLoanPayment(Number.MAX_VALUE, 100, 1200));
  assert.ok(Number.isFinite(calculateCompoundInterest(1000, 100, 5, 1).finalBalance));
  assert.throws(() => calculateCompoundInterest(1e308, 0, 100, 100));
  assert.equal(calculateSalary(100, 40, 52).annual, 208000);
  assert.throws(() => calculateSalary(1e308, 168, 52));
});

pass('statistics reject derived overflow while preserving ordinary values', () => {
  assert.deepEqual(calculateStatistics('12, 18, 25, 30'), {
    count: 4, sum: 85, mean: 21.25, median: 21.5, minimum: 12, maximum: 30, range: 18,
  });
  assert.equal(calculateStatistics('1e308, 1e308'), null);
  assert.equal(calculateStatistics('1e308, -1e308'), null);
});

pass('percentage change rejects invalid and overflow results', () => {
  assert.deepEqual(calculatePercentageChange(80, 100), { difference: 20, percentChange: 25 });
  assert.deepEqual(calculatePercentageChange(0, 10), { difference: 10, percentChange: null });
  assert.throws(() => calculatePercentageChange(Number.MAX_VALUE, -Number.MAX_VALUE));
  assert.throws(() => calculatePercentageChange(NaN, 1));
});

pass('date shifting rejects invalid dates and huge offsets', () => {
  assert.equal(shiftDate('2024-01-31', 1, 'months')?.toISOString().slice(0, 10), '2024-02-29');
  assert.equal(shiftDate('2024-01-01', 1_000_000_000, 'days'), null);
  assert.equal(shiftDate('2024-01-01', 1_000_000, 'years'), null);
  assert.equal(shiftDate('2024-02-30', 1, 'days'), null);
});

pass('case conversion handles Unicode words, apostrophes, and opening punctuation', () => {
  assert.equal(convertCase("don't stop مرحبا", 'title'), "Don't Stop مرحبا");
  assert.equal(convertCase('he said. "go now" ثم توقف!', 'sentence'), 'He said. "Go now" ثم توقف!');
  assert.equal(convertCase('über café', 'title'), 'Über Café');
});

console.log('5/5 extra-calculations regression fixtures passed');
