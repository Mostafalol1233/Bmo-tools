import assert from 'node:assert/strict';
import {
  convertCssRelativeUnit,
  convertPxRemEm,
  parseCssRelativeUnitValue,
  type CssRelativeUnit,
} from '../client/src/lib/css-relative-units.ts';

const independentContext = { rootFontSize: 16, contextFontSize: 20 };

// Representative conversions with independent root and local font-size contexts.
assert.equal(convertCssRelativeUnit('16', 'px', 'rem'), 1);
assert.equal(convertCssRelativeUnit('20', 'px', 'em', independentContext), 1);
assert.equal(convertCssRelativeUnit('2', 'rem', 'px', independentContext), 32);
assert.equal(convertCssRelativeUnit('2', 'em', 'px', independentContext), 40);
assert.equal(convertCssRelativeUnit('2', 'rem', 'em', independentContext), 1.6);
assert.equal(convertCssRelativeUnit('1.25', 'em', 'rem', independentContext), 1.5625);
assert.equal(convertPxRemEm(0, 'px', 'em', { rootFontSize: 18, contextFontSize: 24 }), 0);

// Decimal, exponent, surrounding whitespace, zero, and same-unit conversions.
assert.equal(convertCssRelativeUnit(' 1.25e2 ', 'px', 'px'), 125);
assert.equal(convertCssRelativeUnit('.5', 'rem', 'px', { rootFontSize: 18 }), 9);
assert.equal(convertCssRelativeUnit('0', 'em', 'rem'), 0);
assert.equal(convertCssRelativeUnit('0e-999', 'px', 'px'), 0);
assert.equal(convertCssRelativeUnit(Number.MAX_VALUE, 'px', 'px'), Number.MAX_VALUE);
assert.equal(parseCssRelativeUnitValue('3.75'), 3.75);
assert.equal(parseCssRelativeUnitValue('0e-999'), 0);

// Every supported unit round-trips through px within floating-point tolerance.
const units: CssRelativeUnit[] = ['px', 'rem', 'em'];
for (const [index, unit] of units.entries()) {
  const source = 0.125 + index * 123.456789;
  const px = convertCssRelativeUnit(source, unit, 'px', independentContext);
  const roundTrip = convertCssRelativeUnit(px, 'px', unit, independentContext);
  assert.ok(Math.abs(roundTrip - source) <= Math.abs(source) * 1e-14 + 1e-14, unit);
}

// Malformed, non-finite, negative, and unsupported values are rejected.
for (const value of ['', '   ', 'not-a-number', 'NaN', 'Infinity', '-Infinity', '1e309', '-1', '-0.01', '0x10', '0b11', '1 2']) {
  assert.throws(() => convertCssRelativeUnit(value, 'px', 'rem'), /CSS length/);
}
assert.throws(() => convertCssRelativeUnit({} as unknown as string, 'px', 'rem'), /numeric string or finite number/);
assert.throws(() => convertCssRelativeUnit('1', 'invalid' as CssRelativeUnit, 'px'), /Unsupported CSS relative unit/);
assert.throws(() => convertCssRelativeUnit('1', 'px', 'invalid' as CssRelativeUnit), /Unsupported CSS relative unit/);

// Font-size contexts must be finite, positive, and non-negative where applicable.
for (const option of [
  { rootFontSize: 0 },
  { contextFontSize: 0 },
  { rootFontSize: -16 },
  { contextFontSize: -20 },
  { rootFontSize: 'NaN' },
  { contextFontSize: 'Infinity' },
  { rootFontSize: 'not-a-number' },
]) {
  assert.throws(() => convertCssRelativeUnit('1', 'rem', 'px', option), /rootFontSize|contextFontSize/);
}

// Finite inputs must not silently overflow during scaling.
assert.throws(
  () => convertCssRelativeUnit(Number.MAX_VALUE, 'rem', 'px', { rootFontSize: 2 }),
  /exceeds the supported numeric range/,
);
assert.throws(
  () => convertCssRelativeUnit(Number.MAX_VALUE, 'px', 'rem', { rootFontSize: Number.MIN_VALUE }),
  /exceeds the supported numeric range/,
);

// A non-zero finite input that would become zero is rejected as underflow.
assert.throws(
  () => convertCssRelativeUnit(Number.MIN_VALUE, 'px', 'rem', { rootFontSize: Number.MAX_VALUE }),
  /underflows the supported numeric range/,
);
assert.throws(
  () => convertCssRelativeUnit('1e-999', 'px', 'px'),
  /underflows the supported numeric range/,
);
assert.throws(
  () => parseCssRelativeUnitValue('1.0e-999'),
  /underflows the supported numeric range/,
);

console.log('css-relative-units: all assertions passed');
