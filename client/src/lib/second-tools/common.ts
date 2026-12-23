export type OutputFile = { name: string; blob: Blob; type: string };
export type RunResult = { files: OutputFile[]; summary: string; detail?: string };

export const makeOutput = (name: string, data: BlobPart | Uint8Array, type: string): OutputFile => {
  const blob = data instanceof Blob ? data : new Blob([data as BlobPart], { type });
  return { name, blob, type };
};

export const fileStem = (file: File, fallback = 'bmo-output') => file.name.replace(/\.[^.]+$/, '').replace(/[^\p{L}\p{N}._-]+/gu, '-').slice(0, 90) || fallback;
export const outputText = (name: string, text: string, type = 'text/plain;charset=utf-8') => makeOutput(name, new Blob([text], { type }), type);
export const readText = (file: File) => file.text();
export const readBytes = async (file: File) => new Uint8Array(await file.arrayBuffer());
export const requireFile = (files: File[], index = 0) => {
  const file = files[index];
  if (!file) throw new Error(index === 0 ? 'Choose a file first.' : `Choose file ${index + 1}.`);
  return file;
};
export const finite = (value: string | undefined, fallback: number, label = 'Value') => {
  if (value === undefined || value.trim() === '') return fallback;
  const number = Number(value);
  if (!Number.isFinite(number)) throw new Error(`${label} must be a valid number.`);
  return number;
};
export const clamp = (n: number, low: number, high: number) => Math.max(low, Math.min(high, n));

export function parsePageList(spec: string, count: number, allowEmpty = false): number[] {
  const value = spec.trim().toLowerCase();
  if (!value || value === 'all') return Array.from({ length: count }, (_, i) => i);
  const result: number[] = [];
  const seen = new Set<number>();
  for (const part of value.split(',')) {
    const match = part.trim().match(/^(\d+)(?:\s*-\s*(\d+|end))?$/);
    if (!match) throw new Error('Use page numbers like 1,3-5 or all.');
    const first = Number(match[1]);
    const last = match[2] === undefined ? first : match[2] === 'end' ? count : Number(match[2]);
    if (first < 1 || last < 1 || first > count || last > count) throw new Error(`Page numbers must be between 1 and ${count}.`);
    const direction = first <= last ? 1 : -1;
    for (let current = first; ; current += direction) {
      const index = current - 1;
      if (seen.has(index)) throw new Error(`Page ${current} is listed more than once.`);
      seen.add(index);
      result.push(index);
      if (current === last) break;
    }
  }
  if (!allowEmpty && result.length === 0) throw new Error('Choose at least one page.');
  return result;
}

export function parseCsv(source: string, delimiter = ','): string[][] {
  const rows: string[][] = [];
  let row: string[] = [];
  let cell = '';
  let quoted = false;
  for (let i = 0; i < source.length; i += 1) {
    const char = source[i];
    if (quoted) {
      if (char === '"' && source[i + 1] === '"') { cell += '"'; i += 1; }
      else if (char === '"') quoted = false;
      else cell += char;
    } else if (char === '"' && cell === '') quoted = true;
    else if (char === delimiter) { row.push(cell); cell = ''; }
    else if (char === '\n') { row.push(cell); rows.push(row); row = []; cell = ''; }
    else if (char !== '\r') cell += char;
  }
  if (quoted) throw new Error('CSV contains an unclosed quoted field.');
  row.push(cell);
  if (row.some((value) => value !== '') || rows.length === 0) rows.push(row);
  return rows.filter((line) => !(line.length === 1 && line[0] === '' && line !== rows[0]));
}

export function toCsv(rows: unknown[][], delimiter = ','): string {
  return rows.map((row) => row.map((item) => {
    const value = item === null || item === undefined ? '' : String(item);
    return /["\r\n,\t]/.test(value) || value.includes(delimiter)
      ? `"${value.replace(/"/g, '""')}"`
      : value;
  }).join(delimiter)).join('\r\n');
}

export const escapeHtml = (value: unknown) => String(value ?? '').replace(/[&<>"']/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]!);
export const escapeXml = (value: unknown) => escapeHtml(value).replace(/&#39;/g, '&apos;');

export function downloadOutput(output: OutputFile) {
  const url = URL.createObjectURL(output.blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = output.name;
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 30_000);
}

export async function zipOutputs(outputs: OutputFile[], name = 'bmo-results.zip'): Promise<OutputFile> {
  const JSZip = (await import('jszip')).default;
  const zip = new JSZip();
  for (const output of outputs) zip.file(output.name, output.blob);
  const blob = await zip.generateAsync({ type: 'blob' });
  return { name, blob, type: 'application/zip' };
}

export const textResult = (filename: string, text: string, summary = 'Text file ready for download.'): RunResult => ({
  files: [outputText(filename, text)],
  summary,
});
