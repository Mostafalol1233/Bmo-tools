export type AngleUnit = 'DEG' | 'RAD' | 'GRAD';

type Options = { angleUnit?: AngleUnit; variables?: Record<string, number>; ans?: number };
type Token = { kind: 'number' | 'name' | 'op' | 'paren' | 'comma' | 'eof'; text: string; value?: number };
type Node = { kind: 'number' | 'name' | 'unary' | 'binary' | 'postfix' | 'call'; value?: number; name?: string; op?: string; left?: Node; right?: Node; arg?: Node; args?: Node[] };

const FUNCTIONS = new Set(['sin', 'cos', 'tan', 'asin', 'acos', 'atan', 'sqrt', 'abs', 'ln', 'log', 'log10', 'exp', 'floor', 'ceil', 'round', 'min', 'max']);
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
  constructor(private readonly tokens: Token[]) {}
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
      if (FUNCTIONS.has(t.text)) {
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

function angleIn(v: number, unit: AngleUnit) { return unit === 'DEG' ? v * Math.PI / 180 : unit === 'GRAD' ? v * Math.PI / 200 : v; }
function angleOut(v: number, unit: AngleUnit) { return unit === 'DEG' ? v * 180 / Math.PI : unit === 'GRAD' ? v * 200 / Math.PI : v; }
function format(v: number) { return Number.isInteger(v) ? String(v) : Number(v.toPrecision(12)).toString(); }
function factorial(v: number): number { if (!Number.isInteger(v) || v < 0 || v > 170) fail('Factorial requires an integer from 0 to 170'); let r = 1; for (let i = 2; i <= v; i++) r *= i; return r; }

function evaluateAst(node: Node, opts: Required<Options>, steps: string[]): number {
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
  if (node.kind === 'binary') { const a = evaluateAst(node.left!, opts, steps), b = evaluateAst(node.right!, opts, steps); let r: number; if (node.op === '+') r = a + b; else if (node.op === '-') r = a - b; else if (node.op === '*') r = a * b; else if (node.op === '/') { if (b === 0) fail('Division by zero'); r = a / b; } else r = Math.pow(a, b); addStep(`${format(a)} ${node.op} ${format(b)} = ${format(r)}`); return finite(r); }
  const args = node.args!.map(a => evaluateAst(a, opts, steps)); const name = node.name!; let r: number;
  if (name === 'min' || name === 'max') { if (args.length < 1) fail(`Function ${name} requires at least one argument`); }
  else if (args.length !== 1) fail(`Function ${name} requires exactly one argument`);
  if (name === 'sin' || name === 'cos' || name === 'tan') { const x = angleIn(args[0], opts.angleUnit); r = name === 'sin' ? Math.sin(x) : name === 'cos' ? Math.cos(x) : Math.tan(x); }
  else if (name === 'asin' || name === 'acos' || name === 'atan') { const inverse = name === 'asin' ? Math.asin(args[0]) : name === 'acos' ? Math.acos(args[0]) : Math.atan(args[0]); r = angleOut(inverse, opts.angleUnit); }
  else if (name === 'sqrt') { if (args[0] < 0) fail('Square root of a negative number'); r = Math.sqrt(args[0]); }
  else if (name === 'abs') r = Math.abs(args[0]); else if (name === 'ln') r = Math.log(args[0]); else if (name === 'log' || name === 'log10') r = Math.log10(args[0]); else if (name === 'exp') r = Math.exp(args[0]); else if (name === 'floor') r = Math.floor(args[0]); else if (name === 'ceil') r = Math.ceil(args[0]); else if (name === 'round') r = Math.round(args[0]); else if (name === 'min') r = Math.min(...args); else r = Math.max(...args);
  r = finite(r, `${name} result`); addStep(`${name}(${args.map(format).join(', ')}) = ${format(r)}`); return r;
}

function parsedValue(expression: string, variables: Record<string, number>, ans: number, angleUnit: AngleUnit, steps: string[]) { return evaluateAst(new Parser(tokenize(expression)).parse(), { variables, ans, angleUnit }, steps); }

export function evaluateExpression(expression: string, options: Options = {}): { value: number; steps: string[] } {
  if (!expression.trim()) fail('Expression is empty'); const steps: string[] = []; const variables = options.variables ?? {};
  for (const [k, v] of Object.entries(variables)) if (!/^[A-Za-z_][A-Za-z0-9_]*$/.test(k) || !Number.isFinite(v)) fail('Invalid variable');
  const value = finite(parsedValue(expression, variables, options.ans ?? 0, options.angleUnit ?? 'RAD', steps)); return { value, steps };
}

function splitEquation(equation: string): [string, string] { const parts = equation.split('='); if (parts.length > 2) fail('Equation must contain at most one equals sign'); return parts.length === 2 ? [parts[0], parts[1]] : [equation, '0']; }
function f(expr: string, x: number, angleUnit: AngleUnit) { return evaluateExpression(expr, { angleUnit, variables: { x } }).value; }

export function solveEquation(equation: string, options: { angleUnit?: AngleUnit } = {}): { roots: number[]; method: 'linear' | 'quadratic' | 'numeric'; steps: string[] } {
  const [left, right] = splitEquation(equation); if (!left.trim() || !right.trim()) fail('Both sides of equation are required');
  const unit = options.angleUnit ?? 'RAD'; const expr = `(${left})-(${right})`; const steps: string[] = [];
  const roots: number[] = [];
  try {
    const y0 = f(expr, 0, unit), y1 = f(expr, 1, unit), y2 = f(expr, 2, unit);
    const a = (y2 - 2 * y1 + y0) / 2, b = y1 - y0 - a, c = y0;
    const isPolynomial2 = [ -2, -1, 3, 4 ].every((x) => {
      const actual = f(expr, x, unit); const predicted = a * x * x + b * x + c;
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

  const safeF = (x: number): number | null => { try { return f(expr, x, unit); } catch { return null; } };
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

export function generateTable(expression: string, start: number, end: number, step: number, options: { angleUnit?: AngleUnit } = {}): Array<{ x: number; y: number }> {
  if (![start, end, step].every(Number.isFinite)) fail('Table bounds must be finite'); if (step <= 0) fail('Table step must be positive'); if (end < start) fail('Table end must be at least start'); const count = Math.floor((end - start) / step + 1e-10) + 1; if (count > 100) fail('Table has more than 100 rows');
  const rows: Array<{ x: number; y: number }> = []; for (let i = 0; i < count; i++) { const x = start + i * step; rows.push({ x, y: evaluateExpression(expression, { angleUnit: options.angleUnit, variables: { x } }).value }); } return rows;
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
