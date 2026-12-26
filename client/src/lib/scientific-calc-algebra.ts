import {
  evaluateExpression,
  parseExpressionAst,
  type AngleUnit,
  type ExpressionNode,
} from './scientific-calc-engine';

export type AlgebraNode = ExpressionNode;
type Polynomial = Map<string, number>;
type LinearForm = { coefficients: Map<string, number>; constant: number };
const fail = (message: string): never => { throw new Error(message); };
const numberNode = (value: number): AlgebraNode => ({ kind: 'number', value });
const binary = (op: string, left: AlgebraNode, right: AlgebraNode): AlgebraNode => ({ kind: 'binary', op, left, right });
const unary = (op: string, arg: AlgebraNode): AlgebraNode => ({ kind: 'unary', op, arg });
const call = (name: string, ...args: AlgebraNode[]): AlgebraNode => ({ kind: 'call', name, args });
const format = (value: number) => Number.isInteger(value) ? String(value) : Number(value.toPrecision(12)).toString();

function render(node: AlgebraNode): string {
  if (node.kind === 'number') return format(node.value!);
  if (node.kind === 'name') return node.name!;
  if (node.kind === 'unary') return `(${node.op}${render(node.arg!)})`;
  if (node.kind === 'postfix') return `(${render(node.arg!)}${node.op})`;
  if (node.kind === 'call') return `${node.name}(${node.args!.map(render).join(', ')})`;
  return `(${render(node.left!)} ${node.op} ${render(node.right!)})`;
}
function identifiers(node: AlgebraNode, names = new Set<string>()): Set<string> {
  if (node.kind === 'name') names.add(node.name!);
  if (node.left) identifiers(node.left, names);
  if (node.right) identifiers(node.right, names);
  if (node.arg) identifiers(node.arg, names);
  node.args?.forEach((arg) => identifiers(arg, names));
  return names;
}
function key(node: AlgebraNode): string {
  if (node.kind === 'number') return `n:${format(node.value!)}`;
  if (node.kind === 'name') return `v:${node.name}`;
  if (node.kind === 'unary') return `u:${node.op}:${key(node.arg!)}`;
  if (node.kind === 'postfix') return `p:${node.op}:${key(node.arg!)}`;
  if (node.kind === 'call') return `c:${node.name}(${node.args!.map(key).join(',')})`;
  return `b:${node.op}:${key(node.left!)}:${key(node.right!)}`;
}
function foldConstants(node: AlgebraNode, angleUnit: AngleUnit, preserve: Set<string>): AlgebraNode {
  const folded: AlgebraNode = { ...node };
  if (node.left) folded.left = foldConstants(node.left, angleUnit, preserve);
  if (node.right) folded.right = foldConstants(node.right, angleUnit, preserve);
  if (node.arg) folded.arg = foldConstants(node.arg, angleUnit, preserve);
  if (node.args) folded.args = node.args.map((arg) => foldConstants(arg, angleUnit, preserve));
  if ([...identifiers(folded)].some((name) => preserve.has(name))) return folded;
  try { return numberNode(evaluateExpression(render(folded), { angleUnit }).value); } catch { return folded; }
}

