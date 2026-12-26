export type MarkdownLinkKind = 'inline' | 'reference';

export interface MarkdownExtractedLink {
  /** The source syntax that produced this item. */
  kind: MarkdownLinkKind;
  /** True for ![alt](...) and image references. */
  isImage: boolean;
  /** Link destination, with surrounding angle brackets and backslash escapes removed. */
  url: string;
  /** Link label/alt text, with Markdown backslash escapes removed. */
  text: string;
  /** Optional inline/reference title. */
  title?: string;
  /** Normalized reference label when kind is reference. */
  referenceId?: string;
  /** One-based source line. */
  line: number;
}

export interface MarkdownLinkExtractorOptions {
  maxInputCharacters?: number;
  maxLinks?: number;
}

export interface MarkdownLinkExtractionResult {
  links: MarkdownExtractedLink[];
  /** Definitions are not returned as links; this is useful to show what was resolved. */
  referenceCount: number;
}

export const markdownLinkExtractorLimits = {
  maxInputCharacters: 1_000_000,
  maxLinks: 10_000,
  maxResultCharacters: 2_000_000,
} as const;

export class MarkdownLinkExtractorError extends Error {
  readonly code: 'invalid-input' | 'input-too-large' | 'too-many-links' | 'work-limit-exceeded' | 'output-too-large';

  constructor(code: MarkdownLinkExtractorError['code'], message: string) {
    super(message);
    this.name = 'MarkdownLinkExtractorError';
    this.code = code;
  }
}

const escapePattern = /\\([\\`*{}\[\]()#+.!_>~-])/g;
const normalizeLabel = (value: string) => unescapeMarkdown(value).replace(/\s+/g, ' ').trim().toLowerCase();
const unescapeMarkdown = (value: string) => value.replace(escapePattern, '$1');

function fail(code: MarkdownLinkExtractorError['code'], english: string, arabic: string): never {
  throw new MarkdownLinkExtractorError(code, `${english} — ${arabic}`);
}

/** One shared budget covers every character loop, including helper scans. */
class WorkBudget {
  private used = 0;
  constructor(readonly limit: number) {}

  step(count = 1): void {
    this.used += count;
    if (this.used > this.limit) {
      fail('work-limit-exceeded', `Markdown processing exceeded the ${this.limit.toLocaleString()} work-unit limit`, `تجاوزت معالجة Markdown حد العمل البالغ ${this.limit.toLocaleString()} وحدة`);
    }
  }
}

function isWhitespace(value: string | undefined, budget: WorkBudget): boolean {
  budget.step();
  return /\s/.test(value ?? '');
}

function findClosingBracket(source: string, open: number, budget: WorkBudget): number {
  let depth = 0;
  for (let i = open; i < source.length; i += 1) {
    budget.step();
    if (source[i] === '\\') { budget.step(); i += 1; continue; }
    if (source[i] === '[') depth += 1;
    if (source[i] === ']' && --depth === 0) return i;
  }
  return -1;
}

function parseDestination(source: string, start: number, budget: WorkBudget): { url: string; title?: string; end: number } | undefined {
  let i = start;
  while (isWhitespace(source[i], budget)) i += 1;
  if (source[i] === '<') {
    let close = i + 1;
    for (; close < source.length; close += 1) {
      budget.step();
      if (source[close] === '\\') { budget.step(); close += 1; continue; }
      if (source[close] === '>') break;
    }
    if (close >= source.length) return undefined;
    const url = unescapeMarkdown(source.slice(i + 1, close));
    i = close + 1;
    while (isWhitespace(source[i], budget)) i += 1;
    const title = parseTitle(source, i, budget);
    return { url, ...(title ? { title: title.value } : {}), end: title ? title.end : i };
  }
  const begin = i;
  let depth = 0;
  for (; i < source.length; i += 1) {
    budget.step();
    if (source[i] === '\\') { budget.step(); i += 1; continue; }
    if (source[i] === '(') depth += 1;
    else if (source[i] === ')') {
      if (depth === 0) break;
      depth -= 1;
    } else if (isWhitespace(source[i], budget) && depth === 0) break;
  }
  if (i === begin) return undefined;
  const url = unescapeMarkdown(source.slice(begin, i));
  while (isWhitespace(source[i], budget)) i += 1;
  const title = parseTitle(source, i, budget);
  return { url, ...(title ? { title: title.value } : {}), end: title ? title.end : i };
}

function parseTitle(source: string, start: number, budget: WorkBudget): { value: string; end: number } | undefined {
  const opener = source[start];
  if (opener !== '"' && opener !== "'" && opener !== '(') return undefined;
  const closer = opener === '(' ? ')' : opener;
  for (let i = start + 1; i < source.length; i += 1) {
    budget.step();
    if (source[i] === '\\') { budget.step(); i += 1; continue; }
    if (source[i] === closer) return { value: unescapeMarkdown(source.slice(start + 1, i)), end: i + 1 };
  }
  return undefined;
}

function protectCode(source: string, budget: WorkBudget): Uint8Array {
  const protectedChars = new Uint8Array(source.length);
  let inFence = false;
  let fenceChar = '';
  let fenceLength = 0;
  let lineStart = 0;
  let lineEnd = 0;
  let lineNumber = 0;
  for (let i = 0; i <= source.length; i += 1) {
    budget.step();
    if (i !== source.length && source[i] !== '\n') continue;
    lineEnd = i;
    lineNumber += 1;
    let markerStart = lineStart;
    while (markerStart < lineEnd && markerStart - lineStart < 3 && source[markerStart] === ' ') { budget.step(); markerStart += 1; }
    let marker = source[markerStart];
    let markerLength = 0;
    if (marker === '`' || marker === '~') {
      while (markerStart + markerLength < lineEnd && source[markerStart + markerLength] === marker) { budget.step(); markerLength += 1; }
    }
    const isFence = markerLength >= 3;
    const closesFence = isFence && marker === fenceChar && markerLength >= fenceLength;
    if (isFence && !inFence) { inFence = true; fenceChar = marker; fenceLength = markerLength; }
    else if (closesFence) inFence = false;
    if (inFence || closesFence) {
      for (let j = lineStart; j < lineEnd; j += 1) { budget.step(); protectedChars[j] = 1; }
    }
    lineStart = i + 1;
  }

  // Tokenize runs once. A run is never rescanned as an unmatched opener.
  const pending = new Map<number, number>();
  for (let i = 0; i < source.length;) {
    budget.step();
    if (protectedChars[i] || source[i] !== '`') { i += 1; continue; }
    const start = i;
    let run = 0;
    while (i < source.length && source[i] === '`') { budget.step(); run += 1; i += 1; }
    const opener = pending.get(run);
    if (opener === undefined) pending.set(run, start);
    else {
      pending.delete(run);
      for (let j = opener; j < i; j += 1) { budget.step(); protectedChars[j] = 1; }
    }
  }
  return protectedChars;
}

