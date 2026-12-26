/**
 * Inputs may be strings so callers can validate decimal text without first
 * losing information through an implicit JavaScript number conversion.
 */
export type FuelNumericInput = string | number;

export interface FuelCostInput {
  /** One-way or round-trip distance, in kilometres. Must be greater than zero. */
  distanceKm: FuelNumericInput;
  /** Vehicle consumption, in litres per 100 kilometres. Must be greater than zero. */
  consumptionLitersPer100Km: FuelNumericInput;
  /** Fuel price per litre. Zero is allowed for free/test fuel. */
  pricePerLiter: FuelNumericInput;
}

export interface FuelPrecision {
  /** JavaScript's arithmetic format; results are not arbitrary-precision decimals. */
  arithmetic: 'IEEE-754 binary64';
  /** Conservative decimal precision normally available for a binary64 value. */
  significantDigits: 15;
  /** Whether every input was supplied as a finite representable number. */
  finite: true;
}

export interface FuelCostResult {
  /** Estimated fuel required, in litres. */
  fuelLiters: number;
  /** Total fuel cost in the same currency unit as pricePerLiter. */
  totalCost: number;
  /** Equivalent cost per kilometre in the same currency unit. */
  costPerKm: number;
  /** Echoed, parsed inputs for display and auditing. */
  inputs: {
    distanceKm: number;
    consumptionLitersPer100Km: number;
    pricePerLiter: number;
  };
  precision: FuelPrecision;
}

export type FuelCostErrorCode =
  | 'INVALID_DECIMAL'
  | 'NON_FINITE'
  | 'UNDERFLOW'
  | 'OUT_OF_RANGE'
  | 'OVERFLOW';

export class FuelCostValidationError extends Error {
  readonly code: FuelCostErrorCode;
  readonly field?: keyof FuelCostInput;

  constructor(code: FuelCostErrorCode, message: string, field?: keyof FuelCostInput) {
    super(message);
    this.name = 'FuelCostValidationError';
    this.code = code;
    this.field = field;
  }
}

const DECIMAL_PATTERN = /^[+-]?(?:(?:\d+(?:\.\d*)?)|(?:\.\d+))(?:[eE][+-]?\d+)?$/;

function inputLabel(field: keyof FuelCostInput): string {
  return field === 'distanceKm'
    ? 'distanceKm'
    : field === 'consumptionLitersPer100Km'
      ? 'consumptionLitersPer100Km'
      : 'pricePerLiter';
}

/** Parse and validate a finite decimal value, including underflow detection. */
export function parseFuelNumber(value: FuelNumericInput, field: keyof FuelCostInput): number {
  const label = inputLabel(field);
  if (typeof value === 'number') {
    if (Number.isNaN(value) || !Number.isFinite(value)) {
      throw new FuelCostValidationError('NON_FINITE', `${label} must be a finite decimal number`, field);
    }
    return value;
  }
  if (typeof value !== 'string' || value.trim() === '' || !DECIMAL_PATTERN.test(value.trim())) {
    throw new FuelCostValidationError('INVALID_DECIMAL', `${label} must be a decimal number`, field);
  }

  const normalized = value.trim();
  const parsed = Number(normalized);
  if (!Number.isFinite(parsed)) {
    throw new FuelCostValidationError('NON_FINITE', `${label} exceeds the supported finite numeric range`, field);
  }
  // A non-zero mantissa becoming zero is loss of magnitude, not a valid zero.
  // Do not inspect the exponent: values such as 0e3 are valid zeroes.
  const mantissa = normalized.split(/[eE]/, 1)[0];
  if (parsed === 0 && /[1-9]/.test(mantissa)) {
    throw new FuelCostValidationError('UNDERFLOW', `${label} is below the supported numeric range`, field);
  }
  return parsed;
}

function assertFiniteResult(value: number, operation: string, nonZeroExpected = false): number {
  if (!Number.isFinite(value)) {
    throw new FuelCostValidationError('OVERFLOW', `${operation} exceeds the supported numeric range`);
  }
  if (nonZeroExpected && value === 0) {
    throw new FuelCostValidationError('UNDERFLOW', `${operation} is below the supported numeric range`);
  }
  return value;
}

/** Calculate fuel usage and cost using litres/100 km and a per-litre price. */
export function calculateFuelCost(input: FuelCostInput): FuelCostResult {
  const distanceKm = parseFuelNumber(input.distanceKm, 'distanceKm');
  const consumptionLitersPer100Km = parseFuelNumber(input.consumptionLitersPer100Km, 'consumptionLitersPer100Km');
  const pricePerLiter = parseFuelNumber(input.pricePerLiter, 'pricePerLiter');

  if (distanceKm <= 0) {
    throw new FuelCostValidationError('OUT_OF_RANGE', 'distanceKm must be greater than zero', 'distanceKm');
  }
  if (consumptionLitersPer100Km <= 0) {
    throw new FuelCostValidationError('OUT_OF_RANGE', 'consumptionLitersPer100Km must be greater than zero', 'consumptionLitersPer100Km');
  }
  if (pricePerLiter < 0) {
    throw new FuelCostValidationError('OUT_OF_RANGE', 'pricePerLiter cannot be negative', 'pricePerLiter');
  }

  const fuelProduct = assertFiniteResult(distanceKm * consumptionLitersPer100Km, 'Fuel quantity multiplication', true);
  const fuelLiters = assertFiniteResult(fuelProduct / 100, 'Fuel quantity', true);
  const totalCost = assertFiniteResult(fuelLiters * pricePerLiter, 'Total fuel cost', pricePerLiter !== 0);
  const costPerKm = assertFiniteResult(totalCost / distanceKm, 'Cost per kilometre', totalCost !== 0);

  return {
    fuelLiters,
    totalCost,
    costPerKm,
    inputs: { distanceKm, consumptionLitersPer100Km, pricePerLiter },
    precision: { arithmetic: 'IEEE-754 binary64', significantDigits: 15, finite: true },
  };
}
