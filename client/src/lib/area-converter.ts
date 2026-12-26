/** Units supported by the area converter. Values are converted through square metres. */
export type AreaUnit =
  | 'square-meter'
  | 'square-kilometer'
  | 'square-centimeter'
  | 'hectare'
  | 'acre'
  | 'square-foot'
  | 'square-mile';

/** Exact SI/conventional conversion factors, expressed as square metres per unit. */
export const AREA_TO_SQUARE_METERS: Readonly<Record<AreaUnit, number>> = Object.freeze({
  'square-meter': 1,
  'square-kilometer': 1_000_000,
  'square-centimeter': 0.0001,
  hectare: 10_000,
  // International acre: exactly 4,046.8564224 m².
  acre: 4_046.8564224,
  // International foot: exactly 0.3048 m, hence exactly 0.09290304 m².
  'square-foot': 0.09290304,
  // International mile: exactly 1,609.344 m, hence exactly 2,589,988.110336 m².
  'square-mile': 2_589_988.110336,
});

function parseAreaValue(value: string): number {
  if (typeof value !== 'string' || value.trim() === '') {
    throw new Error('Area value must be a non-empty numeric string / أدخل قيمة مساحة رقمية');
  }

  const input = value.trim();
  if (!/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?$/.test(input)) {
    throw new Error('Area value must be a decimal number / يجب أن تكون المساحة رقمًا عشريًا');
  }
  const nonzero = /[1-9]/.test(input.split(/[eE]/)[0]);
  if (input.startsWith('-') && nonzero) {
    throw new Error('Area value must not be negative / يجب ألا تكون المساحة سالبة');
  }
  const parsed = Number(input);
  if (!Number.isFinite(parsed)) {
    throw new Error('Area value must be finite / يجب أن تكون المساحة رقمًا محدودًا');
  }
  if (parsed === 0 && nonzero) {
    throw new Error('Area value is below the supported numeric range / المساحة أصغر من النطاق الرقمي المدعوم');
  }
  return parsed;
}

function factorFor(unit: AreaUnit): number {
  if (!Object.prototype.hasOwnProperty.call(AREA_TO_SQUARE_METERS, unit)) {
    throw new Error(`Unsupported area unit / وحدة مساحة غير مدعومة: ${String(unit)}`);
  }
  return AREA_TO_SQUARE_METERS[unit];
}

/**
 * Convert a non-negative area value between supported units.
 *
 * The input is intentionally a string so callers can validate user-entered text
 * before conversion. Results use JavaScript's IEEE-754 double precision and are
 * rejected when the conversion would overflow to Infinity.
 */
export function convertArea(value: string, from: AreaUnit, to: AreaUnit): number {
  const numericValue = parseAreaValue(value);
  const fromFactor = factorFor(from);
  const toFactor = factorFor(to);
  const squareMeters = numericValue * fromFactor;
  if (!Number.isFinite(squareMeters) || (numericValue !== 0 && squareMeters === 0)) {
    throw new Error('Area conversion exceeds the supported numeric range / التحويل خارج النطاق الرقمي المدعوم');
  }

  const converted = squareMeters / toFactor;
  if (!Number.isFinite(converted) || (squareMeters !== 0 && converted === 0)) {
    throw new Error('Area conversion exceeds the supported numeric range / التحويل خارج النطاق الرقمي المدعوم');
  }
  return converted;
}
