import { fileStem, makeOutput, outputText, requireFile, type OutputFile } from './common';

const OFFICE_ZIP_LIMITS = {
  maxInputBytes: 64 * 1024 * 1024,
  maxEntries: 10_000,
  maxUncompressedBytes: 128 * 1024 * 1024,
  maxExtractedMediaBytes: 96 * 1024 * 1024,
  maxOutputBytes: 128 * 1024 * 1024,
  maxTextBytes: 16 * 1024 * 1024,
  maxSlides: 1_000,
  maxMediaFiles: 1_000,
} as const;

type OfficeResult = { files: OutputFile[]; summary: string; detail?: string };

function decodeXmlText(value: string): string {
  return value
    .replace(/&#(x[0-9a-f]+|[0-9]+);/gi, (_match, code: string) => {
      const number = code[0].toLowerCase() === 'x' ? Number.parseInt(code.slice(1), 16) : Number.parseInt(code, 10);
      if (!Number.isInteger(number) || number < 0 || number > 0x10ffff || (number >= 0xd800 && number <= 0xdfff)) return '\ufffd';
      return String.fromCodePoint(number);
    })
    .replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&apos;/g, "'").replace(/&amp;/g, '&');
}

function xmlAttribute(attributes: string, name: string): string {
  const escaped = name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const match = attributes.match(new RegExp(`(?:^|\\s)${escaped}\\s*=\\s*(["'])(.*?)\\1`, 's'));
  return match ? decodeXmlText(match[2]) : '';
}

function xmlTextRuns(source: string, prefix: 'a' | 'w'): string[] {
  const tag = new RegExp(`<${prefix}:t\\b[^>]*>([\\s\\S]*?)<\\/${prefix}:t>`, 'g');
  return [...source.matchAll(tag)].map((match) => decodeXmlText(match[1]));
}

function pptParagraphs(source: string): string[] {
  return [...source.matchAll(/<a:p\b[^>]*>([\s\S]*?)<\/a:p>/g)]
    .map((match) => xmlTextRuns(match[1], 'a').join(''))
    .filter((text) => text.trim());
}

function wordParagraphs(source: string): Array<{ xml: string; text: string }> {
  return [...source.matchAll(/<w:p\b[^>]*>([\s\S]*?)<\/w:p>/g)]
    .map((match) => ({ xml: match[1], text: xmlTextRuns(match[1], 'w').join('') }));
}

function xmlBlocks(source: string, qualifiedName: string): string[] {
  const tag = new RegExp(`<${qualifiedName}\\b[^>]*>|<\\/${qualifiedName}\\s*>`, 'g');
  const blocks: string[] = []; let depth = 0; let start = -1;
  for (const match of source.matchAll(tag)) {
    if (match[0].startsWith('</')) {
      if (depth < 1) throw new Error('The DOCX table XML is malformed.');
      depth -= 1;
      if (depth === 0) {
        blocks.push(source.slice(start, match.index));
        if (blocks.length > 1_000) throw new Error('DOCX table extraction is limited to 1,000 XML blocks at each level.');
        start = -1;
      }
    } else if (!match[0].endsWith('/>')) {
      if (depth === 0) start = match.index;
      depth += 1;
    }
  }
  if (depth !== 0) throw new Error('The DOCX table XML is incomplete.');
  return blocks;
}

function withoutNestedWordTables(source: string): string {
  const tokens = /<\/?w:tbl\b[^>]*>/g;
  const output: string[] = [];
  let depth = 0; let copiedUntil = 0;
  for (const match of source.matchAll(tokens)) {
    const start = match.index ?? 0;
    const end = start + match[0].length;
    if (match[0].startsWith('</')) {
      if (depth < 1) throw new Error('The DOCX nested table XML is malformed.');
      depth -= 1;
      if (depth === 0) copiedUntil = end;
    } else if (match[0].endsWith('/>')) {
      if (depth === 0) { output.push(source.slice(copiedUntil, start)); copiedUntil = end; }
    } else {
      if (depth === 0) output.push(source.slice(copiedUntil, start));
      depth += 1;
    }
  }
  if (depth !== 0) throw new Error('The DOCX nested table XML is incomplete.');
  output.push(source.slice(copiedUntil));
  return output.join('');
}