function monoKey(variables: Map<string, number>): string {
  return [...variables.entries()].filter(([, exponent]) => exponent !== 0).sort(([a], [b]) => a.localeCompare(b)).map(([name, exponent]) => `${name}^${exponent}`).join('|');
}
function monoParts(value: string): Array<[string, number]> {
  return value ? value.split('|').map((part) => { const index = part.lastIndexOf('^'); return [part.slice(0, index), Number(part.slice(index + 1))]; }) : [];
}
function degree(monomial: string): number { return monoParts(monomial).reduce((sum, [, exp]) => sum + exp, 0); }
function constant(poly: Polynomial): number | null { return poly.size === 0 ? 0 : poly.size === 1 && poly.has('') ? poly.get('')! : null; }
function addPoly(a: Polynomial, b: Polynomial, scale = 1): Polynomial {
  const result = new Map(a);
  for (const [term, value] of b) { const next = (result.get(term) ?? 0) + scale * value; if (next === 0) result.delete(term); else result.set(term, next); }
  return result;
}
function scalePoly(poly: Polynomial, factor: number): Polynomial {
  if (!Number.isFinite(factor) || factor === 0) return new Map();
  return new Map([...poly].map(([term, value]) => [term, value * factor] as [string, number]).filter(([, value]) => value !== 0));
}
function multiplyPoly(a: Polynomial, b: Polynomial): Polynomial | null {
  if (a.size * b.size > 512) return null;
  const result: Polynomial = new Map();
  for (const [ak, av] of a) for (const [bk, bv] of b) {
    const variables = new Map<string, number>();
    for (const [name, exp] of [...monoParts(ak), ...monoParts(bk)]) variables.set(name, (variables.get(name) ?? 0) + exp);
    if ([...variables.values()].some((exp) => exp > 24)) return null;
    const term = monoKey(variables), next = (result.get(term) ?? 0) + av * bv;
    if (!Number.isFinite(next)) return null;
    if (next === 0) result.delete(term); else result.set(term, next);
  }
  return result.size <= 512 ? result : null;
}
function polynomial(node: AlgebraNode): Polynomial | null {
  if (node.kind === 'number') return new Map([['', node.value!]]);
  if (node.kind === 'name') return new Map([[monoKey(new Map([[node.name!, 1]])), 1]]);
  if (node.kind === 'unary') { const arg = polynomial(node.arg!); return arg && (node.op === '+' ? arg : scalePoly(arg, -1)); }
  if (node.kind === 'postfix') {
    const arg = polynomial(node.arg!); if (!arg) return null;
    if (node.op === '%') return scalePoly(arg, 0.01);
    const value = constant(arg); if (value === null) return null;
    try { return new Map([['', evaluateExpression(`${format(value)}!`).value]]); } catch { return null; }
  }
  if (node.kind !== 'binary') return null;
  const left = polynomial(node.left!), right = polynomial(node.right!); if (!left || !right) return null;
  if (node.op === '+') return addPoly(left, right);
  if (node.op === '-') return addPoly(left, right, -1);
  if (node.op === '*') return multiplyPoly(left, right);
  if (node.op === '/') { const divisor = constant(right); return divisor === null || divisor === 0 ? null : scalePoly(left, 1 / divisor); }
  const exponent = constant(right); if (exponent === null || !Number.isInteger(exponent) || exponent < 0 || exponent > 12) return null;
  let result: Polynomial = new Map([['', 1]]);
  for (let i = 0; i < exponent; i++) { const next = multiplyPoly(result, left); if (!next) return null; result = next; }
  return result;
}
function coefficients(poly: Polynomial, variable: string): number[] | null {
  const result = [0];
  for (const [term, value] of poly) {
    const parts = monoParts(term); if (parts.some(([name]) => name !== variable) || parts.length > 1) return null;
    const power = parts[0]?.[1] ?? 0; if (power > 8) return null;
    result[power] = (result[power] ?? 0) + value;
  }
  return Array.from({ length: result.length }, (_, index) => result[index] ?? 0);
}
function trim(values: number[]): number[] { const result = values.slice(); while (result.length > 1 && result[result.length - 1] === 0) result.pop(); return result.length ? result : [0]; }
function polyAt(values: number[], x: number): number { let result = 0; for (let i = values.length - 1; i >= 0; i--) result = result * x + values[i]; return result; }
function polyScaleAt(values: number[], x: number): number { let result = 0; for (let i = values.length - 1; i >= 0; i--) result = result * Math.abs(x) + Math.abs(values[i]); return Math.max(1, result); }
function realRoots(input: number[]): number[] {
  const values = trim(input), n = values.length - 1;
  if (n <= 0) return [];
  if (n === 1) { const root = -values[0] / values[1]; return Number.isFinite(root) ? [root === 0 ? 0 : root] : []; }
  if (n === 2) {
    const [c, b, a] = values, disc = b * b - 4 * a * c, tolerance = 1e-13 * Math.max(1, b * b, Math.abs(4 * a * c));
    if (disc < -tolerance) return [];
    const root = Math.sqrt(Math.max(0, disc)); if (root <= Math.sqrt(tolerance)) { const repeated = -b / (2 * a); return [repeated === 0 ? 0 : repeated]; }
    const q = -0.5 * (b + (b >= 0 ? root : -root));
    return (q === 0 ? [-b / (2 * a)] : [q / a, c / q]).filter(Number.isFinite).map((value) => value === 0 ? 0 : value).sort((x, y) => x - y);
  }
  const lead = Math.abs(values[n]), bound = Math.min(1e12, Math.max(1, 1 + Math.max(...values.slice(0, n).map((value) => Math.abs(value) / lead))));
  const critical = realRoots(values.slice(1).map((value, index) => value * (index + 1))).filter((value) => value > -bound && value < bound).sort((a, b) => a - b);
  const points = [-bound, ...critical, bound], roots: number[] = [];
  const add = (root: number) => { if (Number.isFinite(root) && !roots.some((item) => Math.abs(item - root) <= 1e-7 * Math.max(1, Math.abs(root)))) roots.push(root); };
  for (const point of critical) if (Math.abs(polyAt(values, point)) <= 1e-9 * polyScaleAt(values, point)) add(point);
  for (let index = 0; index < points.length - 1; index++) {
    let left = points[index], right = points[index + 1], fl = polyAt(values, left), fr = polyAt(values, right);
    if (!Number.isFinite(fl) || !Number.isFinite(fr) || fl === 0 || fr === 0 || Math.sign(fl) === Math.sign(fr)) continue;
    for (let step = 0; step < 100; step++) {
      const middle = left + (right - left) / 2, fm = polyAt(values, middle);
      if (!Number.isFinite(fm)) break;
      if (fm === 0) { left = right = middle; break; }
      if (Math.sign(fl) !== Math.sign(fm)) { right = middle; fr = fm; } else { left = middle; fl = fm; }
      if (Math.abs(right - left) <= 1e-12 * Math.max(1, Math.abs(middle))) break;
    }
    add(left + (right - left) / 2);
  }
  return roots.map((root) => root === 0 ? 0 : root).sort((a, b) => a - b);
}
function polynomialText(poly: Polynomial): string {
  if (!poly.size) return '0';
  return [...poly.entries()].sort(([a], [b]) => degree(b) - degree(a) || a.localeCompare(b)).map(([term, coefficient], index) => {
    const negative = coefficient < 0, absolute = Math.abs(coefficient), variables = monoParts(term).map(([name, exp]) => exp === 1 ? name : `${name}^${exp}`).join('*');
    const body = variables ? absolute === 1 ? variables : `${format(absolute)}*${variables}` : format(absolute);
    return index === 0 ? `${negative ? '-' : ''}${body}` : `${negative ? ' - ' : ' + '}${body}`;
  }).join('');
}

