import type { PDFDocumentProxy } from 'pdfjs-dist/types/src/display/api';

export const PDF_PAGE_TEXT_SEARCH_LIMITS = {
  maxInputBytes: 64 * 1024 * 1024,
  maxPages: 10_000,
  maxTextUnits: 4_000_000,
  maxMatches: 10_000,
  maxSnippetCharacters: 240,
  maxOutputCharacters: 2_000_000,
} as const;

export type PdfSearchInput = ArrayBuffer | Uint8Array | Blob;
export type PdfPageSelection = 'all' | string | readonly number[];

export type PdfPageTextSearchOptions = {
  phrase: string;
  pages?: PdfPageSelection;
  caseSensitive?: boolean;
  snippetCharacters?: number;
};

export type PdfPageTextSearchMatch = {
  page: number;
  count: number;
  snippets: string[];
};

export type PdfPageTextSearchReport = {
  phrase: string;
  caseSensitive: boolean;
  pagesSearched: number[];
  totalMatches: number;
  pages: PdfPageTextSearchMatch[];
};

export class PdfPageTextSearchError extends Error {
  readonly code: 'invalid-input' | 'input-too-large' | 'invalid-options' | 'invalid-pages' | 'invalid-pdf' | 'too-many-pages' | 'text-too-large' | 'output-too-large';

  constructor(message: string, code: PdfPageTextSearchError['code']) {
    super(message);
    this.name = 'PdfPageTextSearchError';
    this.code = code;
  }
}

let workerUrl: string | undefined;

async function loadPdfJs(): Promise<any> {
  const pdfjs: any = await import('pdfjs-dist/legacy/build/pdf.mjs');
  if (!workerUrl) {
    try {
      const worker = await import('pdfjs-dist/legacy/build/pdf.worker.min.mjs?url');
      workerUrl = worker.default;
      pdfjs.GlobalWorkerOptions.workerSrc = workerUrl;
    } catch {
      // PDF.js can use its fallback worker in non-bundled test environments.
    }
  }
  return pdfjs;
}

function validateLimits(): void {
  for (const value of Object.values(PDF_PAGE_TEXT_SEARCH_LIMITS)) {
    if (!Number.isSafeInteger(value) || value < 1) throw new PdfPageTextSearchError('Built-in search limits are invalid.', 'invalid-options');
  }
}

async function inputBytes(input: PdfSearchInput): Promise<Uint8Array> {
  const size = input instanceof Uint8Array || input instanceof ArrayBuffer ? input.byteLength : typeof Blob !== 'undefined' && input instanceof Blob ? input.size : undefined;
  if (size === undefined) throw new PdfPageTextSearchError('PDF input must be an ArrayBuffer, Uint8Array, or Blob/File.', 'invalid-input');
  if (!size) throw new PdfPageTextSearchError('PDF input is empty.', 'invalid-input');
  if (size > PDF_PAGE_TEXT_SEARCH_LIMITS.maxInputBytes) throw new PdfPageTextSearchError('PDF input exceeds the 64 MiB limit.', 'input-too-large');
  let bytes: Uint8Array;
  if (input instanceof Uint8Array) {
    bytes = new Uint8Array(input);
  } else if (input instanceof ArrayBuffer) {
    bytes = new Uint8Array(input);
  } else if (typeof Blob !== 'undefined' && input instanceof Blob) {
    bytes = new Uint8Array(await input.arrayBuffer());
  } else {
    throw new PdfPageTextSearchError('PDF input must be an ArrayBuffer, Uint8Array, or Blob/File.', 'invalid-input');
  }
  return bytes;
}

function pageSelection(selection: PdfPageSelection | undefined, pageCount: number): number[] {
  if (selection === undefined || selection === 'all') return Array.from({ length: pageCount }, (_, index) => index + 1);
  if (Array.isArray(selection)) {
    if (!selection.length || selection.length > PDF_PAGE_TEXT_SEARCH_LIMITS.maxPages) throw new PdfPageTextSearchError('pages must contain 1–10,000 page numbers.', 'invalid-pages');
    const pages = [...selection];
    if (pages.some((page) => !Number.isSafeInteger(page) || page < 1 || page > pageCount)) throw new PdfPageTextSearchError(`pages must contain 1-based page numbers from 1 to ${pageCount}.`, 'invalid-pages');
    return [...new Set(pages)];
  }
  if (typeof selection !== 'string' || !selection.trim()) throw new PdfPageTextSearchError('pages must be "all", a range string, or an array of 1-based page numbers.', 'invalid-pages');
  if (selection.length > 10_000) throw new PdfPageTextSearchError('Page selection must not exceed 10,000 characters.', 'invalid-pages');
  const result = new Set<number>();
  for (const part of selection.split(',')) {
    const token = part.trim();
    const range = /^(\d+)(?:\s*-\s*(\d+))?$/.exec(token);
    if (!range) throw new PdfPageTextSearchError(`Invalid page range: ${token || '(empty)'}.`, 'invalid-pages');
    const first = Number(range[1]);
    const last = range[2] === undefined ? first : Number(range[2]);
    if (!Number.isSafeInteger(first) || !Number.isSafeInteger(last) || first < 1 || last < first || last > pageCount) throw new PdfPageTextSearchError(`Page range must stay between 1 and ${pageCount}.`, 'invalid-pages');
    for (let page = first; page <= last; page += 1) result.add(page);
  }
  return [...result];
}

