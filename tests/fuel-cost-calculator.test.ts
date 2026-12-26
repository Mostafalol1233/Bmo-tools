import assert from 'node:assert/strict';
import {
  calculateFuelCost,
  FuelCostValidationError,
  parseFuelNumber,
} from '../client/src/lib/fuel-cost-calculator.ts';

const normal = calculateFuelCost({
  distanceKm: '500',
  consumptionLitersPer100Km: '7.2',
  pricePerLiter: '1.85',
});
assert.equal(normal.fuelLiters, 36);
assert.ok(Math.abs(normal.totalCost - 66.6) < Number.EPSILON * 100);
assert.equal(normal.costPerKm, 0.1332);
assert.deepEqual(normal.inputs, {
  distanceKm: 500,
  consumptionLitersPer100Km: 7.2,
  pricePerLiter: 1.85,
});
assert.equal(normal.precision.arithmetic, 'IEEE-754 binary64');
assert.equal(normal.precision.significantDigits, 15);

// Decimal strings, exponent notation, and a zero fuel price are supported.
const decimal = calculateFuelCost({ distanceKm: '1.25e2', consumptionLitersPer100Km: '.8', pricePerLiter: '0' });
assert.equal(decimal.fuelLiters, 1);
assert.equal(decimal.totalCost, 0);
assert.equal(decimal.costPerKm, 0);
assert.equal(parseFuelNumber(' 12.50 ', 'distanceKm'), 12.5);
assert.equal(parseFuelNumber('0e3', 'distanceKm'), 0);
assert.equal(parseFuelNumber('-0e-999', 'distanceKm'), -0);

// Distances and consumption must be positive; price may be exactly zero.
for (const [field, input] of [
  ['distanceKm', { distanceKm: '0', consumptionLitersPer100Km: '5', pricePerLiter: '1' }],
  ['consumptionLitersPer100Km', { distanceKm: '10', consumptionLitersPer100Km: '-0.1', pricePerLiter: '1' }],
  ['pricePerLiter', { distanceKm: '10', consumptionLitersPer100Km: '5', pricePerLiter: '-1' }],
] as const) {
  assert.throws(
    () => calculateFuelCost(input),
    (error: unknown) => error instanceof FuelCostValidationError && error.code === 'OUT_OF_RANGE' && error.field === field,
  );
}

for (const value of ['', ' ', 'abc', '1,25', '0x10', 'Infinity', 'NaN', '--1', '.'] as const) {
  assert.throws(
    () => calculateFuelCost({ distanceKm: value, consumptionLitersPer100Km: '5', pricePerLiter: '1' }),
    (error: unknown) => error instanceof FuelCostValidationError && error.code === 'INVALID_DECIMAL',
  );
}

assert.throws(
  () => calculateFuelCost({ distanceKm: '1e-999', consumptionLitersPer100Km: '5', pricePerLiter: '1' }),
  (error: unknown) => error instanceof FuelCostValidationError && error.code === 'UNDERFLOW',
);
assert.throws(
  () => calculateFuelCost({ distanceKm: '1e-300', consumptionLitersPer100Km: '1e-300', pricePerLiter: '1' }),
  (error: unknown) => error instanceof FuelCostValidationError && error.code === 'UNDERFLOW',
);
assert.throws(
  () => calculateFuelCost({ distanceKm: '1e308', consumptionLitersPer100Km: '1e-300', pricePerLiter: '1e-300' }),
  (error: unknown) => error instanceof FuelCostValidationError && error.code === 'UNDERFLOW',
);
assert.throws(
  () => calculateFuelCost({ distanceKm: Number.POSITIVE_INFINITY, consumptionLitersPer100Km: 5, pricePerLiter: 1 }),
  (error: unknown) => error instanceof FuelCostValidationError && error.code === 'NON_FINITE',
);

// Each multiplication is checked, so finite inputs cannot silently produce Infinity.
assert.throws(
  () => calculateFuelCost({ distanceKm: Number.MAX_VALUE, consumptionLitersPer100Km: Number.MAX_VALUE, pricePerLiter: 1 }),
  (error: unknown) => error instanceof FuelCostValidationError && error.code === 'OVERFLOW',
);

console.log('fuel-cost-calculator: all assertions passed');
