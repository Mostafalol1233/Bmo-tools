import { createHash, randomUUID } from 'node:crypto';
import type { VercelRequest, VercelResponse } from '@vercel/node';
import { z } from 'zod';
import { additionalToolSpecs } from '../client/src/lib/additional-tool-specs';
import { buildCsvChartData, type CsvChartData } from '../client/src/lib/csv-chart';
import type { CsvDelimiter } from '../client/src/lib/csv-delimiter-converter';
import { MAX_PDF_BYTES, PdfToolInputError, runPdfTool } from './pdf-tools';
import { runSiteGenerator, type SiteGeneratorValue } from './site-generators';

const MAX_BODY_BYTES = 512 * 1024;
const RATE_LIMIT_WINDOW_MS = 60_000;
const RATE_LIMIT_MAX = 60;
const buckets = new Map<string, { startedAt: number; count: number }>();

const textInput = z.object({
  text: z.string().max(50_000),
}).strict();
const jsonInput = z.object({
  value: z.unknown(),
}).strict();

const coreCapabilities = [
  { id: 'json.format', method: 'POST', path: '/api/v1/tools/json.format', description: 'Validate and pretty-print a JSON value.', input: { value: 'unknown JSON value' }, output: { valid: 'boolean', json: 'string when valid' }, execution: 'deterministic', model_required: false },
  { id: 'json.validate', method: 'POST', path: '/api/v1/tools/json.validate', description: 'Validate a JSON string without executing it.', input: { text: 'string' }, output: { valid: 'boolean', error: 'safe validation message when invalid' }, execution: 'deterministic', model_required: false },
  { id: 'text.stats', method: 'POST', path: '/api/v1/tools/text.stats', description: 'Count characters, words, lines, and UTF-8 bytes.', input: { text: 'string' }, output: { characters: 'number', words: 'number', lines: 'number', utf8_bytes: 'number' }, execution: 'deterministic', model_required: false },
  { id: 'text.slugify', method: 'POST', path: '/api/v1/tools/text.slugify', description: 'Create a URL-safe slug from Unicode text.', input: { text: 'string' }, output: { slug: 'string' }, execution: 'deterministic', model_required: false },
  { id: 'crypto.sha256', method: 'POST', path: '/api/v1/tools/crypto.sha256', description: 'Return a SHA-256 digest of text.', input: { text: 'string' }, output: { algorithm: 'sha256', digest: 'hex string' }, execution: 'deterministic', model_required: false },
  { id: 'id.uuid', method: 'POST', path: '/api/v1/tools/id.uuid', description: 'Generate cryptographically random UUID v4 identifiers.', input: {}, output: { uuid: 'string' }, execution: 'deterministic', model_required: false },
];

const clientToolCapabilities = Object.entries(additionalToolSpecs).map(([toolId, spec]) => ({
  id: toolId,
  method: 'POST',
  path: `/api/v1/tools/${toolId}`,
  description: toolId === 'csv-chart' ? 'Parse and validate CSV and return structured chart points and exclusion counts; no chart image is generated. API fields are limited to 50,000 characters.' : `Run the existing deterministic BMO Tools operation ${toolId}; this does not call an AI model.`,
  input: { values: 'object keyed by the fields below; values may be strings, numbers, booleans, arrays, or objects' },
  fields: spec.fields.map((field) => ({
    key: field.key,
    type: field.type,
    label: field.label,
    ...(field.defaultValue === undefined ? {} : { default: field.defaultValue }),
    ...(field.min === undefined ? {} : { min: field.min }),
    ...(field.max === undefined ? {} : { max: field.max }),
    ...(field.options === undefined ? {} : { options: field.options }),
  })),
  output: { rows: 'array of { label: { en, ar }, value, block? }', tool_note: 'optional bilingual tool-specific note', ...(toolId === 'csv-chart' ? { chart: 'kind, headers, points, exclusion counts and limits; histogram points contain bins' } : {}) },
  execution: 'deterministic',
  model_required: false,
}));

