/** A positive, safe-integer pixel dimension. */
export interface AspectRatio {
  width: number;
  height: number;
}

export interface AspectRatioCalculationOptions {
  /** Rounding policy for the dimension that is calculated. Defaults to nearest (Math.round). */
  rounding?: 'nearest' | 'floor' | 'ceil';
  /** Maximum permitted width and height. Defaults to Number.MAX_SAFE_INTEGER. */
  maxDimension?: number;
  /** Maximum permitted width × height. Defaults to Number.MAX_SAFE_INTEGER. */
  maxArea?: number;
}

export interface AspectRatioCalculationInput extends AspectRatioCalculationOptions {
  baseWidth: number;
  baseHeight: number;
  /** Set exactly one of targetWidth and targetHeight. The other dimension is calculated. */
  targetWidth?: number;
  targetHeight?: number;
}

const MAX_SAFE = Number.MAX_SAFE_INTEGER;

function assertPositiveSafeInteger(value: number, name: string): void {
  if (!Number.isSafeInteger(value) || value <= 0) {
    throw new RangeError(`${name} must be a positive safe integer`);
  }
}

function gcd(a: number, b: number): number {
  while (b !== 0) {
    const remainder = a % b;
    a = b;
    b = remainder;
  }
  return a;
}

function validatedLimits(options: AspectRatioCalculationOptions): { maxDimension: number; maxArea: number } {
  const maxDimension = options.maxDimension ?? MAX_SAFE;
  const maxArea = options.maxArea ?? MAX_SAFE;
  assertPositiveSafeInteger(maxDimension, 'maxDimension');
  assertPositiveSafeInteger(maxArea, 'maxArea');
  return { maxDimension, maxArea };
}

function assertWithinLimits(dimensions: AspectRatio, maxDimension: number, maxArea: number): void {
  if (dimensions.width > maxDimension || dimensions.height > maxDimension) {
    throw new RangeError('calculated dimensions exceed maxDimension');
  }
  // Both operands are safe integers, but their product may not be representable as a Number.
  if (BigInt(dimensions.width) * BigInt(dimensions.height) > BigInt(maxArea)) {
    throw new RangeError('calculated dimensions exceed maxArea');
  }
}

function roundRatio(numerator: bigint, denominator: number, rounding: NonNullable<AspectRatioCalculationOptions['rounding']>): number {
  const numeratorBigInt = numerator;
  const denominatorBigInt = BigInt(denominator);
  const quotient = numeratorBigInt / denominatorBigInt;
  const remainder = numeratorBigInt % denominatorBigInt;
  const rounded = rounding === 'floor'
    ? quotient
    : rounding === 'ceil'
      ? quotient + (remainder === 0n ? 0n : 1n)
      : quotient + (remainder * 2n >= denominatorBigInt ? 1n : 0n);
  if (rounded > BigInt(MAX_SAFE)) {
    throw new RangeError('calculated dimension exceeds the safe integer range');
  }
  return Number(rounded);
}

/**
 * Reduces positive integer dimensions to their smallest equivalent integer ratio.
 */
export function simplifyAspectRatio(width: number, height: number): AspectRatio {
  assertPositiveSafeInteger(width, 'width');
  assertPositiveSafeInteger(height, 'height');
  const divisor = gcd(width, height);
  return { width: width / divisor, height: height / divisor };
}

/**
 * Calculates the missing dimension while preserving the source aspect ratio.
 *
 * Exactly one target dimension is required. The calculated dimension is rounded to
 * the nearest integer by default (`Math.round`, half values round upward); use
 * `floor` or `ceil` in `rounding` to choose another policy. Results and area are
 * checked against safe-integer, maxDimension, and maxArea limits.
 */
export function calculateAspectRatioDimensions(input: AspectRatioCalculationInput): AspectRatio {
  const { baseWidth, baseHeight, targetWidth, targetHeight } = input;
  assertPositiveSafeInteger(baseWidth, 'baseWidth');
  assertPositiveSafeInteger(baseHeight, 'baseHeight');
  const hasTargetWidth = targetWidth !== undefined;
  const hasTargetHeight = targetHeight !== undefined;
  if (hasTargetWidth === hasTargetHeight) {
    throw new TypeError('provide exactly one of targetWidth or targetHeight');
  }
  if (hasTargetWidth) assertPositiveSafeInteger(targetWidth as number, 'targetWidth');
  if (hasTargetHeight) assertPositiveSafeInteger(targetHeight as number, 'targetHeight');

  const { maxDimension, maxArea } = validatedLimits(input);
  const rounding = input.rounding ?? 'nearest';
  if (rounding !== 'nearest' && rounding !== 'floor' && rounding !== 'ceil') {
    throw new RangeError('rounding must be nearest, floor, or ceil');
  }
  const dimensions = hasTargetWidth
    ? { width: targetWidth as number, height: roundRatio(BigInt(targetWidth as number) * BigInt(baseHeight), baseWidth, rounding) }
    : { width: roundRatio(BigInt(targetHeight as number) * BigInt(baseWidth), baseHeight, rounding), height: targetHeight as number };

  assertPositiveSafeInteger(dimensions.width, 'calculated width');
  assertPositiveSafeInteger(dimensions.height, 'calculated height');
  assertWithinLimits(dimensions, maxDimension, maxArea);
  return dimensions;
}

/** Convenience form for callers that need only a calculated missing dimension. */
export function calculateMissingDimension(
  baseWidth: number,
  baseHeight: number,
  target: { width?: number; height?: number } & AspectRatioCalculationOptions,
): number {
  const dimensions = calculateAspectRatioDimensions({
    baseWidth,
    baseHeight,
    targetWidth: target.width,
    targetHeight: target.height,
    rounding: target.rounding,
    maxDimension: target.maxDimension,
    maxArea: target.maxArea,
  });
  return target.width === undefined ? dimensions.width : dimensions.height;
}
