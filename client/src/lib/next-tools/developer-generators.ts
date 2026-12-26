import type { RunResult } from '../second-tools/common';
import { escapeHtml, escapeXml, makeOutput, outputText } from '../second-tools/common';

export type GeneratorTool = { id: string; op: string };

const htmlOutput = (name: string, html: string) => makeOutput(name, html, 'text/html;charset=utf-8');
const textInput = (values: Record<string, string>) => values.text || values.input || values.code || '';

function indent(level: number) { return '  '.repeat(level); }

/** Convert valid JSON to readable XML. Arrays use repeated <item> elements. */
export function jsonToXml(source: string, rootName = 'root'): string {
  let value: unknown;
  try { value = JSON.parse(source); } catch { throw new Error('Invalid JSON / JSON غير صالح.'); }
  if (!/^[A-Za-z_][\w.-]*$/.test(rootName)) throw new Error('Root name must be a valid XML name.');
  const name = (key: string) => /^[A-Za-z_][\w.-]*$/.test(key) ? key : 'item';
  const render = (key: string, item: unknown, level: number): string => {
    const tag = name(key);
    if (item === null || typeof item !== 'object') return `${indent(level)}<${tag}>${escapeXml(item === null ? '' : String(item))}</${tag}>`;
    if (Array.isArray(item)) {
      if (!item.length) return `${indent(level)}<${tag}/>`;
      return `${indent(level)}<${tag}>\n${item.map((entry) => render('item', entry, level + 1)).join('\n')}\n${indent(level)}</${tag}>`;
    }
    const entries = Object.entries(item as Record<string, unknown>);
    if (!entries.length) return `${indent(level)}<${tag}/>`;
    return `${indent(level)}<${tag}>\n${entries.map(([child, entry]) => render(child, entry, level + 1)).join('\n')}\n${indent(level)}</${tag}>`;
  };
  return `<?xml version="1.0" encoding="UTF-8"?>\n${render(rootName, value, 0)}\n`;
}

function tokenizeMarkup(source: string): string[] {
  return source.replace(/>\s*</g, '><').trim().match(/<!--[\s\S]*?-->|<![^>]*>|<[^>]+>|[^<]+/g) || [];
}

/** Deterministic HTML indentation; does not execute or parse markup in the browser. */
export function htmlFormatter(source: string): string {
  const tokens = tokenizeMarkup(source);
  const lines: string[] = []; let level = 0;
  const voidTags = /^(area|base|br|col|embed|hr|img|input|link|meta|param|source|track|wbr)$/i;
  for (const token of tokens) {
    const value = token.trim(); if (!value) continue;
    if (value.startsWith('</')) { level = Math.max(0, level - 1); lines.push(`${indent(level)}${value}`); }
    else if (value.startsWith('<') || value.startsWith('<!--')) {
      lines.push(`${indent(level)}${value}`);
      const opening = value.match(/^<([A-Za-z][\w:-]*)\b[^>]*>$/);
      if (opening && !value.startsWith('</') && !value.endsWith('/>') && !voidTags.test(opening[1]) && !/^<(script|style)\b/i.test(value)) level += 1;
    } else lines.push(`${indent(level)}${value.replace(/\s+/g, ' ')}`);
  }
  return `${lines.join('\n')}\n`;
}

/** Conservative CSS minification that removes comments and whitespace only outside strings. */
export function cssMinifier(source: string): string {
  let uncommented = ''; let quote = '';
  for (let i = 0; i < source.length; i += 1) {
    const c = source[i]; const n = source[i + 1];
    if (quote) { uncommented += c; if (c === '\\') uncommented += source[++i] || ''; else if (c === quote) quote = ''; }
    else if (c === '"' || c === "'") { quote = c; uncommented += c; }
    else if (c === '/' && n === '*') { i += 2; while (i < source.length && !(source[i] === '*' && source[i + 1] === '/')) i += 1; i += 1; }
    else uncommented += c;
  }
  let result = ''; quote = ''; let pendingSpace = false;
  const punctuation = '{}:;,()>';
  for (let i = 0; i < uncommented.length; i += 1) {
    const c = uncommented[i];
    if (quote) { result += c; if (c === '\\') result += uncommented[++i] || ''; else if (c === quote) quote = ''; }
    else if (c === '"' || c === "'") {
      if (pendingSpace && result && !punctuation.includes(result.at(-1)!) ) result += ' ';
      pendingSpace = false; quote = c; result += c;
    } else if (/\s/.test(c)) pendingSpace = true;
    else {
      if (pendingSpace && result && !punctuation.includes(result.at(-1)!) && !punctuation.includes(c)) result += ' ';
      pendingSpace = false;
      if (c === '}' && result.endsWith(';')) result = result.slice(0, -1);
      result += c;
    }
  }
  return result.trim();
}

