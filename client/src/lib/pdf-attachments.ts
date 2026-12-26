import {
  PDFArray, PDFDict, PDFDocument, PDFHexString, PDFName, PDFObject, PDFStream, PDFString,
} from 'pdf-lib';

export interface PdfAttachmentLimits {
  maxInputBytes?: number;
  maxAttachments?: number;
  maxAttachmentBytes?: number;
  maxTotalBytes?: number;
  maxTreeDepth?: number;
  maxTreeItems?: number;
}

export interface PdfAttachment {
  name: string;
  bytes: Uint8Array;
}

export interface PdfAttachmentResult {
  attachments: PdfAttachment[];
}

export const DEFAULT_PDF_ATTACHMENT_LIMITS: Required<PdfAttachmentLimits> = {
  maxInputBytes: 32 * 1024 * 1024,
  maxAttachments: 100,
  maxAttachmentBytes: 10 * 1024 * 1024,
  maxTotalBytes: 50 * 1024 * 1024,
  maxTreeDepth: 32,
  maxTreeItems: 10_000,
};

export class PdfAttachmentError extends Error {
  readonly code: string;
  constructor(code: string, message: string) {
    super(message);
    this.name = 'PdfAttachmentError';
    this.code = code;
  }
}

const name = (value: string) => PDFName.of(value);
function limitsOf(input: PdfAttachmentLimits): Required<PdfAttachmentLimits> {
  const result = { ...DEFAULT_PDF_ATTACHMENT_LIMITS, ...input };
  for (const [key, value] of Object.entries(result)) {
    if (!Number.isSafeInteger(value) || value < 0) {
      throw new PdfAttachmentError('invalid-limits', `${key} must be a non-negative safe integer`);
    }
  }
  if (result.maxAttachmentBytes > result.maxTotalBytes) {
    throw new PdfAttachmentError('invalid-limits', 'maxAttachmentBytes cannot exceed maxTotalBytes');
  }
  return result;
}

const MAX_FILENAME_BYTES = 255;

function truncateUtf8(value: string, maxBytes: number): string {
  if (maxBytes <= 0) return '';
  const encoder = new TextEncoder();
  let result = '';
  let used = 0;
  for (const character of value) {
    const bytes = encoder.encode(character).length;
    if (used + bytes > maxBytes) break;
    result += character;
    used += bytes;
  }
  return result;
}

function fitFilename(value: string, suffix = ''): string {
  const dot = value.lastIndexOf('.');
  const stem = dot > 0 ? value.slice(0, dot) : value;
  const extension = dot > 0 ? value.slice(dot) : '';
  const encoder = new TextEncoder();
  const suffixBytes = encoder.encode(suffix).length;
  const extensionBudget = Math.max(0, MAX_FILENAME_BYTES - suffixBytes);
  const fittedExtension = truncateUtf8(extension, extensionBudget);
  const stemBudget = Math.max(0, MAX_FILENAME_BYTES - suffixBytes - encoder.encode(fittedExtension).length);
  return `${truncateUtf8(stem, stemBudget)}${suffix}${fittedExtension}`;
}

