import assert from 'node:assert/strict';
import { calculateStatistics, evaluateExpression, generateTable, solveEquation, complexAdd, complexDivide, complexMagnitude, complexMultiply, formatComplex, matrixAdd, matrixDeterminant, matrixInverse, matrixMultiply, parseComplex, parseMatrix, parseVector, vectorCross, vectorDot, vectorNormalize, vectorNorm } from '../client/src/lib/scientific-calc-engine.ts';

let passed = 0;
function test(name: string, fn: () => void) { fn(); passed++; console.log(`ok - ${name}`); }
function close(actual: number, expected: number, tolerance = 1e-8) { assert.ok(Math.abs(actual - expected) <= tolerance, `${actual} is not within ${tolerance} of ${expected}`); }
function throws(fn: () => unknown, message?: string) { assert.throws(fn, message ? new RegExp(message) : undefined); }

test('precedence and powers', () => close(evaluateExpression('2 + 3 * 4 ^ 2').value, 50));
test('unary signs and parentheses', () => close(evaluateExpression('-2^2 + (-3)').value, -7));
test('implicit multiplication and constants', () => close(evaluateExpression('2pi + 2(3+1)').value, 2 * Math.PI + 8));
test('angle units and inverse trig', () => { close(evaluateExpression('sin(90)', { angleUnit: 'DEG' }).value, 1); close(evaluateExpression('asin(1)', { angleUnit: 'DEG' }).value, 90); close(evaluateExpression('sin(100)', { angleUnit: 'GRAD' }).value, 1); });
test('variables and ans', () => close(evaluateExpression('x^2 + y + ans', { variables: { x: 3, y: 4 }, ans: 5 }).value, 18));
test('percent and factorial', () => close(evaluateExpression('5! + 50%').value, 120.5));
test('functions and logarithm bases', () => close(evaluateExpression('sqrt(9)+abs(-2)+ln(e)+log10(100)+log(8,2)+min(8,3)+max(2,7)').value, 3 + 2 + 1 + 2 + 3 + 3 + 7));
test('unknown identifiers, unsafe syntax, and invalid function arity are rejected', () => { throws(() => evaluateExpression('secret')); throws(() => evaluateExpression('Math.max(1,2)')); throws(() => evaluateExpression('1/0'), 'Division by zero'); throws(() => evaluateExpression('171!'), 'Factorial'); throws(() => evaluateExpression('sin()'), 'exactly one'); throws(() => evaluateExpression('sqrt(4, 9)'), 'exactly one'); throws(() => evaluateExpression('log(8, 2, 1)'), 'one or two'); throws(() => evaluateExpression('log(8, 1)'), 'base'); throws(() => evaluateExpression('min()'), 'at least one'); });
test('quadratic solver', () => { const result = solveEquation('x^2 - 5x + 6 = 0'); assert.equal(result.method, 'quadratic'); assert.deepEqual(result.roots, [2, 3]); assert.ok(result.steps.length > 0); });
test('linear solver', () => { const result = solveEquation('2x + 4 = 0'); assert.equal(result.method, 'linear'); close(result.roots[0], -2); });
test('numeric solver', () => { const result = solveEquation('x + sin(x) = 0'); assert.equal(result.method, 'numeric'); assert.ok(result.roots.some(r => Math.abs(r) < 1e-6)); });
test('numeric solver skips undefined parts of the domain', () => { const result = solveEquation('sqrt(x) = 2'); assert.equal(result.method, 'numeric'); assert.ok(result.roots.some(r => Math.abs(r - 4) < 1e-5)); const noRoot = solveEquation('sqrt(x) = -1'); assert.deepEqual(noRoot.roots, []); });
test('table generation and bounds', () => { assert.deepEqual(generateTable('x^2', 0, 2, 1), [{ x: 0, y: 0 }, { x: 1, y: 1 }, { x: 2, y: 4 }]); throws(() => generateTable('x', 0, 100, 1), '100 rows'); throws(() => generateTable('x', 0, 1, 0), 'positive'); });
test('statistics', () => { const s = calculateStatistics('1, 2\n3 4'); assert.equal(s.count, 4); close(s.mean, 2.5); close(s.median, 2.5); assert.equal(s.min, 1); assert.equal(s.max, 4); close(s.range, 3); close(s.populationVariance, 1.25); close(s.populationStdDev, Math.sqrt(1.25)); close(s.sampleStdDev, Math.sqrt(5 / 3)); });
test('statistics avoids overflow in average and median', () => { const s = calculateStatistics('1e308, 1e308'); assert.equal(s.mean, 1e308); assert.equal(s.median, 1e308); assert.equal(s.populationVariance, 0); });
test('statistics rejects invalid or unrepresentable results', () => { throws(() => calculateStatistics('')); throws(() => calculateStatistics('1, nope')); throws(() => calculateStatistics('-1e308, 1e308'), 'supported numeric range'); });

console.log(`Passed ${passed} tests`);
test('complex arithmetic and validation', () => { const a = parseComplex('3+4i'), b = parseComplex('1-2i'); assert.equal(formatComplex(complexAdd(a, b)), '4 + 2i'); assert.equal(formatComplex(complexMultiply(a, b)), '11 - 2i'); close(complexMagnitude(a), 5); close(complexDivide(a, b).re, -1); close(complexDivide(a, b).im, 2); throws(() => complexDivide(a, parseComplex('0')),'zero'); });
test('complex parser accepts unit imaginary forms and preserves tiny values', () => { assert.deepEqual(parseComplex('i'), { re: 0, im: 1 }); assert.deepEqual(parseComplex('-i'), { re: 0, im: -1 }); assert.deepEqual(parseComplex('3+i'), { re: 3, im: 1 }); assert.deepEqual(parseComplex('3-i'), { re: 3, im: -1 }); assert.equal(formatComplex({ re: 1e-15, im: 0 }), '1e-15'); assert.equal(formatComplex({ re: 0, im: 1e-15 }), '1e-15i'); });
test('matrix parsing and operations', () => { const a = parseMatrix('1,2;3,4'), b = parseMatrix('5 6; 7 8'); assert.deepEqual(matrixAdd(a, b), [[6, 8], [10, 12]]); assert.deepEqual(matrixMultiply(a, b), [[19, 22], [43, 50]]); close(matrixDeterminant(a), -2); assert.deepEqual(matrixInverse(a).map((r) => r.map((v) => Number(v.toFixed(8)))), [[-2, 1], [1.5, -0.5]]); });
test('small non-zero matrices are not treated as singular', () => { const a = parseMatrix('1e-15'); close(matrixDeterminant(a), 1e-15, 1e-30); close(matrixInverse(a)[0][0], 1e15, 1); });
test('vector operations and dimension checks', () => { const a = parseVector('1,2,3'), b = parseVector('4 5 6'); assert.deepEqual(vectorCross(a, b), [-3, 6, -3]); close(vectorDot(a, b), 32); close(vectorNorm(a), Math.sqrt(14)); assert.deepEqual(vectorNormalize(parseVector('0,3')).map((v) => Number(v.toFixed(8))), [0, 1]); throws(() => vectorCross(parseVector('1,2'), b), '3D'); throws(() => matrixAdd(parseMatrix('1,2'), parseMatrix('1,2,3')), 'same dimensions'); });
test('cross product rejects overflow', () => { throws(() => vectorCross([Number.MAX_VALUE, 0, 0], [0, Number.MAX_VALUE, 0]), 'not finite'); });
