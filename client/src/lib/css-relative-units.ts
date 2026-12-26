/** Supported CSS length units whose size depends on a font-size context. */
export type CssRelativeUnit = 'px' | 'rem' | 'em';

/** Numeric values may come from form controls (strings) or programmatic callers (numbers). */
export type CssNumericInput = string | number;

export interface CssRelativeUnitOptions {
  /** Root font size in px, used by rem. Defaults to 16. */
  rootFontSize?: CssNumericInput;
  /** Local/context font size in px, used by em. Defaults to 16. */
  contextFontSize?: CssNumericInput;
}

const DEFAULT_FONT_SIZE = 16;
const NUMERIC_LITERAL = /^[+]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?$/;

function hasNonZeroSignificand(value: string): boolean {
  const significand = value.replace(/^\+/, '').split(/[eE]/, 1)[0];
  return /[1-9]/.test(significand);
}

function parseNonNegativeFinite(value: CssNumericInput, label: string): number {
  if (typeof value === 'number') {
    if (!Number.isFinite(value)) {
      throw new RangeError(`${label} must be a finite number`);
    }
    if (value < 0) {
      throw new RangeError(`${label} must be non-negative`);
    }
    return value;
  }

  if (typeof value !== 'string' || value.trim() === '' || !NUMERIC_LITERAL.test(value.trim())) {
    throw new TypeError(`${label} must be a non-empty numeric string or finite number`);
  }

  const trimmed = value.trim();
  const parsed = Number(trimmed);
  if (!Number.isFinite(parsed)) {
    throw new RangeError(`${label} must be finite and within the supported numeric range`);
  }
  if (parsed === 0 && hasNonZeroSignificand(trimmed)) {
    throw new RangeError(`${label} underflows the supported numeric range`);
  }
  if (parsed < 0) {
    throw new RangeError(`${label} must be non-negative`);
  }
  return parsed;
}

function parseFontSize(value: CssNumericInput | undefined, label: string): number {
  const parsed = parseNonNegativeFinite(value ?? DEFAULT_FONT_SIZE, label);
  if (parsed === 0) {
    throw new RangeError(`${label} must be greater than zero`);
  }
  return parsed;
}

function checkedArithmetic(operation: string, left: number, right: number, result: number): number {
  if (!Number.isFinite(result)) {
    throw new RangeError(`${operation} exceeds the supported numeric range`);
  }
  // A non-zero IEEE-754 result becoming zero is an underflow, not a valid conversion.
  if (left !== 0 && right !== 0 && result === 0) {
    throw new RangeError(`${operation} underflows the supported numeric range`);
  }
  return result;
}

function toPixels(value: number, unit: CssRelativeUnit, rootFontSize: number, contextFontSize: number): number {
  if (unit === 'px') return value;
  const fontSize = unit === 'rem' ? rootFontSize : contextFontSize;
  return checkedArithmetic(`${unit} to px conversion`, value, fontSize, value * fontSize);
}

function fromPixels(value: number, unit: CssRelativeUnit, rootFontSize: number, contextFontSize: number): number {
  if (unit === 'px') return value;
  const fontSize = unit === 'rem' ? rootFontSize : contextFontSize;
  return checkedArithmetic(`px to ${unit} conversion`, value, fontSize, value / fontSize);
}

/**
 * Convert a non-negative CSS px/rem/em length to another supported unit.
 *
 * `rem` is relative to `rootFontSize`; `em` is relative to `contextFontSize`.
 * Both font sizes are independent and expressed in px. All results are numbers
 * so this function can be used from browser code and server/API code alike.
 */
export function convertCssRelativeUnit(
  value: CssNumericInput,
  from: CssRelativeUnit,
  to: CssRelativeUnit,
  options: CssRelativeUnitOptions = {},
): number {
  if (from !== 'px' && from !== 'rem' && from !== 'em') {
    throw new RangeError(`Unsupported CSS relative unit: ${String(from)}`);
  }
  if (to !== 'px' && to !== 'rem' && to !== 'em') {
    throw new RangeError(`Unsupported CSS relative unit: ${String(to)}`);
  }

  const numericValue = parseNonNegativeFinite(value, 'CSS length');
  const rootFontSize = parseFontSize(options.rootFontSize, 'rootFontSize');
  const contextFontSize = parseFontSize(options.contextFontSize, 'contextFontSize');
  if (from === to) return numericValue;

  const pixels = toPixels(numericValue, from, rootFontSize, contextFontSize);
  return fromPixels(pixels, to, rootFontSize, contextFontSize);
}

/** A concise alias for callers that prefer the px/rem/em wording. */
export const convertPxRemEm = convertCssRelativeUnit;

/** Parse and validate a CSS-relative-unit numeric input without converting it. */
export function parseCssRelativeUnitValue(value: CssNumericInput): number {
  return parseNonNegativeFinite(value, 'CSS length');
}