function safeName(raw: string, index: number): string {
  let value = raw.normalize('NFC').replace(/[\u0000-\u001f\u007f]/g, '_');
  value = value
    .replace(/[\u202a-\u202e\u2066-\u2069\u200e\u200f\u061c]/g, '')
    .replace(/[\\/:*?"<>|]/g, '_')
    .replace(/\s+/g, ' ')
    .trim()
    .replace(/[. ]+$/g, '');
  if (!value || value === '.' || value === '..') value = `attachment-${index + 1}`;
  if (/^(?:con|prn|aux|nul|com[1-9]|lpt[1-9])(?:\..*)?$/i.test(value)) value = `_${value}`;
  return fitFilename(value);
}

function uniqueName(candidate: string, used: Set<string>): string {
  const key = candidate.toLocaleLowerCase('en-US');
  if (!used.has(key)) {
    used.add(key);
    return candidate;
  }
  const dot = candidate.lastIndexOf('.');
  let n = 2;
  let result: string;
  do {
    result = fitFilename(candidate, `-${n}`);
    n += 1;
  } while (used.has(result.toLocaleLowerCase('en-US')));
  used.add(result.toLocaleLowerCase('en-US'));
  return result;
}

function decodeFileName(object: PDFString | PDFHexString): string {
  try {
    return object.decodeText();
  } catch {
    return object.asString();
  }
}

async function decodeEmbeddedStream(
  stream: PDFStream,
  maxBytes: number,
  exceededCode: 'attachment-too-large' | 'total-too-large' = 'attachment-too-large',
): Promise<Uint8Array> {
  const rawFilter = stream.dict.get(name('Filter'));
  let resolvedFilter: any;
  try {
    resolvedFilter = rawFilter ? stream.dict.context.lookup(rawFilter) : undefined;
  } catch {
    throw new PdfAttachmentError('invalid-filter', 'Embedded-file Filter is invalid');
  }
  const filter: any = resolvedFilter instanceof PDFName ? resolvedFilter : undefined;
  const filters: any = resolvedFilter instanceof PDFArray ? resolvedFilter : undefined;
  let filterName: string | undefined;
  if (rawFilter && !filter && !filters) {
    throw new PdfAttachmentError('invalid-filter', 'Embedded-file Filter must be a PDF name or array');
  }
  if (filter) filterName = filter.asString().replace(/^\//, '');
  else if (filters) {
    if (filters.size() === 0) throw new PdfAttachmentError('invalid-filter', 'Embedded-file Filter array must not be empty');
    if (filters.size() !== 1) throw new PdfAttachmentError('unsupported-filter', 'Only one PDF stream filter is supported');
    let arrayFilter: any;
    try {
      arrayFilter = filters.lookup(0, PDFName);
    } catch {
      throw new PdfAttachmentError('invalid-filter', 'Embedded-file Filter array contains a non-name');
    }
    filterName = arrayFilter.asString().replace(/^\//, '');
  }
  const rawDecodeParms = stream.dict.get(name('DecodeParms'));
  if (rawDecodeParms) {
    let decodeParms: any;
    try {
      decodeParms = stream.dict.context.lookup(rawDecodeParms);
    } catch {
      throw new PdfAttachmentError('unsupported-decode-parms', 'Embedded-file DecodeParms is invalid or unsupported');
    }
    if (decodeParms) {
      throw new PdfAttachmentError('unsupported-decode-parms', 'Embedded-file DecodeParms are not supported');
    }
  }
  const encoded = stream.getContents();
  if (!filterName) {
    if (encoded.length > maxBytes) throw new PdfAttachmentError(exceededCode, 'Attachment exceeds the available decompression limit');
    return encoded.slice();
  }
  if (filterName !== 'FlateDecode' && filterName !== 'Fl') {
    throw new PdfAttachmentError('unsupported-filter', `Unsupported embedded-file filter: ${filterName}`);
  }
  const DecompressionStreamCtor = globalThis.DecompressionStream;
  if (typeof DecompressionStreamCtor !== 'function') {
    throw new PdfAttachmentError('unsupported-decompression', 'This browser does not support DecompressionStream');
  }
  const body = new Blob([encoded as BlobPart]).stream().pipeThrough(new DecompressionStreamCtor('deflate'));
  const reader = body.getReader();
  const chunks: Uint8Array[] = [];
  let total = 0;
  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      if (value.length > maxBytes - total) {
        await reader.cancel('decoded stream exceeds configured limit');
        throw new PdfAttachmentError(exceededCode, 'Attachment exceeds the available decompression limit');
      }
      chunks.push(value);
      total += value.length;
    }
  } catch (error) {
    if (error instanceof PdfAttachmentError) throw error;
    throw new PdfAttachmentError('invalid-stream', 'FlateDecode failed or exceeded the available decompression limit');
  } finally {
    reader.releaseLock();
  }
  const result = new Uint8Array(total);
  let offset = 0;
  for (const chunk of chunks) {
    result.set(chunk, offset);
    offset += chunk.length;
  }
  return result;
}

export async function extractPdfAttachments(
  input: Uint8Array | ArrayBuffer,
  options: PdfAttachmentLimits = {},
): Promise<PdfAttachmentResult> {
  const limits = limitsOf(options);
  const bytes = input instanceof Uint8Array ? input : new Uint8Array(input);
  if (bytes.length === 0 || bytes.length > limits.maxInputBytes) {
    throw new PdfAttachmentError('input-too-large', 'PDF input is empty or exceeds maxInputBytes');
  }
  if (bytes[0] !== 0x25 || bytes[1] !== 0x50 || bytes[2] !== 0x44 || bytes[3] !== 0x46) {
    throw new PdfAttachmentError('invalid-pdf', 'Input is not a PDF');
  }

  let document: PDFDocument;
  try {
    document = await PDFDocument.load(bytes, { throwOnInvalidObject: true, updateMetadata: false });
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    if (/encrypt/i.test(message) || /\/Encrypt\b/.test(new TextDecoder('latin1').decode(bytes))) {
      throw new PdfAttachmentError('encrypted-pdf', 'Encrypted PDFs are not supported');
    }
    throw new PdfAttachmentError('invalid-pdf', `PDF could not be parsed: ${message}`);
  }
  if (document.isEncrypted) throw new PdfAttachmentError('encrypted-pdf', 'Encrypted PDFs are not supported');

  const context = document.context;
  const catalog = document.catalog;
  if (!catalog) throw new PdfAttachmentError('invalid-pdf', 'PDF has no valid catalog');
  const rootNames = catalog.lookupMaybe(name('Names'), PDFDict);
  const embedded = rootNames?.lookupMaybe(name('EmbeddedFiles'), PDFDict);
  if (!embedded) throw new PdfAttachmentError('empty', 'PDF contains no EmbeddedFiles name tree');

  const result: PdfAttachment[] = [];
  const usedNames = new Set<string>();
  const visited = new WeakSet<object>();
  let treeItems = 0;
  let totalBytes = 0;

  const visit = async (node: PDFDict, depth: number): Promise<void> => {
    if (depth > limits.maxTreeDepth) throw new PdfAttachmentError('tree-limit', 'EmbeddedFiles name tree exceeds maxTreeDepth');
    if (visited.has(node)) throw new PdfAttachmentError('tree-cycle', 'EmbeddedFiles name tree contains a cycle');
    visited.add(node);

    const names = node.lookupMaybe(name('Names'), PDFArray);
    if (names) {
      if (names.size() % 2 !== 0) throw new PdfAttachmentError('invalid-tree', 'EmbeddedFiles Names array must contain name/value pairs');
      for (let i = 0; i < names.size(); i += 2) {
        treeItems += 1;
        if (treeItems > limits.maxTreeItems) throw new PdfAttachmentError('tree-limit', 'EmbeddedFiles name tree exceeds maxTreeItems');
        const fileName = names.lookup(i, PDFString, PDFHexString);
        const fileSpec = names.lookup(i + 1, PDFDict);
        const ef = fileSpec.lookupMaybe(name('EF'), PDFDict);
        const stream = ef?.lookupMaybe(name('F'), PDFStream) ?? ef?.lookupMaybe(name('UF'), PDFStream);
        if (!stream) throw new PdfAttachmentError('invalid-filespec', 'Embedded file has no supported EF/F or EF/UF stream');
        if (result.length >= limits.maxAttachments) throw new PdfAttachmentError('attachment-limit', 'PDF exceeds maxAttachments');
        const remainingTotal = limits.maxTotalBytes - totalBytes;
        if (remainingTotal <= 0) throw new PdfAttachmentError('total-too-large', 'Attachments exceed maxTotalBytes');
        const decompressionLimit = Math.min(limits.maxAttachmentBytes, remainingTotal);
        const exceededCode = remainingTotal < limits.maxAttachmentBytes ? 'total-too-large' : 'attachment-too-large';
        const content = await decodeEmbeddedStream(stream, decompressionLimit, exceededCode);
        if (content.length > limits.maxAttachmentBytes) throw new PdfAttachmentError('attachment-too-large', 'Attachment exceeds maxAttachmentBytes');
        totalBytes += content.length;
        if (totalBytes > limits.maxTotalBytes) throw new PdfAttachmentError('total-too-large', 'Attachments exceed maxTotalBytes');
        result.push({ name: uniqueName(safeName(decodeFileName(fileName), result.length), usedNames), bytes: content });
      }
    }

    const kids = node.lookupMaybe(name('Kids'), PDFArray);
    if (kids) {
      for (let i = 0; i < kids.size(); i += 1) {
        treeItems += 1;
        if (treeItems > limits.maxTreeItems) throw new PdfAttachmentError('tree-limit', 'EmbeddedFiles name tree exceeds maxTreeItems');
        const child = kids.lookup(i, PDFDict);
        await visit(child, depth + 1);
      }
    }
  };
  await visit(embedded, 0);
  if (result.length === 0) throw new PdfAttachmentError('empty', 'EmbeddedFiles name tree contains no attachments');
  return { attachments: result };
}
