import JSZip from 'jszip';

export const epubToTextLimits = {
  maxInputBytes: 50 * 1024 * 1024,
  maxEntries: 200,
  maxCompressedBytes: 50 * 1024 * 1024,
  maxUncompressedBytes: 200 * 1024 * 1024,
  maxEntryUncompressedBytes: 25 * 1024 * 1024,
  maxTextBytes: 25 * 1024 * 1024,
  maxSpineItems: 100,
} as const;

export type EpubInput = ArrayBuffer | Uint8Array | Blob;

export interface EpubToTextOptions {
  limits?: Partial<typeof epubToTextLimits>;
}

export interface EpubTextResult {
  text: string;
  title?: string;
  language?: string;
  spineItems: number;
}

class EpubError extends Error {
  constructor(message: string) {
    super(`Invalid or unsafe EPUB: ${message}`);
    this.name = 'EpubError';
  }
}

function limitsOf(options?: EpubToTextOptions): typeof epubToTextLimits {
  const limits = { ...epubToTextLimits, ...(options?.limits ?? {}) };
  for (const [name, value] of Object.entries(limits)) {
    if (!Number.isSafeInteger(value) || value < 1) throw new EpubError(`invalid ${name} limit`);
  }
  return limits;
}

function asBytes(input: EpubInput): Promise<Uint8Array> {
  if (input instanceof Uint8Array) return Promise.resolve(input);
  if (input instanceof ArrayBuffer) return Promise.resolve(new Uint8Array(input));
  if (typeof Blob !== 'undefined' && input instanceof Blob) return input.arrayBuffer().then((bytes) => new Uint8Array(bytes));
  throw new EpubError('input must be an ArrayBuffer, Uint8Array, or Blob');
}

function safePath(value: string, label: string): string {
  let decoded: string;
  try {
    decoded = decodeURIComponent(value);
  } catch {
    throw new EpubError(`${label} is not valid percent-encoding`);
  }
  if (!decoded || decoded.includes('\0') || decoded.includes('\\') || decoded.startsWith('/') || /^[A-Za-z]:/.test(decoded)) {
    throw new EpubError(`${label} is an unsafe path`);
  }
  const parts = decoded.split('/');
  const result: string[] = [];
  for (const part of parts) {
    if (!part || part === '.') continue;
    if (part === '..') throw new EpubError(`${label} escapes the EPUB root`);
    result.push(part);
  }
  if (!result.length) throw new EpubError(`${label} is empty`);
  return result.join('/');
}

function resolvePath(basePath: string, href: string, label: string): string {
  if (!href || href.includes('#') || /^[a-z][a-z\d+.-]*:/i.test(href) || href.startsWith('//')) {
    throw new EpubError(`${label} is not a relative ZIP path`);
  }
  const base = basePath.includes('/') ? basePath.slice(0, basePath.lastIndexOf('/') + 1) : '';
  return safePath(`${base}${href}`, label);
}

function element(root: Document | Element, name: string): Element | null {
  const wanted = name.toLowerCase();
  return Array.from(root.getElementsByTagName('*')).find((node) => (node.localName || node.tagName).toLowerCase() === wanted) ?? null;
}

function elements(root: Document | Element, name: string): Element[] {
  const wanted = name.toLowerCase();
  return Array.from(root.getElementsByTagName('*')).filter((node) => (node.localName || node.tagName).toLowerCase() === wanted);
}

function parseXml(source: string, label: string): Document {
  if (typeof DOMParser === 'undefined') throw new EpubError('DOMParser is unavailable; run this helper in a browser');
  const document = new DOMParser().parseFromString(source, 'application/xml');
  if (!document.documentElement || document.getElementsByTagName('parsererror').length) throw new EpubError(`${label} is malformed XML`);
  return document;
}

function readText(node: Node): string {
  return (node.textContent ?? '').replace(/\u00a0/g, ' ');
}

function htmlToText(source: string, label: string): string {
  if (typeof DOMParser === 'undefined') throw new EpubError('DOMParser is unavailable; run this helper in a browser');
  const document = new DOMParser().parseFromString(source, 'text/html');
  const root = document.body ?? document.documentElement;
  if (!root) throw new EpubError(`${label} has no readable document body`);
  for (const tag of ['script', 'style', 'noscript', 'template', 'iframe', 'object', 'embed']) {
    for (const node of Array.from(document.getElementsByTagName(tag))) node.parentNode?.removeChild(node);
  }
  const block = new Set(['address', 'article', 'aside', 'blockquote', 'div', 'dl', 'dt', 'dd', 'figure', 'figcaption', 'footer', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'header', 'hr', 'li', 'main', 'nav', 'ol', 'p', 'pre', 'section', 'table', 'tr', 'ul']);
  const lines: string[] = [];
  const visit = (node: Node): void => {
    if (node.nodeType === 3) {
      const value = readText(node).replace(/\s+/g, ' ');
      if (value.trim()) lines.push(value);
      return;
    }
    if (node.nodeType !== 1) return;
    const current = node as Element;
    const name = (current.localName || current.tagName).toLowerCase();
    if (name === 'br') { lines.push('\n'); return; }
    const before = block.has(name);
    if (before) lines.push('\n');
    for (const child of Array.from(current.childNodes)) visit(child);
    if (before) lines.push('\n');
  };
  visit(root);
  return lines.join('').replace(/[ \t]*\n[ \t]*/g, '\n').replace(/\n{3,}/g, '\n\n').trim();
}