function protectSqlSegments(source: string) {
  let prefix = '\u0000SQL_SEGMENT_';
  while (source.includes(prefix)) prefix = `_${prefix}`;
  const segments: string[] = []; let text = '';
  const protect = (start: number, end: number) => {
    const index = segments.push(source.slice(start, end)) - 1;
    text += `${prefix}${index}__`;
  };
  for (let i = 0; i < source.length;) {
    const c = source[i];
    const closing = c === '[' ? ']' : c;
    if (c === "'" || c === '"' || c === '`' || c === '[') {
      const start = i++;
      while (i < source.length) {
        if (source[i] === '\\' && i + 1 < source.length) { i += 2; continue; }
        if (source[i] === closing) {
          if (source[i + 1] === closing) { i += 2; continue; }
          i += 1; break;
        }
        i += 1;
      }
      protect(start, i);
    } else if (source.startsWith('--', i)) {
      const start = i; const newline = source.indexOf('\n', i + 2);
      i = newline < 0 ? source.length : newline + 1;
      protect(start, i);
    } else if (source.startsWith('/*', i)) {
      const start = i; const closingComment = source.indexOf('*/', i + 2);
      i = closingComment < 0 ? source.length : closingComment + 2;
      protect(start, i);
    } else { text += c; i += 1; }
  }
  const pattern = new RegExp(`${prefix}(\\d+)__`, 'g');
  return { text, restore: (value: string) => value.replace(pattern, (_token, index: string) => segments[Number(index)] ?? _token) };
}

/** Basic deterministic SQL layout; literals and comments are preserved, but SQL is not validated or executed. */
export function sqlFormatter(source: string): string {
  const protectedSource = protectSqlSegments(source);
  let sql = protectedSource.text.replace(/\s+/g, ' ').trim(); if (!sql) return '';
  const keywords = ['SELECT','FROM','WHERE','GROUP BY','ORDER BY','HAVING','LIMIT','OFFSET','UNION','VALUES','SET','RETURNING','JOIN','LEFT JOIN','RIGHT JOIN','INNER JOIN','OUTER JOIN','CROSS JOIN','ON','AND','OR'];
  for (const keyword of keywords) sql = sql.replace(new RegExp(`\\s*\\b${keyword.replace(' ', '\\s+')}\\b\\s*`, 'gi'), ` ${keyword} `);
  sql = sql.replace(/\s*,\s*/g, ', ');
  const lines = sql.replace(/^\s+|\s+$/g, '').split(/\s+(?=(?:SELECT|FROM|WHERE|GROUP BY|ORDER BY|HAVING|LIMIT|OFFSET|UNION|VALUES|SET|RETURNING|JOIN|LEFT JOIN|RIGHT JOIN|INNER JOIN|OUTER JOIN|CROSS JOIN)\b)/i);
  const formatted = `${lines.map((line, i) => `${i ? '  ' : ''}${line.trim()}`).join('\n')}${sql.trimEnd().endsWith(';') ? '\n' : ';\n'}`;
  return protectedSource.restore(formatted);
}

const CODE128B = ['11011001100','11001101100','11001100110','10010011000','10010001100','10001001100','10011001000','10011000100','10001100100','11001001000','11001000100','11000100100','10110011100','10011011100','10011001110','10111001100','10011101100','10011100110','11001110010','11001011100','11001001110','11011100100','11001110100','11101101110','11101001100','11100101100','11100100110','11101100100','11100110100','11100110010','11011011000','11011000110','11000110110','10100011000','10001011000','10001000110','10110001000','10001101000','10001100010','11010001000','11000101000','11000100010','10110111000','10110001110','10001101110','10111011000','10111000110','10001110110','11101110110','11010001110','11000101110','11011101000','11011100010','11011101110','11101011000','11101000110','11100010110','11101101000','11101100010','11100011010','11101111010','11001000010','11110001010','10100110000','10100001100','10010110000','10010000110','10000101100','10000100110','10110010000','10110000100','10011010000','10011000010','10000110100','10000110010','11000010010','11001010000','11110111010','11000010100','10001111010','10100111100','10010111100','10010011110','10111100100','10011110100','10011110010','11110100100','11110010100','11110010010','11011011110','11011110110','11110110110','10101111000','10100011110','10001011110','10111101000','10111100010','11110101000','11110100010','10111011110','10111101110','11101011110','11110101110','11010000100','11010010000','11010011100','1100011101011'];