export type EquationSolveMethod = 'linear' | 'quadratic' | 'polynomial' | 'numeric' | 'identity' | 'contradiction';
export type EquationSolveResult = { roots: number[]; method: EquationSolveMethod; status: 'finite' | 'all-real' | 'none' | 'unknown'; steps: string[] };
function splitEquation(equation: string): [string, string] {
  const parts = equation.split('='); if (parts.length > 2) fail('Equation must contain at most one equals sign');
  return parts.length === 2 ? [parts[0].trim(), parts[1].trim()] : [equation.trim(), '0'];
}
function numericEquation(expression: string, angleUnit: AngleUnit): EquationSolveResult {
  const roots: number[] = [], evaluateAt = (x: number) => { try { return evaluateExpression(expression, { angleUnit, variables: { x } }).value; } catch { return null; } };
  const count = 4000, low = -100, high = 100, dx = (high - low) / count; let previousX: number | null = null, previousY: number | null = null;
  const add = (root: number) => { if (Number.isFinite(root) && !roots.some((item) => Math.abs(item - root) < 1e-6)) roots.push(root); };
  for (let index = 0; index <= count && roots.length < 20; index++) {
    const x = low + index * dx, y = evaluateAt(x);
    if (y === null) { previousX = previousY = null; continue; }
    if (Math.abs(y) <= 1e-12) add(x);
    if (previousX !== null && previousY !== null && Math.sign(previousY) !== Math.sign(y)) {
      let left = previousX, right = x, fLeft = previousY, valid = true;
      for (let step = 0; step < 60; step++) {
        const middle = left + (right - left) / 2, fm = evaluateAt(middle);
        if (fm === null) { valid = false; break; }
        if (fm === 0) { left = right = middle; break; }
        if (Math.sign(fLeft) !== Math.sign(fm)) right = middle; else { left = middle; fLeft = fm; }
      }
      if (valid) add(left + (right - left) / 2);
    }
    previousX = x; previousY = y;
  }
  roots.sort((a, b) => a - b);
  return { roots, method: 'numeric', status: roots.length ? 'finite' : 'unknown', steps: ['Numeric scan over [-100, 100] with bisection on sign changes'] };
}
export function solveEquationAlgebraically(equation: string, options: { angleUnit?: AngleUnit } = {}): EquationSolveResult {
  const [leftText, rightText] = splitEquation(equation);
  if (!leftText || !rightText) fail('Both sides of equation are required');
  const difference = binary('-', parseExpressionAst(leftText), parseExpressionAst(rightText));
  if ([...identifiers(difference)].some((name) => !['x', 'pi', 'e', 'ans'].includes(name))) fail('The one-variable equation solver supports x only');
  const angleUnit = options.angleUnit ?? 'RAD', poly = polynomial(foldConstants(difference, angleUnit, new Set())), values = poly && coefficients(poly, 'x');
  if (values && values.length <= 9) {
    const normalized = trim(values);
    if (normalized.length === 1 && normalized[0] === 0) return { roots: [], method: 'identity', status: 'all-real', steps: ['Both sides simplify to the same expression; every real x is a solution'] };
    if (normalized.length === 1) return { roots: [], method: 'contradiction', status: 'none', steps: [`The equation reduces to ${format(normalized[0])} = 0`] };
    const roots = realRoots(normalized), degree = normalized.length - 1, method: EquationSolveMethod = degree === 1 ? 'linear' : degree === 2 ? 'quadratic' : 'polynomial';
    return { roots, method, status: roots.length ? 'finite' : 'none', steps: [`Reduced to a degree-${degree} polynomial in x`, `Found ${roots.length} real root${roots.length === 1 ? '' : 's'}`] };
  }
  return numericEquation(`(${leftText})-(${rightText})`, angleUnit);
}

