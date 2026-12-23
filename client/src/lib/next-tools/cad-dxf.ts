import { escapeXml, fileStem, makeOutput, requireFile, type RunResult } from '../second-tools/common';

const MAX_FILE_BYTES = 25 * 1024 * 1024;
const MAX_ENTITIES = 50_000;
const MAX_SVG_CHARS = 30 * 1024 * 1024;
const SVG_MIME = 'image/svg+xml;charset=utf-8';

type Point = { x: number; y: number };
type Bounds = { minX: number; minY: number; maxX: number; maxY: number };
type SvgItem = { kind: 'line' | 'polyline' | 'circle' | 'ellipse' | 'path' | 'text'; points?: Point[]; center?: Point; radius?: number; rx?: number; ry?: number; rotation?: number; d?: string; value?: string; height?: number; angle?: number };

type DxfEntity = {
  type?: string;
  layer?: string;
  vertices?: Array<{ x?: number; y?: number; z?: number; bulge?: number }>;
  startPoint?: Point;
  endPoint?: Point;
  center?: Point;
  radius?: number;
  startAngle?: number;
  endAngle?: number;
  majorAxis?: Point;
  axisRatio?: number;
  text?: string;
  string?: string;
  height?: number;
  textHeight?: number;
  rotation?: number;
  width?: number;
  insertionPoint?: Point;
  position?: Point;
};

type ParsedDxf = { entities?: DxfEntity[] };

function finitePoint(point: unknown): Point | undefined {
  if (!point || typeof point !== 'object') return undefined;
  const value = point as Partial<Point>;
  return Number.isFinite(value.x) && Number.isFinite(value.y) ? { x: Number(value.x), y: Number(value.y) } : undefined;
}

function finiteNumber(value: unknown, fallback = 0): number {
  return typeof value === 'number' && Number.isFinite(value) ? value : fallback;
}

function updateBounds(bounds: Bounds, point: Point) {
  bounds.minX = Math.min(bounds.minX, point.x);
  bounds.minY = Math.min(bounds.minY, point.y);
  bounds.maxX = Math.max(bounds.maxX, point.x);
  bounds.maxY = Math.max(bounds.maxY, point.y);
}

function addBounds(bounds: Bounds, item: SvgItem) {
  if (item.points) item.points.forEach((point) => updateBounds(bounds, point));
  if (item.center && item.radius !== undefined) {
    updateBounds(bounds, { x: item.center.x - item.radius, y: item.center.y - item.radius });
    updateBounds(bounds, { x: item.center.x + item.radius, y: item.center.y + item.radius });
  }
  if (item.center && item.rx !== undefined && item.ry !== undefined) {
    const angle = (item.rotation ?? 0) * Math.PI / 180;
    const dx = Math.sqrt((item.rx * Math.cos(angle)) ** 2 + (item.ry * Math.sin(angle)) ** 2);
    const dy = Math.sqrt((item.rx * Math.sin(angle)) ** 2 + (item.ry * Math.cos(angle)) ** 2);
    updateBounds(bounds, { x: item.center.x - dx, y: item.center.y - dy });
    updateBounds(bounds, { x: item.center.x + dx, y: item.center.y + dy });
  }
}

function pointList(entity: DxfEntity): Point[] {
  return (entity.vertices ?? []).map(finitePoint).filter((point): point is Point => Boolean(point));
}

function bulgePath(points: Array<{ x: number; y: number; bulge?: number }>, closed: boolean): string {
  if (points.length < 2) return '';
  const result: string[] = [`M ${points[0].x} ${points[0].y}`];
  const count = closed ? points.length : points.length - 1;
  for (let i = 0; i < count; i += 1) {
    const a = points[i];
    const b = points[(i + 1) % points.length];
    const bulge = finiteNumber(a.bulge);
    if (!bulge) { result.push(`L ${b.x} ${b.y}`); continue; }
    const dx = b.x - a.x;
    const dy = b.y - a.y;
    const chord = Math.hypot(dx, dy);
    if (!chord) continue;
    const theta = 4 * Math.atan(bulge);
    const radius = chord * (1 + bulge * bulge) / (4 * Math.abs(bulge));
    const nx = -dy / chord;
    const ny = dx / chord;
    const offset = chord * (1 - bulge * bulge) / (4 * bulge);
    const center = { x: (a.x + b.x) / 2 + nx * offset, y: (a.y + b.y) / 2 + ny * offset };
    const start = Math.atan2(a.y - center.y, a.x - center.x);
    const end = start + theta;
    const segments = Math.max(4, Math.min(64, Math.ceil(Math.abs(theta) / (Math.PI / 12))));
    for (let step = 1; step <= segments; step += 1) {
      const angle = start + (end - start) * step / segments;
      result.push(`L ${center.x + radius * Math.cos(angle)} ${center.y + radius * Math.sin(angle)}`);
    }
  }
  if (closed) result.push('Z');
  return result.join(' ');
}