function zipObject(zip: JSZip, path: string, label: string): JSZip.JSZipObject {
  const file = zip.file(path);
  if (!file || file.dir) throw new EpubError(`${label} is missing`);
  return file;
}

async function readEntry(file: JSZip.JSZipObject, limits: typeof epubToTextLimits, label: string): Promise<string> {
  const bytes = await file.async('uint8array');
  if (bytes.byteLength > limits.maxEntryUncompressedBytes) throw new EpubError(`${label} exceeds the per-entry limit`);
  return new TextDecoder('utf-8', { fatal: true }).decode(bytes);
}

export async function epubToText(input: EpubInput, options?: EpubToTextOptions): Promise<EpubTextResult> {
  const limits = limitsOf(options);
  const bytes = await asBytes(input);
  if (bytes.byteLength > limits.maxInputBytes) throw new EpubError('compressed input exceeds the limit');
  let zip: JSZip;
  try {
    zip = await JSZip.loadAsync(bytes, { checkCRC32: true, createFolders: false });
  } catch (error) {
    throw new EpubError(error instanceof Error ? error.message : 'unsupported, corrupt, or encrypted ZIP');
  }
  const files = Object.values(zip.files);
  if (files.length > limits.maxEntries) throw new EpubError('too many ZIP entries');
  let compressed = 0;
  let uncompressed = 0;
  for (const file of files) {
    const name = safePath(file.unsafeOriginalName || file.name, 'ZIP entry');
    if (name !== file.name && zip.file(name)) throw new EpubError('duplicate ZIP paths');
    const data = (file as JSZip.JSZipObject & { _data?: { compressedSize?: number; uncompressedSize?: number } })._data;
    const compressedSize = data?.compressedSize ?? 0;
    const uncompressedSize = data?.uncompressedSize ?? 0;
    if (!Number.isSafeInteger(compressedSize) || !Number.isSafeInteger(uncompressedSize)) throw new EpubError('invalid ZIP entry sizes');
    compressed += compressedSize; uncompressed += uncompressedSize;
    if (compressed > limits.maxCompressedBytes || uncompressed > limits.maxUncompressedBytes) throw new EpubError('ZIP expansion exceeds the limit');
    if (uncompressedSize > limits.maxEntryUncompressedBytes) throw new EpubError('ZIP entry exceeds the per-entry limit');
  }
  const container = parseXml(await readEntry(zipObject(zip, 'META-INF/container.xml', 'META-INF/container.xml'), limits, 'container.xml'), 'container.xml');
  const rootfile = element(container, 'rootfile');
  const opfPath = rootfile?.getAttribute('full-path');
  if (!opfPath) throw new EpubError('container.xml has no rootfile full-path');
  const normalizedOpfPath = safePath(opfPath, 'OPF path');
  const opf = parseXml(await readEntry(zipObject(zip, normalizedOpfPath, 'OPF package'), limits, 'OPF package'), 'OPF package');
  const manifest = element(opf, 'manifest');
  const spine = element(opf, 'spine');
  if (!manifest || !spine) throw new EpubError('OPF manifest or spine is missing');
  const manifestById = new Map<string, { path: string; mediaType: string }>();
  for (const item of elements(manifest, 'item')) {
    const id = item.getAttribute('id'); const href = item.getAttribute('href'); const mediaType = item.getAttribute('media-type');
    if (!id || !href || !mediaType || manifestById.has(id)) throw new EpubError('OPF manifest contains an invalid or duplicate item');
    if (!/^application\/(xhtml\+xml|html)|text\/html$/i.test(mediaType)) continue;
    manifestById.set(id, { path: resolvePath(normalizedOpfPath, href, 'manifest href'), mediaType: mediaType.toLowerCase() });
  }
  const itemrefs = elements(spine, 'itemref');
  if (!itemrefs.length || itemrefs.length > limits.maxSpineItems) throw new EpubError('OPF spine is empty or too large');
  const chunks: string[] = [];
  let textBytes = 0;
  for (const itemref of itemrefs) {
    const idref = itemref.getAttribute('idref');
    const item = idref ? manifestById.get(idref) : undefined;
    if (!item) throw new EpubError('spine references a missing or unsupported manifest item');
    const text = htmlToText(await readEntry(zipObject(zip, item.path, `spine item ${idref}`), limits, `spine item ${idref}`), `spine item ${idref}`);
    textBytes += new TextEncoder().encode(text).byteLength;
    if (textBytes > limits.maxTextBytes) throw new EpubError('plain-text output exceeds the limit');
    if (text) chunks.push(text);
  }
  const metadata = element(opf, 'metadata');
  const titleNode = metadata ? element(metadata, 'title') : null;
  const languageNode = metadata ? element(metadata, 'language') : null;
  const title = titleNode ? readText(titleNode).trim() || undefined : undefined;
  const language = languageNode ? readText(languageNode).trim() || undefined : undefined;
  return { text: chunks.join('\n\n'), title, language, spineItems: itemrefs.length };
}