export type LinearSystemResult = { status: 'unique' | 'infinite' | 'inconsistent'; variables: string[]; solution: Record<string, number> | null; freeVariables: string[]; rank: number };
function constantValue(node: AlgebraNode, angleUnit: AngleUnit): number | null {
  if ([...identifiers(node)].some((name) => !['pi', 'e', 'ans'].includes(name))) return null;
  try { return evaluateExpression(render(node), { angleUnit }).value; } catch { return null; }
}
function mergeForms(a: LinearForm, b: LinearForm, scale = 1): LinearForm {
  const coefficients = new Map(a.coefficients);
  for (const [name, value] of b.coefficients) { const next = (coefficients.get(name) ?? 0) + scale * value; if (next === 0) coefficients.delete(name); else coefficients.set(name, next); }
  return { coefficients, constant: a.constant + scale * b.constant };
}
function scaleForm(form: LinearForm, scale: number): LinearForm {
  return { coefficients: new Map([...form.coefficients].map(([name, value]) => [name, value * scale] as [string, number]).filter(([, value]) => value !== 0)), constant: form.constant * scale };
}
function linearForm(node: AlgebraNode, angleUnit: AngleUnit): LinearForm | null {
  const constant = constantValue(node, angleUnit); if (constant !== null) return { coefficients: new Map(), constant };
  if (node.kind === 'name') return { coefficients: new Map([[node.name!, 1]]), constant: 0 };
  if (node.kind === 'unary') { const arg = linearForm(node.arg!, angleUnit); return arg && (node.op === '+' ? arg : scaleForm(arg, -1)); }
  if (node.kind === 'postfix') {
    if (node.op === '%') { const arg = linearForm(node.arg!, angleUnit); return arg && scaleForm(arg, 0.01); }
    return null;
  }
  if (node.kind === 'call') return null;
  const left = linearForm(node.left!, angleUnit), right = linearForm(node.right!, angleUnit); if (!left || !right) return null;
  if (node.op === '+') return mergeForms(left, right);
  if (node.op === '-') return mergeForms(left, right, -1);
  if (node.op === '*') {
    if (!left.coefficients.size) return scaleForm(right, left.constant);
    if (!right.coefficients.size) return scaleForm(left, right.constant);
    return null;
  }
  if (node.op === '/') return right.coefficients.size || right.constant === 0 ? null : scaleForm(left, 1 / right.constant);
  if (node.op === '^') {
    if (right.coefficients.size) return null;
    if (right.constant === 0) return { coefficients: new Map(), constant: 1 };
    if (right.constant === 1) return left;
    return left.coefficients.size ? null : { coefficients: new Map(), constant: Math.pow(left.constant, right.constant) };
  }
  return null;
}
export function solveLinearSystem(input: string | string[], options: { angleUnit?: AngleUnit } = {}): LinearSystemResult {
  const equations = (Array.isArray(input) ? input : input.split(/[\n;]+/)).map((item) => item.trim()).filter(Boolean);
  if (!equations.length) fail('Enter at least one equation');
  if (equations.length > 16) fail('A system may contain at most 16 equations');
  const angleUnit = options.angleUnit ?? 'RAD';
  const parsed = equations.map((equation) => {
    const parts = equation.split('='); if (parts.length !== 2 || !parts[0].trim() || !parts[1].trim()) fail('Each system line must contain exactly one equals sign');
    return [parseExpressionAst(parts[0]), parseExpressionAst(parts[1])] as const;
  });
  const variables = [...new Set(parsed.flatMap(([left, right]) => [...identifiers(left), ...identifiers(right)].filter((name) => !['pi', 'e', 'ans'].includes(name))))].sort();
  if (!variables.length) fail('The system must contain at least one variable');
  if (variables.length > 8) fail('A system may contain at most 8 variables');
  const forms = parsed.map(([left, right]) => {
    const leftForm = linearForm(left, angleUnit), rightForm = linearForm(right, angleUnit);
    if (!leftForm || !rightForm) fail('Only linear equations are supported in a system');
    return mergeForms(leftForm!, rightForm!, -1);
  });
  const matrix = forms.map((form) => { const row = variables.map((name) => form.coefficients.get(name) ?? 0).concat(-form.constant), scale = Math.max(...row.map(Math.abs)); return scale ? row.map((value) => value / scale) : row; });
  const tolerance = 1e-12, pivotColumns: number[] = []; let pivotRow = 0;
  for (let column = 0; column < variables.length && pivotRow < matrix.length; column++) {
    let best = pivotRow; for (let row = pivotRow + 1; row < matrix.length; row++) if (Math.abs(matrix[row][column]) > Math.abs(matrix[best][column])) best = row;
    if (Math.abs(matrix[best][column]) <= tolerance) continue;
    [matrix[pivotRow], matrix[best]] = [matrix[best], matrix[pivotRow]];
    const pivot = matrix[pivotRow][column]; matrix[pivotRow] = matrix[pivotRow].map((value) => value / pivot);
    for (let row = 0; row < matrix.length; row++) if (row !== pivotRow) { const factor = matrix[row][column]; if (Math.abs(factor) > tolerance) matrix[row] = matrix[row].map((value, index) => value - factor * matrix[pivotRow][index]); }
    pivotColumns.push(column); pivotRow++;
  }
  for (const row of matrix) if (row.slice(0, variables.length).every((value) => Math.abs(value) <= tolerance) && Math.abs(row[variables.length]) > tolerance) return { status: 'inconsistent', variables, solution: null, freeVariables: [], rank: pivotRow };
  if (pivotColumns.length < variables.length) return { status: 'infinite', variables, solution: null, freeVariables: variables.filter((_, index) => !pivotColumns.includes(index)), rank: pivotRow };
  const solution: Record<string, number> = {}; pivotColumns.forEach((column, row) => { const value = matrix[row][variables.length]; if (!Number.isFinite(value)) fail('System solution is not finite'); solution[variables[column]] = value; });
  return { status: 'unique', variables, solution, freeVariables: [], rank: pivotRow };
}

