export type AngleUnit = 'DEG' | 'RAD' | 'GRAD';

export type CustomFunctionDefinition = { parameters: string[]; expression: string };
type Options = { angleUnit?: AngleUnit; variables?: Record<string, number>; ans?: number; customFunctions?: Record<string, CustomFunctionDefinition> };
type CompiledCustomFunction = { parameters: string[]; ast: ExpressionNode };
type EvaluationOptions = { angleUnit: AngleUnit; variables: Record<string, number>; ans: number; customFunctions: Record<string, CompiledCustomFunction> };
type Token = { kind: 'number' | 'name' | 'op' | 'paren' | 'comma' | 'eof'; text: string; value?: number };
export type ExpressionNode = { kind: 'number' | 'name' | 'unary' | 'binary' | 'postfix' | 'call'; value?: number; name?: string; op?: string; left?: ExpressionNode; right?: ExpressionNode; arg?: ExpressionNode; args?: ExpressionNode[] };
type Node = ExpressionNode;

const FUNCTIONS = new Set(['sin', 'cos', 'tan', 'sec', 'csc', 'cot', 'asin', 'acos', 'atan', 'sinh', 'cosh', 'tanh', 'asinh', 'acosh', 'atanh', 'sqrt', 'cbrt', 'root', 'abs', 'sign', 'ln', 'log', 'log2', 'log10', 'exp', 'floor', 'ceil', 'round', 'min', 'max', 'gcd', 'lcm', 'mod', 'ncr', 'npr']);
const CONSTANTS = new Set(['pi', 'e', 'ans']);
const MAX_STEPS = 20;