const siteToolCapabilities = [
  { id: 'json-to-xml', method: 'POST', path: '/api/v1/tools/json-to-xml', description: 'Convert JSON text to escaped XML.', input: { values: { text: 'JSON string', root: 'optional XML root name' } }, output: { file: { name: 'string', mime_type: 'application/xml', content: 'text' } }, execution: 'server', model_required: false },
  { id: 'html-formatter', method: 'POST', path: '/api/v1/tools/html-formatter', description: 'Format HTML text without executing it.', input: { values: { text: 'HTML string' } }, output: { file: { name: 'formatted.html', content: 'text' } }, execution: 'server', model_required: false },
  { id: 'css-minifier', method: 'POST', path: '/api/v1/tools/css-minifier', description: 'Minify CSS text.', input: { values: { text: 'CSS string' } }, output: { file: { name: 'minified.css', content: 'text' } }, execution: 'server', model_required: false },
  { id: 'sql-formatter', method: 'POST', path: '/api/v1/tools/sql-formatter', description: 'Format SQL text; this is not a SQL parser or database connection.', input: { values: { text: 'SQL string' } }, output: { file: { name: 'formatted.sql', content: 'text' } }, execution: 'server', model_required: false },
  { id: 'qr-code-generator', method: 'POST', path: '/api/v1/tools/qr-code-generator', description: 'Generate an SVG QR code from text or a URL.', input: { values: { text: 'non-empty text or URL' } }, output: { file: { name: 'qrcode.svg', content: 'SVG text' } }, execution: 'server', model_required: false },
  { id: 'barcode-generator', method: 'POST', path: '/api/v1/tools/barcode-generator', description: 'Generate a Code 128B SVG barcode for printable ASCII.', input: { values: { text: 'printable ASCII string' } }, output: { file: { name: 'barcode.svg', content: 'SVG text' } }, execution: 'server', model_required: false },
  { id: 'invoice-generator', method: 'POST', path: '/api/v1/tools/invoice-generator', description: 'Generate an HTML invoice template from supplied fields.', input: { values: { from: 'business name', to: 'bill-to', invoiceNumber: 'invoice number', date: 'optional date', currency: 'currency symbol or code', tax: 'percentage', items: 'JSON array of line items', notes: 'optional notes' } }, output: { file: { name: 'invoice.html', content: 'HTML text' } }, execution: 'server', model_required: false },
  { id: 'resume-generator', method: 'POST', path: '/api/v1/tools/resume-generator', description: 'Generate an HTML résumé template from supplied fields.', input: { values: { name: 'string', title: 'string', email: 'string', phone: 'string', location: 'string', summary: 'string', experience: 'one item per line', education: 'one item per line', skills: 'one item per line' } }, output: { file: { name: 'resume.html', content: 'HTML text' } }, execution: 'server', model_required: false },
];

const pdfToolDefinitions = [
  { id: 'pdf-page-report', fields: 'file_base64, optional file_name' },
  { id: 'pdf-split-pages', fields: 'file_base64, optional file_name, pages_per_file' },
  { id: 'pdf-extract-pages', fields: 'file_base64, optional file_name, pages (1-based array)' },
  { id: 'pdf-delete-pages', fields: 'file_base64, optional file_name, pages (1-based array)' },
  { id: 'pdf-reorder-pages', fields: 'file_base64, optional file_name, pages (complete 1-based order)' },
  { id: 'pdf-duplicate-pages', fields: 'file_base64, optional file_name, copies (2-100)' },
  { id: 'pdf-add-blank-pages', fields: 'file_base64, optional file_name, count, optional position=start|end' },
  { id: 'pdf-edit-metadata', fields: 'file_base64, optional file_name, metadata fields' },
  { id: 'pdf-clean-metadata', fields: 'file_base64, optional file_name' },
  { id: 'pdf-resave', fields: 'file_base64, optional file_name' },
  { id: 'pdf-page-numbers', fields: 'file_base64, optional file_name, optional start_at, format, font_size, x, y' },
  { id: 'pdf-bates-numbering', fields: 'file_base64, optional file_name, prefix, start_at, digits, format, font_size, position' },
  { id: 'pdf-watermark', fields: 'file_base64, optional file_name, text, font_size, opacity, rotation, color, x, y' },
].map((tool) => ({
  ...tool,
  method: 'POST',
  path: `/api/v1/tools/${tool.id}`,
  description: `${tool.id} operates on a small inline PDF using pdf-lib; encrypted files are not supported.`,
  input: { values: `${tool.fields}; PDF base64 must be no larger than ${MAX_PDF_BYTES} raw bytes` },
  output: tool.id === 'pdf-page-report' ? { page_count: 'number', pages: 'page dimensions and rotation' } : { files: 'array of { name, mime_type, base64 }' },
  execution: 'server',
  model_required: false,
}));