type ReferenceDefinition = { url: string; title?: string; line: number };

function collectReferences(source: string, protectedChars: Uint8Array, budget: WorkBudget): { definitions: Map<string, ReferenceDefinition>; definitionLines: Set<number> } {
  const definitions = new Map<string, ReferenceDefinition>();
  const definitionLines = new Set<number>();
  let offset = 0;
  let line = 1;
  for (let lineEnd = 0; lineEnd <= source.length; lineEnd += 1) {
    budget.step();
    if (lineEnd < source.length && source[lineEnd] !== '\n') continue;
    const lineText = source.slice(offset, lineEnd);
    let contentStart = 0;
    while (contentStart < lineText.length && contentStart < 3 && lineText[contentStart] === ' ') { budget.step(); contentStart += 1; }
    let labelEnd = contentStart;
    while (labelEnd < lineText.length && lineText[labelEnd] !== ']') { budget.step(); labelEnd += 1; }
    if (lineText[contentStart] === '[' && labelEnd > contentStart + 1 && lineText[labelEnd + 1] === ':') {
      definitionLines.add(offset);
      const label = lineText.slice(contentStart + 1, labelEnd);
      const destinationStart = labelEnd + 2;
      const destination = parseDestination(lineText, destinationStart, budget);
      let safe = Boolean(destination && destination.url);
      for (let n = destinationStart; safe && n < lineText.length; n += 1) {
        budget.step();
        if (protectedChars[offset + n]) safe = false;
      }
      // Definitions with non-whitespace trailing content are invalid, not links.
      if (destination) {
        for (let n = destination.end; n < lineText.length; n += 1) {
          budget.step();
          if (!/\s/.test(lineText[n])) safe = false;
        }
      }
      if (safe && destination) {
        const id = normalizeLabel(label);
        if (!definitions.has(id)) definitions.set(id, { url: destination.url, ...(destination.title ? { title: destination.title } : {}), line });
      }
    }
    offset = lineEnd + 1;
    line += 1;
  }
  return { definitions, definitionLines };
}

/**
 * Extracts inline and reference links/images from a deliberately bounded Markdown subset.
 * It is not a complete CommonMark parser: HTML links, autolinks, nested block constructs,
 * and malformed constructs are intentionally left untouched.
 */
