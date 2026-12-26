import {
  Document, HeadingLevel, Packer, Paragraph, Table, TableCell, TableRow, TextRun, WidthType,
} from 'docx';
import type { SecondTool } from '@/lib/second-tool-catalog';
import { escapeHtml, fileStem, makeOutput, outputText, parseCsv, requireFile, type OutputFile } from './common';
import { extractPdfText } from './pdf';
import { epubToText, epubToTextLimits } from '@/lib/epub-to-text';
import { createEpubFromSource } from '@/lib/epub-from-source';
import { runOfficeArchiveTool } from './office-archive-tools';

const DOCX_MIME = 'application/vnd.openxmlformats-officedocument.wordprocessingml.document';
export const MAX_OFFICE_INPUT_UTF16 = 50000;

export function validateOfficeInput(value: string, label = 'Input'): string {
  if (typeof value !== 'string' || !value.trim()) throw new Error(`${label} must not be empty / يجب ألا يكون الإدخال فارغًا.`);
  if (value.length > MAX_OFFICE_INPUT_UTF16) throw new Error(`${label} exceeds the ${MAX_OFFICE_INPUT_UTF16.toLocaleString()} UTF-16 unit limit / يتجاوز الإدخال حد ${MAX_OFFICE_INPUT_UTF16.toLocaleString()} وحدة UTF-16.`);
  return value;
}