export type InequalityOperator = '<' | '<=' | '>' | '>=';
export type InequalityInterval = { lower: number | null; upper: number | null; lowerInclusive: boolean; upperInclusive: boolean };
export type InequalityResult = { status: 'all' | 'none' | 'intervals'; intervals: InequalityInterval[]; roots: number[]; operator: InequalityOperator };
function relation(value: number, operator: InequalityOperator): boolean { return operator === '<' ? value < 0 : operator === '<=' ? value <= 0 : operator === '>' ? value > 0 : value >= 0; }
function mergeIntervals(intervals: InequalityInterval[]): InequalityInterval[] {
  const sorted = intervals.slice().sort((a, b) => a.lower === null ? -1 : b.lower === null ? 1 : a.lower - b.lower), result: InequalityInterval[] = [];
  for (const item of sorted) {
    const previous = result[result.length - 1];
    if (!previous || previous.upper === null || item.lower === null || previous.upper !== item.lower || (!previous.upperInclusive && !item.lowerInclusive)) { result.push({ ...item }); continue; }
    previous.upper = item.upper; previous.upperInclusive = item.upperInclusive;
  }
  return result;
}
export function solveInequality(inequality: string, options: { angleUnit?: AngleUnit } = {}): InequalityResult {
  const matches = [...inequality.matchAll(/<=|>=|<|>/g)];
  if (matches.length !== 1) fail('Enter exactly one inequality using <, <=, >, or >=');
  const match = matches[0], operator = match[0] as InequalityOperator;
  const leftText = inequality.slice(0, match.index).trim(), rightText = inequality.slice(match.index! + operator.length).trim();
  if (!leftText || !rightText) fail('Both sides of the inequality are required');
  const difference = binary('-', parseExpressionAst(leftText), parseExpressionAst(rightText));
  if ([...identifiers(difference)].some((name) => !['x', 'pi', 'e', 'ans'].includes(name))) fail('The inequality solver supports x only');
  const poly = polynomial(foldConstants(difference, options.angleUnit ?? 'RAD', new Set())), values = poly && coefficients(poly, 'x');
  if (!values || values.length > 9) fail('Inequalities currently support polynomial expressions in x up to degree 8');
  const normalized = trim(values!), degree = normalized.length - 1;
  if (degree === 0) return relation(normalized[0], operator) ? { status: 'all', intervals: [{ lower: null, upper: null, lowerInclusive: false, upperInclusive: false }], roots: [], operator } : { status: 'none', intervals: [], roots: [], operator };
  const roots = realRoots(normalized), includeRoots = operator === '<=' || operator === '>=';
  const intervals: InequalityInterval[] = [];
  const addCell = (lower: number | null, upper: number | null, sample: number) => { if (relation(polyAt(normalized, sample), operator)) intervals.push({ lower, upper, lowerInclusive: lower === null ? false : includeRoots, upperInclusive: upper === null ? false : includeRoots }); };
  if (!roots.length) addCell(null, null, 0);
  else {
    const first = roots[0]; addCell(null, first, first - Math.max(1, Math.abs(first)));
    for (let index = 0; index < roots.length - 1; index++) addCell(roots[index], roots[index + 1], roots[index] + (roots[index + 1] - roots[index]) / 2);
    const last = roots[roots.length - 1]; addCell(last, null, last + Math.max(1, Math.abs(last)));
    if (includeRoots) for (const root of roots) {
      const covered = intervals.some((interval) => (interval.lower === null || interval.lower < root || (interval.lower === root && interval.lowerInclusive)) && (interval.upper === null || interval.upper > root || (interval.upper === root && interval.upperInclusive)));
      if (!covered) intervals.push({ lower: root, upper: root, lowerInclusive: true, upperInclusive: true });
    }
  }
  const merged = mergeIntervals(intervals);
  const status = !merged.length ? 'none' : merged.length === 1 && merged[0].lower === null && merged[0].upper === null ? 'all' : 'intervals';
  return { status, intervals: merged, roots, operator };
}

