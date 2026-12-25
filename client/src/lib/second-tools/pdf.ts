import { degrees, PDFDocument, PDFTextField, rgb, StandardFonts } from 'pdf-lib';
import fontkit from '@pdf-lib/fontkit';
import type { SecondTool } from '@/lib/second-tool-catalog';
import { fileStem, makeOutput, parsePageList, readBytes, requireFile, type OutputFile } from './common';

const PDF_MIME = 'application/pdf';
let workerUrl: string | undefined;

async function pdfJs() {
  const pdfjs: any = await import('pdfjs-dist/legacy/build/pdf.mjs');
  if (!workerUrl) {
    const worker = await import('pdfjs-dist/legacy/build/pdf.worker.min.mjs?url');
    workerUrl = worker.default;
    pdfjs.GlobalWorkerOptions.workerSrc = workerUrl;
  }
  return pdfjs;
}

async function loadPdf(file: File) {
  try {
    return await PDFDocument.load(await file.arrayBuffer(), { updateMetadata: false });
  } catch {
    throw new Error('This PDF could not be opened. It may be damaged, password-protected, or unsupported.');
  }
}

async function loadPdfJs(file: File) {
  const pdfjs = await pdfJs();
  const bytes = await readBytes(file);
  return pdfjs.getDocument({ data: bytes }).promise;
}

export async function extractPdfText(file: File): Promise<string> {
  const doc = await loadPdfJs(file);
  const pages: string[] = [];
  for (let pageNo = 1; pageNo <= doc.numPages; pageNo += 1) {
    const page = await doc.getPage(pageNo);
    const content = await page.getTextContent();
    const lines = (content.items as Array<{ str?: string; hasEOL?: boolean }>).map((item) => item.str ?? '');
    pages.push(lines.join(' ').replace(/\s+/g, ' ').trim());
  }
  return pages.map((text, index) => `--- Page ${index + 1} ---\n${text}`).join('\n\n');
}

async function embeddedFont(doc: PDFDocument) {
  doc.registerFontkit(fontkit);
  const response = await fetch('/fonts/DejaVuSans.ttf');
  if (!response.ok) throw new Error('The bundled Unicode font could not be loaded.');
  return doc.embedFont(new Uint8Array(await response.arrayBuffer()), { subset: true });
}

function getPagesFromSpec(spec: string, count: number) {
  return parsePageList(spec || 'all', count);
}

function pageCanvas(blob: Blob): Promise<HTMLCanvasElement> {
  return createImageBitmap(blob).then((bitmap) => {
    const canvas = document.createElement('canvas');
    canvas.width = bitmap.width;
    canvas.height = bitmap.height;
    const context = canvas.getContext('2d');
    if (!context) { bitmap.close(); throw new Error('Canvas is not available in this browser.'); }
    context.drawImage(bitmap, 0, 0);
    bitmap.close();
    return canvas;
  });
}

async function renderPage(page: any, scale: number, format: 'png' | 'jpeg', quality = 0.82, filter = ''): Promise<Blob> {
  const viewport = page.getViewport({ scale });
  const canvas = document.createElement('canvas');
  canvas.width = Math.ceil(viewport.width);
  canvas.height = Math.ceil(viewport.height);
  const context = canvas.getContext('2d', { alpha: false });
  if (!context) throw new Error('Canvas is not available in this browser.');
  context.fillStyle = '#ffffff';
  context.fillRect(0, 0, canvas.width, canvas.height);
  if (filter) context.filter = filter;
  await page.render({ canvasContext: context, viewport, canvas }).promise;
  const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, format === 'png' ? 'image/png' : 'image/jpeg', quality));
  canvas.width = 0;
  canvas.height = 0;
  if (!blob) throw new Error('The PDF page could not be rendered.');
  return blob;
}

function outputFromPdfBytes(name: string, bytes: Uint8Array): OutputFile {
  return makeOutput(name, bytes, PDF_MIME);
}

function onePdfOutput(file: File, bytes: Uint8Array, suffix: string): OutputFile {
  return outputFromPdfBytes(`${fileStem(file)}-${suffix}.pdf`, bytes);
}