function normalizeText(items: Array<{ str?: string; hasEOL?: boolean }>): string {
  const pieces: string[] = [];
  for (const item of items) {
    if (typeof item.str !== 'string') continue;
    pieces.push(item.str, item.hasEOL ? '\n' : ' ');
  }
  return pieces.join('').replace(/[ \t]+\n/g, '\n').replace(/[ \t]{2,}/g, ' ').trim();
}

function snippets(text: string, phrase: string, offsets: number[], size: number): string[] {
  const half = Math.floor((size - phrase.length) / 2);
  return offsets.map((offset) => {
    const start = Math.max(0, offset - half);
    const end = Math.min(text.length, offset + phrase.length + half);
    const prefix = start > 0 ? '…' : '';
    const suffix = end < text.length ? '…' : '';
    return `${prefix}${text.slice(start, end)}${suffix}`;
  });
}

/** Search selectable PDF text locally. Page numbers are document order and 1-based; OCR is not performed. */
export async function searchPdfPageText(input: PdfSearchInput, options: PdfPageTextSearchOptions): Promise<PdfPageTextSearchReport> {
  validateLimits();
  if (!options || typeof options !== 'object' || typeof options.phrase !== 'string' || !options.phrase.length) throw new PdfPageTextSearchError('phrase must be a non-empty string.', 'invalid-options');
  if (options.phrase.length > PDF_PAGE_TEXT_SEARCH_LIMITS.maxSnippetCharacters) throw new PdfPageTextSearchError('phrase is too long for bounded snippets.', 'invalid-options');
  if (options.caseSensitive !== undefined && typeof options.caseSensitive !== 'boolean') throw new PdfPageTextSearchError('caseSensitive must be boolean.', 'invalid-options');
  const caseSensitive = options.caseSensitive ?? false;
  const snippetSize = options.snippetCharacters ?? PDF_PAGE_TEXT_SEARCH_LIMITS.maxSnippetCharacters;
  if (!Number.isSafeInteger(snippetSize) || snippetSize < Math.max(phraseLength(options.phrase), 1) || snippetSize > PDF_PAGE_TEXT_SEARCH_LIMITS.maxSnippetCharacters) throw new PdfPageTextSearchError(`snippetCharacters must be a safe integer between the phrase length and ${PDF_PAGE_TEXT_SEARCH_LIMITS.maxSnippetCharacters}.`, 'invalid-options');
  const bytes = await inputBytes(input);
  const pdfjs = await loadPdfJs();
  let document: PDFDocumentProxy;
  try {
    document = await pdfjs.getDocument({ data: bytes }).promise;
  } catch {
    throw new PdfPageTextSearchError('PDF could not be opened; it may be damaged, password-protected, or unsupported.', 'invalid-pdf');
  }
  try {
    if (!Number.isSafeInteger(document.numPages) || document.numPages < 1) throw new PdfPageTextSearchError('PDF contains no pages.', 'invalid-pdf');
    if (document.numPages > PDF_PAGE_TEXT_SEARCH_LIMITS.maxPages) throw new PdfPageTextSearchError('PDF exceeds the 10,000 page limit.', 'too-many-pages');
    const selectedPages = pageSelection(options.pages, document.numPages);
    // Escape every metacharacter: user input is a literal phrase, never a regex.
    // Regex match offsets refer to the original text even when case folding differs in length.
    const literal = options.phrase.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const results: PdfPageTextSearchMatch[] = [];
    let textUnits = 0;
    let totalMatches = 0;
    let outputCharacters = 0;
    for (const pageNumber of selectedPages) {
      const page = await document.getPage(pageNumber);
      try {
        const content = await page.getTextContent();
        const text = normalizeText(content.items as Array<{ str?: string; hasEOL?: boolean }>);
        textUnits += text.length;
        if (textUnits > PDF_PAGE_TEXT_SEARCH_LIMITS.maxTextUnits) throw new PdfPageTextSearchError('Extracted text exceeds the 4,000,000 UTF-16 unit limit.', 'text-too-large');
        const offsets: number[] = [];
        const matcher = new RegExp(literal, caseSensitive ? 'gu' : 'giu');
        for (const match of text.matchAll(matcher)) {
          offsets.push(match.index!);
          totalMatches += 1;
          if (totalMatches > PDF_PAGE_TEXT_SEARCH_LIMITS.maxMatches) throw new PdfPageTextSearchError('Search results exceed the 10,000 match limit.', 'output-too-large');
        }
        if (offsets.length) {
          const pageSnippets = snippets(text, options.phrase, offsets, snippetSize);
          outputCharacters += pageSnippets.reduce((sum, snippet) => sum + snippet.length, 0);
          if (outputCharacters > PDF_PAGE_TEXT_SEARCH_LIMITS.maxOutputCharacters) throw new PdfPageTextSearchError('Search snippets exceed the 2,000,000 character output limit.', 'output-too-large');
          results.push({ page: pageNumber, count: offsets.length, snippets: pageSnippets });
        }
      } finally {
        page.cleanup?.();
      }
    }
    return { phrase: options.phrase, caseSensitive, pagesSearched: selectedPages, totalMatches, pages: results };
  } finally {
    await document.destroy();
  }
}

function phraseLength(phrase: string): number {
  return phrase.length;
}
