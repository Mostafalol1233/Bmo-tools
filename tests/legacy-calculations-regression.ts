import assert from 'node:assert/strict';
import {
  calculateAge,
  calculateBMI,
  calculateDateDifference,
  calculateGPA,
  calculatePercentage,
  calculateSquareRoot,
  calculateTax,
  convertDate,
  convertUnits,
  decodeText,
  encodeText,
  generateRandomNumber,
  generatePassword,
} from '../client/src/lib/calculations';

const pass = (name: string, fn: () => void) => {
  fn();
  console.log(`PASS ${name}`);
};

pass('Umm al-Qura Gregorian/Hijri conversion is bidirectional', () => {
  assert.equal(convertDate('1937-03-14', 'gregorian-to-hijri').convertedDate, '1356-01-01 AH');
  assert.equal(convertDate('2077-11-16', 'gregorian-to-hijri').convertedDate, '1500-12-30 AH');
  assert.equal(convertDate('2023-07-19', 'gregorian-to-hijri').convertedDate, '1445-01-01 AH');
  assert.equal(convertDate('1445-01-01', 'hijri-to-gregorian').convertedDate, '2023-07-19');
  assert.equal(convertDate('2024-03-10', 'gregorian-to-hijri').convertedDate, '1445-08-29 AH');
  assert.equal(convertDate('1445-08-29', 'hijri-to-gregorian').convertedDate, '2024-03-10');
  assert.throws(() => convertDate('2024-02-30', 'gregorian-to-hijri'));
  assert.throws(() => convertDate('1445-13-01', 'hijri-to-gregorian'));
  assert.throws(() => convertDate('1937-03-13', 'gregorian-to-hijri'));
  assert.throws(() => convertDate('2077-11-17', 'gregorian-to-hijri'));
  assert.throws(() => convertDate('1355-12-30', 'hijri-to-gregorian'));
  assert.throws(() => convertDate('1501-01-01', 'hijri-to-gregorian'));
  assert.throws(() => convertDate('1445-01-30', 'hijri-to-gregorian'));
});

pass('age calculator rejects malformed and future dates', () => {
  assert.throws(() => calculateAge('not-a-date'));
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  const future = `${tomorrow.getFullYear()}-${String(tomorrow.getMonth() + 1).padStart(2, '0')}-${String(tomorrow.getDate()).padStart(2, '0')}`;
  assert.throws(() => calculateAge(future));
  const today = new Date();
  const todayIso = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`;
  assert.deepEqual(calculateAge(todayIso), { years: 0, months: 0, days: 0, totalDays: 0 });
  const age99 = calculateAge('0099-12-31');
  assert.equal(age99.years, today.getFullYear() - 99 - (today.getMonth() < 11 || (today.getMonth() === 11 && today.getDate() < 31) ? 1 : 0));
  assert.ok(age99.totalDays > 700000);
  const age1 = calculateAge('0001-01-01');
  assert.equal(age1.years, today.getFullYear() - 1);
});

pass('password generation uses requested length and selected classes', () => {
  const all = generatePassword(32, { uppercase: true, lowercase: true, numbers: true, symbols: true, useWords: true });
  assert.equal(all.length, 32);
  assert.match(all.password, /[A-Z]/);
  assert.match(all.password, /[a-z]/);
  assert.match(all.password, /\d/);
  assert.match(all.password, /[^A-Za-z0-9]/);
  const word = generatePassword(12, { uppercase: false, lowercase: true, numbers: false, symbols: false, useWords: true });
  assert.match(word.password, /blue|lake|book|star|apple|cloud|house|ocean|river|sunset|flower|castle|dragon|wizard|tiger|eagle|silver|golden/);
  const digits = generatePassword(12, { uppercase: false, lowercase: false, numbers: true, symbols: false, useWords: false });
  assert.equal(digits.length, 12);
  assert.match(digits.password, /^\d+$/);
  assert.throws(() => generatePassword(0, { uppercase: true, lowercase: true, numbers: true, symbols: false, useWords: false }));
  assert.throws(() => generatePassword(12, { uppercase: false, lowercase: false, numbers: false, symbols: false, useWords: false }));
});

pass('Base64 round-trips Arabic and auto-detection dispatch works', () => {
  const arabic = 'مرحبا بالعالم 👋';
  const encoded = encodeText(arabic, 'base64');
  assert.equal(decodeText(encoded, 'base64'), arabic);
  assert.match(decodeText(encoded, 'auto'), /Base64/);
  assert.match(decodeText(encoded, 'auto'), /مرحبا بالعالم/);
});

pass('BMO and LOL preserve Unicode, punctuation, case, delimiters, and empty strings', () => {
  for (const value of ['', 'ASCII', 'Hello, world! A-B 1', 'مرحبا بالعالم', '😀']) {
    assert.equal(decodeText(encodeText(value, 'bmo'), 'bmo'), value);
    assert.equal(decodeText(encodeText(value, 'lol'), 'lol'), value);
  }
  assert.match(decodeText('BMO!!!END', 'bmo'), /^خطأ/);
  assert.match(decodeText('LOLnot-valid*END', 'lol'), /^خطأ/);
  assert.match(decodeText('BMO___END', 'bmo'), /^خطأ/);
});

pass('legacy helpers reject non-finite and invalid inputs', () => {
  assert.throws(() => calculateBMI(Infinity, 170));
  assert.throws(() => calculateBMI(70, 0));
  assert.throws(() => calculatePercentage(Infinity, 200));
  assert.throws(() => calculateDateDifference('invalid', '2025-01-01'));
  assert.throws(() => calculateGPA([{ grade: 101, hours: 3 }]));
  assert.equal(calculateGPA([{ grade: 0, hours: 3 }]).gpa, '0.00');
});

pass('tax, square root, and random-number helpers validate inputs', () => {
  assert.equal(calculateTax(100, 15).totalPrice, '115.00');
  assert.throws(() => calculateTax(Infinity, 15));
  assert.throws(() => calculateTax(100, -1));
  assert.equal(calculateSquareRoot(0.25).result, '0.500000');
  assert.throws(() => calculateSquareRoot(-1));
  assert.throws(() => calculateSquareRoot(NaN));
  const random = generateRandomNumber(-3, 3).number;
  assert.ok(Number.isInteger(random) && random >= -3 && random <= 3);
  assert.throws(() => generateRandomNumber(1.2, 5));
  assert.throws(() => generateRandomNumber(5, 1));
  assert.throws(() => generateRandomNumber(Number.MAX_SAFE_INTEGER + 1, Number.MAX_SAFE_INTEGER + 2));
});

pass('unit conversion rejects unsupported units and temperatures below absolute zero', () => {
  assert.equal(convertUnits(1, 'meter', 'centimeter', 'length').result, '100.000000');
  assert.equal(convertUnits(100, 'units', 'hundreds', 'numbers').result, '1.000000');
  assert.equal(convertUnits(0, 'celsius', 'fahrenheit', 'temperature').result, '32.00');
  assert.ok('error' in convertUnits(10, 'unknown', 'celsius', 'temperature'));
  assert.ok('error' in convertUnits(-274, 'celsius', 'kelvin', 'temperature'));
  assert.ok('error' in convertUnits(1, 'meter', 'gallon', 'length'));
  assert.throws(() => convertUnits(Infinity, 'meter', 'foot', 'length'));
});

console.log('7/7 legacy regression fixtures passed');