const currencyCapability = {
  id: 'currency-converter', method: 'POST', path: '/api/v1/tools/currency-converter',
  description: 'Convert a currency amount using the same public Frankfurter reference-rate service used by the website.',
  input: { amount: 'number or numeric string, 0 to 1e15', from: 'three-letter ISO currency code', to: 'three-letter ISO currency code' },
  output: { converted: 'number', rate: 'number', rate_date: 'date', source: 'Frankfurter reference rates' },
  execution: 'external_rate_api', model_required: false,
};

const capabilities = [...coreCapabilities, ...clientToolCapabilities, ...siteToolCapabilities, ...pdfToolDefinitions, currencyCapability];
const siteToolIds = new Set(siteToolCapabilities.map((tool) => tool.id));
const pdfToolIds = new Set(pdfToolDefinitions.map((tool) => tool.id));

function requestId(req: VercelRequest): string {
  const supplied = req.headers['x-request-id'];
  return typeof supplied === 'string' && /^[A-Za-z0-9._-]{1,80}$/.test(supplied) ? supplied : randomUUID();
}

function respondError(res: VercelResponse, status: number, code: string, message: string, id: string) {
  return res.status(status).json({ error: { code, message, request_id: id } });
}

function clientKey(req: VercelRequest): string {
  const forwarded = req.headers['x-forwarded-for'];
  return (typeof forwarded === 'string' ? forwarded.split(',')[0] : req.socket?.remoteAddress) || 'unknown';
}

function allowed(req: VercelRequest): boolean {
  const now = Date.now();
  const key = clientKey(req);
  const current = buckets.get(key);
  if (!current || now - current.startedAt >= RATE_LIMIT_WINDOW_MS) {
    buckets.set(key, { startedAt: now, count: 1 });
    if (buckets.size > 10_000) buckets.clear();
    return true;
  }
  current.count += 1;
  return current.count <= RATE_LIMIT_MAX;
}

function bodyBytes(req: VercelRequest): number {
  const length = req.headers['content-length'];
  const declared = typeof length === 'string' && /^\d+$/.test(length) ? Number(length) : 0;
  let measured = 0;
  try {
    if (typeof req.body === 'string') measured = Buffer.byteLength(req.body, 'utf8');
    else if (Buffer.isBuffer(req.body)) measured = req.body.byteLength;
    else if (req.body !== undefined && req.body !== null) measured = Buffer.byteLength(JSON.stringify(req.body), 'utf8');
  } catch { measured = declared; }
  return Math.max(declared, measured);
}

function bodyObject(req: VercelRequest): unknown {
  if (typeof req.body === 'string') return JSON.parse(req.body);
  return req.body ?? {};
}

function safeJsonString(value: unknown): string {
  return JSON.stringify(value, null, 2);
}

class ToolInputError extends Error {}
class ToolServiceError extends Error {
  constructor(readonly status: number, readonly code: string, message: string) { super(message); }
}

const clientValuesInput = z.object({ values: z.record(z.unknown()) }).strict();
const LOCAL_NOTE_EN = 'Processed locally in the browser; no data is uploaded.';
const LOCAL_NOTE_AR = 'تتم المعالجة محليًا في المتصفح؛ لا يتم رفع أي بيانات.';
const SERVER_PRIVACY_NOTE = {
  en: 'Request values are sent to the API server for processing. The handler does not persist request bodies; avoid sending secrets.',
  ar: 'تُرسل قيم الطلب إلى خادم API لمعالجتها. لا يحفظ معالج API أجسام الطلبات؛ تجنب إرسال الأسرار.',
};

