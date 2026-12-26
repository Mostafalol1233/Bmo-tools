import { evaluateExpression, type AngleUnit, type CustomFunctionDefinition } from './scientific-calc-engine';

export type ScientificGraphMode = 'cartesian' | 'polar' | 'parametric' | 'implicit' | 'surface3d';
export type CurveGraphMode = 'cartesian' | 'polar' | 'parametric';
export type GraphPoint = { x: number; y: number } | null;

/**
 * Samples a 2D curve for canvas rendering. The variable is x for Cartesian,
 * theta (also x) for polar, and t (also x) for parametric expressions.
 * Invalid-domain samples become null so renderers break the path at gaps.
 */
export function sampleScientificGraph(
  mode: CurveGraphMode,
  expression: string,
  secondaryExpression: string,
  start: number,
  end: number,
  sampleCount: number,
  angleUnit: AngleUnit = 'RAD',
  customFunctions?: Record<string, CustomFunctionDefinition>,
): GraphPoint[] {
  if (!expression.trim()) throw new Error('Graph expression is required');
  if (mode === 'parametric' && !secondaryExpression.trim()) throw new Error('Parametric y expression is required');
  if (!Number.isFinite(start) || !Number.isFinite(end) || end <= start || !Number.isFinite(end - start)) throw new Error('Graph bounds must be finite and increasing');
  if (end - start > 1_000_000) throw new Error('Graph parameter span cannot exceed 1,000,000');
  if (!Number.isInteger(sampleCount) || sampleCount < 2 || sampleCount > 2000) throw new Error('Graph sampling supports 2–2000 points');

  const result: GraphPoint[] = [];
  for (let index = 0; index < sampleCount; index++) {
    const parameter = start + (end - start) * index / (sampleCount - 1);
    try {
      let x: number, y: number;
      if (mode === 'cartesian') {
        x = parameter;
        y = evaluateExpression(expression, { angleUnit, variables: { x: parameter }, customFunctions }).value;
      } else if (mode === 'polar') {
        const radius = evaluateExpression(expression, { angleUnit, variables: { theta: parameter, x: parameter }, customFunctions }).value;
        const radians = angleUnit === 'DEG' ? parameter * Math.PI / 180 : angleUnit === 'GRAD' ? parameter * Math.PI / 200 : parameter;
        x = radius * Math.cos(radians);
        y = radius * Math.sin(radians);
      } else {
        const variables = { t: parameter, x: parameter };
        x = evaluateExpression(expression, { angleUnit, variables, customFunctions }).value;
        y = evaluateExpression(secondaryExpression, { angleUnit, variables, customFunctions }).value;
      }
      result.push(Number.isFinite(x) && Number.isFinite(y) ? { x, y } : null);
    } catch {
      result.push(null);
    }
  }
  return result;
}

export type ImplicitContourSegment = { start: { x: number; y: number }; end: { x: number; y: number } };

