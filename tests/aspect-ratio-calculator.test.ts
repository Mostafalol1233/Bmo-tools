import assert from 'node:assert/strict';
import {
  calculateAspectRatioDimensions,
  calculateMissingDimension,
  simplifyAspectRatio,
} from '../client/src/lib/aspect-ratio-calculator.ts';

// Simplification handles common image/video ratios and coprime dimensions.
assert.deepEqual(simplifyAspectRatio(1920, 1080), { width: 16, height: 9 });
assert.deepEqual(simplifyAspectRatio(1, 1), { width: 1, height: 1 });
assert.deepEqual(simplifyAspectRatio(Number.MAX_SAFE_INTEGER, Number.MAX_SAFE_INTEGER - 1), {
  width: Number.MAX_SAFE_INTEGER,
  height: Number.MAX_SAFE_INTEGER - 1,
});

// Either target dimension can be supplied; the other is preserved proportionally.
assert.deepEqual(calculateAspectRatioDimensions({ baseWidth: 1920, baseHeight: 1080, targetWidth: 1280 }), {
  width: 1280,
  height: 720,
});
assert.deepEqual(calculateAspectRatioDimensions({ baseWidth: 1920, baseHeight: 1080, targetHeight: 720 }), {
  width: 1280,
  height: 720,
});
assert.equal(calculateMissingDimension(4, 3, { width: 5 }), 4);
assert.equal(calculateMissingDimension(4, 3, { height: 5 }), 7);

// Default nearest rounding uses Math.round; floor and ceil are explicit alternatives.
assert.deepEqual(calculateAspectRatioDimensions({ baseWidth: 3, baseHeight: 2, targetWidth: 4 }), { width: 4, height: 3 });
assert.deepEqual(calculateAspectRatioDimensions({ baseWidth: 3, baseHeight: 2, targetWidth: 4, rounding: 'floor' }), { width: 4, height: 2 });
assert.deepEqual(calculateAspectRatioDimensions({ baseWidth: 3, baseHeight: 2, targetWidth: 4, rounding: 'ceil' }), { width: 4, height: 3 });
// Integer multiplication can exceed Number precision even when every input and result is safe.
assert.equal(calculateAspectRatioDimensions({
  baseWidth: 9007199254451008,
  baseHeight: 9007199253786345,
  targetWidth: 823040,
  rounding: 'floor',
}).height, 823039);

// Limits apply to both dimensions and to area, with an overflow-safe area check.
assert.deepEqual(calculateAspectRatioDimensions({ baseWidth: 16, baseHeight: 9, targetWidth: 160, maxDimension: 160, maxArea: 1_440_000 }), {
  width: 160,
  height: 90,
});
assert.throws(() => calculateAspectRatioDimensions({ baseWidth: 16, baseHeight: 9, targetWidth: 161, maxDimension: 160 }), /maxDimension/);
assert.throws(() => calculateAspectRatioDimensions({ baseWidth: 16, baseHeight: 9, targetWidth: 160, maxArea: 10_000 }), /maxArea/);
assert.throws(() => calculateAspectRatioDimensions({ baseWidth: 1, baseHeight: 1, targetWidth: Number.MAX_SAFE_INTEGER }), /maxArea/);
assert.throws(() => calculateAspectRatioDimensions({
  baseWidth: 2,
  baseHeight: 4_503_599_627_370_496,
  targetHeight: 4_503_599_627_370_496,
  maxArea: Number.MAX_SAFE_INTEGER,
}), /maxArea/);

// Invalid, ambiguous, fractional, and unsafe dimensions are rejected.
for (const value of [0, -1, 1.5, Number.NaN, Number.POSITIVE_INFINITY, Number.MAX_SAFE_INTEGER + 1]) {
  assert.throws(() => simplifyAspectRatio(value, 1), /positive safe integer/);
  assert.throws(() => calculateAspectRatioDimensions({ baseWidth: value, baseHeight: 1, targetWidth: 1 }), /positive safe integer/);
}
assert.throws(() => calculateAspectRatioDimensions({ baseWidth: 16, baseHeight: 9 }), /exactly one/);
assert.throws(() => calculateAspectRatioDimensions({ baseWidth: 16, baseHeight: 9, targetWidth: 10, targetHeight: 10 }), /exactly one/);
assert.throws(() => calculateAspectRatioDimensions({ baseWidth: 16, baseHeight: 9, targetWidth: 10, rounding: 'invalid' as 'nearest' }), /calculated dimension|rounding/);
assert.throws(() => calculateAspectRatioDimensions({ baseWidth: 16, baseHeight: 9, targetWidth: 10, maxDimension: 0 }), /positive safe integer/);
assert.throws(() => calculateMissingDimension(16, 9, {}), /exactly one/);

console.log('aspect-ratio-calculator: all assertions passed');
