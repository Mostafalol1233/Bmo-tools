import { evaluateExpression, type AngleUnit } from './scientific-calc-engine';

export type ExpressionPart = { kind: 'text'; value: string } | { kind: 'fraction'; numerator: string; denominator: string };
export type ExpressionCursor = { segment: number; start: number; end: number };
export type FractionInsertion = { parts: ExpressionPart[]; focusSegment: number };

export function validateVisualFraction(numerator: string, denominator: string, options: { angleUnit?: AngleUnit; ans?: number } = {}): void {
  if (!numerator.trim() || !denominator.trim()) throw new Error('Numerator and denominator are required');
  evaluateExpression(numerator, options);
  if (evaluateExpression(denominator, options).value === 0) throw new Error('Denominator must not be zero');
}

export function serializeExpressionParts(parts: ExpressionPart[]): string {
  return parts.map((part) => part.kind === 'text' ? part.value : `((${part.numerator})/(${part.denominator}))`).join('');
}

export function insertVisualFraction(parts: ExpressionPart[], cursor: ExpressionCursor, numerator: string, denominator: string): FractionInsertion {
  const target = parts[cursor.segment];
  if (!target || target.kind !== 'text') {
    const next = [...parts, { kind: 'fraction', numerator, denominator } as const, { kind: 'text', value: '' } as const];
    return { parts: next, focusSegment: next.length - 1 };
  }
  const start = Math.max(0, Math.min(cursor.start, target.value.length));
  const end = Math.max(start, Math.min(cursor.end, target.value.length));
  const next = parts.slice();
  next.splice(cursor.segment, 1,
    { kind: 'text', value: target.value.slice(0, start) },
    { kind: 'fraction', numerator, denominator },
    { kind: 'text', value: target.value.slice(end) },
  );
  return { parts: next, focusSegment: cursor.segment + 2 };
}

export function appendExpressionText(parts: ExpressionPart[], text: string): ExpressionPart[] {
  const next = parts.slice(), last = next[next.length - 1];
  if (last?.kind === 'text') next[next.length - 1] = { kind: 'text', value: last.value + text };
  else next.push({ kind: 'text', value: text });
  return next;
}

export function backspaceExpression(parts: ExpressionPart[]): ExpressionPart[] {
  const next = parts.slice();
  for (let index = next.length - 1; index >= 0; index--) {
    const part = next[index];
    if (part.kind === 'text' && part.value) { next[index] = { kind: 'text', value: part.value.slice(0, -1) }; break; }
    if (part.kind === 'fraction') { next.splice(index, 1); break; }
  }
  return next.length ? next : [{ kind: 'text', value: '' }];
}