export function simplifyExpression(expression: string): string {
  const ast = simplifyNode(foldConstants(parseExpressionAst(expression), 'RAD', new Set(['pi', 'e', 'ans']))), poly = polynomial(ast);
  return poly ? polynomialText(poly) : render(ast);
}

function simplifyNode(node: AlgebraNode): AlgebraNode {
  if (node.kind === 'number' || node.kind === 'name') return node;
  if (node.kind === 'unary') {
    const arg = simplifyNode(node.arg!); if (node.op === '+') return arg;
    if (arg.kind === 'number') return numberNode(-arg.value!);
    if (arg.kind === 'unary' && arg.op === '-') return arg.arg!;
    return unary('-', arg);
  }
  if (node.kind === 'postfix') {
    const arg = simplifyNode(node.arg!);
    if (arg.kind === 'number') { try { return numberNode(evaluateExpression(`${render(arg)}${node.op}`).value); } catch { /* preserve invalid-domain expression */ } }
    return { kind: 'postfix', op: node.op, arg };
  }
  if (node.kind === 'call') {
    const args = node.args!.map(simplifyNode);
    if (args.every((arg) => arg.kind === 'number')) { try { return numberNode(evaluateExpression(`${node.name}(${args.map(render).join(',')})`).value); } catch { /* preserve invalid-domain call */ } }
    return { kind: 'call', name: node.name, args };
  }
  const left = simplifyNode(node.left!), right = simplifyNode(node.right!), op = node.op!;
  if (left.kind === 'number' && right.kind === 'number') { try { return numberNode(evaluateExpression(render(binary(op, left, right))).value); } catch { /* preserve undefined expressions */ } }
  if (op === '+') {
    if (left.kind === 'number' && left.value === 0) return right;
    if (right.kind === 'number' && right.value === 0) return left;
    if (left.kind === 'binary' && left.op === '^' && right.kind === 'binary' && right.op === '^' && left.right?.kind === 'number' && right.right?.kind === 'number' && left.right.value === 2 && right.right.value === 2 && left.left?.kind === 'call' && right.left?.kind === 'call' && left.left.args?.length === 1 && right.left.args?.length === 1 && key(left.left.args[0]) === key(right.left.args[0]) && [left.left.name, right.left.name].includes('sin') && [left.left.name, right.left.name].includes('cos')) return numberNode(1);
  }
  if (op === '-' && right.kind === 'number' && right.value === 0) return left;
  if (op === '-' && key(left) === key(right)) return numberNode(0);
  if (op === '*') {
    if ((left.kind === 'number' && left.value === 0) || (right.kind === 'number' && right.value === 0)) return numberNode(0);
    if (left.kind === 'number' && left.value === 1) return right;
    if (right.kind === 'number' && right.value === 1) return left;
  }
  if (op === '/' && left.kind === 'number' && left.value === 0 && !(right.kind === 'number' && right.value === 0)) return numberNode(0);
  if (op === '/' && right.kind === 'number' && right.value === 1) return left;
  if (op === '^') { if (right.kind === 'number' && right.value === 0) return numberNode(1); if (right.kind === 'number' && right.value === 1) return left; if (left.kind === 'number' && left.value === 1) return numberNode(1); }
  return binary(op, left, right);
}