function barcodeSvg(value: string): string {
  if (CODE128B.length !== 107 || CODE128B[106] !== '1100011101011') throw new Error('Code 128B symbol table is unavailable.');
  if (!value || [...value].some((c) => c.charCodeAt(0) < 32 || c.charCodeAt(0) > 127)) throw new Error('Code 128B accepts printable ASCII only.');
  const codes = [104, ...[...value].map((c) => c.charCodeAt(0) - 32)];
  const checksum = codes.reduce((sum, code, i) => sum + code * (i || 1), 0) % 103; codes.push(checksum, 106);
  const pattern = codes.map((code) => CODE128B[code] || '').join('');
  if (!pattern) throw new Error('Could not encode barcode.');
  const moduleWidth = 2; const quiet = 20; const width = pattern.length * moduleWidth + quiet * 2;
  let x = quiet; const bars: string[] = [];
  for (const bit of pattern) { if (bit === '1') bars.push(`<rect x="${x}" y="0" width="${moduleWidth}" height="80"/>`); x += moduleWidth; }
  return `<svg xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${escapeXml(value)}" width="${width}" height="112" viewBox="0 0 ${width} 112"><rect width="100%" height="100%" fill="white"/><g fill="black">${bars.join('')}</g><text x="${width / 2}" y="102" text-anchor="middle" font-family="Arial,sans-serif" font-size="16">${escapeXml(value)}</text></svg>`;
}

type QrOptions = { style?: string; foregroundColor?: string; backgroundColor?: string };

