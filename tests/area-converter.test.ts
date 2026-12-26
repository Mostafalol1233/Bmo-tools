import assert from 'node:assert/strict';
import { AREA_TO_SQUARE_METERS, convertArea, type AreaUnit } from '../client/src/lib/area-converter.ts';

const units = Object.keys(AREA_TO_SQUARE_METERS) as AreaUnit[];

// Canonical constants and representative conversions.
assert.equal(convertArea('1', 'square-kilometer', 'square-meter'), 1_000_000);
assert.equal(convertArea('1', 'hectare', 'square-meter'), 10_000);
assert.equal(convertArea('1', 'acre', 'square-meter'), 4_046.8564224);
assert.equal(convertArea('1', 'square-foot', 'square-meter'), 0.09290304);
assert.equal(convertArea('1', 'square-mile', 'square-meter'), 2_589_988.110336);
assert.equal(convertArea('10000', 'square-centimeter', 'square-meter'), 1);
assert.equal(convertArea('12.5', 'square-meter', 'square-meter'), 12.5);

// Every supported unit round-trips through square metres within double precision.
for (const [index, unit] of units.entries()) {
  const source = String(0.125 + index * 123.456789);
  const roundTrip = convertArea(
    String(convertArea(source, unit, 'square-meter')),
    'square-meter',
    unit,
  );
  assert.ok(Math.abs(roundTrip - Number(source)) <= Math.abs(Number(source)) * 1e-14 + 1e-14, unit);
}

// Decimal and exponent notation are valid finite numeric strings; zero is valid.
assert.equal(convertArea(' 1.25e2 ', 'square-meter', 'square-meter'), 125);
assert.equal(convertArea('0', 'acre', 'square-mile'), 0);

// Text, non-finite values, negatives, and unsupported units are rejected.
for (const value of ['', '   ', 'not-a-number', 'NaN', 'Infinity', '-Infinity', '1e309', '-1', '-0.01', '-1e-999', '1e-999', '0x10', '0b11']) {
  assert.throws(() => convertArea(value, 'square-meter', 'acre'), /Area value/);
}
assert.throws(() => convertArea('1', 'invalid' as AreaUnit, 'square-meter'), /Unsupported area unit/);
assert.throws(() => convertArea('1', 'square-meter', 'invalid' as AreaUnit), /Unsupported area unit/);
assert.throws(() => convertArea(1 as unknown as string, 'square-meter', 'acre'), /non-empty numeric string/);
assert.throws(() => convertArea('5e-324', 'square-centimeter', 'square-meter'), /supported numeric range/);

// A finite input can still overflow while being scaled to the base unit.
assert.throws(
  () => convertArea(String(Number.MAX_VALUE), 'square-kilometer', 'square-meter'),
  /exceeds the supported numeric range/,
);
// The largest finite square-metre value remains representable as itself.
assert.equal(convertArea(String(Number.MAX_VALUE), 'square-meter', 'square-meter'), Number.MAX_VALUE);

console.log('area-converter: all assertions passed');