function product(a: AlgebraNode, b: AlgebraNode): AlgebraNode { return binary('*', a, b); }
function quotient(a: AlgebraNode, b: AlgebraNode): AlgebraNode { return binary('/', a, b); }
function sum(a: AlgebraNode, b: AlgebraNode): AlgebraNode { return binary('+', a, b); }
function subtract(a: AlgebraNode, b: AlgebraNode): AlgebraNode { return binary('-', a, b); }
function power(a: AlgebraNode, b: AlgebraNode): AlgebraNode { return binary('^', a, b); }
function depends(node: AlgebraNode, variable: string): boolean { return identifiers(node).has(variable); }
function angleInScale(unit: AngleUnit): number { return unit === 'DEG' ? Math.PI / 180 : unit === 'GRAD' ? Math.PI / 200 : 1; }
function angleOutScale(unit: AngleUnit): number { return unit === 'DEG' ? 180 / Math.PI : unit === 'GRAD' ? 200 / Math.PI : 1; }
function differentiate(node: AlgebraNode, variable: string, unit: AngleUnit): AlgebraNode {
  if (node.kind === 'number') return numberNode(0);
  if (node.kind === 'name') return numberNode(node.name === variable ? 1 : 0);
  if (node.kind === 'unary') { const d = differentiate(node.arg!, variable, unit); return node.op === '-' ? unary('-', d) : d; }
  if (node.kind === 'postfix') { const d = differentiate(node.arg!, variable, unit); if (node.op === '%') return quotient(d, numberNode(100)); fail('Symbolic derivative of factorial is not supported'); }
  if (node.kind === 'binary') {
    const a = node.left!, b = node.right!, da = differentiate(a, variable, unit), db = differentiate(b, variable, unit);
    if (node.op === '+') return sum(da, db);
    if (node.op === '-') return subtract(da, db);
    if (node.op === '*') return sum(product(da, b), product(a, db));
    if (node.op === '/') return quotient(subtract(product(da, b), product(a, db)), power(b, numberNode(2)));
    if (node.op === '^') return depends(b, variable) ? product(power(a, b), sum(product(db, call('ln', a)), quotient(product(b, da), a))) : product(product(b, power(a, subtract(b, numberNode(1)))), da);
    return fail(`Symbolic derivative does not support ${node.op}`);
  }
  const name = node.name!, args = node.args!, u = args[0];
  if (!u) fail(`Function ${name} requires an argument for symbolic differentiation`);
  if (['min', 'max', 'gcd', 'lcm', 'mod', 'ncr', 'npr', 'floor', 'ceil', 'round', 'sign'].includes(name)) fail(`Symbolic derivative is not implemented for ${name}`);
  const du = differentiate(u, variable, unit), inputScale = angleInScale(unit), outputScale = angleOutScale(unit), chain = inputScale === 1 ? du : product(numberNode(inputScale), du);
  if (name === 'sin') return product(call('cos', u), chain);
  if (name === 'cos') return unary('-', product(call('sin', u), chain));
  if (name === 'tan') return product(power(call('sec', u), numberNode(2)), chain);
  if (name === 'sec') return product(product(call('sec', u), call('tan', u)), chain);
  if (name === 'csc') return unary('-', product(product(call('csc', u), call('cot', u)), chain));
  if (name === 'cot') return unary('-', product(power(call('csc', u), numberNode(2)), chain));
  if (name === 'asin') return product(numberNode(outputScale), quotient(du, call('sqrt', subtract(numberNode(1), power(u, numberNode(2))))));
  if (name === 'acos') return unary('-', product(numberNode(outputScale), quotient(du, call('sqrt', subtract(numberNode(1), power(u, numberNode(2)))))));
  if (name === 'atan') return product(numberNode(outputScale), quotient(du, sum(numberNode(1), power(u, numberNode(2)))));
  if (name === 'sinh') return product(call('cosh', u), du);
  if (name === 'cosh') return product(call('sinh', u), du);
  if (name === 'tanh') return quotient(du, power(call('cosh', u), numberNode(2)));
  if (name === 'asinh') return quotient(du, call('sqrt', sum(power(u, numberNode(2)), numberNode(1))));
  if (name === 'acosh') return quotient(du, product(call('sqrt', subtract(u, numberNode(1))), call('sqrt', sum(u, numberNode(1)))));
  if (name === 'atanh') return quotient(du, subtract(numberNode(1), power(u, numberNode(2))));
  if (name === 'sqrt') return quotient(du, product(numberNode(2), call('sqrt', u)));
  if (name === 'cbrt') return quotient(du, product(numberNode(3), power(call('cbrt', u), numberNode(2))));
  if (name === 'root') {
    if (args.length !== 2 || depends(args[1], variable)) fail('Symbolic derivative of root requires a constant degree');
    const degreeValue = constantValue(args[1], unit);
    if (degreeValue === null || degreeValue === 0 || !Number.isInteger(degreeValue)) fail('Symbolic derivative of root requires a non-zero integer degree');
    return quotient(du, product(numberNode(degreeValue!), power(call('root', u, args[1]), numberNode(degreeValue! - 1))));
  }
  if (name === 'abs') return product(call('sign', u), du);
  if (name === 'ln') return quotient(du, u);
  if (name === 'exp') return product(call('exp', u), du);
  if (name === 'log' || name === 'log2' || name === 'log10') {
    if (args.length > 2) fail(`Symbolic derivative of ${name} accepts one argument and an optional base`);
    if (args.length === 2 && depends(args[1], variable)) {
      const numerator = call('ln', u), denominator = call('ln', args[1]);
      return quotient(subtract(product(differentiate(numerator, variable, unit), denominator), product(numerator, differentiate(denominator, variable, unit))), power(denominator, numberNode(2)));
    }
    const base = name === 'log2' ? numberNode(2) : name === 'log10' ? numberNode(10) : args[1] ?? numberNode(10);
    return quotient(du, product(u, call('ln', base)));
  }
  return fail(`Symbolic derivative is not implemented for ${name}`);
}
export function symbolicDerivative(expression: string, variable = 'x', options: { angleUnit?: AngleUnit } = {}): string {
  if (!/^[A-Za-z_][A-Za-z0-9_]{0,15}$/.test(variable)) fail('Enter a valid differentiation variable');
  return simplifyExpression(render(differentiate(parseExpressionAst(expression), variable, options.angleUnit ?? 'RAD')));
}