function normalizeSiteValues(input: Record<string, unknown>): Record<string, SiteGeneratorValue> {
  const values: Record<string, SiteGeneratorValue> = {};
  for (const [key, value] of Object.entries(input)) {
    let normalized: SiteGeneratorValue;
    if (value === null || typeof value === 'string' || typeof value === 'number' || typeof value === 'boolean') normalized = value;
    else if (Array.isArray(value) || (value && typeof value === 'object')) normalized = JSON.stringify(value);
    else throw new ToolInputError(`Field ${key} has an unsupported value type.`);
    if (typeof normalized === 'string' && normalized.length > 50_000) throw new ToolInputError(`Field ${key} exceeds the 50,000-character limit.`);
    values[key] = normalized;
  }
  return values;
}

async function runSiteTool(toolId: string, input: unknown): Promise<Record<string, unknown>> {
  const parsed = clientValuesInput.parse(input);
  try {
    const result = await runSiteGenerator(toolId, normalizeSiteValues(parsed.values));
    return { ...(typeof result === 'string' ? { text: result } : result), execution: 'server', model_required: false, privacy_note: SERVER_PRIVACY_NOTE };
  } catch (error) {
    if (/ERR_MODULE_NOT_FOUND|Cannot find package|node_modules|\n\s*at\s/i.test(error instanceof Error ? error.message : '')) throw error;
    throw new ToolInputError(error instanceof Error ? error.message : 'Input could not be processed.');
  }
}

async function runPdfApiTool(toolId: string, input: unknown): Promise<Record<string, unknown>> {
  const parsed = clientValuesInput.parse(input);
  try {
    const result = await runPdfTool(toolId, parsed.values);
    return { ...result, execution: 'server', model_required: false, privacy_note: SERVER_PRIVACY_NOTE };
  } catch (error) {
    if (error instanceof PdfToolInputError) throw new ToolInputError(error.message);
    throw error;
  }
}

function formatMoney(amount: number, currency: string, locale: string): string {
  try { return new Intl.NumberFormat(locale, { style: 'currency', currency, maximumFractionDigits: 4 }).format(amount); }
  catch { return `${amount.toLocaleString(locale, { maximumFractionDigits: 4 })} ${currency}`; }
}