function arcPoints(center: Point, radius: number, start: number, end: number): Point[] {
  while (end < start) end += Math.PI * 2;
  const steps = Math.max(4, Math.min(256, Math.ceil((end - start) / (Math.PI / 24))));
  return Array.from({ length: steps + 1 }, (_, index) => {
    const angle = start + (end - start) * index / steps;
    return { x: center.x + radius * Math.cos(angle), y: center.y + radius * Math.sin(angle) };
  });
}

function entityItem(entity: DxfEntity): SvgItem | undefined {
  const type = String(entity.type ?? '').toUpperCase();
  if (type === 'LINE') {
    const vertices = pointList(entity);
    const start = finitePoint(entity.startPoint) ?? vertices[0];
    const end = finitePoint(entity.endPoint) ?? vertices[1];
    return start && end ? { kind: 'line', points: [start, end] } : undefined;
  }
  if (type === 'LWPOLYLINE' || type === 'POLYLINE') {
    const raw = (entity.vertices ?? []).map((point) => ({ ...point, x: finiteNumber(point.x), y: finiteNumber(point.y) }));
    const points = raw.map(({ x, y }) => ({ x, y }));
    if (points.length < 2) return undefined;
    const closed = Boolean((entity as DxfEntity & { shape?: boolean; closed?: boolean }).shape || (entity as DxfEntity & { closed?: boolean }).closed);
    const d = bulgePath(raw, closed);
    return d ? { kind: 'path', d, points } : { kind: 'polyline', points };
  }
  if (type === 'CIRCLE') {
    const center = finitePoint(entity.center);
    const radius = finiteNumber(entity.radius);
    return center && radius > 0 ? { kind: 'circle', center, radius } : undefined;
  }
  if (type === 'ARC') {
    const center = finitePoint(entity.center);
    const radius = finiteNumber(entity.radius);
    if (!center || radius <= 0) return undefined;
    const start = finiteNumber(entity.startAngle) * Math.PI / 180;
    const end = finiteNumber(entity.endAngle) * Math.PI / 180;
    const points = arcPoints(center, radius, start, end);
    return { kind: 'polyline', points };
  }
  if (type === 'ELLIPSE') {
    const center = finitePoint(entity.center);
    const major = finitePoint(entity.majorAxis);
    const ratio = finiteNumber(entity.axisRatio, 1);
    if (!center || !major || ratio <= 0) return undefined;
    const rx = Math.hypot(major.x, major.y);
    const ry = rx * ratio;
    if (!rx || !ry) return undefined;
    const start = finiteNumber((entity as DxfEntity & { startAngle?: number }).startAngle, 0);
    const end = finiteNumber((entity as DxfEntity & { endAngle?: number }).endAngle, Math.PI * 2);
    const points = Array.from({ length: 65 }, (_, index) => {
      const angle = start + (end - start) * index / 64;
      const cos = Math.cos(angle);
      const sin = Math.sin(angle);
      return { x: center.x + major.x * cos - major.y * ratio * sin, y: center.y + major.y * cos + major.x * ratio * sin };
    });
    return { kind: 'polyline', points };
  }
  if (type === 'TEXT' || type === 'MTEXT') {
    const position = finitePoint(entity.startPoint) ?? finitePoint(entity.insertionPoint) ?? finitePoint(entity.position);
    const value = entity.text ?? entity.string;
    const height = finiteNumber(entity.height ?? entity.textHeight, 1);
    return position && value && height > 0 ? { kind: 'text', points: [position], value: String(value).replace(/\\P/g, '\n'), height, angle: finiteNumber(entity.rotation) } : undefined;
  }
  return undefined;
}