/** Marching-squares contour extraction for F(x,y)=0, bounded to at most 10,201 evaluations. */
export function sampleImplicitContours(
  expression: string,
  xMin: number,
  xMax: number,
  yMin: number,
  yMax: number,
  gridSize = 60,
  angleUnit: AngleUnit = 'RAD',
  customFunctions?: Record<string, CustomFunctionDefinition>,
): ImplicitContourSegment[] {
  if (!expression.trim()) throw new Error('Implicit expression is required');
  if (![xMin, xMax, yMin, yMax].every(Number.isFinite) || xMax <= xMin || yMax <= yMin || !Number.isFinite(xMax - xMin) || !Number.isFinite(yMax - yMin)) throw new Error('Implicit graph bounds must be finite and increasing');
  if (xMax - xMin > 1_000_000 || yMax - yMin > 1_000_000) throw new Error('Implicit graph spans cannot exceed 1,000,000');
  if (!Number.isInteger(gridSize) || gridSize < 2 || gridSize > 100) throw new Error('Implicit graph grid supports 2–100 divisions');
  const values: Array<Array<number | null>> = [];
  for (let j = 0; j <= gridSize; j++) {
    const y = yMin + (yMax - yMin) * j / gridSize;
    const row: Array<number | null> = [];
    for (let i = 0; i <= gridSize; i++) {
      const x = xMin + (xMax - xMin) * i / gridSize;
      try { row.push(evaluateExpression(expression, { angleUnit, variables: { x, y }, customFunctions }).value); }
      catch { row.push(null); }
    }
    values.push(row);
  }

  const segments: ImplicitContourSegment[] = [];
  for (let j = 0; j < gridSize; j++) for (let i = 0; i < gridSize; i++) {
    const x0 = xMin + (xMax - xMin) * i / gridSize;
    const x1 = xMin + (xMax - xMin) * (i + 1) / gridSize;
    const y0 = yMin + (yMax - yMin) * j / gridSize;
    const y1 = yMin + (yMax - yMin) * (j + 1) / gridSize;
    const corners = [
      { x: x0, y: y0, value: values[j][i] },
      { x: x1, y: y0, value: values[j][i + 1] },
      { x: x1, y: y1, value: values[j + 1][i + 1] },
      { x: x0, y: y1, value: values[j + 1][i] },
    ];
    if (corners.some((corner) => corner.value === null)) continue;
    const hits: Array<{ edge: number; point: { x: number; y: number } }> = [];
    for (let edge = 0; edge < 4; edge++) {
      const a = corners[edge], b = corners[(edge + 1) % 4];
      const av = a.value as number, bv = b.value as number;
      if ((av < 0) === (bv < 0)) continue;
      const ratio = av === bv ? 0.5 : av / (av - bv);
      hits.push({ edge, point: { x: a.x + (b.x - a.x) * ratio, y: a.y + (b.y - a.y) * ratio } });
    }
    if (hits.length === 2) segments.push({ start: hits[0].point, end: hits[1].point });
    else if (hits.length === 4) {
      const center = corners.reduce((sum, corner) => sum + (corner.value as number), 0) / 4;
      const pairAcrossTop = (center < 0) === ((corners[0].value as number) < 0);
      const byEdge = new Map(hits.map((hit) => [hit.edge, hit.point]));
      const pairs = pairAcrossTop ? [[0, 1], [2, 3]] : [[0, 3], [1, 2]];
      for (const [a, b] of pairs) segments.push({ start: byEdge.get(a)!, end: byEdge.get(b)! });
    }
  }
  return segments;
}

export type SurfacePoint = { x: number; y: number; z: number } | null;

/** Samples a square z=f(x,y) mesh; invalid domain points are null and resolution is capped. */
export function sampleSurface3D(
  expression: string,
  minimum: number,
  maximum: number,
  resolution = 40,
  angleUnit: AngleUnit = 'RAD',
  customFunctions?: Record<string, CustomFunctionDefinition>,
): SurfacePoint[][] {
  if (!expression.trim()) throw new Error('Surface expression is required');
  if (!Number.isFinite(minimum) || !Number.isFinite(maximum) || maximum <= minimum || !Number.isFinite(maximum - minimum)) throw new Error('Surface bounds must be finite and increasing');
  if (maximum - minimum > 1_000_000) throw new Error('Surface domain cannot exceed 1,000,000');
  if (!Number.isInteger(resolution) || resolution < 2 || resolution > 80) throw new Error('Surface resolution supports 2–80 divisions');
  const grid: SurfacePoint[][] = [];
  for (let j = 0; j <= resolution; j++) {
    const y = minimum + (maximum - minimum) * j / resolution;
    const row: SurfacePoint[] = [];
    for (let i = 0; i <= resolution; i++) {
      const x = minimum + (maximum - minimum) * i / resolution;
      try { row.push({ x, y, z: evaluateExpression(expression, { angleUnit, variables: { x, y }, customFunctions }).value }); }
      catch { row.push(null); }
    }
    grid.push(row);
  }
  return grid;
}