function docxCellParagraphText(xml: string): string {
  const tokens = /<w:t\b[^>]*>([\s\S]*?)<\/w:t>|<w:tab\b[^>]*\/>|<w:br\b[^>]*\/>/g;
  return [...xml.matchAll(tokens)].map((match) => match[1] !== undefined ? decodeXmlText(match[1]) : match[0].startsWith('<w:tab') ? '\t' : '\n').join('');
}

/** Extracts plain text from top-level Word tables; nested tables and visual layout are intentionally omitted. */
export function extractDocxTableMatrices(documentXml: string): string[][][] {
  let totalCells = 0;
  return xmlBlocks(documentXml, 'w:tbl').map((table) => xmlBlocks(table, 'w:tr').map((row) => xmlBlocks(row, 'w:tc').map((cell) => {
    totalCells += 1;
    if (totalCells > 500_000) throw new Error('DOCX table extraction is limited to 500,000 cells.');
    return xmlBlocks(withoutNestedWordTables(cell), 'w:p').map(docxCellParagraphText).join('\n');
  }))).filter((table) => table.length > 0);
}

export function escapeDocxCsvCell(value: string): string {
  const safeValue = /^[\s]*[=+\-@]/.test(value) ? `'${value}` : value;
  return /[",\r\n]/.test(safeValue) ? `"${safeValue.replace(/"/g, '""')}"` : safeValue;
}

async function loadOfficeZip(file: File, kind: 'DOCX' | 'PPTX'): Promise<any> {
  if (!file.size || file.size > OFFICE_ZIP_LIMITS.maxInputBytes) throw new Error(`${kind} input must be non-empty and no larger than 64 MiB.`);
  const JSZip = (await import('jszip')).default;
  let zip: any;
  try {
    zip = await JSZip.loadAsync(await file.arrayBuffer(), { checkCRC32: false, createFolders: false });
  } catch {
    throw new Error(`The selected file is not a readable ${kind} archive.`);
  }
  const entries = Object.values(zip.files).filter((entry: any) => !entry.dir) as any[];
  if (entries.length > OFFICE_ZIP_LIMITS.maxEntries) throw new Error(`${kind} contains too many archive entries.`);
  const uncompressedBytes = entries.reduce((sum, entry) => sum + Math.max(0, Number(entry._data?.uncompressedSize) || 0), 0);
  if (uncompressedBytes > OFFICE_ZIP_LIMITS.maxUncompressedBytes) throw new Error(`${kind} expands beyond the 128 MiB processing limit.`);
  const mainPart = kind === 'DOCX' ? 'word/document.xml' : 'ppt/presentation.xml';
  if (!zip.file(mainPart)) throw new Error(`The selected archive does not contain the main ${kind} document part.`);
  return zip;
}

async function docxTablesExport(file: File, format: 'csv' | 'json'): Promise<OfficeResult> {
  const zip = await loadOfficeZip(file, 'DOCX');
  const documentXml: string = await zip.file('word/document.xml').async('string');
  if (new TextEncoder().encode(documentXml).byteLength > OFFICE_ZIP_LIMITS.maxTextBytes) throw new Error('The DOCX document XML exceeds the 16 MiB processing limit.');
  const tables = extractDocxTableMatrices(documentXml);
  if (!tables.length) throw new Error('No Word tables were found in the document.');
  const JSZip = (await import('jszip')).default;
  const index: Array<{ table: number; file: string; rows: number; columns: number }> = [];
  let result: Blob; let name: string;
  if (format === 'csv') {
    const output = new JSZip();
    for (const [position, table] of tables.entries()) {
      const outputName = `tables/table-${String(position + 1).padStart(3, '0')}.csv`;
      const csv = table.map((row) => row.map(escapeDocxCsvCell).join(',')).join('\r\n');
      if (new TextEncoder().encode(csv).byteLength > OFFICE_ZIP_LIMITS.maxTextBytes) throw new Error('A CSV table exceeds the 16 MiB per-table output limit.');
      output.file(outputName, `\uFEFF${csv}\r\n`);
      index.push({ table: position + 1, file: outputName, rows: table.length, columns: Math.max(0, ...table.map((row) => row.length)) });
    }
    output.file('tables-index.json', JSON.stringify({ source: file.name, tables: index }, null, 2));
    result = await output.generateAsync({ type: 'blob', compression: 'DEFLATE', compressionOptions: { level: 6 } });
    name = `${fileStem(file)}-tables-csv.zip`;
    if (result.size > OFFICE_ZIP_LIMITS.maxOutputBytes) throw new Error('The exported CSV archive exceeds the 128 MiB output limit.');
  } else {
    const report = { source: file.name, tables: tables.map((rows, position) => ({ table: position + 1, rows })) };
    result = new Blob([JSON.stringify(report, null, 2)], { type: 'application/json;charset=utf-8' });
    name = `${fileStem(file)}-tables.json`;
    if (result.size > OFFICE_ZIP_LIMITS.maxTextBytes) throw new Error('The table JSON exceeds the 16 MiB output limit.');
  }
  return {
    files: [makeOutput(name, result, format === 'csv' ? 'application/zip' : 'application/json;charset=utf-8')],
    summary: `Exported ${tables.length} table${tables.length === 1 ? '' : 's'} from the Word document as ${format.toUpperCase()}.`,
    detail: format === 'csv'
      ? 'The ZIP contains one UTF-8 CSV per table and an index. Formula-like cell text is prefixed with an apostrophe to reduce spreadsheet formula injection risk. Plain cell text only; nested tables, merged-cell layout, formatting and images are not preserved.'
      : 'The JSON preserves table rows and cell text as arrays. Nested tables, merged-cell layout, formatting and images are not included. The document is processed locally; macros and external links are not opened.',
  };
}

function orderedNumberedEntries(zip: any, pattern: RegExp): Array<{ name: string; number: number }> {
  return Object.keys(zip.files)
    .filter((name) => !zip.files[name].dir && pattern.test(name))
    .map((name) => ({ name, number: Number(name.match(/(\d+)\.xml$/)?.[1] || 0) }))
    .sort((a, b) => a.number - b.number || a.name.localeCompare(b.name));
}

async function extractMediaArchive(file: File, kind: 'DOCX' | 'PPTX'): Promise<OfficeResult> {
  const zip = await loadOfficeZip(file, kind);
  const prefix = kind === 'DOCX' ? 'word/media/' : 'ppt/media/';
  const media = Object.keys(zip.files).filter((name) => !zip.files[name].dir && name.startsWith(prefix));
  if (!media.length) throw new Error(`No embedded media files were found in this ${kind}.`);
  if (media.length > OFFICE_ZIP_LIMITS.maxMediaFiles) throw new Error('Media extraction is limited to 1,000 files.');

  const JSZip = (await import('jszip')).default;
  const output = new JSZip();
  const index: Array<{ sourcePart: string; file: string; bytes: number }> = [];
  let totalBytes = 0;
  for (const [position, sourcePart] of media.entries()) {
    const entry = zip.file(sourcePart);
    const declaredSize = Number(entry?._data?.uncompressedSize) || 0;
    if (declaredSize > OFFICE_ZIP_LIMITS.maxExtractedMediaBytes || totalBytes + declaredSize > OFFICE_ZIP_LIMITS.maxExtractedMediaBytes) {
      throw new Error('Extracted media is limited to 96 MiB total.');
    }
    const bytes: Uint8Array = await entry.async('uint8array');
    totalBytes += bytes.byteLength;
    if (totalBytes > OFFICE_ZIP_LIMITS.maxExtractedMediaBytes) throw new Error('Extracted media is limited to 96 MiB total.');
    const originalBase = sourcePart.slice(prefix.length).split('/').pop() || 'media.bin';
    const safeBase = originalBase.replace(/[^A-Za-z0-9._-]/g, '_').replace(/^\.+/, '').slice(0, 120) || 'media.bin';
    const outputName = `media/${String(position + 1).padStart(3, '0')}-${safeBase}`;
    output.file(outputName, bytes);
    index.push({ sourcePart, file: outputName, bytes: bytes.byteLength });
  }
  output.file('media-index.json', JSON.stringify({ source: file.name, files: index }, null, 2));
  const blob: Blob = await output.generateAsync({ type: 'blob', compression: 'DEFLATE', compressionOptions: { level: 6 } });
  if (blob.size > OFFICE_ZIP_LIMITS.maxOutputBytes) throw new Error('The extracted media archive exceeds the 128 MiB output limit.');
  const label = kind === 'DOCX' ? 'Word' : 'PowerPoint';
  return {
    files: [makeOutput(`${fileStem(file)}-media.zip`, blob, 'application/zip')],
    summary: `Extracted ${media.length} embedded media file${media.length === 1 ? '' : 's'} from the ${label} document.`,
    detail: `Files are placed under media/ with safe numbered names; media-index.json maps each output to its source part. The archive is inspected locally; macros and external links are not run or opened. Limits: 64 MiB input, 10,000 archive entries, 96 MiB extracted media, 1,000 files and 128 MiB output.`,
  };
}

async function pptxToText(file: File): Promise<OfficeResult> {
  const zip = await loadOfficeZip(file, 'PPTX');
  const slides = orderedNumberedEntries(zip, /^ppt\/slides\/slide\d+\.xml$/);
  if (!slides.length) throw new Error('No presentation slides were found.');
  if (slides.length > OFFICE_ZIP_LIMITS.maxSlides) throw new Error('Text extraction is limited to 1,000 slides.');
  const output: string[] = [];
  for (const slide of slides) {
    const xml = await zip.file(slide.name).async('string');
    output.push(`Slide ${slide.number}`, ...pptParagraphs(xml), '');
  }
  const text = `${output.join('\n').trim()}\n`;
  if (new TextEncoder().encode(text).byteLength > OFFICE_ZIP_LIMITS.maxTextBytes) throw new Error('Extracted slide text exceeds the 16 MiB output limit.');
  return { files: [outputText(`${fileStem(file)}.txt`, text)], summary: `Extracted text from ${slides.length} slides in presentation order.`, detail: 'Text follows numbered slide parts. Speaker notes, images, chart labels and visual layout are not included. The input archive is processed locally; macros and external links are not run or opened. Limits: 64 MiB input, 1,000 slides and 16 MiB text output.' };
}

async function pptxNotesToText(file: File): Promise<OfficeResult> {
  const zip = await loadOfficeZip(file, 'PPTX');
  const notes = orderedNumberedEntries(zip, /^ppt\/notesSlides\/notesSlide\d+\.xml$/);
  if (notes.length > OFFICE_ZIP_LIMITS.maxSlides) throw new Error('Speaker-note extraction is limited to 1,000 notes slides.');
  const output: string[] = [];
  for (const note of notes) {
    const xml = await zip.file(note.name).async('string');
    const shapes = [...xml.matchAll(/<p:sp\b[^>]*>([\s\S]*?)<\/p:sp>/g)].map((match) => match[1]);
    const bodyShapes = shapes.filter((shape) => /<p:ph\b[^>]*\btype=["']body["']/.test(shape));
    const paragraphs = bodyShapes.flatMap(pptParagraphs);
    if (!paragraphs.length) continue;
    const relName = `ppt/notesSlides/_rels/notesSlide${note.number}.xml.rels`;
    const relFile = zip.file(relName);
    const rels = relFile ? await relFile.async('string') : '';
    const relatedSlide = rels.match(/Target=["'][^"']*slide(\d+)\.xml["']/)?.[1];
    output.push(`${relatedSlide ? `Slide ${relatedSlide} notes` : `Notes file ${note.number}`}:`, ...paragraphs, '');
  }
  const text = output.length ? `${output.join('\n').trim()}\n` : 'No speaker notes found.\n';
  if (new TextEncoder().encode(text).byteLength > OFFICE_ZIP_LIMITS.maxTextBytes) throw new Error('Extracted speaker notes exceed the 16 MiB output limit.');
  const noteCount = output.length ? output.filter((line) => line.endsWith(' notes:') || line.startsWith('Notes file ')).length : 0;
  return { files: [outputText(`${fileStem(file)}-speaker-notes.txt`, text)], summary: noteCount ? `Extracted speaker notes from ${noteCount} slides.` : 'No speaker notes were found.', detail: 'Only text in speaker-note body placeholders is included; slide-number, header and footer placeholders are skipped. Notes are associated with a slide when the package relationship identifies it. Limits: 64 MiB input, 1,000 notes slides and 16 MiB text output.' };
}

async function docxCommentsReport(file: File): Promise<OfficeResult> {
  const zip = await loadOfficeZip(file, 'DOCX');
  const commentsPart = zip.file('word/comments.xml');
  const commentsXml = commentsPart ? await commentsPart.async('string') : '';
  const documentXml = await zip.file('word/document.xml').async('string');
  const anchors = new Map<string, string>();
  for (const paragraph of wordParagraphs(documentXml)) {
    for (const start of paragraph.xml.matchAll(/<w:commentRangeStart\b([^>]*?)(?:\/)?>/g)) {
      const id = xmlAttribute(start[1], 'w:id');
      if (id) anchors.set(id, paragraph.text.slice(0, 240));
    }
  }
  const comments = [...commentsXml.matchAll(/<w:comment\b([^>]*)>([\s\S]*?)<\/w:comment>/g)].map((match) => {
    const id = xmlAttribute(match[1], 'w:id');
    const paragraphs = wordParagraphs(match[2]).map((paragraph) => paragraph.text).filter((text) => text.trim());
    return {
      id,
      author: xmlAttribute(match[1], 'w:author'),
      date: xmlAttribute(match[1], 'w:date'),
      text: paragraphs.join('\n'),
      anchorParagraph: anchors.get(id) || '',
    };
  });
  const report = { source: file.name, commentsFound: comments.length, comments, note: commentsPart ? undefined : 'This document has no standard word/comments.xml part.' };
  const text = JSON.stringify(report, null, 2);
  if (new TextEncoder().encode(text).byteLength > OFFICE_ZIP_LIMITS.maxTextBytes) throw new Error('The comments report exceeds the 16 MiB output limit.');
  return { files: [outputText(`${fileStem(file)}-comments.json`, text, 'application/json;charset=utf-8')], summary: `${comments.length} review comment${comments.length === 1 ? '' : 's'} found.`, detail: 'The report includes each standard DOCX comment’s ID, author, date, text and the first anchored paragraph when available. Modern extended comments not stored in word/comments.xml may not appear. Limits: 64 MiB input, 10,000 archive entries, 128 MiB expanded package and 16 MiB report.' };
}

async function readOfficeXml(zip: any, partName: string, required = false): Promise<string> {
  const entry = zip.file(partName);
  if (!entry) {
    if (required) throw new Error(`The office archive is missing ${partName}.`);
    return '';
  }
  const declaredSize = Number(entry._data?.uncompressedSize) || 0;
  if (declaredSize > OFFICE_ZIP_LIMITS.maxTextBytes) throw new Error(`${partName} exceeds the 16 MiB XML processing limit.`);
  const source: string = await entry.async('string');
  if (new TextEncoder().encode(source).byteLength > OFFICE_ZIP_LIMITS.maxTextBytes) throw new Error(`${partName} exceeds the 16 MiB XML processing limit.`);
  return source;
}

function jsonOfficeResult(file: File, suffix: string, report: unknown, summary: string, detail: string): OfficeResult {
  const text = JSON.stringify(report, null, 2);
  if (new TextEncoder().encode(text).byteLength > OFFICE_ZIP_LIMITS.maxTextBytes) throw new Error('The JSON report exceeds the 16 MiB output limit.');
  return { files: [outputText(`${fileStem(file)}-${suffix}.json`, text, 'application/json;charset=utf-8')], summary, detail };
}

async function docxHeadingOutline(file: File): Promise<OfficeResult> {
  const zip = await loadOfficeZip(file, 'DOCX');
  const source = await readOfficeXml(zip, 'word/document.xml', true);
  const headings = wordParagraphs(source).flatMap((paragraph, index) => {
    const properties = paragraph.xml.match(/<w:pPr\b[^>]*>([\s\S]*?)<\/w:pPr>/)?.[1] || '';
    const styleMatch = properties.match(/<w:pStyle\b([^>]*)\/?\s*>/);
    const style = styleMatch ? xmlAttribute(styleMatch[1], 'w:val') : '';
    const styleLevel = style.match(/^heading\s*([1-6])$/i)?.[1];
    const outlineValue = properties.match(/<w:outlineLvl\b([^>]*)\/?\s*>/);
    const outlineLevel = outlineValue ? Number(xmlAttribute(outlineValue[1], 'w:val')) + 1 : 0;
    const level = styleLevel ? Number(styleLevel) : Number.isInteger(outlineLevel) && outlineLevel >= 1 && outlineLevel <= 9 ? outlineLevel : 0;
    const text = paragraph.text.trim();
    return level && text ? [{ paragraph: index + 1, level, style: style || null, text }] : [];
  });
  return jsonOfficeResult(file, 'heading-outline', { source: file.name, headingCount: headings.length, headings }, `${headings.length} heading${headings.length === 1 ? '' : 's'} found.`, 'Reports paragraphs with a built-in Heading 1–6 style or an explicit outline level, in document order. Visual headings without Word heading metadata are not inferred; text is extracted locally.')
}

async function docxHyperlinkReport(file: File): Promise<OfficeResult> {
  const zip = await loadOfficeZip(file, 'DOCX');
  const documentXml = await readOfficeXml(zip, 'word/document.xml', true);
  const relsXml = await readOfficeXml(zip, 'word/_rels/document.xml.rels');
  const relationships = new Map<string, { target: string; mode: string }>();
  for (const match of relsXml.matchAll(/<Relationship\b([^>]*)\/?\s*>/g)) {
    const attrs = match[1];
    if (!xmlAttribute(attrs, 'Type').endsWith('/hyperlink')) continue;
    const id = xmlAttribute(attrs, 'Id');
    if (id) relationships.set(id, { target: xmlAttribute(attrs, 'Target'), mode: xmlAttribute(attrs, 'TargetMode') || 'Internal' });
  }
  const links: Array<{ paragraph: number; text: string; target: string; anchor: string; mode: string }> = [];
  for (const [index, paragraph] of wordParagraphs(documentXml).entries()) {
    for (const match of paragraph.xml.matchAll(/<w:hyperlink\b([^>]*)>([\s\S]*?)<\/w:hyperlink>/g)) {
      const attrs = match[1];
      const relationId = xmlAttribute(attrs, 'r:id');
      const relation = relationships.get(relationId);
      const text = xmlTextRuns(match[2], 'w').join('').trim();
      links.push({ paragraph: index + 1, text, target: relation?.target || '', anchor: xmlAttribute(attrs, 'w:anchor'), mode: relation?.mode || 'Internal' });
    }
  }
  return jsonOfficeResult(file, 'hyperlinks', { source: file.name, hyperlinkCount: links.length, hyperlinks: links }, `${links.length} hyperlink${links.length === 1 ? '' : 's'} found.`, 'Lists visible link text, relationship target and internal anchor where present. Targets are reported as text only and are never opened; relationships absent from the main document part are not followed.')
}

async function docxNotesExport(file: File): Promise<OfficeResult> {
  const zip = await loadOfficeZip(file, 'DOCX');
  const extract = async (partName: string, tag: 'footnote' | 'endnote') => {
    const source = await readOfficeXml(zip, partName);
    return [...source.matchAll(new RegExp(`<w:${tag}\\b([^>]*)>([\\s\\S]*?)<\\/w:${tag}>`, 'g'))]
      .map((match) => ({ id: xmlAttribute(match[1], 'w:id'), type: xmlAttribute(match[1], 'w:type'), text: wordParagraphs(match[2]).map((paragraph) => paragraph.text).join('\n').trim() }))
      .filter((note) => !['separator', 'continuationSeparator', 'continuationNotice'].includes(note.type) && note.text);
  };
  const [footnotes, endnotes] = await Promise.all([extract('word/footnotes.xml', 'footnote'), extract('word/endnotes.xml', 'endnote')]);
  return jsonOfficeResult(file, 'notes', { source: file.name, footnoteCount: footnotes.length, endnoteCount: endnotes.length, footnotes, endnotes }, `Exported ${footnotes.length} footnote${footnotes.length === 1 ? '' : 's'} and ${endnotes.length} endnote${endnotes.length === 1 ? '' : 's'}.`, 'Exports standard Word footnote and endnote text in JSON. Separator entries and empty notes are omitted; numbering, layout, references and formatting are not reconstructed.')
}

async function pptxToJson(file: File): Promise<OfficeResult> {
  const zip = await loadOfficeZip(file, 'PPTX');
  const slides = orderedNumberedEntries(zip, /^ppt\/slides\/slide\d+\.xml$/);
  if (!slides.length) throw new Error('No presentation slides were found.');
  if (slides.length > OFFICE_ZIP_LIMITS.maxSlides) throw new Error('Text extraction is limited to 1,000 slides.');
  const result = [];
  for (const slide of slides) {
    const xml = await readOfficeXml(zip, slide.name, true);
    result.push({ slide: slide.number, paragraphs: pptParagraphs(xml) });
  }
  return jsonOfficeResult(file, 'slides', { source: file.name, slideCount: result.length, slides: result }, `Exported text from ${result.length} slides as structured JSON.`, 'Each numbered slide includes its non-empty text paragraphs in reading order. Speaker notes, chart labels, images and visual layout are excluded; processing is local.')
}

async function pptxSlideInventory(file: File): Promise<OfficeResult> {
  const zip = await loadOfficeZip(file, 'PPTX');
  const slides = orderedNumberedEntries(zip, /^ppt\/slides\/slide\d+\.xml$/);
  if (!slides.length) throw new Error('No presentation slides were found.');
  if (slides.length > OFFICE_ZIP_LIMITS.maxSlides) throw new Error('Slide inventory is limited to 1,000 slides.');
  const inventory = [];
  for (const slide of slides) {
    const xml = await readOfficeXml(zip, slide.name, true);
    const count = (pattern: RegExp) => [...xml.matchAll(pattern)].length;
    const paragraphs = pptParagraphs(xml);
    inventory.push({
      slide: slide.number,
      textParagraphs: paragraphs.length,
      textCharacters: [...paragraphs.join('\n')].length,
      textPreview: paragraphs[0]?.slice(0, 160) || '',
      shapes: count(/<p:sp\b/g),
      pictures: count(/<p:pic\b/g),
      connectors: count(/<p:cxnSp\b/g),
      groups: count(/<p:grpSp\b/g),
      graphicFrames: count(/<p:graphicFrame\b/g),
      tables: count(/<a:tbl\b/g),
    });
  }
  return jsonOfficeResult(file, 'slide-inventory', { source: file.name, slideCount: inventory.length, slides: inventory }, `Inventoried ${inventory.length} presentation slides.`, 'Counts common shape, picture, connector, group and graphic-frame elements and reports text volume with a short text preview. Counts describe package markup; embedded chart data and rendered appearance are not inspected.')
}

async function pptxHyperlinkReport(file: File): Promise<OfficeResult> {
  const zip = await loadOfficeZip(file, 'PPTX');
  const slides = orderedNumberedEntries(zip, /^ppt\/slides\/slide\d+\.xml$/);
  if (!slides.length) throw new Error('No presentation slides were found.');
  if (slides.length > OFFICE_ZIP_LIMITS.maxSlides) throw new Error('Hyperlink extraction is limited to 1,000 slides.');
  const links: Array<{ slide: number; text: string; target: string; action: string; tooltip: string }> = [];
  for (const slide of slides) {
    const xml = await readOfficeXml(zip, slide.name, true);
    const relsName = `ppt/slides/_rels/slide${slide.number}.xml.rels`;
    const relsXml = await readOfficeXml(zip, relsName);
    const relationships = new Map<string, { target: string; mode: string }>();
    for (const relation of relsXml.matchAll(/<Relationship\b([^>]*)\/?\s*>/g)) {
      const attrs = relation[1];
      if (!xmlAttribute(attrs, 'Type').endsWith('/hyperlink')) continue;
      const id = xmlAttribute(attrs, 'Id');
      if (id) relationships.set(id, { target: xmlAttribute(attrs, 'Target'), mode: xmlAttribute(attrs, 'TargetMode') || 'Internal' });
    }
    for (const paragraph of xml.matchAll(/<a:p\b[^>]*>([\s\S]*?)<\/a:p>/g)) {
      const text = xmlTextRuns(paragraph[1], 'a').join('').trim();
      for (const link of paragraph[1].matchAll(/<a:hlink(?:Click|Hover)\b([^>]*)\/?\s*>/g)) {
        const attrs = link[1];
        const relation = relationships.get(xmlAttribute(attrs, 'r:id'));
        links.push({ slide: slide.number, text, target: relation?.target || '', action: xmlAttribute(attrs, 'action'), tooltip: xmlAttribute(attrs, 'tooltip') });
      }
    }
  }
  return jsonOfficeResult(file, 'hyperlinks', { source: file.name, hyperlinkCount: links.length, hyperlinks: links }, `${links.length} hyperlink${links.length === 1 ? '' : 's'} found in presentation.`, 'Lists text associated with PowerPoint click/hover hyperlink markup and its relationship target or action. Targets are reported only; no URL is opened. Other link formats and non-paragraph links may not be included.')
}

export async function runOfficeArchiveTool(op: string, files: File[]): Promise<OfficeResult | null> {
  if (op === 'docxExtractImages') return extractMediaArchive(requireFile(files), 'DOCX');
  if (op === 'docxCommentsReport') return docxCommentsReport(requireFile(files));
  if (op === 'docxTablesToCsv') return docxTablesExport(requireFile(files), 'csv');
  if (op === 'docxTablesToJson') return docxTablesExport(requireFile(files), 'json');
  if (op === 'docxHeadingOutline') return docxHeadingOutline(requireFile(files));
  if (op === 'docxHyperlinkReport') return docxHyperlinkReport(requireFile(files));
  if (op === 'docxNotesExport') return docxNotesExport(requireFile(files));
  if (op === 'pptxExtractImages') return extractMediaArchive(requireFile(files), 'PPTX');
  if (op === 'pptxToText') return pptxToText(requireFile(files));
  if (op === 'pptxNotesToText') return pptxNotesToText(requireFile(files));
  if (op === 'pptxToJson') return pptxToJson(requireFile(files));
  if (op === 'pptxSlideInventory') return pptxSlideInventory(requireFile(files));
  if (op === 'pptxHyperlinkReport') return pptxHyperlinkReport(requireFile(files));
  return null;
}
