import {
  Document, HeadingLevel, Packer, Paragraph, Table, TableCell, TableRow, TextRun, WidthType,
} from 'docx';
import type { SecondTool } from '@/lib/second-tool-catalog';
import { escapeHtml, fileStem, makeOutput, outputText, parseCsv, requireFile, type OutputFile } from './common';
import { extractPdfText } from './pdf';

const DOCX_MIME = 'application/vnd.openxmlformats-officedocument.wordprocessingml.document';

function cleanHtml(html: string) {
  const doc = new DOMParser().parseFromString(html, 'text/html');
  doc.querySelectorAll('script,style,iframe,object,embed,form,svg').forEach((node) => node.remove());
  doc.querySelectorAll('[src]').forEach((node) => {
    const src = node.getAttribute('src') || '';
    if (/^(https?:|\/\/)/i.test(src)) node.removeAttribute('src');
  });
  return doc.body.innerHTML;
}

function htmlToText(html: string) {
  const doc = new DOMParser().parseFromString(html, 'text/html');
  doc.querySelectorAll('script,style,head').forEach((node) => node.remove());
  doc.querySelectorAll('br').forEach((node) => node.replaceWith('\n'));
  doc.querySelectorAll('p,div,h1,h2,h3,h4,li,tr').forEach((node) => node.append('\n'));
  return (doc.body.textContent || '').replace(/[\t ]+\n/g, '\n').replace(/\n{3,}/g, '\n\n').trim();
}

function htmlToMarkdown(html: string) {
  const doc = new DOMParser().parseFromString(html, 'text/html');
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
    if (tag === 'p' || tag === 'div' || tag === 'ul' || tag === 'ol' || tag === 'table') return `${inner}\n\n`;
    if (tag === 'br') return '\n';
    return inner;
  };
  return Array.from(doc.body.childNodes).map(render).join('').replace(/\n{3,}/g, '\n\n').trim();
}

function markdownToHtml(markdown: string) {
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
    .replace(/\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g, '<a href="$2">$1</a>');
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
      for (const row of Array.from(node.querySelectorAll(':scope > tbody > tr, :scope > tr'))) {
        const cells = Array.from(row.querySelectorAll(':scope > td, :scope > th')).map((cell) => (cell.textContent || '').trim());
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
  const module: any = await import('html2pdf.js');
  const html2pdf = module.default ?? module;
  const container = document.createElement('div');
  container.setAttribute('dir', 'auto');
  container.style.cssText = 'position:static;margin-left:-10000px;width:760px;padding:32px;background:white;color:#111;font-family:Arial,"DejaVu Sans",sans-serif;font-size:14px;line-height:1.65;';
  container.innerHTML = cleanHtml(html);
  document.body.appendChild(container);
  try {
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
    container.remove();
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
    if (!textValue.trim()) throw new Error('Enter text to convert.');
    const html = `<article dir="auto">${textValue.split(/\r?\n/).map((line) => `<p>${escapeHtml(line) || '&nbsp;'}</p>`).join('')}</article>`;
    return { files: [await createPdfFromHtml(html, 'bmo-text.pdf')], summary: 'Text rendered into a paginated PDF.' };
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

  if (op === 'txtToHtml') {
    const source = await requireFile(files).text();
    const html = `<!doctype html><html><head><meta charset="utf-8"><title>${escapeHtml(fileStem(requireFile(files)))}</title></head><body>${source.split(/\r?\n/).map((line) => `<p>${escapeHtml(line) || '&nbsp;'}</p>`).join('\n')}</body></html>`;
    return { files: [outputText(`${fileStem(requireFile(files))}.html`, html, 'text/html;charset=utf-8')], summary: 'Text converted to an HTML document.' };
  }

  if (op === 'rtfToHtml') {
    const source = await requireFile(files).text();
    const plain = source.replace(/\\'[0-9a-f]{2}/gi, (m) => String.fromCharCode(parseInt(m.slice(2), 16)))
      .replace(/\\par[d]?\b/g, '\n').replace(/\\tab\b/g, '\t').replace(/\\[a-z]+-?\d* ?/gi, '').replace(/[{}]/g, '').replace(/\\([{}\\])/g, '$1');
    const html = `<!doctype html><html><head><meta charset="utf-8"></head><body>${plain.split(/\r?\n/).map((line) => `<p>${escapeHtml(line) || '&nbsp;'}</p>`).join('')}</body></html>`;
    return { files: [outputText(`${fileStem(requireFile(files))}.html`, html, 'text/html;charset=utf-8')], summary: 'Basic RTF text converted to HTML. Advanced RTF layout and embedded objects are not retained.' };
  }

  return null;
}