export async function qrSvg(value: string, options: QrOptions = {}, logoDataUri?: string): Promise<string> {
  if (!value.trim()) throw new Error('Enter text for the QR code / أدخل نصًا لرمز QR.');
  const style = options.style === 'rounded' || options.style === 'dots' ? options.style : 'square';
  const foreground = /^#[\da-f]{6}$/i.test(options.foregroundColor || '') ? options.foregroundColor! : '#111827';
  const background = /^#[\da-f]{6}$/i.test(options.backgroundColor || '') ? options.backgroundColor! : '#ffffff';
  if (logoDataUri && !/^data:image\/png;base64,[A-Za-z\d+/]+=*$/i.test(logoDataUri)) {
    throw new Error('The logo image could not be prepared / تعذر تجهيز صورة الشعار.');
  }
  // qrcode@1.5.4 is installed in this project but ships without TypeScript declarations.
  // @ts-expect-error qrcode exposes create() in its browser-compatible entry point without bundled types.
  const module = await import('qrcode') as { create: (text: string, options: { errorCorrectionLevel: 'H' }) => { modules: { size: number; get: (row: number, column: number) => number | boolean } } };
  const qr = module.create(value, { errorCorrectionLevel: 'H' });
  const size = qr.modules.size;
  const margin = 4;
  const viewSize = size + margin * 2;
  const cells: string[] = [];
  const isFinderCell = (row: number, column: number) => (row < 7 && column < 7)
    || (row < 7 && column >= size - 7)
    || (row >= size - 7 && column < 7);
  for (let row = 0; row < size; row += 1) {
    for (let column = 0; column < size; column += 1) {
      if (!qr.modules.get(row, column)) continue;
      const x = column + margin;
      const y = row + margin;
      if (style === 'dots' && !isFinderCell(row, column)) {
        cells.push(`<circle cx="${x + 0.5}" cy="${y + 0.5}" r="0.36" fill="${foreground}"/>`);
      } else if (style === 'rounded' && !isFinderCell(row, column)) {
        cells.push(`<rect x="${x + 0.04}" y="${y + 0.04}" width="0.92" height="0.92" rx="0.24" fill="${foreground}"/>`);
      } else {
        cells.push(`<rect x="${x}" y="${y}" width="1" height="1" fill="${foreground}"/>`);
      }
    }
  }
  let logo = '';
  if (logoDataUri) {
    const logoSize = size * 0.17;
    const plateSize = size * 0.23;
    const center = margin + size / 2;
    logo = `<rect x="${center - plateSize / 2}" y="${center - plateSize / 2}" width="${plateSize}" height="${plateSize}" rx="${plateSize * 0.16}" fill="${background}"/><image href="${logoDataUri}" xlink:href="${logoDataUri}" x="${center - logoSize / 2}" y="${center - logoSize / 2}" width="${logoSize}" height="${logoSize}" preserveAspectRatio="xMidYMid meet"/>`;
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" role="img" aria-label="QR code" width="720" height="720" viewBox="0 0 ${viewSize} ${viewSize}"><rect width="100%" height="100%" fill="${background}"/>${cells.join('')}${logo}</svg>`;
}

async function qrLogoDataUri(file: File): Promise<string> {
  if (!['image/png', 'image/jpeg', 'image/webp'].includes(file.type.toLowerCase())) {
    throw new Error('Choose a PNG, JPG or WebP logo image / اختر صورة شعار بصيغة PNG أو JPG أو WebP.');
  }
  if (file.size > 5 * 1024 * 1024) throw new Error('The logo image must be 5 MiB or smaller / يجب ألا يتجاوز حجم صورة الشعار 5 ميبيبايت.');
  if (typeof createImageBitmap !== 'function') throw new Error('This browser cannot process the logo image / هذا المتصفح لا يدعم معالجة صورة الشعار.');
  const bitmap = await createImageBitmap(file);
  try {
    if (bitmap.width * bitmap.height > 20_000_000) throw new Error('The decoded logo image must be at most 20 megapixels / يجب ألا تتجاوز دقة صورة الشعار 20 ميغابكسل.');
    const scale = Math.min(1, 320 / Math.max(bitmap.width, bitmap.height));
    const canvas = document.createElement('canvas');
    canvas.width = Math.max(1, Math.round(bitmap.width * scale));
    canvas.height = Math.max(1, Math.round(bitmap.height * scale));
    const context = canvas.getContext('2d');
    if (!context) throw new Error('Could not process the logo image / تعذرت معالجة صورة الشعار.');
    context.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
    return canvas.toDataURL('image/png');
  } finally {
    bitmap.close();
  }
}

function parseItems(values: Record<string, string>) {
  const raw = values.items || values.lineItems || '[]';
  try { const parsed = JSON.parse(raw); if (!Array.isArray(parsed)) throw new Error(); return parsed.slice(0, 100).map((item) => ({ description: String(item.description ?? item.name ?? ''), quantity: Number(item.quantity ?? 1) || 0, price: Number(item.price ?? item.unitPrice ?? 0) || 0 })); }
  catch { throw new Error('Line items must be a JSON array / يجب أن تكون البنود مصفوفة JSON.'); }
}

const documentThemes = {
  ocean: { primary: '#2563eb', soft: '#eff6ff', border: '#bfdbfe' },
  forest: { primary: '#047857', soft: '#ecfdf5', border: '#a7f3d0' },
  rose: { primary: '#be123c', soft: '#fff1f2', border: '#fecdd3' },
} as const;

function documentTheme(value: string | undefined) {
  return documentThemes[value as keyof typeof documentThemes] ?? documentThemes.ocean;
}

export function invoiceGenerator(values: Record<string, string>): string {
  const theme = documentTheme(values.theme);
  const items = parseItems(values); const subtotal = items.reduce((sum, item) => sum + item.quantity * item.price, 0); const tax = subtotal * ((Number(values.tax || 0) || 0) / 100); const total = subtotal + tax;
  const money = (n: number) => `${escapeHtml(values.currency || '$')}${n.toFixed(2)}`;
  return `<!doctype html><html><head><meta charset="utf-8"><title>Invoice</title><style>body{font:16px Arial;margin:40px;color:#172033;border-top:8px solid ${theme.primary};padding-top:24px}h1{color:${theme.primary}}table{border-collapse:collapse;width:100%;margin-top:24px}th,td{border-bottom:1px solid ${theme.border};padding:10px;text-align:left}th{background:${theme.soft};color:${theme.primary}}.total{text-align:right;font-size:20px;font-weight:bold;color:${theme.primary}}@media print{button{display:none}}</style></head><body><button onclick="print()">Print</button><h1>Invoice</h1><p><strong>From:</strong> ${escapeHtml(values.from || '')}<br><strong>To:</strong> ${escapeHtml(values.to || '')}<br><strong>Invoice #:</strong> ${escapeHtml(values.invoiceNumber || values.number || '')}<br><strong>Date:</strong> ${escapeHtml(values.date || new Date().toISOString().slice(0, 10))}</p><table><thead><tr><th>Description</th><th>Qty</th><th>Price</th><th>Total</th></tr></thead><tbody>${items.map((item) => `<tr><td>${escapeHtml(item.description)}</td><td>${item.quantity}</td><td>${money(item.price)}</td><td>${money(item.quantity * item.price)}</td></tr>`).join('')}</tbody></table><p class="total">Subtotal: ${money(subtotal)}<br>Tax: ${money(tax)}<br>Total: ${money(total)}</p><p>${escapeHtml(values.notes || '')}</p></body></html>`;
}

export function resumeGenerator(values: Record<string, string>): string {
  const theme = documentTheme(values.theme);
  const list = (key: string) => (values[key] || '').split(/\r?\n/).map((line) => line.trim()).filter(Boolean).map((line) => `<li>${escapeHtml(line)}</li>`).join('');
  return `<!doctype html><html><head><meta charset="utf-8"><title>${escapeHtml(values.name || 'Resume')}</title><style>body{font:15px Arial;max-width:820px;margin:40px auto;color:#172033;line-height:1.5;border-top:8px solid ${theme.primary};padding:24px 24px 0}h1{margin-bottom:0;color:${theme.primary}}h2{border-bottom:2px solid ${theme.border};padding-bottom:4px;color:${theme.primary}}ul{padding-left:22px}@media print{body{margin:20px;padding-top:18px}}</style></head><body><button onclick="print()">Print</button><h1>${escapeHtml(values.name || '')}</h1><p>${escapeHtml(values.title || '')}<br>${escapeHtml(values.email || '')} ${escapeHtml(values.phone || '')} ${escapeHtml(values.location || '')}</p><p>${escapeHtml(values.summary || '')}</p><h2>Experience</h2><ul>${list('experience')}</ul><h2>Education</h2><ul>${list('education')}</ul><h2>Skills</h2><ul>${list('skills')}</ul></body></html>`;
}

export async function runNextDevGeneratorTool(tool: GeneratorTool, files: File[], values: Record<string, string>): Promise<RunResult> {
  const op = tool.op;
  if (op === 'jsonToXml') return { files: [outputText('converted.xml', jsonToXml(textInput(values), values.root || 'root'), 'application/xml;charset=utf-8')], summary: 'JSON converted to XML locally / تم تحويل JSON إلى XML محليًا.' };
  if (op === 'htmlFormatter') return { files: [outputText('formatted.html', htmlFormatter(textInput(values)), 'text/html;charset=utf-8')], summary: 'HTML formatted locally / تم تنسيق HTML محليًا.' };
  if (op === 'cssMinifier') return { files: [outputText('minified.css', cssMinifier(textInput(values)), 'text/css;charset=utf-8')], summary: 'CSS minified locally / تم تصغير CSS محليًا.' };
  if (op === 'sqlFormatter') return { files: [outputText('formatted.sql', sqlFormatter(textInput(values)), 'text/plain;charset=utf-8')], summary: 'SQL formatted locally; formatting only, not validation / تم تنسيق SQL محليًا؛ التنسيق فقط وليس التحقق.' };
  if (op === 'invoiceGenerator' || op === 'invoice') return { files: [htmlOutput('invoice.html', invoiceGenerator(values))], summary: 'Printable invoice HTML generated locally / تم إنشاء فاتورة HTML قابلة للطباعة محليًا.' };
  if (op === 'resumeGenerator' || op === 'resume') return { files: [htmlOutput('resume.html', resumeGenerator(values))], summary: 'Printable resume HTML generated locally / تم إنشاء سيرة ذاتية HTML قابلة للطباعة محليًا.' };
  if (op === 'barcodeGenerator' || op === 'barcode') { const svg = barcodeSvg(values.text || values.value || ''); return { files: [outputText('barcode.svg', svg, 'image/svg+xml')], summary: 'Valid Code 128B barcode SVG generated locally / تم إنشاء باركود Code 128B صالح محليًا.' }; }
  if (op === 'qrGenerator' || op === 'qrCode') {
    const logoDataUri = files[0] ? await qrLogoDataUri(files[0]) : undefined;
    const svg = await qrSvg(values.text || values.value || '', values, logoDataUri);
    return { files: [outputText('qrcode.svg', svg, 'image/svg+xml')], summary: 'Styled QR code SVG generated locally; logo image embedded when selected / تم إنشاء رمز QR منسق بصيغة SVG محليًا، مع تضمين الشعار عند اختياره.' };
  }
  throw new Error(`Unsupported developer generator operation: ${op}`);
}

export { barcodeSvg };
