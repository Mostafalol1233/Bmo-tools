import JSZip from 'jszip';

export const epubFromSourceLimits = {
  maxSourceBytes: 5 * 1024 * 1024,
  maxOutputBytes: 10 * 1024 * 1024,
  maxTitleBytes: 4 * 1024,
  maxLanguageBytes: 256,
} as const;

export type EpubSourceFormat = 'text' | 'markdown';

export interface EpubFromSourceOptions {
  title: string;
  language: string;
  source: string;
  format: EpubSourceFormat;
}

export class EpubFromSourceError extends Error {
  constructor(message: string) {
    super(`Cannot create EPUB: ${message}`);
    this.name = 'EpubFromSourceError';
  }
}

const encoder = new TextEncoder();

function escaped(value: string): string {
  return value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&apos;');
}

function checkedString(value: unknown, name: string): string {
  if (typeof value !== 'string') throw new EpubFromSourceError(`${name} must be a string`);
  return value;
}

function checkedMetadata(value: unknown, name: string, limit: number): string {
  const result = checkedString(value, name).trim();
  if (!result) throw new EpubFromSourceError(`${name} must not be empty`);
  if (encoder.encode(result).byteLength > limit) throw new EpubFromSourceError(`${name} exceeds ${limit} UTF-8 bytes`);
  if (/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/u.test(result)) throw new EpubFromSourceError(`${name} contains a control character`);
  return result;
}

function checkedFormat(value: unknown): EpubSourceFormat {
  if (value !== 'text' && value !== 'markdown') throw new EpubFromSourceError("format must be 'text' or 'markdown'");
  return value;
}

function normalizedLines(source: string): string[] {
  return source.replace(/\r\n?/g, '\n').split('\n');
}

function textBlocks(source: string): string[] {
  const blocks: string[] = [];
  let current: string[] = [];
  const flush = () => {
    if (current.length) {
      blocks.push(current.join('\n').trim());
      current = [];
    }
  };
  for (const line of normalizedLines(source)) {
    if (!line.trim()) flush();
    else current.push(line);
  }
  flush();
  return blocks.filter(Boolean);
}

/**
 * Converts only headings (# through ######), paragraphs, and contiguous
 * unordered (-/*) or ordered (1.) lists. Inline Markdown, links, code,
 * blockquotes, tables, images, and raw HTML are treated as plain text.
 */
function markdownBlocks(source: string): string[] {
  const lines = normalizedLines(source);
  const blocks: string[] = [];
  let index = 0;
  while (index < lines.length) {
    const line = lines[index];
    if (!line.trim()) { index += 1; continue; }
    const heading = /^(#{1,6})[ \t]+(.+?)\s*#*\s*$/.exec(line);
    if (heading) {
      blocks.push(`<h${heading[1].length}>${escaped(heading[2].trim())}</h${heading[1].length}>`);
      index += 1;
      continue;
    }
    const unordered = /^\s*[-*][ \t]+(.+)$/.exec(line);
    const ordered = /^\s*\d+[.)][ \t]+(.+)$/.exec(line);
    if (unordered || ordered) {
      const orderedList = Boolean(ordered);
      const items: string[] = [];
      while (index < lines.length) {
        const match = (ordered ? /^\s*\d+[.)][ \t]+(.+)$/ : /^\s*[-*][ \t]+(.+)$/).exec(lines[index]);
        if (!match) break;
        items.push(`<li>${escaped(match[1].trim())}</li>`);
        index += 1;
      }
      blocks.push(`<${orderedList ? 'ol' : 'ul'}>${items.join('')}</${orderedList ? 'ol' : 'ul'}>`);
      continue;
    }
    const paragraph: string[] = [line];
    index += 1;
    while (index < lines.length && lines[index].trim()) {
      if (/^(#{1,6})[ \t]+|^\s*[-*][ \t]+|^\s*\d+[.)][ \t]+/.test(lines[index])) break;
      paragraph.push(lines[index]);
      index += 1;
    }
    blocks.push(`<p>${escaped(paragraph.join('\n').trim()).replace(/\n/g, '<br/>')}</p>`);
  }
  return blocks;
}

export async function createEpubFromSource(options: EpubFromSourceOptions): Promise<Uint8Array> {
  const title = checkedMetadata(options?.title, 'title', epubFromSourceLimits.maxTitleBytes);
  const language = checkedMetadata(options?.language, 'language', epubFromSourceLimits.maxLanguageBytes);
  const source = checkedString(options?.source, 'source');
  const format = checkedFormat(options?.format);
  if (encoder.encode(source).byteLength > epubFromSourceLimits.maxSourceBytes) {
    throw new EpubFromSourceError(`source exceeds ${epubFromSourceLimits.maxSourceBytes} UTF-8 bytes`);
  }

  const content = format === 'markdown'
    ? markdownBlocks(source)
    : textBlocks(source).map((block) => `<p>${escaped(block).replace(/\n/g, '<br/>')}</p>`);
  const chapter = `<?xml version="1.0" encoding="UTF-8"?>\n<!DOCTYPE html>\n<html xmlns="http://www.w3.org/1999/xhtml" xml:lang="${escaped(language)}" lang="${escaped(language)}"><head><meta charset="UTF-8"/><title>${escaped(title)}</title></head><body><h1>${escaped(title)}</h1>${content.join('')}</body></html>`;
  const opf = `<?xml version="1.0" encoding="UTF-8"?><package xmlns="http://www.idpf.org/2007/opf" version="3.0" unique-identifier="book-id"><metadata xmlns:dc="http://purl.org/dc/elements/1.1/"><dc:identifier id="book-id">urn:uuid:generated-by-bmo-jellykit</dc:identifier><dc:title>${escaped(title)}</dc:title><dc:language>${escaped(language)}</dc:language><meta property="dcterms:modified">2026-01-01T00:00:00Z</meta></metadata><manifest><item id="chapter" href="chapter.xhtml" media-type="application/xhtml+xml"/></manifest><spine><itemref idref="chapter"/></spine></package>`;
  const container = '<?xml version="1.0" encoding="UTF-8"?><container version="1.0" xmlns="urn:oasis:names:tc:opendocument:xmlns:container"><rootfiles><rootfile full-path="OEBPS/package.opf" media-type="application/oebps-package+xml"/></rootfiles></container>';

  const zip = new JSZip();
  zip.file('mimetype', 'application/epub+zip', { compression: 'STORE' });
  zip.file('META-INF/container.xml', container);
  zip.file('OEBPS/package.opf', opf);
  zip.file('OEBPS/chapter.xhtml', chapter);
  const output = await zip.generateAsync({ type: 'uint8array', compression: 'DEFLATE' });
  if (output.byteLength > epubFromSourceLimits.maxOutputBytes) {
    throw new EpubFromSourceError(`output exceeds ${epubFromSourceLimits.maxOutputBytes} bytes`);
  }
  return output;
}