export async function runPdfTool(tool: SecondTool, files: File[], values: Record<string, string>, progress?: (value: number) => void): Promise<{ files: OutputFile[]; summary: string; detail?: string } | null> {
  const file = requireFile(files);
  const base = fileStem(file);
  const op = tool.op;

  if (op === 'pdfToText') {
    const text = await extractPdfText(file);
    return { files: [makeOutput(`${base}.txt`, new Blob([text], { type: 'text/plain;charset=utf-8' }), 'text/plain;charset=utf-8')], summary: 'Selectable text extracted from the PDF.' };
  }

  if (op === 'pdfRenderPng' || op === 'pdfRenderJpg') {
    const pdf = await loadPdfJs(file);
    const pages = getPagesFromSpec(values.pages || 'all', pdf.numPages);
    const scale = Math.max(0.5, Math.min(3, Number(values.scale || '1.5')));
    const ext = op === 'pdfRenderPng' ? 'png' : 'jpg';
    const outputs: OutputFile[] = [];
    for (let i = 0; i < pages.length; i += 1) {
      const pageNo = pages[i] + 1;
      const page = await pdf.getPage(pageNo);
      const blob = await renderPage(page, scale, op === 'pdfRenderPng' ? 'png' : 'jpeg', 0.88);
      outputs.push({ name: `${base}-page-${String(pageNo).padStart(3, '0')}.${ext}`, blob, type: blob.type });
      progress?.(Math.round(((i + 1) / pages.length) * 100));
    }
    return { files: outputs, summary: `${outputs.length} PDF page image${outputs.length === 1 ? '' : 's'} rendered.` };
  }

  if (op === 'pdfSplit') {
    const source = await loadPdf(file);
    const groups = (values.groups || '').split(';').map((item) => item.trim()).filter(Boolean);
    if (!groups.length) throw new Error('Enter one or more page groups separated by semicolons, such as 1-3; 4-6.');
    const outputs: OutputFile[] = [];
    for (let i = 0; i < groups.length; i += 1) {
      const indexes = parsePageList(groups[i], source.getPageCount());
      const result = await PDFDocument.create();
      const pages = await result.copyPages(source, indexes);
      pages.forEach((page) => result.addPage(page));
      outputs.push(onePdfOutput(file, await result.save(), `part-${String(i + 1).padStart(2, '0')}`));
    }
    return { files: outputs, summary: `PDF split into ${outputs.length} files.` };
  }

  if (op === 'pdfExtract' || op === 'pdfDelete' || op === 'pdfReorder') {
    const source = await loadPdf(file);
    const count = source.getPageCount();
    const selected = parsePageList(values.pages || values.order || 'all', count);
    let indexes: number[];
    if (op === 'pdfExtract') indexes = selected;
    else if (op === 'pdfDelete') {
      const excluded = new Set(selected);
      indexes = Array.from({ length: count }, (_, i) => i).filter((i) => !excluded.has(i));
      if (!indexes.length) throw new Error('Deleting those pages would leave an empty PDF.');
    } else {
      if (selected.length !== count || new Set(selected).size !== count) throw new Error('List every page exactly once to set a complete new order.');
      indexes = selected;
    }
    const result = await PDFDocument.create();
    const pages = await result.copyPages(source, indexes);
    pages.forEach((page) => result.addPage(page));
    return { files: [onePdfOutput(file, await result.save(), op === 'pdfDelete' ? 'pages-removed' : op === 'pdfReorder' ? 'pages-reordered' : 'pages-extracted')], summary: `${indexes.length} page${indexes.length === 1 ? '' : 's'} saved in the new PDF.` };
  }

  if (op === 'pdfDuplicate') {
    const source = await loadPdf(file);
    const copies = Math.floor(Number(values.copies || 2));
    if (!Number.isInteger(copies) || copies < 2 || copies > 100) throw new Error('Choose between 2 and 100 copies of each page.');
    const result = await PDFDocument.create();
    const indexes = Array.from({ length: copies }, () => Array.from({ length: source.getPageCount() }, (_, i) => i)).flat();
    const pages = await result.copyPages(source, indexes);
    pages.forEach((page) => result.addPage(page));
    return { files: [onePdfOutput(file, await result.save(), 'duplicated')], summary: `Each page was repeated ${copies} times in the original order.` };
  }

  if (op === 'pdfPageNumbers' || op === 'pdfBates' || op === 'pdfWatermark' || op === 'pdfHeaderFooter') {
    const doc = await loadPdf(file);
    const font = await embeddedFont(doc);
    const pages = doc.getPages();
    if (op === 'pdfPageNumbers' || op === 'pdfBates') {
      const start = Math.max(1, Math.floor(Number(values.start || 1)));
      const size = Math.max(6, Math.min(36, Number(values.fontSize || 12)));
      const digits = Math.max(1, Math.min(20, Math.floor(Number(values.digits || 6))));
      const prefix = (values.prefix || '').slice(0, 80);
      const format = values.format || '{prefix}{number}';
      if (op === 'pdfBates' && !format.includes('{number}')) throw new Error('Format must contain {number}.');
      pages.forEach((page, i) => {
        const number = op === 'pdfBates' ? String(start + i).padStart(digits, '0') : String(start + i);
        const label = op === 'pdfBates' ? format.replaceAll('{prefix}', prefix).replaceAll('{number}', number) : number;
        const w = page.getWidth();
        const h = page.getHeight();
        const textWidth = font.widthOfTextAtSize(label, size);
        const margin = size + 14;
        const position = values.position || 'bottom-right';
        const x = position.endsWith('left') ? margin : position === 'center' ? (w - textWidth) / 2 : w - textWidth - margin;
        const y = position.startsWith('top') ? h - margin : margin - 4;
        page.drawText(label, { x, y, size, font, color: rgb(0.25, 0.25, 0.25) });
      });
    } else if (op === 'pdfWatermark') {
      const text = (values.watermark || 'DRAFT').slice(0, 120);
      if (!text.trim()) throw new Error('Enter watermark text.');
      const opacity = Math.max(0.05, Math.min(0.6, Number(values.opacity || 22) / 100));
      const size = Math.max(12, Math.min(100, Number(values.fontSize || 48)));
      pages.forEach((page) => page.drawText(text, {
        x: Math.max(16, page.getWidth() * 0.12), y: page.getHeight() * 0.48, size, font,
        color: rgb(0.38, 0.38, 0.38), opacity, rotate: degrees(-32),
      }));
    } else {
      const header = (values.header || '').slice(0, 160);
      const footer = (values.footer || '').slice(0, 160);
      if (!header && !footer && values.numberPages !== 'yes') throw new Error('Enter header text, footer text, or enable page numbering.');
      const size = 9;
      pages.forEach((page, i) => {
        if (header) page.drawText(header, { x: 32, y: page.getHeight() - 24, size, font, color: rgb(0.25, 0.25, 0.25) });
        let footerText = footer;
        if (values.numberPages === 'yes') footerText = `${footer}${footer ? '  •  ' : ''}${i + 1}`;
        if (footerText) page.drawText(footerText, { x: 32, y: 18, size, font, color: rgb(0.25, 0.25, 0.25) });
      });
    }
    return { files: [onePdfOutput(file, await doc.save(), op === 'pdfWatermark' ? 'watermarked' : op === 'pdfPageNumbers' ? 'numbered' : op === 'pdfBates' ? 'bates-numbered' : 'header-footer')], summary: 'Updated PDF saved with the selected text overlay.' };
  }

  if (op === 'pdfBlankPages') {
    const doc = await loadPdf(file);
    const pages = doc.getPages();
    const before = Math.floor(Number(values.beforePage || 1));
    const count = Math.floor(Number(values.count || 1));
    if (before < 1 || before > pages.length + 1 || count < 1 || count > 20) throw new Error(`Choose an insertion point from 1 to ${pages.length + 1} and 1–20 blank pages.`);
    const reference = pages[Math.min(before - 1, pages.length - 1)];
    const width = reference.getWidth();
    const height = reference.getHeight();
    for (let i = 0; i < count; i += 1) doc.insertPage(before - 1 + i, [width, height]);
    return { files: [onePdfOutput(file, await doc.save(), 'blank-pages-added')], summary: `Inserted ${count} blank page${count === 1 ? '' : 's'}.` };
  }

  if (op === 'pdfCrop') {
    const doc = await loadPdf(file);
    const margin = Math.max(0, Number(values.margin || 0));
    doc.getPages().forEach((page) => {
      const width = page.getWidth();
      const height = page.getHeight();
      if (margin * 2 >= width || margin * 2 >= height) throw new Error('The crop margin is too large for one or more pages.');
      page.setCropBox(margin, margin, width - margin * 2, height - margin * 2);
    });
    return { files: [onePdfOutput(file, await doc.save(), 'cropped')], summary: 'PDF page view boxes cropped.' };
  }

  if (op === 'pdfEditMetadata' || op === 'pdfCleanMetadata') {
    const doc = await loadPdf(file);
    if (op === 'pdfCleanMetadata') {
      doc.setTitle(''); doc.setAuthor(''); doc.setSubject(''); doc.setKeywords([]); doc.setCreator(''); doc.setProducer('');
    } else {
      doc.setTitle(values.title || ''); doc.setAuthor(values.author || ''); doc.setSubject(values.subject || '');
      doc.setKeywords((values.keywords || '').split(',').map((word) => word.trim()).filter(Boolean));
    }
    return { files: [onePdfOutput(file, await doc.save(), op === 'pdfCleanMetadata' ? 'metadata-removed' : 'metadata-edited')], summary: op === 'pdfCleanMetadata' ? 'Common PDF metadata fields cleared.' : 'PDF metadata saved.' };
  }

  if (op === 'pdfFillForm') {
    const doc = await loadPdf(file);
    let map: Record<string, unknown>;
    try { map = JSON.parse(values.values || '{}'); }
    catch { throw new Error('Enter a valid JSON object mapping field names to values.'); }
    if (!map || typeof map !== 'object' || Array.isArray(map)) throw new Error('Form values must be a JSON object.');
    const form = doc.getForm();
    const fieldByName = new Map(form.getFields().map((field) => [field.getName(), field]));
    const available = [...fieldByName.keys()];
    if (!available.length) throw new Error('No interactive fields were found in this PDF.');
    const unknown: string[] = [];
    for (const [name, value] of Object.entries(map)) {
      const field: any = fieldByName.get(name);
      if (!field) { unknown.push(name); continue; }
      if (field instanceof PDFTextField) field.setText(String(value ?? ''));
      else if (typeof field.select === 'function') field.select(String(value));
      else if (typeof field.check === 'function' && (value === true || value === 'true' || value === 'yes')) field.check();
      else if (typeof field.uncheck === 'function' && (value === false || value === 'false' || value === 'no')) field.uncheck();
      else throw new Error(`Field “${name}” is not a supported text, choice, or checkbox field.`);
    }
    const saved = await doc.save();
    return { files: [onePdfOutput(file, saved, 'filled')], summary: 'PDF form values saved.', detail: unknown.length ? `Unknown field names were ignored: ${unknown.join(', ')}. Available fields: ${available.join(', ')}` : `Fields available: ${available.join(', ')}` };
  }

  if (op === 'pdfFlattenForm') {
    const doc = await loadPdf(file);
    const form = doc.getForm();
    if (!form.getFields().length) throw new Error('No interactive form fields were found in this PDF.');
    form.flatten();
    return { files: [onePdfOutput(file, await doc.save(), 'flattened')], summary: 'Supported interactive fields flattened into page content.' };
  }

  if (op === 'pdfPageReport') {
    const doc = await loadPdf(file);
    const dimensions = doc.getPages().map((page, i) => `${i + 1}. ${page.getWidth().toFixed(1)} × ${page.getHeight().toFixed(1)} pt (${page.getRotation().angle}°)`);
    const report = [
      `File: ${file.name}`,
      `Pages: ${doc.getPageCount()}`,
      `Title: ${doc.getTitle() || '(not set)'}`,
      `Author: ${doc.getAuthor() || '(not set)'}`,
      `Subject: ${doc.getSubject() || '(not set)'}`,
      'Page dimensions and rotations:',
      ...dimensions,
    ].join('\n');
    return { files: [makeOutput(`${base}-report.txt`, new Blob([report], { type: 'text/plain;charset=utf-8' }), 'text/plain;charset=utf-8')], summary: `${doc.getPageCount()} page${doc.getPageCount() === 1 ? '' : 's'} inspected.`, detail: report };
  }

  if (op === 'pdfCompare') {
    const left = await extractPdfText(requireFile(files, 0));
    const right = await extractPdfText(requireFile(files, 1));
    const a = left.split(/\r?\n/); const b = right.split(/\r?\n/);
    const out: string[] = [];
    for (let i = 0; i < Math.max(a.length, b.length); i += 1) {
      if (a[i] === b[i]) out.push(`  ${a[i] ?? ''}`);
      else { if (a[i] !== undefined) out.push(`- ${a[i]}`); if (b[i] !== undefined) out.push(`+ ${b[i]}`); }
    }
    const diff = out.join('\n') || 'No text differences found.';
    return { files: [makeOutput('pdf-text-diff.txt', new Blob([diff], { type: 'text/plain;charset=utf-8' }), 'text/plain;charset=utf-8')], summary: 'Text-level comparison complete.', detail: diff };
  }

  if (op === 'pdfResave') {
    const doc = await loadPdf(file);
    const saved = await doc.save({ useObjectStreams: true, addDefaultPage: false });
    return { files: [onePdfOutput(file, saved, 'rebuilt')], summary: 'A rebuilt PDF copy is ready.' };
  }

  if (op === 'pdfRasterCompress') {
    const pdf = await loadPdfJs(file);
    const scale = Math.max(0.5, Math.min(1.4, Number(values.scale || 0.7)));
    const quality = Math.max(0.25, Math.min(0.95, Number(values.quality || 72) / 100));
    const out = await PDFDocument.create();
    const source = await loadPdf(file);
    for (let i = 0; i < pdf.numPages; i += 1) {
      const rendered = await renderPage(await pdf.getPage(i + 1), scale, 'jpeg', quality);
      const jpg = await out.embedJpg(await rendered.arrayBuffer());
      const original = source.getPages()[i];
      const page = out.addPage([original.getWidth(), original.getHeight()]);
      page.drawImage(jpg, { x: 0, y: 0, width: page.getWidth(), height: page.getHeight() });
      progress?.(Math.round(((i + 1) / pdf.numPages) * 100));
    }
    return { files: [onePdfOutput(file, await out.save(), 'raster-compressed')], summary: 'Image-based PDF created. Text selection, links, and form elements are not preserved.' };
  }

  return null;
}