export function extractMarkdownLinks(markdown: string, options: MarkdownLinkExtractorOptions = {}): MarkdownLinkExtractionResult {
  if (typeof markdown !== 'string') fail('invalid-input', 'Markdown input must be a string', 'يجب أن يكون إدخال Markdown نصًا');
  const maxInput = options.maxInputCharacters ?? markdownLinkExtractorLimits.maxInputCharacters;
  const maxLinks = options.maxLinks ?? markdownLinkExtractorLimits.maxLinks;
  if (!Number.isInteger(maxInput) || maxInput < 1 || maxInput > markdownLinkExtractorLimits.maxInputCharacters) fail('invalid-input', 'maxInputCharacters must be a positive integer within the default maximum', 'يجب أن يكون maxInputCharacters عددًا صحيحًا موجبًا ولا يتجاوز الحد الافتراضي');
  if (!Number.isInteger(maxLinks) || maxLinks < 1 || maxLinks > markdownLinkExtractorLimits.maxLinks) fail('invalid-input', 'maxLinks must be a positive integer within the default maximum', 'يجب أن يكون maxLinks عددًا صحيحًا موجبًا ولا يتجاوز الحد الافتراضي');
  if (markdown.length > maxInput) fail('input-too-large', `Markdown exceeds the ${maxInput.toLocaleString()} character limit`, `يتجاوز Markdown حد ${maxInput.toLocaleString()} حرف`);

  const budget = new WorkBudget(maxInput * 12 + maxLinks * 4 + 1_024);
  const protectedChars = protectCode(markdown, budget);
  const { definitions: references, definitionLines } = collectReferences(markdown, protectedChars, budget);
  const links: MarkdownExtractedLink[] = [];
  let resultCharacters = 0;
  const add = (link: MarkdownExtractedLink) => {
    if (links.length >= maxLinks) fail('too-many-links', `Markdown contains more than ${maxLinks.toLocaleString()} links`, `يحتوي Markdown على أكثر من ${maxLinks.toLocaleString()} رابط`);
    resultCharacters += link.url.length + link.text.length + (link.title?.length ?? 0) + (link.referenceId?.length ?? 0) + 128;
    if (resultCharacters > markdownLinkExtractorLimits.maxResultCharacters) fail('output-too-large', 'Extracted links exceed the output size limit', 'تتجاوز الروابط المستخرجة حد حجم الناتج');
    links.push(link);
  };

  let line = 1;
  for (let i = 0; i < markdown.length; i += 1) {
    budget.step();
    if (markdown[i] === '\n') { line += 1; continue; }
    if (protectedChars[i] || markdown[i] === '\\' || (i > 0 && markdown[i - 1] === '\\')) continue;
    if ((i === 0 || markdown[i - 1] === '\n') && definitionLines.has(i)) {
      while (i < markdown.length && markdown[i] !== '\n') { budget.step(); i += 1; }
      i -= 1;
      continue;
    }
    const image = markdown[i] === '!' && markdown[i + 1] === '[';
    if (markdown[i] !== '[' && !image) continue;
    const open = image ? i + 1 : i;
    const close = findClosingBracket(markdown, open, budget);
    if (close < 0) continue;
    const text = unescapeMarkdown(markdown.slice(open + 1, close));
    const next = markdown[close + 1];
    if (next === '(') {
      const destination = parseDestination(markdown, close + 2, budget);
      if (destination && markdown[destination.end] === ')') {
        add({ kind: 'inline', isImage: image, url: destination.url, text, ...(destination.title ? { title: destination.title } : {}), line });
        for (let j = i; j <= destination.end; j += 1) { budget.step(); if (markdown[j] === '\n') line += 1; }
        i = destination.end;
        continue;
      }
    }
    let referenceId: string | undefined;
    let end = close;
    if (next === '[') {
      const refClose = findClosingBracket(markdown, close + 1, budget);
      if (refClose >= 0) { referenceId = normalizeLabel(markdown.slice(close + 2, refClose) || text); end = refClose; }
    } else referenceId = normalizeLabel(text);
    const definition = referenceId ? references.get(referenceId) : undefined;
    if (definition) {
      add({ kind: 'reference', isImage: image, url: definition.url, text, ...(definition.title ? { title: definition.title } : {}), referenceId, line });
      for (let j = i; j <= end; j += 1) { budget.step(); if (markdown[j] === '\n') line += 1; }
      i = end;
    }
  }
  return { links, referenceCount: references.size };
}