function formatNumber(value: number): string { return Number(value.toFixed(4)).toString(); }
function svgFor(items: SvgItem[], bounds: Bounds): string {
  const width = Math.max(bounds.maxX - bounds.minX, 1e-6);
  const height = Math.max(bounds.maxY - bounds.minY, 1e-6);
  const sx = (x: number) => x - bounds.minX;
  const sy = (y: number) => bounds.maxY - y;
  const lines = items.map((item) => {
    if (item.kind === 'line' && item.points) return `<line x1="${sx(item.points[0].x)}" y1="${sy(item.points[0].y)}" x2="${sx(item.points[1].x)}" y2="${sy(item.points[1].y)}"/>`;
    if ((item.kind === 'polyline' || item.kind === 'path') && item.points) {
      const d = item.d ?? `M ${item.points.map((point) => `${sx(point.x)} ${sy(point.y)}`).join(' L ')}`;
      const transformed = item.d ? item.d.replace(/(-?\d+(?:\.\d+)?)[ ]+(-?\d+(?:\.\d+)?)/g, (_match, x, y) => `${sx(Number(x))} ${sy(Number(y))}`) : d;
      return `<path d="${escapeXml(transformed)}"/>`;
    }
    if (item.kind === 'circle' && item.center && item.radius !== undefined) return `<circle cx="${sx(item.center.x)}" cy="${sy(item.center.y)}" r="${item.radius}"/>`;
    if (item.kind === 'ellipse' && item.center && item.rx !== undefined && item.ry !== undefined) return `<ellipse cx="${sx(item.center.x)}" cy="${sy(item.center.y)}" rx="${item.rx}" ry="${item.ry}"/>`;
    if (item.kind === 'text' && item.points && item.value) {
      const x = sx(item.points[0].x);
      const y = sy(item.points[0].y);
      const content = item.value.split('\n').map(escapeXml).join('&#10;');
      return `<text x="${x}" y="${y}" font-size="${item.height ?? 1}" transform="rotate(${-(item.angle ?? 0)} ${x} ${y})">${content}</text>`;
    }
    return '';
  }).join('');
  return `<?xml version="1.0" encoding="UTF-8"?>\n<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${formatNumber(width)} ${formatNumber(height)}" preserveAspectRatio="xMidYMid meet"><g fill="none" stroke="currentColor" stroke-width="${Math.max(width, height) / 1000}" stroke-linecap="round" stroke-linejoin="round">${lines}</g></svg>`;
}

async function parseDxf(source: string): Promise<ParsedDxf> {
  try {
    const module = await import('dxf-parser');
    const Parser = module.default ?? module.DxfParser ?? module;
    const parser = new Parser();
    return parser.parseSync(source) as ParsedDxf;
  } catch (error) {
    const detail = error instanceof Error ? error.message : 'unknown parser error';
    throw new Error(`Could not parse this DXF file: ${detail}`);
  }
}

export async function runNextCadTool(
  tool: { id: string; op: string },
  files: File[],
  _values: Record<string, string>,
): Promise<RunResult> {
  const operation = tool.op || tool.id;
  if (!/(?:dxf|cad)/i.test(operation)) throw new Error(`Unsupported CAD operation: ${operation}`);
  const file = requireFile(files);
  if (files.length > 1) throw new Error('Choose one DXF file at a time.');
  if (file.size > MAX_FILE_BYTES) throw new Error('DXF files are limited to 25 MB.');
  if (!/\.dxf$/i.test(file.name) && file.type && !/dxf/i.test(file.type)) throw new Error('Choose a DXF file.');
  const parsed = await parseDxf(await file.text());
  const entities = Array.isArray(parsed.entities) ? parsed.entities : [];
  if (!entities.length) throw new Error('The DXF contains no drawable entities.');
  if (entities.length > MAX_ENTITIES) throw new Error(`DXF entity count exceeds the ${MAX_ENTITIES.toLocaleString()} entity safety limit.`);
  const items: SvgItem[] = [];
  let unsupported = 0;
  for (const entity of entities) {
    const item = entityItem(entity);
    if (item) items.push(item); else unsupported += 1;
  }
  if (!items.length) throw new Error('No supported drawable entities were found in the DXF. Unsupported entities were not silently converted.');
  const bounds: Bounds = { minX: Infinity, minY: Infinity, maxX: -Infinity, maxY: -Infinity };
  items.forEach((item) => addBounds(bounds, item));
  const svg = svgFor(items, bounds);
  if (svg.length > MAX_SVG_CHARS) throw new Error('The generated SVG exceeds the 30 MB safety limit.');
  const unsupportedDetail = unsupported ? ` Skipped ${unsupported} unsupported or malformed entity${unsupported === 1 ? '' : 'ies'}; common INSERT/BLOCK, DIMENSION, HATCH, IMAGE, and 3D entities are not expanded.` : '';
  return {
    files: [makeOutput(`${fileStem(file)}-preview.svg`, svg, SVG_MIME)],
    summary: `DXF preview SVG ready (${items.length} drawable entities).`,
    detail: `Output is 2D SVG with Y-axis orientation corrected and drawing proportions preserved. Units are not inferred from DXF metadata; SVG coordinates remain in source drawing units. This is not DWG or STEP conversion.${unsupportedDetail}`,
  };
}