async function runCurrencyTool(input: unknown): Promise<Record<string, unknown>> {
  const parsed = z.object({ amount: z.union([z.number(), z.string().max(64)]), from: z.string().max(3), to: z.string().max(3) }).strict().parse(input);
  const amount = Number(parsed.amount);
  const from = parsed.from.trim().toUpperCase();
  const to = parsed.to.trim().toUpperCase();
  if (!Number.isFinite(amount) || amount < 0 || amount > 1e15) throw new ToolInputError('amount must be a number from 0 to 1e15.');
  if (!/^[A-Z]{3}$/.test(from) || !/^[A-Z]{3}$/.test(to)) throw new ToolInputError('Currency codes must contain three letters.');

  let rate = 1;
  let rateDate = new Date().toISOString().slice(0, 10);
  if (from !== to) {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 12_000);
    try {
      const response = await fetch(`https://api.frankfurter.dev/v2/rate/${encodeURIComponent(from.toLowerCase())}/${encodeURIComponent(to.toLowerCase())}`, {
        headers: { Accept: 'application/json' }, signal: controller.signal,
      });
      if (response.status === 422) throw new ToolInputError('Currency code is not supported by the reference-rate source.');
      if (!response.ok) throw new ToolServiceError(502, 'rate_source_error', 'Currency reference rates are temporarily unavailable.');
      const payload = await response.json() as { rate?: unknown; date?: unknown };
      const parsedRate = Number(payload.rate);
      if (!Number.isFinite(parsedRate) || parsedRate <= 0) throw new ToolServiceError(502, 'rate_source_error', 'Currency reference source returned an invalid rate.');
      rate = parsedRate;
      if (typeof payload.date === 'string') rateDate = payload.date;
    } catch (error) {
      if (error instanceof ToolInputError || error instanceof ToolServiceError) throw error;
      if (error instanceof Error && error.name === 'AbortError') throw new ToolServiceError(504, 'rate_source_timeout', 'Currency reference-rate lookup timed out.');
      throw new ToolServiceError(502, 'rate_source_error', 'Currency reference rates are temporarily unavailable.');
    } finally { clearTimeout(timeout); }
  }

  const converted = amount * rate;
  if (!Number.isFinite(converted)) throw new ToolInputError('Converted amount is outside the supported numeric range.');
  return {
    amount, from, to, rate, rate_date: rateDate, converted,
    summary_en: `${formatMoney(amount, from, 'en-US')} = ${formatMoney(converted, to, 'en-US')}`,
    summary_ar: `${formatMoney(amount, from, 'ar-EG')} = ${formatMoney(converted, to, 'ar-EG')}`,
    source: 'Frankfurter public reference rates (https://frankfurter.dev)',
    execution: 'external_rate_api', model_required: false,
    privacy_note: {
      en: 'The amount is processed by this API server. Only the source and target currency codes are sent to the Frankfurter rate service; the amount is not forwarded. The handler does not persist request bodies.',
      ar: 'يعالج خادم API المبلغ. يُرسل رمزا العملتين فقط إلى خدمة أسعار Frankfurter، ولا يُرسل المبلغ إليها. لا يحفظ المعالج أجسام الطلبات.',
    },
  };
}

async function runClientTool(toolId: string, input: unknown): Promise<Record<string, unknown>> {
  const spec = additionalToolSpecs[toolId];
  if (!spec) throw new Error('UNKNOWN_TOOL');
  const parsed = clientValuesInput.parse(input);
  const fields = new Map(spec.fields.map((field) => [field.key, field]));
  const values: Record<string, string> = {};
  for (const [key, value] of Object.entries(parsed.values)) {
    if (!fields.has(key)) throw new ToolInputError(`Unknown input field: ${key}.`);
    const normalized = typeof value === 'string' ? value : value === null ? '' : JSON.stringify(value);
    if (normalized.length > 50_000) throw new ToolInputError(`Field ${key} exceeds the 50,000-character limit.`);
    values[key] = normalized;
  }
  for (const field of spec.fields) {
    if (values[field.key] === undefined && field.defaultValue !== undefined) values[field.key] = field.defaultValue;
  }

  let result;
  let chart: CsvChartData | undefined;
  try {
    result = await spec.run(values, 'en');
    if (toolId === 'csv-chart') chart = buildCsvChartData({ text: values.text ?? '', delimiter: values.delimiter as CsvDelimiter, chartType: values.chartType ?? '', xColumn: values.xColumn, yColumn: values.yColumn });
  } catch (error) {
    const message = error instanceof Error ? error.message : '';
    if (/ERR_MODULE_NOT_FOUND|Cannot find package|node_modules|\n\s*at\s/i.test(message)) throw error;
    throw new ToolInputError(message || 'Input could not be processed.');
  }
  const resultNote = result.note && result.note.en !== LOCAL_NOTE_EN && result.note.ar !== LOCAL_NOTE_AR
    ? result.note
    : undefined;
  return {
    rows: result.rows,
    ...(resultNote ? { tool_note: resultNote } : {}),
    ...(chart ? { chart } : {}),
    execution: 'server',
    privacy_note: {
      en: 'Request values are sent to the API server for processing. The handler does not persist request bodies; avoid sending secrets.',
      ar: 'تُرسل قيم الطلب إلى خادم API لمعالجتها. لا يحفظ معالج API أجسام الطلبات؛ تجنب إرسال الأسرار.',
    },
  };
}