function fail(message: string): never { throw new Error(message); }
function finite(value: number, context = 'Result'): number { if (!Number.isFinite(value)) fail(`${context} is not finite`); return value; }
function normalize(input: string): string {
  return input.replace(/[×✕·]/g, '*').replace(/[÷∕]/g, '/').replace(/[−–—]/g, '-').replace(/[πΠ]/g, 'pi').replace(/√/g, 'sqrt');
}
function tokenize(input: string): Token[] {
  const s = normalize(input);
  if (s.length > 500) fail('Expression exceeds 500 characters');
  const out: Token[] = []; let i = 0;
  while (i < s.length) {
    const c = s[i];
    if (/\s/.test(c)) { i++; continue; }
    if (/[0-9.]/.test(c)) {
      const rest = s.slice(i); const match = rest.match(/^(?:(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?)/);
      if (!match) fail('Invalid number');
      const value = Number(match[0]); if (!Number.isFinite(value)) fail('Invalid number');
      out.push({ kind: 'number', text: match[0], value }); i += match[0].length; continue;
    }
    if (/[A-Za-z_]/.test(c)) {
      const match = s.slice(i).match(/^[A-Za-z_][A-Za-z0-9_]*/)!; out.push({ kind: 'name', text: match[0].toLowerCase() }); i += match[0].length; continue;
    }
    if ('+-*/^!%'.includes(c)) out.push({ kind: 'op', text: c });
    else if (c === '(' || c === ')') out.push({ kind: 'paren', text: c });
    else if (c === ',') out.push({ kind: 'comma', text: c });
    else fail(`Unexpected character '${c}'`);
    i++;
  }
  if (out.length > 300) fail('Expression has more than 300 tokens');
  out.push({ kind: 'eof', text: '' }); return out;
}

class Parser {
  private i = 0; private depth = 0;
  constructor(private readonly tokens: Token[], private readonly customFunctionNames: ReadonlySet<string> = new Set()) {}
  private peek() { return this.tokens[this.i]; }
  private take(text?: string) { const t = this.peek(); if (text && t.text !== text) fail(`Expected '${text}'`); this.i++; return t; }
  parse(): Node { const n = this.add(); if (this.peek().kind !== 'eof') fail(`Unexpected '${this.peek().text}'`); return n; }
  private add(): Node { let n = this.mul(); while (this.peek().text === '+' || this.peek().text === '-') { const op = this.take().text; n = { kind: 'binary', op, left: n, right: this.mul() }; } return n; }
  private startsPrimary(t: Token) { return t.kind === 'number' || t.kind === 'name' || t.text === '('; }
  private mul(): Node {
    let n = this.unary();
    while (true) {
      if (this.peek().text === '*' || this.peek().text === '/') { const op = this.take().text; n = { kind: 'binary', op, left: n, right: this.unary() }; }
      else if (this.startsPrimary(this.peek())) n = { kind: 'binary', op: '*', left: n, right: this.unary() };
      else break;
    }
    return n;
  }
  private unary(): Node {
    if (this.peek().text === '+' || this.peek().text === '-') { const op = this.take().text; return { kind: 'unary', op, arg: this.unary() }; }
    return this.power();
  }
  private power(): Node { let n = this.postfix(); if (this.peek().text === '^') { this.take(); n = { kind: 'binary', op: '^', left: n, right: this.unary() }; } return n; }
  private postfix(): Node {
    let n = this.atom();
    while (this.peek().text === '!' || this.peek().text === '%') { n = { kind: 'postfix', op: this.take().text, arg: n }; }
    return n;
  }
  private atom(): Node {
    const t = this.peek();
    if (t.kind === 'number') { this.take(); return { kind: 'number', value: t.value }; }
    if (t.kind === 'name') {
      this.take();
      if (FUNCTIONS.has(t.text) || this.customFunctionNames.has(t.text)) {
        if (this.peek().text !== '(') fail(`Function ${t.text} requires parentheses`);
        this.take('('); this.depth++; if (this.depth > 50) fail('Parenthesis nesting exceeds 50');
        const args: Node[] = []; if (this.peek().text !== ')') { args.push(this.add()); while (this.peek().text === ',') { this.take(); args.push(this.add()); } }
        this.take(')'); this.depth--; return { kind: 'call', name: t.text, args };
      }
      if (CONSTANTS.has(t.text) || t.text === 'x' || t.text === 'y' || t.text.length > 0) return { kind: 'name', name: t.text };
    }
    if (t.text === '(') { this.take(); this.depth++; if (this.depth > 50) fail('Parenthesis nesting exceeds 50'); const n = this.add(); this.take(')'); this.depth--; return n; }
    fail(`Expected a value, got '${t.text || 'end of expression'}'`);
  }
}

export function parseExpressionAst(expression: string): ExpressionNode {
  if (!expression.trim()) fail('Expression is empty');
  return new Parser(tokenize(expression)).parse();
}

export function parseCustomFunctionDefinitions(input: string): Record<string, CustomFunctionDefinition> {
  if (input.length > 10_000) fail('Custom function definitions exceed 10000 characters');
  const definitions: Record<string, CustomFunctionDefinition> = {};
  const names = new Set<string>();
  const lines = input.split(/[;\n]+/).map((line) => line.trim()).filter(Boolean);
  if (lines.length > 16) fail('At most 16 custom functions are supported');
  for (const line of lines) {
    const match = line.match(/^([A-Za-z_][A-Za-z0-9_]*)\s*\(([^()]*)\)\s*=\s*(.+)$/);
    if (!match) fail('Use definitions such as f(x)=x^2+1, separated by semicolons or new lines');
    const name = match[1].toLowerCase();
    if (['__proto__', 'constructor', 'prototype'].includes(name)) fail(`Custom function name '${name}' is reserved`);
    if (names.has(name)) fail(`Duplicate custom function '${name}'`);
    names.add(name);
    const rawParameters = match[2].trim();
    const parameters = rawParameters ? rawParameters.split(',').map((part) => part.trim()) : [];
    if (parameters.length < 1 || parameters.length > 8) fail(`Function ${name} requires 1–8 parameters`);
    if (parameters.some((parameter) => !/^[A-Za-z_][A-Za-z0-9_]*$/.test(parameter) || ['__proto__', 'constructor', 'prototype'].includes(parameter))) fail(`Function ${name} has an invalid parameter`);
    if (new Set(parameters.map((parameter) => parameter.toLowerCase())).size !== parameters.length) fail(`Function ${name} has duplicate parameters`);
    Object.defineProperty(definitions, name, { value: { parameters, expression: match[3].trim() }, enumerable: true, configurable: true, writable: true });
  }
  if (!lines.length) fail('Enter at least one custom function definition');
  return definitions;
}

function compileCustomFunctions(input: Record<string, CustomFunctionDefinition> | undefined): Record<string, CompiledCustomFunction> {
  const entries = Object.entries(input ?? {});
  if (entries.length > 16) fail('At most 16 custom functions are supported');
  const raw: Array<{ name: string; parameters: string[]; expression: string }> = [];
  const names = new Set<string>();
  for (const [rawName, definition] of entries) {
    const name = rawName.toLowerCase();
    if (!/^[a-z_][a-z0-9_]*$/.test(name) || ['__proto__', 'constructor', 'prototype'].includes(name) || FUNCTIONS.has(name) || CONSTANTS.has(name) || name === 'x' || name === 'y') fail(`Custom function name '${rawName}' is invalid or reserved`);
    if (names.has(name)) fail(`Duplicate custom function '${name}'`);
    names.add(name);
    if (!definition || !Array.isArray(definition.parameters) || definition.parameters.length < 1 || definition.parameters.length > 8) fail(`Function ${name} requires 1–8 parameters`);
    const parameters = definition.parameters.map((parameter) => parameter.trim().toLowerCase());
    if (parameters.some((parameter) => !/^[a-z_][a-z0-9_]*$/.test(parameter) || ['__proto__', 'constructor', 'prototype'].includes(parameter) || FUNCTIONS.has(parameter) || CONSTANTS.has(parameter) || names.has(parameter))) fail(`Function ${name} has an invalid or reserved parameter`);
    if (new Set(parameters).size !== parameters.length) fail(`Function ${name} has duplicate parameters`);
    if (typeof definition.expression !== 'string' || !definition.expression.trim()) fail(`Function ${name} requires an expression`);
    raw.push({ name, parameters, expression: definition.expression });
  }
  const customNames = new Set(raw.map(({ name }) => name));
  for (const { name, parameters } of raw) if (parameters.some((parameter) => customNames.has(parameter))) fail(`Function ${name} parameters cannot shadow custom function names`);
  const compiled: Record<string, CompiledCustomFunction> = {};
  for (const { name, parameters, expression } of raw) compiled[name] = { parameters, ast: new Parser(tokenize(expression), customNames).parse() };
  return compiled;
}

function angleIn(v: number, unit: AngleUnit) { return unit === 'DEG' ? v * Math.PI / 180 : unit === 'GRAD' ? v * Math.PI / 200 : v; }
function angleOut(v: number, unit: AngleUnit) { return unit === 'DEG' ? v * 180 / Math.PI : unit === 'GRAD' ? v * 200 / Math.PI : v; }
function format(v: number) { return Number.isInteger(v) ? String(v) : Number(v.toPrecision(12)).toString(); }
export function formatFractionValue(value: number, maxDenominator = 1000): string {
  if (!Number.isFinite(value) || Number.isInteger(value) || Math.abs(value) > 1e9) return format(value);
  let bestN = Math.round(value), bestD = 1, bestError = Math.abs(value - bestN);
  for (let d = 2; d <= maxDenominator; d++) { const n = Math.round(value * d), error = Math.abs(value - n / d); if (error < bestError) { bestN = n; bestD = d; bestError = error; } }
  if (bestError >= 1e-8 || bestN === 0) return format(value);
  let a = Math.abs(bestN), b = bestD;
  while (b) [a, b] = [b, a % b];
  const numerator = Math.abs(bestN) / a, denominator = bestD / a, whole = Math.floor(numerator / denominator), remainder = numerator % denominator, sign = bestN < 0 ? '-' : '';
  if (!remainder) return `${sign}${whole}`;
  return whole ? `${sign}${whole} ${remainder}/${denominator}` : `${sign}${remainder}/${denominator}`;
}
function factorial(v: number): number { if (!Number.isInteger(v) || v < 0 || v > 170) fail('Factorial requires an integer from 0 to 170'); let r = 1; for (let i = 2; i <= v; i++) r *= i; return r; }
function integerArg(value: number, name: string, maximum = 1e9) { if (!Number.isSafeInteger(value) || Math.abs(value) > maximum) fail(`${name} requires a safe integer within the supported range`); return value; }
function gcdInteger(a: number, b: number): number { let x = Math.abs(integerArg(a, 'gcd')), y = Math.abs(integerArg(b, 'gcd')); while (y !== 0) [x, y] = [y, x % y]; return x; }
function combination(n: number, r: number, permutation = false): number { integerArg(n, permutation ? 'npr' : 'ncr', 170); integerArg(r, permutation ? 'npr' : 'ncr', 170); if (n < 0 || r < 0 || r > n) fail(`${permutation ? 'npr' : 'ncr'} requires 0 ≤ r ≤ n`); if (!permutation) r = Math.min(r, n - r); let result = 1; for (let i = 0; i < r; i++) result = finite(result * (n - i) / (permutation ? 1 : i + 1), 'Combinatorics result'); return result; }

function evaluateAst(node: Node, opts: EvaluationOptions, steps: string[], customDepth = 0): number {
  const addStep = (text: string) => { if (steps.length < MAX_STEPS) steps.push(text); };
  if (node.kind === 'number') return node.value!;
  if (node.kind === 'name') {
    const name = node.name!; if (name === 'pi') return Math.PI; if (name === 'e') return Math.E; if (name === 'ans') return opts.ans;
    if (name === 'x' || name === 'y') { const v = opts.variables[name]; if (v !== undefined) return finite(v, name); }
    if (Object.prototype.hasOwnProperty.call(opts.variables, name)) return finite(opts.variables[name], name);
    fail(`Unknown identifier '${name}'`);
  }
  if (node.kind === 'unary') { const v = evaluateAst(node.arg!, opts, steps); const r = node.op === '-' ? -v : v; addStep(`${node.op}${format(v)} = ${format(r)}`); return finite(r); }
  if (node.kind === 'postfix') { const v = evaluateAst(node.arg!, opts, steps); const r = node.op === '!' ? factorial(v) : v / 100; addStep(`${format(v)}${node.op} = ${format(r)}`); return finite(r); }
  if (node.kind === 'binary') { const a = evaluateAst(node.left!, opts, steps, customDepth), b = evaluateAst(node.right!, opts, steps, customDepth); let r: number; if (node.op === '+') r = a + b; else if (node.op === '-') r = a - b; else if (node.op === '*') r = a * b; else if (node.op === '/') { if (b === 0) fail('Division by zero'); r = a / b; } else r = Math.pow(a, b); addStep(`${format(a)} ${node.op} ${format(b)} = ${format(r)}`); return finite(r); }
  const name = node.name!;
  const custom = opts.customFunctions[name];
  if (custom) {
    const args = node.args!.map((argument) => evaluateAst(argument, opts, steps, customDepth));
    if (args.length !== custom.parameters.length) fail(`Function ${name} requires exactly ${custom.parameters.length} argument${custom.parameters.length === 1 ? '' : 's'}`);
    if (customDepth >= 16) fail('Custom function recursion exceeds 16 calls');
    const variables = { ...opts.variables };
    custom.parameters.forEach((parameter, index) => { variables[parameter] = args[index]; });
    const value = finite(evaluateAst(custom.ast, { ...opts, variables }, steps, customDepth + 1), `${name} result`);
    addStep(`${name}(${args.map(format).join(', ')}) = ${format(value)}`);
    return value;
  }
  const args = node.args!.map((a) => evaluateAst(a, opts, steps, customDepth)); let r: number;
  if (name === 'min' || name === 'max') { if (args.length < 1) fail(`Function ${name} requires at least one argument`); }
  else if (name === 'log') { if (args.length < 1 || args.length > 2) fail('Function log requires one or two arguments'); }
  else if (['root', 'gcd', 'lcm', 'mod', 'ncr', 'npr'].includes(name)) { if (args.length !== 2) fail(`Function ${name} requires exactly two arguments`); }
  else if (args.length !== 1) fail(`Function ${name} requires exactly one argument`);
  if (['sin', 'cos', 'tan', 'sec', 'csc', 'cot'].includes(name)) { const x = angleIn(args[0], opts.angleUnit), sin = Math.sin(x), cos = Math.cos(x); if ((name === 'tan' || name === 'sec') && Math.abs(cos) < 1e-15) fail(`${name} is undefined at this angle`); if ((name === 'csc' || name === 'cot') && Math.abs(sin) < 1e-15) fail(`${name} is undefined at this angle`); r = name === 'sin' ? sin : name === 'cos' ? cos : name === 'tan' ? sin / cos : name === 'sec' ? 1 / cos : name === 'csc' ? 1 / sin : cos / sin; }
  else if (name === 'asin' || name === 'acos' || name === 'atan') { const inverse = name === 'asin' ? Math.asin(args[0]) : name === 'acos' ? Math.acos(args[0]) : Math.atan(args[0]); r = angleOut(inverse, opts.angleUnit); }
  else if (name === 'sinh') r = Math.sinh(args[0]); else if (name === 'cosh') r = Math.cosh(args[0]); else if (name === 'tanh') r = Math.tanh(args[0]); else if (name === 'asinh') r = Math.asinh(args[0]); else if (name === 'acosh') r = Math.acosh(args[0]); else if (name === 'atanh') r = Math.atanh(args[0]);
  else if (name === 'sqrt') { if (args[0] < 0) fail('Square root of a negative number'); r = Math.sqrt(args[0]); }
  else if (name === 'cbrt') r = Math.cbrt(args[0]); else if (name === 'root') { const degree = integerArg(args[1], 'root', 1e6); if (degree === 0) fail('Root degree cannot be zero'); if (args[0] < 0 && Math.abs(degree % 2) !== 1) fail('Even root of a negative number is not real'); const root = Math.pow(Math.abs(args[0]), 1 / degree); r = args[0] < 0 ? -root : root; }
  else if (name === 'abs') r = Math.abs(args[0]); else if (name === 'sign') r = Math.sign(args[0]); else if (name === 'ln') { if (args[0] <= 0) fail('Logarithm requires a positive value'); r = Math.log(args[0]); } else if (name === 'log' || name === 'log2' || name === 'log10') { const value = args[0], base = name === 'log2' ? 2 : name === 'log10' ? 10 : (args[1] ?? 10); if (value <= 0 || base <= 0 || base === 1) fail('Logarithm requires a positive value and a base greater than 0 other than 1'); r = Math.log(value) / Math.log(base); } else if (name === 'exp') r = Math.exp(args[0]); else if (name === 'floor') r = Math.floor(args[0]); else if (name === 'ceil') r = Math.ceil(args[0]); else if (name === 'round') r = Math.round(args[0]); else if (name === 'gcd') r = gcdInteger(args[0], args[1]); else if (name === 'lcm') { const a = integerArg(args[0], 'lcm'), b = integerArg(args[1], 'lcm'); r = a === 0 || b === 0 ? 0 : Math.abs((a / gcdInteger(a, b)) * b); } else if (name === 'mod') { if (args[1] === 0) fail('mod divisor cannot be zero'); r = args[0] % args[1]; } else if (name === 'ncr') r = combination(args[0], args[1]); else if (name === 'npr') r = combination(args[0], args[1], true); else if (name === 'min') r = Math.min(...args); else r = Math.max(...args);
  r = finite(r, `${name} result`); addStep(`${name}(${args.map(format).join(', ')}) = ${format(r)}`); return r;
}

function parsedValue(expression: string, variables: Record<string, number>, ans: number, angleUnit: AngleUnit, steps: string[]) { return evaluateAst(new Parser(tokenize(expression)).parse(), { variables, ans, angleUnit, customFunctions: {} }, steps); }

export function evaluateExpression(expression: string, options: Options = {}): { value: number; steps: string[] } {
  if (!expression.trim()) fail('Expression is empty');
  const steps: string[] = [];
  const variables = options.variables ?? {};
  for (const [k, v] of Object.entries(variables)) if (!/^[A-Za-z_][A-Za-z0-9_]*$/.test(k) || !Number.isFinite(v)) fail('Invalid variable');
  const customFunctions = compileCustomFunctions(options.customFunctions);
  const angleUnit = options.angleUnit ?? 'RAD';
  const value = finite(evaluateAst(new Parser(tokenize(expression), new Set(Object.keys(customFunctions))).parse(), { variables, ans: options.ans ?? 0, angleUnit, customFunctions }, steps));
  return { value, steps };
}

function splitEquation(equation: string): [string, string] { const parts = equation.split('='); if (parts.length > 2) fail('Equation must contain at most one equals sign'); return parts.length === 2 ? [parts[0], parts[1]] : [equation, '0']; }
function f(expr: string, x: number, angleUnit: AngleUnit, customFunctions?: Record<string, CustomFunctionDefinition>) { return evaluateExpression(expr, { angleUnit, variables: { x }, customFunctions }).value; }

export function solveEquation(equation: string, options: { angleUnit?: AngleUnit; customFunctions?: Record<string, CustomFunctionDefinition> } = {}): { roots: number[]; method: 'linear' | 'quadratic' | 'numeric'; steps: string[] } {
  const [left, right] = splitEquation(equation); if (!left.trim() || !right.trim()) fail('Both sides of equation are required');
  const unit = options.angleUnit ?? 'RAD'; const expr = `(${left})-(${right})`; const steps: string[] = []; const customFunctions = options.customFunctions;
  const roots: number[] = [];
  try {
    const y0 = f(expr, 0, unit, customFunctions), y1 = f(expr, 1, unit, customFunctions), y2 = f(expr, 2, unit, customFunctions);
    const a = (y2 - 2 * y1 + y0) / 2, b = y1 - y0 - a, c = y0;
    const isPolynomial2 = [ -2, -1, 3, 4 ].every((x) => {
      const actual = f(expr, x, unit, customFunctions); const predicted = a * x * x + b * x + c;
      return Number.isFinite(predicted) && Math.abs(actual - predicted) <= 1e-8 * Math.max(1, Math.abs(actual), Math.abs(predicted));
    });
    if (isPolynomial2 && [a, b, c].every(Number.isFinite)) {
      if (Math.abs(a) < 1e-12 * Math.max(1, Math.abs(b), Math.abs(c))) {
        steps.push(`f(x) = ${format(b)}x + ${format(c)}`);
        if (Math.abs(b) > 1e-12 * Math.max(1, Math.abs(c))) roots.push(-c / b);
        steps.push('Solved the linear equation');
        return { roots: roots.filter(Number.isFinite), method: 'linear', steps };
      }
      steps.push(`f(x) = ${format(a)}x² + ${format(b)}x + ${format(c)}`);
      const discriminant = b * b - 4 * a * c;
      const tolerance = 1e-12 * Math.max(1, b * b, Math.abs(4 * a * c));
      steps.push(`Discriminant = ${format(discriminant)}`);
      if (discriminant >= -tolerance) {
        const rootDiscriminant = Math.sqrt(Math.max(0, discriminant));
        if (rootDiscriminant <= Math.sqrt(tolerance)) roots.push(-b / (2 * a));
        else {
          const q = -0.5 * (b + (b >= 0 ? rootDiscriminant : -rootDiscriminant));
          if (q === 0) roots.push(-b / (2 * a));
          else roots.push(q / a, c / q);
        }
      }
      steps.push('Applied the quadratic formula');
      return { roots: roots.filter(Number.isFinite).sort((u, v) => u - v), method: 'quadratic', steps };
    }
  } catch { /* fall through to sampled numeric solving */ }

  const safeF = (x: number): number | null => { try { return f(expr, x, unit, customFunctions); } catch { return null; } };
  const N = 4000, lo = -100, hi = 100, dx = (hi - lo) / N;
  let previousX: number | null = null, previousY: number | null = null;
  for (let i = 0; i <= N && roots.length < 20; i++) {
    const x = lo + i * dx; const y = safeF(x);
    if (y === null) { previousX = previousY = null; continue; }
    if (y === 0) roots.push(x);
    if (previousX !== null && previousY !== null && ((previousY < 0 && y > 0) || (previousY > 0 && y < 0))) {
      let a = previousX, b = x, fa = previousY; let valid = true;
      for (let j = 0; j < 60; j++) {
        const middle = a + (b - a) / 2; const fm = safeF(middle);
        if (fm === null) { valid = false; break; }
        if (fm === 0) { a = b = middle; break; }
        if ((fa < 0 && fm > 0) || (fa > 0 && fm < 0)) b = middle;
        else { a = middle; fa = fm; }
      }
      if (valid) roots.push(a + (b - a) / 2);
    }
    previousX = x; previousY = y;
  }
  const deduped = roots.filter(Number.isFinite).sort((a, b) => a - b).filter((value, i, all) => i === 0 || Math.abs(value - all[i - 1]) > 1e-6);
  steps.push('Scanned [-100, 100] and refined valid sign changes by bisection');
  return { roots: deduped, method: 'numeric', steps };
}

export function generateTable(expression: string, start: number, end: number, step: number, options: { angleUnit?: AngleUnit; customFunctions?: Record<string, CustomFunctionDefinition> } = {}): Array<{ x: number; y: number }> {
  if (![start, end, step].every(Number.isFinite)) fail('Table bounds must be finite'); if (step <= 0) fail('Table step must be positive'); if (end < start) fail('Table end must be at least start'); const count = Math.floor((end - start) / step + 1e-10) + 1; if (count > 100) fail('Table has more than 100 rows');
  const rows: Array<{ x: number; y: number }> = []; for (let i = 0; i < count; i++) { const x = start + i * step; rows.push({ x, y: evaluateExpression(expression, { angleUnit: options.angleUnit, variables: { x }, customFunctions: options.customFunctions }).value }); } return rows;
}

export function calculateStatistics(input: string): { count: number; mean: number; median: number; min: number; max: number; range: number; populationVariance: number; populationStdDev: number; sampleStdDev: number } {
  const parts = input.trim() ? input.trim().split(/[\s,]+/) : [];
  if (!parts.length) fail('Statistics input is empty');
  if (parts.length > 10000) fail('Statistics input has more than 10000 values');
  const values = parts.map(Number);
  if (values.some((value) => !Number.isFinite(value))) fail('Statistics input contains a non-finite number');
  values.sort((a, b) => a - b);
  const count = values.length;
  const mean = values.reduce((sum, value) => sum + value / count, 0);
  const median = count % 2 ? values[(count - 1) / 2] : values[count / 2 - 1] / 2 + values[count / 2] / 2;
  const min = values[0], max = values[count - 1], range = max - min;
  let runningMean = 0, sumSquaredDeviations = 0;
  for (let i = 0; i < count; i++) {
    const delta = values[i] - runningMean;
    runningMean += delta / (i + 1);
    sumSquaredDeviations += delta * (values[i] - runningMean);
  }
  const populationVariance = sumSquaredDeviations / count;
  if (![mean, median, range, populationVariance].every(Number.isFinite)) fail('Statistics result exceeds the supported numeric range');
  return { count, mean, median, min, max, range, populationVariance, populationStdDev: Math.sqrt(populationVariance), sampleStdDev: count > 1 ? Math.sqrt(populationVariance * count / (count - 1)) : NaN };
}

/** Small, validated linear-algebra/complex-number primitives for the calculator UI. */
export type Complex = { re: number; im: number };
export type Matrix = number[][];
export type Vector = number[];

function finiteArray(values: number[], label: string): number[] {
  if (!values.length || values.length > 12 || values.some((value) => !Number.isFinite(value))) fail(`${label} must contain 1–12 finite numbers`);
  return values.slice();
}
function rectangular(matrix: Matrix, label = 'Matrix'): Matrix {
  if (!matrix.length || matrix.length > 8 || matrix.some((row) => row.length === 0 || row.length > 8)) fail(`${label} must be a non-empty matrix with at most 8 columns`);
  const width = matrix[0].length;
  if (matrix.some((row) => row.length !== width || row.some((value) => !Number.isFinite(value)))) fail(`${label} must be rectangular and contain only finite numbers`);
  return matrix.map((row) => row.slice());
}
function parseRows(input: string, label: string): Matrix {
  const text = input.trim();
  if (!text) fail(`${label} is empty`);
  const rows = text.split(/\s*;\s*|\n+/).map((row) => row.trim()).filter(Boolean);
  const matrix = rows.map((row) => row.split(/\s*,\s*|\s+/).filter(Boolean).map(Number));
  if (matrix.some((row) => row.some((value) => Number.isNaN(value)))) fail(`${label} contains an invalid number`);
  return rectangular(matrix, label);
}
export function parseMatrix(input: string): Matrix { return parseRows(input, 'Matrix'); }
export function parseVector(input: string): Vector {
  const values = input.trim().split(/\s*,\s*|\s+/).filter(Boolean).map(Number);
  if (values.some((value) => Number.isNaN(value))) fail('Vector contains an invalid number');
  return finiteArray(values, 'Vector');
}
export function parseComplex(input: string): Complex {
  const text = input.trim().replace(/\s+/g, '').toLowerCase().replace(/j/g, 'i');
  if (!text) fail('Complex number is empty');
  const number = '(?:\\d+(?:\\.\\d*)?|\\.\\d+)(?:e[+-]?\\d+)?';
  const match = text.match(new RegExp(`^([+-]?${number})([+-](?:${number})?)i$`, 'i'));
  if (match) return complex(Number(match[1]), match[2] === '+' ? 1 : match[2] === '-' ? -1 : Number(match[2]));
  const imaginary = text.match(new RegExp(`^([+-]?)(?:(${number}))?i$`, 'i'));
  if (imaginary) return complex(0, (imaginary[1] === '-' ? -1 : 1) * (imaginary[2] ? Number(imaginary[2]) : 1));
  const real = Number(text);
  if (Number.isFinite(real)) return complex(real, 0);
  fail('Use a complex number such as 3+4i or -2i');
}
function complex(re: number, im: number): Complex { if (!Number.isFinite(re) || !Number.isFinite(im)) fail('Complex result is not finite'); return { re, im }; }
export function complexAdd(a: Complex, b: Complex): Complex { return complex(a.re + b.re, a.im + b.im); }
export function complexSubtract(a: Complex, b: Complex): Complex { return complex(a.re - b.re, a.im - b.im); }
export function complexMultiply(a: Complex, b: Complex): Complex { return complex(a.re * b.re - a.im * b.im, a.re * b.im + a.im * b.re); }
export function complexDivide(a: Complex, b: Complex): Complex { const d = b.re * b.re + b.im * b.im; if (d === 0) fail('Cannot divide by zero complex number'); return complex((a.re * b.re + a.im * b.im) / d, (a.im * b.re - a.re * b.im) / d); }
export function complexMagnitude(a: Complex): number { return finite(Math.hypot(a.re, a.im), 'Complex magnitude'); }
export function formatComplex(a: Complex): string { const re = a.re; const im = a.im; const f = (n: number) => Number(n.toPrecision(10)).toString(); if (im === 0) return f(re); if (re === 0) return `${f(im)}i`; return `${f(re)} ${im < 0 ? '-' : '+'} ${f(Math.abs(im))}i`; }
function sameShape(a: Matrix, b: Matrix) { if (a.length !== b.length || a[0].length !== b[0].length) fail('Matrices must have the same dimensions'); }
export function matrixAdd(a: Matrix, b: Matrix): Matrix { const x = rectangular(a), y = rectangular(b); sameShape(x, y); return x.map((row, i) => row.map((value, j) => finite(value + y[i][j], 'Matrix result'))); }
export function matrixMultiply(a: Matrix, b: Matrix): Matrix { const x = rectangular(a), y = rectangular(b); if (x[0].length !== y.length) fail('Matrix dimensions do not allow multiplication'); return x.map((row) => y[0].map((_, j) => finite(row.reduce((sum, value, k) => sum + value * y[k][j], 0), 'Matrix result'))); }
export function matrixTranspose(a: Matrix): Matrix { const x = rectangular(a); return x[0].map((_, j) => x.map((row) => row[j])); }
export function matrixDeterminant(a: Matrix): number { const x = rectangular(a); if (x.length !== x[0].length) fail('Determinant requires a square matrix'); const n = x.length, m = x.map((row) => row.slice()); let det = 1; for (let col = 0; col < n; col++) { let pivot = col; for (let row = col + 1; row < n; row++) if (Math.abs(m[row][col]) > Math.abs(m[pivot][col])) pivot = row; if (m[pivot][col] === 0) return 0; if (pivot !== col) { [m[pivot], m[col]] = [m[col], m[pivot]]; det = -det; } const p = m[col][col]; det *= p; for (let row = col + 1; row < n; row++) { const factor = m[row][col] / p; for (let k = col + 1; k < n; k++) m[row][k] -= factor * m[col][k]; } } return finite(det, 'Determinant'); }
export function matrixInverse(a: Matrix): Matrix { const x = rectangular(a); if (x.length !== x[0].length) fail('Inverse requires a square matrix'); const n = x.length, m = x.map((row, i) => [...row, ...row.map((_, j) => i === j ? 1 : 0)]); for (let col = 0; col < n; col++) { let pivot = col; for (let row = col + 1; row < n; row++) if (Math.abs(m[row][col]) > Math.abs(m[pivot][col])) pivot = row; if (m[pivot][col] === 0) fail('Matrix is singular and has no inverse'); [m[pivot], m[col]] = [m[col], m[pivot]]; const p = m[col][col]; m[col] = m[col].map((value) => value / p); for (let row = 0; row < n; row++) if (row !== col) { const factor = m[row][col]; m[row] = m[row].map((value, j) => value - factor * m[col][j]); } } return m.map((row) => row.slice(n).map((value) => finite(value, 'Inverse result'))); }
export function vectorAdd(a: Vector, b: Vector): Vector { const x = finiteArray(a, 'Vector'), y = finiteArray(b, 'Vector'); if (x.length !== y.length) fail('Vectors must have the same dimension'); return x.map((v, i) => finite(v + y[i], 'Vector result')); }
export function vectorSubtract(a: Vector, b: Vector): Vector { const x = finiteArray(a, 'Vector'), y = finiteArray(b, 'Vector'); if (x.length !== y.length) fail('Vectors must have the same dimension'); return x.map((v, i) => finite(v - y[i], 'Vector result')); }
export function vectorDot(a: Vector, b: Vector): number { const x = finiteArray(a, 'Vector'), y = finiteArray(b, 'Vector'); if (x.length !== y.length) fail('Vectors must have the same dimension'); return finite(x.reduce((sum, v, i) => sum + v * y[i], 0), 'Dot product'); }
export function vectorCross(a: Vector, b: Vector): Vector { const x = finiteArray(a, 'Vector'), y = finiteArray(b, 'Vector'); if (x.length !== 3 || y.length !== 3) fail('Cross product requires two 3D vectors'); return [x[1] * y[2] - x[2] * y[1], x[2] * y[0] - x[0] * y[2], x[0] * y[1] - x[1] * y[0]].map((value) => finite(value, 'Cross product')); }
export function vectorNorm(a: Vector): number { return finite(Math.hypot(...finiteArray(a, 'Vector')), 'Vector norm'); }
export function vectorNormalize(a: Vector): Vector { const x = finiteArray(a, 'Vector'), n = vectorNorm(x); if (n === 0) fail('Cannot normalize the zero vector'); return x.map((v) => v / n); }

function evaluateAt(expression: string, x: number, angleUnit: AngleUnit, customFunctions?: Record<string, CustomFunctionDefinition>) { return evaluateExpression(expression, { angleUnit, variables: { x }, customFunctions }).value; }

/** Five-point finite difference. This is numeric, not symbolic differentiation. */
export function numericalDerivative(expression: string, point: number, options: { angleUnit?: AngleUnit; order?: 1 | 2; customFunctions?: Record<string, CustomFunctionDefinition> } = {}): number {
  if (!expression.trim() || !Number.isFinite(point)) fail('Derivative requires an expression and a finite point');
  const order = options.order ?? 1, scale = Math.max(1, Math.abs(point));
  const h = (order === 1 ? Math.pow(Number.EPSILON, 1 / 5) : Math.pow(Number.EPSILON, 1 / 6)) * scale;
  const f = (x: number) => evaluateAt(expression, x, options.angleUnit ?? 'RAD', options.customFunctions);
  const fm2 = f(point - 2 * h), fm1 = f(point - h), f0 = f(point), fp1 = f(point + h), fp2 = f(point + 2 * h);
  const result = order === 1 ? (fm2 - 8 * fm1 + 8 * fp1 - fp2) / (12 * h) : (-fp2 + 16 * fp1 - 30 * f0 + 16 * fm1 - fm2) / (12 * h * h);
  return finite(result, 'Derivative');
}

/** Adaptive Simpson integration with a bounded recursion depth and evaluation budget. */
export function definiteIntegral(expression: string, start: number, end: number, options: { angleUnit?: AngleUnit; tolerance?: number; customFunctions?: Record<string, CustomFunctionDefinition> } = {}): number {
  if (!expression.trim() || !Number.isFinite(start) || !Number.isFinite(end)) fail('Integral requires an expression and finite bounds');
  if (start === end) return 0;
  const sign = end >= start ? 1 : -1, a = Math.min(start, end), b = Math.max(start, end), tolerance = options.tolerance ?? 1e-8;
  const f = (x: number) => evaluateAt(expression, x, options.angleUnit ?? 'RAD', options.customFunctions);
  let evaluations = 0;
  const value = (x: number) => { if (++evaluations > 100000) fail('Integral exceeded the evaluation limit'); return f(x); };
  const simpson = (l: number, r: number, fl: number, fm: number, fr: number) => (r - l) * (fl + 4 * fm + fr) / 6;
  const fa = value(a), fb = value(b), middle = (a + b) / 2, fm = value(middle), whole = simpson(a, b, fa, fm, fb);
  const recurse = (l: number, r: number, fl: number, fc: number, fr: number, prior: number, tol: number, depth: number): number => {
    const c = (l + r) / 2, leftMid = (l + c) / 2, rightMid = (c + r) / 2;
    const fLeft = value(leftMid), fRight = value(rightMid), left = simpson(l, c, fl, fLeft, fc), right = simpson(c, r, fc, fRight, fr), delta = left + right - prior;
    if (Math.abs(delta) <= 15 * tol) return left + right + delta / 15;
    if (depth >= 18) fail('Integral did not converge within the numeric limit');
    return recurse(l, c, fl, fLeft, fc, left, tol / 2, depth + 1) + recurse(c, r, fc, fRight, fr, right, tol / 2, depth + 1);
  };
  return finite(sign * recurse(a, b, fa, fm, fb, whole, tolerance, 0), 'Integral');
}

export type LimitDirection = 'both' | 'left' | 'right';
/** Estimates a finite limit from nearby samples; it rejects divergent or unstable sequences. */
export function estimateLimit(expression: string, point: number, direction: LimitDirection = 'both', options: { angleUnit?: AngleUnit; customFunctions?: Record<string, CustomFunctionDefinition> } = {}): number {
  if (!expression.trim() || !Number.isFinite(point)) fail('Limit requires an expression and a finite point');
  const angleUnit = options.angleUnit ?? 'RAD', scale = Math.max(1, Math.abs(point));
  const side = (sign: number): number => {
    const values: number[] = [];
    for (let i = 1; i <= 12; i++) {
      const x = point + sign * scale * Math.pow(0.1, i);
      if (x === point) continue;
      try { values.push(evaluateAt(expression, x, angleUnit, options.customFunctions)); } catch { /* skip points outside the function domain */ }
    }
    if (values.length < 4) fail('Limit has too few valid nearby samples');
    const tail = values.slice(-3), last = tail[tail.length - 1];
    if (!tail.every(Number.isFinite) || tail.slice(1).some((value, i) => Math.abs(value - tail[i]) > 1e-5 * Math.max(1, Math.abs(last)))) fail('Limit does not converge to a finite value');
    return last;
  };
  if (direction === 'left') return side(-1);
  if (direction === 'right') return side(1);
  const left = side(-1), right = side(1);
  if (Math.abs(left - right) > 1e-6 * Math.max(1, Math.abs(left), Math.abs(right))) fail('The two-sided limit does not exist');
  return finite((left + right) / 2, 'Limit');
}

export function primeFactorization(input: string | number): Array<{ prime: string; exponent: number }> {
  const text = String(input).trim();
  if (!/^[+-]?\d+$/.test(text)) fail('Prime factorization requires an integer');
  let n = BigInt(text);
  if (n === 0n) fail('Zero has no prime factorization');
  if (n > 1_000_000_000_000n || n < -1_000_000_000_000n) fail('Prime factorization supports integers up to 10^12 in magnitude');
  const factors: Array<{ prime: string; exponent: number }> = [];
  if (n < 0n) { factors.push({ prime: '-1', exponent: 1 }); n = -n; }
  for (let divisor = 2n; divisor * divisor <= n; divisor = divisor === 2n ? 3n : divisor + 2n) {
    if (n % divisor !== 0n) continue;
    let exponent = 0;
    while (n % divisor === 0n) { n /= divisor; exponent++; }
    factors.push({ prime: divisor.toString(), exponent });
  }
  if (n > 1n) factors.push({ prime: n.toString(), exponent: 1 });
  return factors;
}

export function convertIntegerBase(input: string, fromBase: number, toBase: number): string {
  if (!Number.isInteger(fromBase) || !Number.isInteger(toBase) || fromBase < 2 || fromBase > 36 || toBase < 2 || toBase > 36) fail('Bases must be integers from 2 to 36');
  const text = input.trim().toLowerCase();
  if (!text || text.length > 1000) fail('Enter an integer with at most 1000 digits');
  const negative = text.startsWith('-'), digits = text.replace(/^[+-]/, '');
  if (!digits) fail('Enter a number to convert');
  let value = 0n;
  for (const character of digits) {
    const digit = parseInt(character, 36);
    if (!Number.isInteger(digit) || digit >= fromBase) fail(`Digit '${character}' is not valid in base ${fromBase}`);
    value = value * BigInt(fromBase) + BigInt(digit);
  }
  if (negative) value = -value;
  return value.toString(toBase).toUpperCase();
}