const SAFE_HTML_TAGS = new Set(['h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'p', 'div', 'span', 'ul', 'ol', 'li', 'strong', 'b', 'em', 'i', 'code', 'pre', 'blockquote', 'table', 'thead', 'tbody', 'tfoot', 'tr', 'td', 'th', 'br', 'hr']);
const DROP_CONTENT_TAGS = new Set(['script', 'style', 'link', 'base', 'meta', 'iframe', 'object', 'embed', 'form', 'svg', 'math', 'canvas', 'video', 'audio', 'source', 'track', 'template', 'head', 'title', 'noscript']);
const VOID_DROP_TAGS = new Set(['link', 'base', 'meta', 'source', 'track']);

function escapeHtmlText(text: string) {
  // Keep only syntactically valid references. They are still text when assigned
  // through innerHTML; they are never copied into an attribute or reparsed as markup.
  const entity = /&(?:#[0-9]{1,7}|#x[0-9a-f]{1,6}|[a-z][a-z0-9]{1,31});/gi;
  let result = '';
  let position = 0;
  for (const match of text.matchAll(entity)) {
    result += text.slice(position, match.index).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    result += match[0];
    position = (match.index || 0) + match[0].length;
  }
  return result + text.slice(position).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

/** Conservative HTML-to-HTML tokenizer: it never parses or inserts raw input as DOM. */
export function cleanHtml(html: string) {
  const output: string[] = [];
  const dropped: string[] = [];
  let position = 0;
  while (position < html.length) {
    const open = html.indexOf('<', position);
    if (open < 0) {
      if (!dropped.length) output.push(escapeHtmlText(html.slice(position)));
      break;
    }
    if (!dropped.length) output.push(escapeHtmlText(html.slice(position, open)));
    let end = open + 1;
    let quote = '';
    while (end < html.length) {
      const char = html[end];
      if (quote) { if (char === quote) quote = ''; }
      else if (char === '"' || char === "'") quote = char;
      else if (char === '>') break;
      end += 1;
    }
    if (end >= html.length) {
      if (!dropped.length) output.push(escapeHtmlText(html.slice(open)));
      break;
    }
    const token = html.slice(open + 1, end);
    const match = token.match(/^\s*(\/)?\s*([A-Za-z][A-Za-z0-9:-]*)\b/);
    if (match) {
      const closing = Boolean(match[1]);
      const tag = match[2].toLowerCase();
      if (dropped.length) {
        if (closing && dropped[dropped.length - 1] === tag) dropped.pop();
        else if (!closing && DROP_CONTENT_TAGS.has(tag) && !VOID_DROP_TAGS.has(tag)) dropped.push(tag);
      } else if (DROP_CONTENT_TAGS.has(tag) || tag.includes('-')) {
        if (!closing && !VOID_DROP_TAGS.has(tag)) dropped.push(tag);
      } else if (SAFE_HTML_TAGS.has(tag)) {
        if (closing) output.push(`</${tag}>`);
        else if (tag === 'br' || tag === 'hr') output.push(`<${tag}>`);
        else output.push(`<${tag}>`);
      }
    }
    position = end + 1;
  }
  return output.join('');
}

function htmlToText(html: string) {
  const doc = new DOMParser().parseFromString(cleanHtml(html), 'text/html');
  doc.querySelectorAll('script,style,head').forEach((node) => node.remove());
  doc.querySelectorAll('br').forEach((node) => node.replaceWith('\n'));
  doc.querySelectorAll('p,div,h1,h2,h3,h4,li,tr').forEach((node) => node.append('\n'));
  return (doc.body.textContent || '').replace(/[\t ]+\n/g, '\n').replace(/\n{3,}/g, '\n\n').trim();
}

function rtfToPlainText(source: string) {
  return source.replace(/\\'[0-9a-f]{2}/gi, (match) => String.fromCharCode(parseInt(match.slice(2), 16)))
    .replace(/\\u(-?\d+)\??/gi, (_match, code: string) => String.fromCharCode((Number(code) + 65536) % 65536))
    .replace(/\\par[d]?\s*/g, '\n').replace(/\\tab\b/g, '\t').replace(/\\[a-z]+-?\d* ?/gi, '').replace(/[{}]/g, '').replace(/\\([{}\\])/g, '$1');
}

function htmlToMarkdown(html: string) {
  const doc = new DOMParser().parseFromString(cleanHtml(html), 'text/html');
  const render = (node: Node): string => {
    if (node.nodeType === Node.TEXT_NODE) return node.textContent || '';
    if (!(node instanceof Element)) return '';
    const tag = node.tagName.toLowerCase();
    const inner = Array.from(node.childNodes).map(render).join('').trim();
    if (!inner) return '';
    if (/^h[1-6]$/.test(tag)) return `${'#'.repeat(Number(tag[1]))} ${inner}\n\n`;
    if (tag === 'strong' || tag === 'b') return `**${inner}**`;
    if (tag === 'em' || tag === 'i') return `*${inner}*`;
    if (tag === 'code') return `\`${inner}\``;
    if (tag === 'li') return `- ${inner}\n`;
    if (tag === 'tr') return `| ${Array.from(node.children).map((cell) => (cell.textContent || '').trim()).join(' | ')} |\n`;
    if (tag === 'p' || tag === 'div' || tag === 'span' || tag === 'ul' || tag === 'ol' || tag === 'table' || tag === 'thead' || tag === 'tbody' || tag === 'tfoot') return `${inner}\n\n`;
    if (tag === 'br') return '\n';
    return inner;
  };
  return Array.from(doc.body.childNodes).map(render).join('').replace(/\n{3,}/g, '\n\n').trim();
}

export function markdownToHtml(markdown: string) {
  const lines = markdown.replace(/\r/g, '').split('\n');
  const output: string[] = [];
  let inList = false;
  let paragraph: string[] = [];
  const flushParagraph = () => {
    if (paragraph.length) {
      const text = paragraph.join(' ').trim();
      if (text) output.push(`<p>${inlineMarkdown(text)}</p>`);
      paragraph = [];
    }
  };
  const closeList = () => { if (inList) { output.push('</ul>'); inList = false; } };
  for (const line of lines) {
    const heading = line.match(/^(#{1,6})\s+(.+)$/);
    const bullet = line.match(/^\s*[-*+]\s+(.+)$/);
    if (heading) { flushParagraph(); closeList(); output.push(`<h${heading[1].length}>${inlineMarkdown(heading[2])}</h${heading[1].length}>`); }
    else if (bullet) { flushParagraph(); if (!inList) { output.push('<ul>'); inList = true; } output.push(`<li>${inlineMarkdown(bullet[1])}</li>`); }
    else if (!line.trim()) { flushParagraph(); closeList(); }
    else { closeList(); paragraph.push(line); }
  }
  flushParagraph(); closeList();
  return output.join('\n');
}

function inlineMarkdown(text: string) {
  return escapeHtml(text)
    .replace(/`([^`]+)`/g, '<code>$1</code>')
    .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
    .replace(/\*([^*]+)\*/g, '<em>$1</em>')
    // Keep the visible link text, but never emit a URL or an anchor attribute.
    .replace(/\[([^\]]+)\]\(https?:\/\/[^\s)]+\)/g, '$1');
}

function markdownToParagraphs(markdown: string) {
  return markdown.replace(/\r/g, '').split('\n').map((line) => {
    const heading = line.match(/^(#{1,6})\s+(.+)$/);
    const bullet = line.match(/^\s*[-*+]\s+(.+)$/);
    if (heading) {
      const level = Math.min(3, heading[1].length);
      return new Paragraph({ text: heading[2], heading: level === 1 ? HeadingLevel.HEADING_1 : level === 2 ? HeadingLevel.HEADING_2 : HeadingLevel.HEADING_3, spacing: { after: 120 } });
    }
    if (bullet) return new Paragraph({ text: bullet[1], bullet: { level: 0 }, spacing: { after: 60 } });
    return new Paragraph({ text: line || ' ', spacing: { after: 80 } });
  });
}

function htmlToDocxParagraphs(html: string) {
  const doc = new DOMParser().parseFromString(cleanHtml(html), 'text/html');
  const paragraphs: Paragraph[] = [];
  const visit = (node: Node) => {
    if (!(node instanceof Element)) return;
    const tag = node.tagName.toLowerCase();
    if (tag === 'table') {
      const rows = Array.from(node.children).flatMap((child) => child.tagName.toLowerCase() === 'tr'
        ? [child]
        : child.tagName.toLowerCase() === 'thead' || child.tagName.toLowerCase() === 'tbody' || child.tagName.toLowerCase() === 'tfoot'
          ? Array.from(child.children).filter((row) => row.tagName.toLowerCase() === 'tr')
          : []);
      for (const row of rows) {
        const cells = Array.from(row.children).filter((cell) => cell.tagName.toLowerCase() === 'td' || cell.tagName.toLowerCase() === 'th').map((cell) => (cell.textContent || '').trim());
        if (cells.length) paragraphs.push(new Paragraph({ children: [new TextRun(cells.join(' | '))] }));
      }
      return;
    }
    const text = (node.textContent || '').trim();
    if (!text) return;
    if (/^h[1-6]$/.test(tag)) {
      const level = Number(tag[1]);
      paragraphs.push(new Paragraph({ text, heading: level === 1 ? HeadingLevel.HEADING_1 : level === 2 ? HeadingLevel.HEADING_2 : HeadingLevel.HEADING_3 }));
    } else if (tag === 'li') paragraphs.push(new Paragraph({ text, bullet: { level: 0 } }));
    else if (tag === 'p' || tag === 'div' || tag === 'pre' || tag === 'blockquote') paragraphs.push(new Paragraph({ text, spacing: { after: 100 } }));
    else if (tag === 'br') paragraphs.push(new Paragraph({ text: '' }));
    for (const child of Array.from(node.children)) visit(child);
  };
  for (const child of Array.from(doc.body.children)) visit(child);
  return paragraphs.length ? paragraphs : [new Paragraph({ text: htmlToText(html) })];
}

async function docxBlob(children: Array<Paragraph | Table>) {
  const document = new Document({ sections: [{ properties: {}, children }] });
  return Packer.toBlob(document);
}

async function createPdfFromHtml(html: string, filename: string): Promise<OutputFile> {
  const sanitized = cleanHtml(html);
  if (!sanitized.trim()) throw new Error('HTML must contain safe text / يجب أن يحتوي HTML على نص آمن.');
  const module: any = await import('html2pdf.js');
  const html2pdf = module.default ?? module;
  const staging = document.createElement('div');
  // The off-screen offset belongs to the wrapper, not the element that html2pdf clones.
  // Otherwise the cloned element is clipped at the start of LTR lines.
  staging.style.cssText = 'position:fixed;left:-10000px;top:0;width:190mm;';
  const container = document.createElement('div');
  container.setAttribute('dir', 'auto');
  container.style.cssText = 'position:static;box-sizing:border-box;width:100%;padding:32px;background:white;color:#111;font-family:Arial,"DejaVu Sans",sans-serif;font-size:14px;line-height:1.65;overflow-wrap:anywhere;';
  try {
    // Parse and strip active content, event handlers, CSS, and resource URLs before DOM insertion.
    container.innerHTML = sanitized;
    if (!(container.textContent || '').trim()) throw new Error('HTML must contain safe text / يجب أن يحتوي HTML على نص آمن.');
    // Global CSS resets headings and list markers, so add only fixed, trusted styles.
    const headingSizes = ['2em', '1.5em', '1.25em', '1.1em', '1em', '0.9em'];
    container.querySelectorAll<HTMLElement>('h1,h2,h3,h4,h5,h6').forEach((heading) => {
      heading.style.fontSize = headingSizes[Number(heading.tagName.slice(1)) - 1];
      heading.style.fontWeight = '700';
      heading.style.margin = '0.5em 0';
    });
    container.querySelectorAll<HTMLElement>('p,blockquote,pre').forEach((node) => { node.style.margin = '0.6em 0'; });
    container.querySelectorAll<HTMLElement>('ul,ol').forEach((node) => {
      node.style.listStyleType = node.tagName === 'UL' ? 'disc' : 'decimal';
      node.style.listStylePosition = 'inside';
      node.style.paddingInlineStart = '2em';
      node.style.margin = '0.6em 0';
    });
    container.querySelectorAll<HTMLElement>('code,pre').forEach((node) => { node.style.direction = 'ltr'; node.style.unicodeBidi = 'isolate'; });
    container.querySelectorAll<HTMLElement>('pre').forEach((node) => { node.style.whiteSpace = 'pre-wrap'; node.style.overflowWrap = 'anywhere'; });
    container.querySelectorAll<HTMLElement>('th,td').forEach((node) => { node.style.border = '1px solid #999'; node.style.padding = '4px'; });
    staging.appendChild(container);
    document.body.appendChild(staging);
    if (container.scrollHeight > 12_000) throw new Error('The rendered document is too tall (maximum 12,000 CSS pixels). Use shorter input / المستند أطول من الحد المتاح؛ استخدم محتوى أقصر.');
    if (container.scrollWidth > container.clientWidth) throw new Error('The rendered document is too wide for the PDF page. Simplify the content or table / عرض المستند أكبر من صفحة PDF؛ بسّط المحتوى أو الجدول.');
    const blob: Blob = await html2pdf().set({
      margin: [10, 10, 12, 10],
      filename,
      image: { type: 'jpeg', quality: 0.94 },
      html2canvas: { scale: 1.5, useCORS: false, backgroundColor: '#ffffff' },
      jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' },
      pagebreak: { mode: ['css', 'legacy'] },
    }).from(container).output('blob');
    return { name: filename, blob, type: 'application/pdf' };
  } finally {
    staging.remove();
  }
}

async function buildDocxFromText(text: string, filename: string) {
  const paragraphs = text.replace(/\r/g, '').split('\n').map((line) => new Paragraph({ text: line || ' ', spacing: { after: 80 } }));
  return { name: filename, blob: await docxBlob(paragraphs), type: DOCX_MIME };
}

async function convertDocx(file: File, mode: 'text' | 'html' | 'markdown' | 'json' | 'pdf' | 'wordCount') {
  const mammoth: any = await import('mammoth');
  const arrayBuffer = await file.arrayBuffer();
  const stem = fileStem(file);
  if (mode === 'text') {
    const result = await mammoth.extractRawText({ arrayBuffer });
    return { files: [outputText(`${stem}.txt`, result.value)], summary: 'DOCX text extracted.' };
  }
  const result = await mammoth.convertToHtml({ arrayBuffer });
  const html = cleanHtml(result.value);
  if (mode === 'html') return { files: [outputText(`${stem}.html`, `<!doctype html><html><head><meta charset="utf-8"><title>${escapeHtml(stem)}</title></head><body>${html}</body></html>`, 'text/html;charset=utf-8')], summary: 'DOCX converted to HTML.' };
  if (mode === 'markdown') return { files: [outputText(`${stem}.md`, htmlToMarkdown(html), 'text/markdown;charset=utf-8')], summary: 'DOCX converted to Markdown.' };
  if (mode === 'json') {
    const extracted = await mammoth.extractRawText({ arrayBuffer });
    const paragraphs = extracted.value.split(/\n+/).map((text: string) => text.trim()).filter(Boolean);
    return { files: [outputText(`${stem}.json`, JSON.stringify({ source: file.name, paragraphs }, null, 2), 'application/json;charset=utf-8')], summary: `${paragraphs.length} paragraphs exported as JSON.` };
  }
  if (mode === 'wordCount') {
    const extracted = await mammoth.extractRawText({ arrayBuffer });
    const words = extracted.value.match(/[\p{L}\p{N}]+(?:['’_-][\p{L}\p{N}]+)*/gu) || [];
    const chars = [...extracted.value].filter((char) => !/\s/u.test(char)).length;
    const report = `Document: ${file.name}\nWords: ${words.length}\nCharacters (including spaces): ${[...extracted.value].length}\nCharacters (excluding whitespace): ${chars}\nParagraphs: ${extracted.value.split(/\n+/).filter((line: string) => line.trim()).length}`;
    return { files: [outputText(`${stem}-count.txt`, report)], summary: `${words.length} words counted.`, detail: report };
  }
  const output = await createPdfFromHtml(`<article>${html}</article>`, `${stem}.pdf`);
  return { files: [output], summary: 'DOCX rendered to PDF in the browser. Check page breaks and fonts before sharing.' };
}

export async function runOfficeTool(tool: SecondTool, files: File[], values: Record<string, string>): Promise<{ files: OutputFile[]; summary: string; detail?: string } | null> {
  const op = tool.op;
  const file = files[0];
  const textValue = values.text || '';
  const archiveResult = await runOfficeArchiveTool(op, files);
  if (archiveResult) return archiveResult;
  if (op === 'textToEpub') {
    if (!values.source?.trim()) throw new Error('Enter book content first.');
    const title = values.title || 'My book';
    const bytes = await createEpubFromSource({ title, language: values.language || 'en', source: values.source, format: values.format === 'markdown' ? 'markdown' : 'text' });
    return { files: [makeOutput(`${fileStem({ name: `${title}.epub` } as File)}.epub`, bytes, 'application/epub+zip')], summary: 'EPUB 3 book created locally.', detail: 'Basic Markdown supports headings, paragraphs and lists only. Inline Markdown, links, code, tables, images and raw HTML are treated as plain text.' };
  }
  if (op === 'epubToText') {
    if (files.length !== 1) throw new Error('Choose exactly one EPUB file.');
    const epub = requireFile(files);
    const result = await epubToText(epub);
    return {
      files: [outputText(`${fileStem(epub)}.txt`, result.text)],
      summary: `EPUB text extracted from ${result.spineItems} reading-order item${result.spineItems === 1 ? '' : 's'}${result.title ? `: ${result.title}` : ''}.`,
      detail: `Text follows the EPUB spine order. Images, visual layout, styles, embedded files and interactive content are not included. Local limits: ${Math.round(epubToTextLimits.maxInputBytes / 1024 / 1024)} MiB compressed input, ${epubToTextLimits.maxSpineItems} spine items, and ${Math.round(epubToTextLimits.maxTextBytes / 1024 / 1024)} MiB plain-text output.`,
    };
  }
  if (op.startsWith('docx')) {
    if (op === 'docxToText') return convertDocx(requireFile(files), 'text');
    if (op === 'docxToHtml') return convertDocx(requireFile(files), 'html');
    if (op === 'docxToMarkdown') return convertDocx(requireFile(files), 'markdown');
    if (op === 'docxToPdf') return convertDocx(requireFile(files), 'pdf');
  }
  if (op === 'docxToJson') return convertDocx(requireFile(files), 'json');
  if (op === 'docxWordCount') return convertDocx(requireFile(files), 'wordCount');

  if (op === 'pdfToDocx') {
    const pdf = requireFile(files);
    const extracted = await extractPdfText(pdf);
    const pages = extracted.split(/--- Page \d+ ---\n/).filter((line) => line.trim());
    const children: Paragraph[] = [];
    pages.forEach((page, index) => {
      if (index) children.push(new Paragraph({ children: [new TextRun({ break: 1 })] }));
      page.split(/\s{2,}|\n+/).filter(Boolean).forEach((line) => children.push(new Paragraph({ text: line, spacing: { after: 100 } })));
    });
    return { files: [{ name: `${fileStem(pdf)}.docx`, blob: await docxBlob(children), type: DOCX_MIME }], summary: 'Selectable PDF text placed into a new editable DOCX. Original layout and images are not preserved.' };
  }

  if (op === 'textToDocx' || op === 'markdownToDocx' || op === 'htmlToDocx') {
    if (!textValue.trim()) throw new Error('Enter text or markup to convert.');
    const paragraphs = op === 'markdownToDocx'
      ? markdownToParagraphs(textValue)
      : op === 'htmlToDocx'
        ? htmlToDocxParagraphs(textValue)
        : textValue.replace(/\r/g, '').split('\n').map((line) => new Paragraph({ text: line || ' ', spacing: { after: 80 } }));
    return { files: [{ name: op === 'textToDocx' ? 'bmo-text.docx' : op === 'markdownToDocx' ? 'bmo-markdown.docx' : 'bmo-html.docx', blob: await docxBlob(paragraphs), type: DOCX_MIME }], summary: 'DOCX file created locally.' };
  }

  if (op === 'textToPdf') {
    validateOfficeInput(textValue, 'Text');
    const html = `<article dir="auto">${textValue.split(/\r?\n/).map((line) => `<p>${escapeHtml(line) || '&nbsp;'}</p>`).join('')}</article>`;
    return { files: [await createPdfFromHtml(html, 'bmo-text.pdf')], summary: 'Text rendered into a paginated PDF.' };
  }

  if (op === 'markdownToPdf') {
    const markdown = validateOfficeInput(textValue, 'Markdown');
    return { files: [await createPdfFromHtml(`<article dir="auto">${markdownToHtml(markdown)}</article>`, 'bmo-markdown.pdf')], summary: 'Markdown rendered locally into a paginated PDF. Formatting is best-effort and selectable/searchable text is not guaranteed.' };
  }

  if (op === 'htmlToPdf') {
    const html = validateOfficeInput(textValue, 'HTML');
    return { files: [await createPdfFromHtml(html, 'bmo-html.pdf')], summary: 'Sanitized HTML rendered locally into a paginated PDF. Scripts, events, CSS, URLs and external resources are removed; visible link text is retained without a clickable URL. Selectable/searchable text is not guaranteed.' };
  }

  if (op === 'csvToDocxTable') {
    const source = await requireFile(files).text();
    const delimiter = source.includes('\t') && !source.includes(',') ? '\t' : ',';
    const rows = parseCsv(source, delimiter).slice(0, 5000);
    if (!rows.length || !rows[0].length) throw new Error('No CSV rows were found.');
    const tableRows = rows.map((row, rowIndex) => new TableRow({
      tableHeader: rowIndex === 0,
      children: row.map((cell) => new TableCell({
        children: [new Paragraph({ children: [new TextRun({ text: cell, bold: rowIndex === 0 })] })],
        width: { size: Math.floor(100 / Math.max(1, rows[0].length)), type: WidthType.PERCENTAGE },
      })),
    }));
    const table = new Table({ rows: tableRows, width: { size: 100, type: WidthType.PERCENTAGE }, columnWidths: Array(rows[0].length).fill(Math.floor(9000 / rows[0].length)) });
    return { files: [{ name: `${fileStem(requireFile(files))}.docx`, blob: await docxBlob([new Paragraph({ text: fileStem(requireFile(files)), heading: HeadingLevel.HEADING_1 }), table]), type: DOCX_MIME }], summary: `Converted ${rows.length} table rows into DOCX.` };
  }

  if (op === 'htmlToText' || op === 'htmlToMarkdown') {
    const html = await requireFile(files).text();
    const result = op === 'htmlToText' ? htmlToText(html) : htmlToMarkdown(html);
    const ext = op === 'htmlToText' ? 'txt' : 'md';
    return { files: [outputText(`${fileStem(requireFile(files))}.${ext}`, result)], summary: `HTML converted to ${ext.toUpperCase()}.` };
  }

  if (op === 'markdownToHtml') {
    const markdown = await requireFile(files).text();
    const html = `<!doctype html><html><head><meta charset="utf-8"></head><body>${markdownToHtml(markdown)}</body></html>`;
    return { files: [outputText(`${fileStem(requireFile(files))}.html`, html, 'text/html;charset=utf-8')], summary: 'Supported Markdown converted to a safe HTML document.' };
  }

  if (op === 'txtToHtml') {
    const source = await requireFile(files).text();
    const html = `<!doctype html><html><head><meta charset="utf-8"><title>${escapeHtml(fileStem(requireFile(files)))}</title></head><body>${source.split(/\r?\n/).map((line) => `<p>${escapeHtml(line) || '&nbsp;'}</p>`).join('\n')}</body></html>`;
    return { files: [outputText(`${fileStem(requireFile(files))}.html`, html, 'text/html;charset=utf-8')], summary: 'Text converted to an HTML document.' };
  }

  if (op === 'rtfToHtml') {
    const source = await requireFile(files).text();
    const plain = rtfToPlainText(source);
    const html = `<!doctype html><html><head><meta charset="utf-8"></head><body>${plain.split(/\r?\n/).map((line) => `<p>${escapeHtml(line) || '&nbsp;'}</p>`).join('')}</body></html>`;
    return { files: [outputText(`${fileStem(requireFile(files))}.html`, html, 'text/html;charset=utf-8')], summary: 'Basic RTF text converted to HTML. Advanced RTF layout and embedded objects are not retained.' };
  }

  if (op === 'rtfToText') {
    const source = await requireFile(files).text();
    return { files: [outputText(`${fileStem(requireFile(files))}.txt`, rtfToPlainText(source))], summary: 'Basic RTF text, including common Unicode escapes, extracted to plain text.' };
  }

  if (op === 'rtfToDocx') {
    const rtf = requireFile(files);
    const text = rtfToPlainText(await rtf.text());
    return { files: [await buildDocxFromText(text, `${fileStem(rtf)}.docx`)], summary: 'Basic RTF text exported to editable DOCX; advanced formatting and embedded objects are not retained.' };
  }

  return null;
}