async function runTool(tool: string, input: unknown): Promise<Record<string, unknown>> {
  switch (tool) {
    case 'json.format': {
      const parsed = jsonInput.parse(input);
      return { valid: true, json: safeJsonString(parsed.value) };
    }
    case 'json.validate': {
      const parsed = textInput.parse(input);
      try {
        JSON.parse(parsed.text);
        return { valid: true };
      } catch {
        return { valid: false, error: 'Input is not valid JSON.' };
      }
    }
    case 'text.stats': {
      const { text } = textInput.parse(input);
      const words = text.trim() ? text.trim().split(/\s+/u).length : 0;
      return { characters: [...text].length, words, lines: text ? text.split(/\r\n|\r|\n/u).length : 0, utf8_bytes: Buffer.byteLength(text, 'utf8') };
    }
    case 'text.slugify': {
      const { text } = textInput.parse(input);
      const slug = text.normalize('NFKD').replace(/[\u0300-\u036f]/gu, '').toLowerCase().trim().replace(/[^\p{L}\p{N}]+/gu, '-').replace(/^-+|-+$/gu, '');
      return { slug };
    }
    case 'crypto.sha256': {
      const { text } = textInput.parse(input);
      return { algorithm: 'sha256', digest: createHash('sha256').update(text, 'utf8').digest('hex') };
    }
    case 'id.uuid':
      z.object({}).strict().parse(input);
      return { uuid: randomUUID() };
    case 'currency-converter':
      return runCurrencyTool(input);
    default:
      if (siteToolIds.has(tool)) return runSiteTool(tool, input);
      if (pdfToolIds.has(tool)) return runPdfApiTool(tool, input);
      return runClientTool(tool, input);
  }
}

export async function publicApi(req: VercelRequest, res: VercelResponse): Promise<VercelResponse | void> {
  const id = requestId(req);
  res.setHeader('X-Request-Id', id);
  res.setHeader('Cache-Control', 'no-store');
  if (req.method === 'OPTIONS') return res.status(204).end();
  if (!allowed(req)) return respondError(res, 429, 'rate_limited', 'Too many requests. Try again later.', id);
  if (bodyBytes(req) > MAX_BODY_BYTES) return respondError(res, 413, 'payload_too_large', 'Request body must be 512 KiB or smaller.', id);

  const url = new URL(req.url || '/', `https://${req.headers.host || 'localhost'}`);
  if (url.pathname === '/api/v1' || url.pathname === '/api/v1/' || url.pathname === '/api/v1/capabilities') {
    if (req.method !== 'GET') return respondError(res, 405, 'method_not_allowed', 'Use GET for this resource.', id);
    return res.status(200).json({ api_version: 'v1', service: 'BMO Tools API', capabilities, limits: { max_body_bytes: MAX_BODY_BYTES, max_inline_pdf_bytes: MAX_PDF_BYTES, requests_per_minute: RATE_LIMIT_MAX }, authentication: 'none for currently implemented routes' });
  }
  const match = url.pathname.match(/^\/api\/v1\/tools\/([a-z0-9.-]+)$/);
  if (!match) return respondError(res, 404, 'not_found', 'API endpoint not found.', id);
  if (req.method !== 'POST') return respondError(res, 405, 'method_not_allowed', 'Use POST for tools.', id);
  try {
    const result = await runTool(match[1], bodyObject(req));
    return res.status(200).json({ data: result, request_id: id });
  } catch (error) {
    if (error instanceof z.ZodError) return respondError(res, 400, 'invalid_input', 'Input does not match this tool\'s schema.', id);
    if (error instanceof ToolInputError) return respondError(res, 400, 'invalid_input', error.message, id);
    if (error instanceof ToolServiceError) return respondError(res, error.status, error.code, error.message, id);
    if (error instanceof SyntaxError) return respondError(res, 400, 'invalid_json', 'Request body must be valid JSON.', id);
    if (error instanceof Error && error.message === 'UNKNOWN_TOOL') return respondError(res, 404, 'unsupported_tool', 'Tool is not available.', id);
    return respondError(res, 500, 'internal_error', 'The tool could not complete the request.', id);
  }
}
