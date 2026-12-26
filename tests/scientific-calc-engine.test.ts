import assert from 'node:assert/strict';
import { calculateStatistics, convertIntegerBase, definiteIntegral, estimateLimit, evaluateExpression, formatFractionValue, generateTable, numericalDerivative, parseCustomFunctionDefinitions, primeFactorization, solveEquation, complexAdd, complexDivide, complexMagnitude, complexMultiply, formatComplex, matrixAdd, matrixDeterminant, matrixInverse, matrixMultiply, parseComplex, parseMatrix, parseVector, vectorCross, vectorDot, vectorNormalize, vectorNorm } from '../client/src/lib/scientific-calc-engine.ts';
import { simplifyExpression, solveEquationAlgebraically, solveInequality, solveLinearSystem, symbolicDerivative } from '../client/src/lib/scientific-calc-algebra.ts';
import { appendExpressionText, backspaceExpression, insertVisualFraction, serializeExpressionParts, validateVisualFraction } from '../client/src/lib/scientific-calc-expression.ts';
import { sampleScientificGraph, sampleImplicitContours, sampleSurface3D } from '../client/src/lib/scientific-calc-graph.ts';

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

test('complex arithmetic and validation', () => { const a = parseComplex('3+4i'), b = parseComplex('1-2i'); assert.equal(formatComplex(complexAdd(a, b)), '4 + 2i'); assert.equal(formatComplex(complexMultiply(a, b)), '11 - 2i'); close(complexMagnitude(a), 5); close(complexDivide(a, b).re, -1); close(complexDivide(a, b).im, 2); throws(() => complexDivide(a, parseComplex('0')),'zero'); });
test('complex parser accepts unit imaginary forms and preserves tiny values', () => { assert.deepEqual(parseComplex('i'), { re: 0, im: 1 }); assert.deepEqual(parseComplex('-i'), { re: 0, im: -1 }); assert.deepEqual(parseComplex('3+i'), { re: 3, im: 1 }); assert.deepEqual(parseComplex('3-i'), { re: 3, im: -1 }); assert.equal(formatComplex({ re: 1e-15, im: 0 }), '1e-15'); assert.equal(formatComplex({ re: 0, im: 1e-15 }), '1e-15i'); });
test('matrix parsing and operations', () => { const a = parseMatrix('1,2;3,4'), b = parseMatrix('5 6; 7 8'); assert.deepEqual(matrixAdd(a, b), [[6, 8], [10, 12]]); assert.deepEqual(matrixMultiply(a, b), [[19, 22], [43, 50]]); close(matrixDeterminant(a), -2); assert.deepEqual(matrixInverse(a).map((r) => r.map((v) => Number(v.toFixed(8)))), [[-2, 1], [1.5, -0.5]]); });
test('small non-zero matrices are not treated as singular', () => { const a = parseMatrix('1e-15'); close(matrixDeterminant(a), 1e-15, 1e-30); close(matrixInverse(a)[0][0], 1e15, 1); });
test('vector operations and dimension checks', () => { const a = parseVector('1,2,3'), b = parseVector('4 5 6'); assert.deepEqual(vectorCross(a, b), [-3, 6, -3]); close(vectorDot(a, b), 32); close(vectorNorm(a), Math.sqrt(14)); assert.deepEqual(vectorNormalize(parseVector('0,3')).map((v) => Number(v.toFixed(8))), [0, 1]); throws(() => vectorCross(parseVector('1,2'), b), '3D'); throws(() => matrixAdd(parseMatrix('1,2'), parseMatrix('1,2,3')), 'same dimensions'); });
test('cross product rejects overflow', () => { throws(() => vectorCross([Number.MAX_VALUE, 0, 0], [0, Number.MAX_VALUE, 0]), 'not finite'); });
test('advanced trigonometric and hyperbolic functions', () => { close(evaluateExpression('sec(0)').value, 1); close(evaluateExpression('csc(90)', { angleUnit: 'DEG' }).value, 1); close(evaluateExpression('cot(45)', { angleUnit: 'DEG' }).value, 1); close(evaluateExpression('sinh(0)').value, 0); close(evaluateExpression('cosh(0)').value, 1); close(evaluateExpression('tanh(0)').value, 0); close(evaluateExpression('asinh(sinh(1))').value, 1); close(evaluateExpression('acosh(cosh(1))').value, 1); close(evaluateExpression('atanh(tanh(0.5))').value, 0.5); throws(() => evaluateExpression('sec(90)', { angleUnit: 'DEG' }), 'undefined'); });
test('advanced roots, logs, and integer functions', () => { close(evaluateExpression('cbrt(-8)+root(-8,3)+log2(8)+sign(-4)').value, -2 - 2 + 3 - 1); close(evaluateExpression('ncr(5,2)+npr(5,2)+gcd(18,24)+lcm(6,8)+mod(17,5)').value, 10 + 20 + 6 + 24 + 2); close(evaluateExpression('root(-8,-3)').value, -0.5); throws(() => evaluateExpression('root(-8,2)'), 'negative'); throws(() => evaluateExpression('root(8,2.5)'), 'integer'); throws(() => evaluateExpression('ncr(3,4)'), '0 ≤ r ≤ n'); throws(() => evaluateExpression('gcd(2.5,3)'), 'integer'); });
test('fraction formatting reduces common values and preserves mixed signs and small decimals', () => { assert.equal(formatFractionValue(0.5), '1/2'); assert.equal(formatFractionValue(1 / 3), '1/3'); assert.equal(formatFractionValue(7 / 3), '2 1/3'); assert.equal(formatFractionValue(-7 / 3), '-2 1/3'); assert.equal(formatFractionValue(1e-9), '1e-9'); assert.equal(formatFractionValue(2), '2'); });
test('five-point numerical derivatives of first and second order', () => { close(numericalDerivative('x^3', 2), 12, 1e-7); close(numericalDerivative('x^3', 2, { order: 2 }), 12, 1e-5); close(numericalDerivative('sin(x)', 0), 1, 1e-8); close(numericalDerivative('sin(x)', 0, { angleUnit: 'DEG' }), Math.PI / 180, 1e-8); });
test('adaptive definite integral handles orientation, units, and common functions', () => { close(definiteIntegral('x^2', 0, 3), 9, 1e-7); close(definiteIntegral('x^2', 3, 0), -9, 1e-7); close(definiteIntegral('sin(x)', 0, Math.PI), 2, 1e-7); close(definiteIntegral('sin(x)', 0, 180, { angleUnit: 'DEG' }), 360 / Math.PI, 1e-5); assert.equal(definiteIntegral('x', 2, 2), 0); });
test('algebraic equation solver handles linear, quadratic, cubic, and out-of-scan polynomial roots', () => {
  const linear = solveEquationAlgebraically('2x + 4 = 0'); assert.equal(linear.method, 'linear'); close(linear.roots[0], -2);
  const quadratic = solveEquationAlgebraically('x^2 - 5x + 6 = 0'); assert.equal(quadratic.method, 'quadratic'); assert.deepEqual(quadratic.roots, [2, 3]);
  const cubic = solveEquationAlgebraically('x^3 - 6x^2 + 11x - 6 = 0'); assert.equal(cubic.method, 'polynomial'); cubic.roots.forEach((root, index) => close(root, index + 1, 1e-6));
  const degreeEight = solveEquationAlgebraically('x^8 - 1 = 0'); assert.equal(degreeEight.method, 'polynomial'); assert.deepEqual(degreeEight.roots, [-1, 1]);
  close(solveEquationAlgebraically('x - 1000 = 0').roots[0], 1000);
});
test('equation solver identifies identities, contradictions, numeric roots, and numeric uncertainty', () => {
  assert.equal(solveEquationAlgebraically('x = x').status, 'all-real');
  assert.equal(solveEquationAlgebraically('x + 1 = x').status, 'none');
  assert.equal(solveEquationAlgebraically('x^2 + 1 = 0').status, 'none');
  const numeric = solveEquationAlgebraically('x + sin(x) = 0'); assert.equal(numeric.method, 'numeric'); assert.ok(numeric.roots.some((root) => Math.abs(root) < 1e-6));
  assert.equal(solveEquationAlgebraically('exp(x) + 1 = 0').status, 'unknown');
  throws(() => solveEquationAlgebraically('x + y = 1'), 'supports x only'); throws(() => solveEquationAlgebraically('= 2'), 'required');
});
test('linear systems distinguish unique, infinite, and inconsistent solutions', () => {
  const unique = solveLinearSystem('x + y = 5\n2x - y = 1'); assert.equal(unique.status, 'unique'); close(unique.solution!.x, 2); close(unique.solution!.y, 3);
  const infinite = solveLinearSystem('x + y = 3; 2x + 2y = 6'); assert.equal(infinite.status, 'infinite'); assert.deepEqual(infinite.freeVariables, ['y']);
  const inconsistent = solveLinearSystem('x + y = 3\nx + y = 4'); assert.equal(inconsistent.status, 'inconsistent');
  const single = solveLinearSystem('3x = 12'); assert.equal(single.status, 'unique'); close(single.solution!.x, 4);
});
test('linear systems reject malformed, nonlinear, empty, and oversized input', () => {
  throws(() => solveLinearSystem(''), 'at least one'); throws(() => solveLinearSystem('x + y'), 'exactly one equals');
  throws(() => solveLinearSystem('x*y = 1'), 'Only linear');
  throws(() => solveLinearSystem(Array.from({ length: 17 }, (_, index) => `x${index} = 1`)), 'at most 16 equations');
  throws(() => solveLinearSystem('x + y + z + u + v + w + p + q + r = 1'), 'at most 8 variables');
});
test('polynomial inequalities preserve strict and inclusive interval endpoints', () => {
  const strict = solveInequality('x^2 - 4 < 0'); assert.deepEqual(strict.roots, [-2, 2]); assert.deepEqual(strict.intervals, [{ lower: -2, upper: 2, lowerInclusive: false, upperInclusive: false }]);
  const inclusive = solveInequality('x^2 - 4 <= 0'); assert.deepEqual(inclusive.intervals, [{ lower: -2, upper: 2, lowerInclusive: true, upperInclusive: true }]);
  const split = solveInequality('x^2 > 0'); assert.deepEqual(split.intervals, [{ lower: null, upper: 0, lowerInclusive: false, upperInclusive: false }, { lower: 0, upper: null, lowerInclusive: false, upperInclusive: false }]);
  assert.deepEqual(solveInequality('x^2 <= 0').intervals, [{ lower: 0, upper: 0, lowerInclusive: true, upperInclusive: true }]);
  assert.equal(solveInequality('2 < 0').status, 'none'); assert.equal(solveInequality('x^2 + 1 > 0').status, 'all');
});
test('inequalities reject unsupported variables, nonpolynomial forms, and malformed relations', () => {
  throws(() => solveInequality('y^2 < 4'), 'supports x only'); throws(() => solveInequality('sqrt(x) < 2'), 'support polynomial');
  throws(() => solveInequality('x < 2 < 3'), 'exactly one');
  throws(() => solveInequality('x^9 < 1'), 'degree 8');
});
test('visual fraction editor inserts at a selection, serializes, edits, appends, and removes structured parts', () => {
  const inserted = insertVisualFraction([{ kind: 'text', value: '2 + 4' }], { segment: 0, start: 4, end: 5 }, '1 + 1', '2');
  assert.equal(inserted.focusSegment, 2); assert.equal(serializeExpressionParts(inserted.parts), '2 + ((1 + 1)/(2))');
  close(evaluateExpression(serializeExpressionParts(inserted.parts)).value, 3);
  const edited = inserted.parts.map((part) => part.kind === 'fraction' ? { ...part, numerator: '3' } : part);
  close(evaluateExpression(serializeExpressionParts(edited)).value, 3.5);
  const appended = appendExpressionText(inserted.parts, '* 2'); close(evaluateExpression(serializeExpressionParts(appended)).value, 4);
  assert.equal(serializeExpressionParts(backspaceExpression(appended)), '2 + ((1 + 1)/(2))* ');
  validateVisualFraction('1 + 2', '3'); throws(() => validateVisualFraction('', '2'), 'required');
  throws(() => validateVisualFraction('1', '0'), 'zero'); throws(() => validateVisualFraction('1', 'x'));
});
test('Cartesian graph sampling evaluates x and preserves invalid-domain gaps', () => {
  assert.deepEqual(sampleScientificGraph('cartesian', 'x^2', '', -1, 1, 3), [{ x: -1, y: 1 }, { x: 0, y: 0 }, { x: 1, y: 1 }]);
  assert.deepEqual(sampleScientificGraph('cartesian', 'sqrt(x)', '', -1, 1, 3), [null, { x: 0, y: 0 }, { x: 1, y: 1 }]);
});
test('polar and parametric graph sampling maps angle units and parameter coordinates', () => {
  const polar = sampleScientificGraph('polar', '2', '', 0, 360, 5, 'DEG');
  assert.deepEqual(polar[0], { x: 2, y: 0 });
  close(polar[1]!.x, 0); close(polar[1]!.y, 2);
  close(polar[2]!.x, -2); close(polar[2]!.y, 0);
  const gradPolar = sampleScientificGraph('polar', '1', '', 0, 400, 5, 'GRAD');
  close(gradPolar[1]!.x, 0); close(gradPolar[1]!.y, 1);
  const parametric = sampleScientificGraph('parametric', 'cos(t)', 'sin(t)', 0, 2 * Math.PI, 5, 'RAD');
  assert.deepEqual(parametric[0], { x: 1, y: 0 });
  close(parametric[2]!.x, -1); close(parametric[2]!.y, 0);
  close(parametric[4]!.x, 1); close(parametric[4]!.y, 0);
});
test('graph sampling rejects invalid bounds, missing parametric expressions, and excessive samples', () => {
  throws(() => sampleScientificGraph('cartesian', 'x', '', 1, 1, 3), 'bounds');
  throws(() => sampleScientificGraph('cartesian', 'x', '', -1e308, 1e308, 3), 'bounds');
  throws(() => sampleScientificGraph('cartesian', 'x', '', 0, 1_000_001, 3), '1,000,000');
  throws(() => sampleScientificGraph('cartesian', 'x', '', 0, 1, 1), '2–2000');
  throws(() => sampleScientificGraph('polar', 'x', '', 0, 1, 2001), '2–2000');
  throws(() => sampleScientificGraph('parametric', 'cos(t)', ' ', 0, 1, 3), 'y expression');
});
test('custom functions parse, compose, reuse arguments, and expose calculation steps', () => {
  const customFunctions = parseCustomFunctionDefinitions('f(x)=x^2+1; g(x,y)=f(x)+y');
  const result = evaluateExpression('g(3, 4)', { customFunctions });
  close(result.value, 14);
  assert.ok(result.steps.some((step) => step.startsWith('f(')));
  assert.ok(result.steps.some((step) => step.startsWith('g(')));
  assert.deepEqual(parseCustomFunctionDefinitions('scale(x,y) = 2*x+y'), { scale: { parameters: ['x', 'y'], expression: '2*x+y' } });
});
test('implicit contour sampling extracts the zero curve and skips invalid domains', () => {
  const line = sampleImplicitContours('x', -1, 1, -1, 1, 8);
  assert.equal(line.length, 8);
  line.forEach((segment) => { close(segment.start.x, 0); close(segment.end.x, 0); assert.ok(segment.start.y >= -1 && segment.start.y <= 1); assert.ok(segment.end.y >= -1 && segment.end.y <= 1); });
  const circle = sampleImplicitContours('x^2+y^2-1', -1.5, 1.5, -1.5, 1.5, 32);
  assert.ok(circle.length > 20);
  assert.deepEqual(sampleImplicitContours('1/x', -1, 1, -1, 1, 8), []);
});
test('implicit contour sampling enforces finite ranges and grid limits', () => {
  throws(() => sampleImplicitContours('x', 1, 1, -1, 1, 10), 'bounds');
  throws(() => sampleImplicitContours('x', -1, 1, -1, 1, 1), '2–100');
  throws(() => sampleImplicitContours('x', -1, 1, -1, 1, 101), '2–100');
  throws(() => sampleImplicitContours('x', -1_000_001, 1, -1, 1, 10), '1,000,000');
});
test('3D surface sampling returns z=f(x,y) grid points and marks domain gaps', () => {
  const plane = sampleSurface3D('x+y', -1, 1, 2);
  assert.equal(plane.length, 3); assert.ok(plane.every((row) => row.length === 3));
  assert.deepEqual(plane[1][1], { x: 0, y: 0, z: 0 });
  const gap = sampleSurface3D('1/x', -1, 1, 2);
  assert.equal(gap[0][1], null); assert.equal(gap[1][1], null); assert.equal(gap[2][1], null);
});
test('3D surface sampling rejects invalid bounds and resolutions', () => {
  throws(() => sampleSurface3D('x+y', 1, 1, 8), 'bounds');
  throws(() => sampleSurface3D('x+y', -1, 1, 1), '2–80');
  throws(() => sampleSurface3D('x+y', -1, 1, 81), '2–80');
  throws(() => sampleSurface3D('x+y', -1_000_001, 1, 8), '1,000,000');
});
test('custom functions reject malformed, duplicate, reserved, wrong-arity, and recursive definitions safely', () => {
  throws(() => parseCustomFunctionDefinitions(''), 'at least one');
  throws(() => parseCustomFunctionDefinitions('f(x)=x; F(y)=y'), 'Duplicate');
  throws(() => parseCustomFunctionDefinitions('not a definition'), 'Use definitions');
  throws(() => evaluateExpression('sin(1)', { customFunctions: { sin: { parameters: ['x'], expression: 'x' } } }), 'reserved');
  throws(() => evaluateExpression('f(1)', { customFunctions: { f: { parameters: ['x', 'y'], expression: 'x+y' } } }), 'exactly 2');
  throws(() => evaluateExpression('f(1)', { customFunctions: { f: { parameters: ['x'], expression: 'f(x)' } } }), 'recursion exceeds 16');
  throws(() => evaluateExpression('f(1)', { customFunctions: { f: { parameters: ['x', 'x'], expression: 'x' } } }), 'duplicate parameters');
  throws(() => parseCustomFunctionDefinitions(Array.from({ length: 17 }, (_, index) => `f${index}(x)=x`).join(';')), 'At most 16');
});
test('custom functions flow through equations, tables, curves, surfaces, and numerical calculus', () => {
  const customFunctions = parseCustomFunctionDefinitions('f(x)=x^2-4; g(x)=f(x)+5; plane(x,y)=x+y');
  const solved = solveEquation('f(x)=0', { customFunctions });
  close(solved.roots[0], -2); close(solved.roots[1], 2);
  assert.deepEqual(generateTable('g(x)', 0, 2, 1, { customFunctions }).map((row) => row.y), [1, 2, 5]);
  close(sampleScientificGraph('cartesian', 'g(x)', '', 0, 2, 3, 'RAD', customFunctions)[2]!.y, 5);
  assert.ok(sampleImplicitContours('plane(x,y)', -1, 1, -1, 1, 8, 'RAD', customFunctions).length > 0);
  assert.equal(sampleSurface3D('plane(x,y)', -1, 1, 2, 'RAD', customFunctions)[2][2]!.z, 2);
  close(numericalDerivative('f(x)', 3, { customFunctions }), 6, 1e-6);
  close(definiteIntegral('f(x)+4', 0, 2, { customFunctions }), 8 / 3, 1e-7);
  close(estimateLimit('f(x)+4', 3, 'both', { customFunctions }), 9, 1e-5);
});
test('custom function parser rejects prototype keys, empty parameters, and parameter overflow', () => {
  throws(() => parseCustomFunctionDefinitions('__proto__(x)=x'), 'reserved');
  throws(() => parseCustomFunctionDefinitions('f()=1'), '1–8');
  throws(() => parseCustomFunctionDefinitions('f(x,,y)=x'), 'invalid parameter');
  throws(() => parseCustomFunctionDefinitions('f(x,y,z,u,v,w,p,q,r)=x'), '1–8');
  throws(() => parseCustomFunctionDefinitions('f(__proto__)=1'), 'invalid parameter');
});
test('symbolic simplifier combines polynomial terms, constants, and a selected identity', () => {
  assert.equal(simplifyExpression('2x + 3x'), '5*x'); assert.equal(simplifyExpression('(x + 1)^2'), 'x^2 + 2*x + 1');
  assert.equal(simplifyExpression('2 + 3 * 4'), '14'); assert.equal(simplifyExpression('sin(x)^2 + cos(x)^2'), '1');
  assert.equal(simplifyExpression('1 / 0'), '(1 / 0)'); throws(() => simplifyExpression('Math.max(1, 2)'));
});
test('symbolic derivatives cover polynomials, common functions, angle units, and rejection limits', () => {
  assert.equal(symbolicDerivative('x^3'), '3*x^2'); assert.equal(symbolicDerivative('sin(x)'), 'cos(x)');
  const degreeDerivative = symbolicDerivative('sin(x)', 'x', { angleUnit: 'DEG' });
  close(evaluateExpression(degreeDerivative, { angleUnit: 'DEG', variables: { x: 0 } }).value, Math.PI / 180, 1e-10);
  close(evaluateExpression(symbolicDerivative('ln(x)'), { variables: { x: 2 } }).value, 0.5);
  throws(() => symbolicDerivative('x!', 'x'), 'factorial'); throws(() => symbolicDerivative('floor(x)', 'x'), 'floor'); throws(() => symbolicDerivative('x', 'bad variable'), 'valid');
});
test('numeric limits converge for removable discontinuities and reject divergence', () => { close(estimateLimit('sin(x)/x', 0), 1, 1e-6); close(estimateLimit('sqrt(x)', 0, 'right'), 0, 1e-5); throws(() => estimateLimit('1/x', 0), 'converge|exist'); throws(() => estimateLimit('sqrt(x)', 0, 'left'), 'samples'); });
test('prime factorization covers positive, negative, unit, and invalid inputs', () => { assert.deepEqual(primeFactorization('360'), [{ prime: '2', exponent: 3 }, { prime: '3', exponent: 2 }, { prime: '5', exponent: 1 }]); assert.deepEqual(primeFactorization('-45'), [{ prime: '-1', exponent: 1 }, { prime: '3', exponent: 2 }, { prime: '5', exponent: 1 }]); assert.deepEqual(primeFactorization('1'), []); throws(() => primeFactorization('0'), 'Zero'); throws(() => primeFactorization('1.5'), 'integer'); throws(() => primeFactorization('1000000000001'), '10\\^12'); });
test('integer base conversion handles signs, case, round trips, and invalid digits', () => { assert.equal(convertIntegerBase('255', 10, 16), 'FF'); assert.equal(convertIntegerBase('-101', 2, 10), '-5'); assert.equal(convertIntegerBase('FF', 16, 2), '11111111'); assert.equal(convertIntegerBase(convertIntegerBase('12345678901234567890', 10, 36), 36, 10), '12345678901234567890'); throws(() => convertIntegerBase('2', 2, 10), 'not valid'); throws(() => convertIntegerBase('1.5', 10, 2), 'not valid'); });

console.log(`Passed ${passed} tests`);
