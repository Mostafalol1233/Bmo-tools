import assert from 'node:assert/strict';
import { calculateStatistics, evaluateExpression, generateTable, solveEquation } from '../client/src/lib/scientific-calc-engine.ts';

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
test('functions', () => close(evaluateExpression('sqrt(9)+abs(-2)+ln(e)+log10(100)+min(8,3)+max(2,7)').value, 3 + 2 + 1 + 2 + 3 + 7));
test('unknown identifiers, unsafe syntax, and invalid function arity are rejected', () => { throws(() => evaluateExpression('secret')); throws(() => evaluateExpression('Math.max(1,2)')); throws(() => evaluateExpression('1/0'), 'Division by zero'); throws(() => evaluateExpression('171!'), 'Factorial'); throws(() => evaluateExpression('sin()'), 'exactly one'); throws(() => evaluateExpression('sqrt(4, 9)'), 'exactly one'); throws(() => evaluateExpression('min()'), 'at least one'); });
test('quadratic solver', () => { const result = solveEquation('x^2 - 5x + 6 = 0'); assert.equal(result.method, 'quadratic'); assert.deepEqual(result.roots, [2, 3]); assert.ok(result.steps.length > 0); });
test('linear solver', () => { const result = solveEquation('2x + 4 = 0'); assert.equal(result.method, 'linear'); close(result.roots[0], -2); });
test('numeric solver', () => { const result = solveEquation('x + sin(x) = 0'); assert.equal(result.method, 'numeric'); assert.ok(result.roots.some(r => Math.abs(r) < 1e-6)); });
test('numeric solver skips undefined parts of the domain', () => { const result = solveEquation('sqrt(x) = 2'); assert.equal(result.method, 'numeric'); assert.ok(result.roots.some(r => Math.abs(r - 4) < 1e-5)); const noRoot = solveEquation('sqrt(x) = -1'); assert.deepEqual(noRoot.roots, []); });
test('table generation and bounds', () => { assert.deepEqual(generateTable('x^2', 0, 2, 1), [{ x: 0, y: 0 }, { x: 1, y: 1 }, { x: 2, y: 4 }]); throws(() => generateTable('x', 0, 100, 1), '100 rows'); throws(() => generateTable('x', 0, 1, 0), 'positive'); });
test('statistics', () => { const s = calculateStatistics('1, 2\n3 4'); assert.equal(s.count, 4); close(s.mean, 2.5); close(s.median, 2.5); assert.equal(s.min, 1); assert.equal(s.max, 4); close(s.range, 3); close(s.populationVariance, 1.25); close(s.populationStdDev, Math.sqrt(1.25)); close(s.sampleStdDev, Math.sqrt(5 / 3)); });
test('statistics avoids overflow in average and median', () => { const s = calculateStatistics('1e308, 1e308'); assert.equal(s.mean, 1e308); assert.equal(s.median, 1e308); assert.equal(s.populationVariance, 0); });
test('statistics rejects invalid or unrepresentable results', () => { throws(() => calculateStatistics('')); throws(() => calculateStatistics('1, nope')); throws(() => calculateStatistics('-1e308, 1e308'), 'supported numeric range'); });

console.log(`Passed ${passed} tests`);
