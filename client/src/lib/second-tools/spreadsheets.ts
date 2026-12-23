import type { SecondTool } from '@/lib/second-tool-catalog';
import { escapeHtml, escapeXml, fileStem, makeOutput, outputText, parseCsv, requireFile, toCsv, zipOutputs, type OutputFile } from './common';

const XLSX_MIME = 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet';
const textFile = (name: string, text: string, mime = 'text/plain;charset=utf-8') => outputText(name, text, mime);

async function xlsxLib(): Promise<any> { return import('xlsx'); }
async function readWorkbook(file: File): Promise<{ lib: any; workbook: any }> {
  const lib = await xlsxLib();
  const workbook = lib.read(await file.arrayBuffer(), { type: 'array', cellDates: true, raw: false });
  if (!workbook.SheetNames?.length) throw new Error('No worksheets were found in this workbook.');
  return { lib, workbook };
}
function getSheet(workbook: any, name: string) {
  const target = name?.trim() || workbook.SheetNames[0];
  if (!workbook.Sheets[target]) throw new Error(`Worksheet “${target}” was not found. Available sheets: ${workbook.SheetNames.join(', ')}`);
  return workbook.Sheets[target];
}
function rowsOf(lib: any, sheet: any): unknown[][] { return lib.utils.sheet_to_json(sheet, { header: 1, defval: '', raw: false, blankrows: false }) as unknown[][]; }
function sanitizeCsvRows(rows: unknown[][]) {
  return rows.map((row) => row.map((cell) => {
    const text = String(cell ?? '');
    return /^[\s]*[=+@]/.test(text) || /^[\s]*-[^\d]/.test(text) ? `'${text}` : text;
  }));
}
function safeCsv(rows: unknown[][], delimiter = ',') { return toCsv(sanitizeCsvRows(rows), delimiter); }
function parseDelimited(source: string) {
  const delimiter = source.includes('\t') && (!source.includes(',') || source.split('\t').length > source.split(',').length) ? '\t' : ',';
  return { delimiter, rows: parseCsv(source, delimiter) };
}
function normalizeRows(rows: unknown[][]) {
  const width = Math.max(0, ...rows.map((row) => row.length));
  return rows.map((row) => [...row, ...Array(Math.max(0, width - row.length)).fill('')]);
}
function rowsToMarkdown(rows: unknown[][]) {
  if (!rows.length) return '';
  const normalized = normalizeRows(rows.slice(0, 5000));
  const quote = (value: unknown) => String(value ?? '').replace(/\|/g, '\\|').replace(/\r?\n/g, ' ');
  return [`| ${normalized[0].map(quote).join(' | ')} |`, `| ${normalized[0].map(() => '---').join(' | ')} |`, ...normalized.slice(1).map((row) => `| ${row.map(quote).join(' | ')} |`)].join('\n');
}
function rowsToHtml(rows: unknown[][]) {
  const normalized = normalizeRows(rows.slice(0, 5000));
  if (!normalized.length) return '<table></table>';
  return `<table><thead><tr>${normalized[0].map((cell) => `<th>${escapeHtml(cell)}</th>`).join('')}</tr></thead><tbody>${normalized.slice(1).map((row) => `<tr>${row.map((cell) => `<td>${escapeHtml(cell)}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
}
function xmlName(value: unknown, index: number) {
  const name = String(value || `column_${index + 1}`).trim().replace(/[^\p{L}\p{N}_.-]/gu, '_');
  return /^[\p{L}_]/u.test(name) ? name : `col_${name}`;
}
function csvRowsToXml(rows: unknown[][]) {
  if (!rows.length) throw new Error('No CSV rows were found.');
  const headers = rows[0].map(xmlName);
  const records = rows.slice(1).map((row) => `  <record>${headers.map((key, index) => `<${key}>${escapeXml(row[index] ?? '')}</${key}>`).join('')}</record>`).join('\n');
  return `<?xml version="1.0" encoding="UTF-8"?>\n<records>\n${records}\n</records>`;
}
function xmlToRows(xml: string) {
  const parsed = new DOMParser().parseFromString(xml, 'application/xml');
  if (parsed.querySelector('parsererror')) throw new Error('The XML file is not well formed.');
  const records = Array.from(parsed.documentElement.children);
  if (!records.length) throw new Error('The XML root must contain repeated record elements.');
  const headers = [...new Set(records.flatMap((record) => Array.from(record.children).map((child) => child.tagName)))];
  return [headers, ...records.map((record) => headers.map((name) => record.querySelector(`:scope > ${CSS.escape(name)}`)?.textContent || ''))];
}
function worksheetFile(lib: any, rows: unknown[][], name: string): OutputFile {
  const workbook = lib.utils.book_new();
  const sheet = lib.utils.aoa_to_sheet(rows);
  lib.utils.book_append_sheet(workbook, sheet, 'Sheet1');
  const bytes = lib.write(workbook, { bookType: 'xlsx', type: 'array', compression: true });
  return makeOutput(name, bytes, XLSX_MIME);
}
function outputCsv(name: string, rows: unknown[][], delimiter = ',') { return textFile(name, safeCsv(rows, delimiter), 'text/csv;charset=utf-8'); }

export async function runSpreadsheetTool(tool: SecondTool, files: File[], values: Record<string, string>): Promise<{ files: OutputFile[]; summary: string; detail?: string } | null> {
  const op = tool.op;
  const first = files[0];
  if (op.startsWith('xlsx')) {
    const file = requireFile(files);
    const { lib, workbook } = await readWorkbook(file);
    const stem = fileStem(file);
    const sheetName = values.sheet || workbook.SheetNames[0];
    const sheet = getSheet(workbook, sheetName);
    if (op === 'xlsxToCsv' || op === 'xlsxToTsv') {
      const rows = rowsOf(lib, sheet);
      const delimiter = op === 'xlsxToTsv' ? '\t' : ',';
      const ext = op === 'xlsxToTsv' ? 'tsv' : 'csv';
      return { files: [outputCsv(`${stem}-${sheetName}.${ext}`, rows, delimiter)], summary: `${sheetName} exported as ${ext.toUpperCase()}. Formula-like cells are prefixed to reduce spreadsheet formula injection risk.` };
    }
    if (op === 'xlsxToJson') {
      const records = lib.utils.sheet_to_json(sheet, { defval: null, raw: false });
      return { files: [textFile(`${stem}-${sheetName}.json`, JSON.stringify(records, null, 2), 'application/json;charset=utf-8')], summary: `${records.length} worksheet records exported as JSON.` };
    }
    if (op === 'xlsxToHtml') return { files: [textFile(`${stem}-${sheetName}.html`, `<!doctype html><html><head><meta charset="utf-8"></head><body>${lib.utils.sheet_to_html(sheet)}</body></html>`, 'text/html;charset=utf-8')], summary: 'Worksheet converted to HTML.' };
    if (op === 'xlsxToMarkdown') return { files: [textFile(`${stem}-${sheetName}.md`, rowsToMarkdown(rowsOf(lib, sheet)), 'text/markdown;charset=utf-8')], summary: 'Worksheet converted to Markdown.' };
    if (op === 'xlsxCleanRows') {
      const rows = rowsOf(lib, sheet).filter((row) => row.some((cell) => String(cell ?? '').trim() !== ''));
      if (!rows.length) throw new Error('The selected worksheet is empty.');
      const width = Math.max(...rows.map((row) => row.length));
      const nonEmptyColumns = Array.from({ length: width }, (_, index) => index).filter((index) => rows.some((row) => String(row[index] ?? '').trim() !== ''));
      const cleaned = rows.map((row) => nonEmptyColumns.map((index) => row[index] ?? ''));
      const output = worksheetFile(lib, cleaned, `${stem}-cleaned.xlsx`);
      return { files: [output], summary: `Removed empty rows and columns; ${cleaned.length} rows and ${nonEmptyColumns.length} columns remain.` };
    }
    if (op === 'xlsxMergeSheets') {
      const allRows = workbook.SheetNames.map((name: string) => ({ name, rows: rowsOf(lib, workbook.Sheets[name]) })).filter((item: any) => item.rows.length);
      const headers = [...new Set(allRows.flatMap((item: any) => item.rows[0].map((value: unknown) => String(value))))];
      const merged: unknown[][] = [['source_sheet', ...headers]];
      for (const { name, rows } of allRows as Array<{ name: string; rows: unknown[][] }>) {
        const positions = rows[0].map((header) => headers.indexOf(String(header)));
        rows.slice(1).forEach((row) => {
          const record = Array(headers.length).fill('');
          row.forEach((cell, index) => { if (positions[index] >= 0) record[positions[index]] = cell; });
          merged.push([name, ...record]);
        });
      }
      return { files: [worksheetFile(lib, merged, `${stem}-merged.xlsx`)], summary: `Merged ${allRows.length} worksheets into ${merged.length - 1} data rows.` };
    }
    if (op === 'xlsxSplitSheets') {
      const JSZip = (await import('jszip')).default;
      const zip = new JSZip();
      for (const name of workbook.SheetNames) {
        const single = lib.utils.book_new();
        lib.utils.book_append_sheet(single, workbook.Sheets[name], name.slice(0, 31) || 'Sheet1');
        zip.file(`${name.replace(/[^\p{L}\p{N}._-]+/gu, '-')}.xlsx`, lib.write(single, { bookType: 'xlsx', type: 'array', compression: true }));
      }
      return { files: [makeOutput(`${stem}-worksheets.zip`, await zip.generateAsync({ type: 'blob' }), 'application/zip')], summary: `${workbook.SheetNames.length} worksheets exported as individual workbooks.` };
    }
    if (op === 'xlsxToPdf') {
      const rows = rowsOf(lib, sheet).slice(0, 1000);
      const html = `<div dir="auto"><h2>${escapeHtml(sheetName)}</h2>${rowsToHtml(rows)}</div>`;
      const module: any = await import('html2pdf.js');
      const html2pdf = module.default ?? module;
      const container = document.createElement('div');
      container.dir = 'auto'; container.style.cssText = 'position:static;margin-left:-10000px;width:760px;background:white;color:#111;font-family:Arial,"DejaVu Sans",sans-serif;font-size:11px;';
      container.innerHTML = html;
      document.body.appendChild(container);
      try {
        const blob: Blob = await html2pdf().set({ margin: 8, filename: `${stem}.pdf`, image: { type: 'jpeg', quality: 0.94 }, html2canvas: { scale: 1.3, backgroundColor: '#ffffff' }, jsPDF: { unit: 'mm', format: 'a4', orientation: 'landscape' }, pagebreak: { mode: ['css', 'legacy'] } }).from(container).output('blob');
        return { files: [{ name: `${stem}-${sheetName}.pdf`, blob, type: 'application/pdf' }], summary: 'Worksheet rendered as a paginated PDF table.' };
      } finally { container.remove(); }
    }
  }

  if (op === 'csvToXlsx' || op === 'tsvToXlsx') {
    const file = requireFile(files);
    const source = await file.text();
    const delimiter = op === 'tsvToXlsx' ? '\t' : ',';
    const rows = parseCsv(source, delimiter);
    if (!rows.length) throw new Error('The input file contains no rows.');
    const lib = await xlsxLib();
    return { files: [worksheetFile(lib, rows, `${fileStem(file)}.xlsx`)], summary: `Converted ${rows.length} rows into an Excel workbook.` };
  }

  if (op === 'jsonToXlsx') {
    let data: any;
    try { data = JSON.parse(values.text || ''); } catch { throw new Error('Enter valid JSON.'); }
    if (!Array.isArray(data) || !data.length || data.some((item) => !item || typeof item !== 'object')) throw new Error('Enter a non-empty array of JSON objects or row arrays.');
    const rows = Array.isArray(data[0]) ? data : [Object.keys(data.reduce((all: any, item: any) => ({ ...all, ...item }), {})), ...data.map((item: any) => Object.values(item))];
    return { files: [worksheetFile(await xlsxLib(), rows, 'bmo-data.xlsx')], summary: `${data.length} JSON records converted into an Excel workbook.` };
  }

  if (op === 'csvToJsonFile') {
    const file = requireFile(files);
    const { rows } = parseDelimited(await file.text());
    if (rows.length < 2) throw new Error('CSV needs a header and at least one data row.');
    const headers = rows[0].map((value, index) => String(value || `column_${index + 1}`));
    const records = rows.slice(1).map((row) => Object.fromEntries(headers.map((key, index) => [key, row[index] ?? ''])));
    return { files: [textFile(`${fileStem(file)}.json`, JSON.stringify(records, null, 2), 'application/json;charset=utf-8')], summary: `${records.length} CSV records converted to JSON.` };
  }

  if (op === 'csvMerge') {
    const [left, right] = [requireFile(files, 0), requireFile(files, 1)];
    const a = parseDelimited(await left.text()); const b = parseDelimited(await right.text());
    if (a.delimiter !== b.delimiter || JSON.stringify(a.rows[0]) !== JSON.stringify(b.rows[0])) throw new Error('Both CSV files must use the same delimiter and identical header rows.');
    const rows = [...a.rows, ...b.rows.slice(1)];
    return { files: [outputCsv(`${fileStem(left)}-merged.csv`, rows, a.delimiter)], summary: `Combined ${rows.length - 1} data rows under the shared header.` };
  }

  if (op === 'csvSplit') {
    const file = requireFile(files);
    const { delimiter, rows } = parseDelimited(await file.text());
    if (rows.length < 2) throw new Error('CSV needs a header and at least one data row.');
    const limit = Math.max(1, Math.floor(Number(values.rowsPerFile || 500)));
    const outputs: OutputFile[] = [];
    const data = rows.slice(1);
    for (let start = 0; start < data.length; start += limit) {
      const part = [rows[0], ...data.slice(start, start + limit)];
      outputs.push(outputCsv(`${fileStem(file)}-part-${String(outputs.length + 1).padStart(3, '0')}.csv`, part, delimiter));
    }
    return { files: outputs, summary: `CSV split into ${outputs.length} files with repeated headers.` };
  }

  if (op === 'csvToHtml' || op === 'csvToXml' || op === 'xmlToCsv' || op === 'csvClean' || op === 'csvFilterSort') {
    const file = requireFile(files);
    const stem = fileStem(file);
    if (op === 'xmlToCsv') {
      const rows = xmlToRows(await file.text());
      return { files: [outputCsv(`${stem}.csv`, rows)], summary: `Converted ${rows.length - 1} XML records to CSV.` };
    }
    const { delimiter, rows: sourceRows } = parseDelimited(await file.text());
    if (!sourceRows.length) throw new Error('No delimited rows were found.');
    if (op === 'csvToHtml') {
      const html = `<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width"></head><body>${rowsToHtml(sourceRows)}</body></html>`;
      return { files: [textFile(`${stem}.html`, html, 'text/html;charset=utf-8')], summary: 'Delimited data converted to an escaped HTML table.' };
    }
    if (op === 'csvToXml') return { files: [textFile(`${stem}.xml`, csvRowsToXml(sourceRows), 'application/xml;charset=utf-8')], summary: 'CSV records converted into XML.' };
    if (op === 'csvClean') {
      const seen = new Set<string>();
      const cleaned = sourceRows.map((row) => row.map((cell) => String(cell ?? '').trim())).filter((row) => row.some(Boolean)).filter((row, index) => {
        if (index === 0) return true;
        const key = JSON.stringify(row);
        if (seen.has(key)) return false;
        seen.add(key);
        return true;
      });
      return { files: [outputCsv(`${stem}-cleaned.csv`, cleaned, delimiter)], summary: `Cleaned ${sourceRows.length - cleaned.length} blank or duplicate rows.` };
    }
    const headers = sourceRows[0].map(String);
    let data = sourceRows.slice(1);
    const filterColumn = (values.filterColumn || '').trim();
    const filterIndex = filterColumn ? headers.findIndex((header) => header.toLocaleLowerCase() === filterColumn.toLocaleLowerCase()) : -1;
    if (filterColumn && filterIndex < 0) throw new Error(`Column “${filterColumn}” was not found. Available headings: ${headers.join(', ')}`);
    if (filterIndex >= 0 && (values.contains || '').trim()) {
      const query = values.contains.toLocaleLowerCase();
      data = data.filter((row) => String(row[filterIndex] ?? '').toLocaleLowerCase().includes(query));
    }
    const sortColumn = (values.sortColumn || '').trim();
    const sortIndex = sortColumn ? headers.findIndex((header) => header.toLocaleLowerCase() === sortColumn.toLocaleLowerCase()) : -1;
    if (sortColumn && sortIndex < 0) throw new Error(`Sort column “${sortColumn}” was not found.`);
    if (sortIndex >= 0) data.sort((a, b) => {
      const left = String(a[sortIndex] ?? '').trim(); const right = String(b[sortIndex] ?? '').trim();
      const ln = Number(left); const rn = Number(right);
      const compare = left !== '' && right !== '' && Number.isFinite(ln) && Number.isFinite(rn) ? ln - rn : left.localeCompare(right, undefined, { numeric: true, sensitivity: 'base' });
      return values.sortDirection === 'desc' ? -compare : compare;
    });
    return { files: [outputCsv(`${stem}-filtered.csv`, [sourceRows[0], ...data], delimiter)], summary: `${data.length} rows remain after filtering and sorting.` };
  }

  return null;
}
