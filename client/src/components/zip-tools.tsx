import { useEffect, useMemo, useState } from 'react';
import JSZip from 'jszip';
// The public JSZip API discards checksum and compressed data for empty entries.
// These pinned JSZip 3.10.2 internals preserve them until the bounded stream runs.
// @ts-expect-error JSZip does not publish declarations for this internal module.
import ZipEntries from 'jszip/lib/zipEntries';
// @ts-expect-error JSZip does not publish declarations for this internal module.
import zipUtf8 from 'jszip/lib/utf8';
import { Download, FileArchive, Files, Loader2, ShieldAlert, Trash2, Upload } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useLanguage } from '@/contexts/LanguageContext';

const MAX_ENTRIES = 200;
const MAX_COMPRESSED_BYTES = 50 * 1024 * 1024;
const MAX_UNCOMPRESSED_BYTES = 200 * 1024 * 1024;
const MAX_ENTRY_BYTES = 50 * 1024 * 1024;
const MAX_CREATE_BYTES = 200 * 1024 * 1024;

type ExtractedFile = { name: string; blob: Blob; url: string; size: number };

type ZipEntry = {
  fileNameStr: string;
  dir: boolean;
  crc32: number;
  compressedSize: number;
  uncompressedSize: number;
  decompressed: { getContentWorker: () => {
    on: (event: string, callback: (...args: any[]) => void) => any;
    pause: () => any;
    resume: () => any;
  } };
};

// CRC32 is a file-corruption check, applied incrementally to bounded output.
const crcTable = Uint32Array.from({ length: 256 }, (_, n) => {
  let value = n;
  for (let bit = 0; bit < 8; bit++) value = value & 1 ? 0xedb88320 ^ (value >>> 1) : value >>> 1;
  return value >>> 0;
});

function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  const units = ['KB', 'MB', 'GB'];
  let value = bytes;
  let unit = -1;
  do { value /= 1024; unit += 1; } while (value >= 1024 && unit < units.length - 1);
  return `${value.toFixed(value >= 10 ? 0 : 1)} ${units[unit]}`;
}

function baseName(name: string): string {
  const trimmed = name.replace(/[\\/]+/g, '/').split('/').pop()?.trim() || 'file';
  return trimmed.replace(/[\u0000-\u001f\u007f]/g, '_') || 'file';
}

export function uniqueName(name: string, used: Set<string>): string {
  if (!used.has(name)) { used.add(name); return name; }
  const dot = name.lastIndexOf('.');
  const stem = dot > 0 ? name.slice(0, dot) : name;
  const extension = dot > 0 ? name.slice(dot) : '';
  let index = 2;
  let candidate = `${stem} (${index})${extension}`;
  while (used.has(candidate)) { index += 1; candidate = `${stem} (${index})${extension}`; }
  used.add(candidate);
  return candidate;
}

export function unsafeArchivePath(path: string): boolean {
  const normalized = path.replace(/\\/g, '/');
  return normalized.startsWith('/') || /^[a-zA-Z]:\//.test(normalized) || normalized.split('/').some((part) => part === '..');
}

export function readArchive(data: Uint8Array): ZipEntry[] {
  if (data.byteLength > MAX_COMPRESSED_BYTES) throw new Error(`The input archive exceeds the ${formatBytes(MAX_COMPRESSED_BYTES)} limit.`);
  const entries = new ZipEntries({ decodeFileName: zipUtf8.utf8decode });
  const files = entries.files as ZipEntry[];
  // Stop while reading the central directory, not after an attacker-controlled
  // number of entries has already been allocated. Do not trust the header count.
  const pushEntry = files.push.bind(files);
  files.push = (...items: ZipEntry[]) => {
    if (files.length + items.length > MAX_ENTRIES) throw new Error(`This archive has more than ${MAX_ENTRIES} entries and was refused.`);
    return pushEntry(...items);
  };
  entries.load(data);
  if (entries.centralDirRecords !== files.length) throw new Error('Corrupted ZIP: incomplete central directory.');
  archiveLimits(files);
  return files;
}

export function archiveLimits(files: ZipEntry[]): { compressed: number; uncompressed: number } {
  if (files.length > MAX_ENTRIES) throw new Error(`This archive has more than ${MAX_ENTRIES} entries and was refused.`);
  let compressed = 0;
  let uncompressed = 0;
  const names = new Set<string>();
  for (const file of files) {
    const originalName = file.fileNameStr;
    if (unsafeArchivePath(originalName)) throw new Error(`Unsafe archive path refused: ${originalName}`);
    if (names.has(originalName)) throw new Error(`Duplicate archive path refused: ${originalName}`);
    names.add(originalName);
    if (file.dir) continue;
    const compressedSize = file.compressedSize;
    const uncompressedSize = file.uncompressedSize;
    // Central-directory sizes are advisory only: they can be forged and are not
    // used to decide whether to decompress. Actual bytes are bounded while streaming.
    if (Number.isSafeInteger(compressedSize) && compressedSize! >= 0) compressed += compressedSize!;
    if (Number.isSafeInteger(uncompressedSize) && uncompressedSize! >= 0) uncompressed += uncompressedSize!;
  }
  return { compressed, uncompressed };
}

export function streamEntry(file: ZipEntry, limit: number): Promise<Blob> {
  return new Promise((resolve, reject) => {
    const chunks: Uint8Array[] = [];
    let emitted = 0;
    let settled = false;
    let crc = 0xffffffff;
    const expectedCrc = file.crc32;
    if (!Number.isInteger(expectedCrc)) {
      reject(new Error('Missing ZIP checksum; cannot validate this entry.'));
      return;
    }
    const stream = file.decompressed.getContentWorker();
    const fail = (error: unknown) => {
      if (settled) return;
      settled = true;
      stream.pause();
      reject(error instanceof Error ? error : new Error('Could not safely extract this entry.'));
    };
    stream.on('data', ({ data: chunk }: { data: Uint8Array }) => {
      if (settled) return;
      emitted += chunk.byteLength;
      if (emitted > limit) {
        fail(new Error('An extracted entry exceeded the per-file or archive safety limit.'));
        return;
      }
      for (const byte of chunk) crc = crcTable[(crc ^ byte) & 0xff] ^ (crc >>> 8);
      chunks.push(chunk);
    });
    stream.on('error', fail);
    stream.on('end', () => {
      if (settled) return;
      if (((crc ^ 0xffffffff) >>> 0) !== (expectedCrc! >>> 0)) {
        fail(new Error('Corrupted ZIP: CRC32 mismatch.'));
        return;
      }
      settled = true;
      resolve(new Blob(chunks, { type: 'application/octet-stream' }));
    });
    stream.resume();
  });
}

function triggerDownload(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = filename;
  anchor.click();
  window.setTimeout(() => URL.revokeObjectURL(url), 1_000);
}

export default function ZipTools({ mode }: { mode: 'create' | 'extract' }) {
  const { language } = useLanguage();
  const ar = language === 'ar';
  const [selected, setSelected] = useState<File[]>([]);
  const [archive, setArchive] = useState<File | null>(null);
  const [extracted, setExtracted] = useState<ExtractedFile[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');

  useEffect(() => () => extracted.forEach((file) => URL.revokeObjectURL(file.url)), [extracted]);

  const totalSelected = useMemo(() => selected.reduce((sum, file) => sum + file.size, 0), [selected]);

  const selectFiles = (files: FileList | null) => {
    if (!files) return;
    const next = Array.from(files);
    const total = next.reduce((sum, file) => sum + file.size, 0);
    setError(''); setNotice('');
    if (next.length > MAX_ENTRIES) { setError(ar ? `اختر ${MAX_ENTRIES} ملفاً أو أقل.` : `Choose ${MAX_ENTRIES} files or fewer.`); return; }
    if (total > MAX_CREATE_BYTES) { setError(ar ? `حجم الملفات يتجاوز ${formatBytes(MAX_CREATE_BYTES)}.` : `The selected files exceed ${formatBytes(MAX_CREATE_BYTES)}.`); return; }
    setSelected(next);
  };

  const createZip = async () => {
    if (!selected.length) return;
    setLoading(true); setError(''); setNotice('');
    try {
      const zip = new JSZip();
      const used = new Set<string>();
      selected.forEach((file) => zip.file(uniqueName(baseName(file.name), used), file));
      const blob = await zip.generateAsync({ type: 'blob', compression: 'DEFLATE', compressionOptions: { level: 6 } });
      triggerDownload(blob, 'bmo-files.zip');
      setNotice(ar ? `تم إنشاء ZIP يضم ${selected.length} ملفاً.` : `Created a ZIP containing ${selected.length} file${selected.length === 1 ? '' : 's'}.`);
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : (ar ? 'تعذر إنشاء الأرشيف.' : 'Could not create the archive.'));
    } finally { setLoading(false); }
  };

  const extractZip = async () => {
    if (!archive) return;
    setLoading(true); setError(''); setNotice('');
    extracted.forEach((file) => URL.revokeObjectURL(file.url));
    setExtracted([]);
    let output: ExtractedFile[] = [];
    try {
      if (archive.size > MAX_COMPRESSED_BYTES) throw new Error(`The input archive exceeds the ${formatBytes(MAX_COMPRESSED_BYTES)} limit.`);
      // Read metadata only; verification and decompression happen in bounded streams.
      const files = readArchive(new Uint8Array(await archive.arrayBuffer()));
      let actualUncompressed = 0;
      for (const file of files) {
        if (file.dir) continue;
        const name = baseName(file.fileNameStr);
        const remaining = MAX_UNCOMPRESSED_BYTES - actualUncompressed;
        if (remaining <= 0) throw new Error('The archive exceeded the total extracted data limit.');
        const blob = await streamEntry(file, Math.min(MAX_ENTRY_BYTES, remaining));
        actualUncompressed += blob.size;
        const url = URL.createObjectURL(blob);
        output.push({ name, blob, url, size: blob.size });
      }
      setExtracted(output);
      setNotice(ar ? `تم فحص ${files.length} مدخلاً واستخراج ${output.length} ملفاً (${formatBytes(actualUncompressed)}).` : `Validated ${files.length} entries and extracted ${output.length} files (${formatBytes(actualUncompressed)}). CRC checks apply to entries that finish within the safety limits.`);
    } catch (caught) {
      // Do not leave blob URLs alive when a later entry fails.
      output.forEach((file) => URL.revokeObjectURL(file.url));
      const message = caught instanceof Error ? caught.message : '';
      const unsupported = /encrypted|compression|unsupported|central directory/i.test(message);
      setError(unsupported
        ? (ar ? 'هذا الأرشيف مشفر أو يستخدم تنسيق ضغط غير مدعوم.' : 'This archive is encrypted or uses an unsupported compression format.')
        : (message || (ar ? 'تعذر استخراج الأرشيف بأمان.' : 'The archive could not be safely extracted.')));
    } finally { setLoading(false); }
  };

  const downloadAll = async () => {
    if (!extracted.length) return;
    setLoading(true); setError('');
    try {
      const zip = new JSZip();
      const used = new Set<string>();
      extracted.forEach((file) => zip.file(uniqueName(baseName(file.name), used), file.blob));
      triggerDownload(await zip.generateAsync({ type: 'blob', compression: 'DEFLATE' }), 'bmo-extracted-files.zip');
    } catch (caught) { setError(caught instanceof Error ? caught.message : (ar ? 'تعذر إنشاء ملف ZIP.' : 'Could not create the ZIP.')); }
    finally { setLoading(false); }
  };

  return <section className="rounded-3xl border border-slate-200 bg-slate-50/70 p-5 sm:p-7">
    <div className="flex items-start gap-3">
      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-blue-100 text-blue-700"><FileArchive size={21} /></span>
      <div><h2 className="text-lg font-bold text-slate-900">{mode === 'create' ? (ar ? 'أنشئ ملف ZIP' : 'Create a ZIP file') : (ar ? 'استخرج ملف ZIP' : 'Extract a ZIP file')}</h2>
        <p className="mt-1 text-sm leading-6 text-slate-600">{mode === 'create' ? (ar ? 'اختر ملفاً أو عدة ملفات لإنشاء أرشيف ZIP وتنزيله مباشرة.' : 'Choose one or more files to create and download a ZIP archive directly.') : (ar ? 'افحص الأرشيف في المتصفح ونزّل الملفات الفردية دون رفعها إلى خادم.' : 'Inspect the archive in your browser and download individual files without uploading them.')}</p></div>
    </div>
    <div className="mt-6 rounded-2xl border-2 border-dashed border-slate-300 bg-white p-6 text-center">
      <input id={`zip-${mode}-input`} type="file" multiple={mode === 'create'} accept={mode === 'extract' ? '.zip,application/zip' : undefined} className="sr-only" onChange={(event) => mode === 'create' ? selectFiles(event.target.files) : (setArchive(event.target.files?.[0] ?? null), setError(''), setNotice(''))} />
      <label htmlFor={`zip-${mode}-input`} className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-slate-950 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-slate-800"><Upload size={16} />{ar ? 'اختيار الملفات' : 'Choose files'}</label>
      {mode === 'create' && selected.length > 0 && <p className="mt-4 text-sm text-slate-600"><Files size={15} className="me-1 inline" />{selected.length} · {formatBytes(totalSelected)}</p>}
      {mode === 'extract' && archive && <p className="mt-4 text-sm font-semibold text-slate-700">{archive.name} · {formatBytes(archive.size)}</p>}
    </div>
    <div className="mt-4 flex flex-wrap gap-3">
      <Button type="button" onClick={mode === 'create' ? createZip : extractZip} disabled={loading || (mode === 'create' ? !selected.length : !archive)} className="rounded-full"><Download size={16} className="me-1.5" />{loading ? <><Loader2 size={16} className="me-1.5 animate-spin" />{ar ? 'جارٍ المعالجة…' : 'Processing…'}</> : mode === 'create' ? (ar ? 'إنشاء وتنزيل ZIP' : 'Create & download ZIP') : (ar ? 'فحص واستخراج' : 'Validate & extract')}</Button>
      {mode === 'extract' && extracted.length > 0 && <Button type="button" variant="outline" onClick={downloadAll} disabled={loading} className="rounded-full"><FileArchive size={16} className="me-1.5" />{ar ? 'تنزيل الكل كـ ZIP' : 'Download all as ZIP'}</Button>}
      {mode === 'create' && selected.length > 0 && <Button type="button" variant="ghost" onClick={() => setSelected([])} className="rounded-full"><Trash2 size={15} className="me-1.5" />{ar ? 'مسح' : 'Clear'}</Button>}
    </div>
    <p className="mt-5 flex items-start gap-2 text-xs leading-5 text-slate-500"><ShieldAlert size={15} className="mt-0.5 shrink-0 text-amber-600" />{ar ? `تعمل الأداة محلياً. يرفض المستخرج المسارات الخطرة والأرشيفات المشفرة، بحد أقصى ${MAX_ENTRIES} مدخلاً و${formatBytes(MAX_UNCOMPRESSED_BYTES)} للبيانات بعد فك الضغط. يتم فحص CRC للملفات التي تكتمل ضمن الحدود.` : `Runs locally. The extractor rejects unsafe paths and encrypted archives, with limits of ${MAX_ENTRIES} entries, ${formatBytes(MAX_COMPRESSED_BYTES)} input, and ${formatBytes(MAX_UNCOMPRESSED_BYTES)} of actual emitted data. CRC is checked for entries that finish within the limits.`}</p>
    {error && <p role="alert" className="mt-4 rounded-2xl bg-red-50 p-3 text-sm leading-6 text-red-700">{error}</p>}
    {notice && <p role="status" className="mt-4 rounded-2xl bg-emerald-50 p-3 text-sm leading-6 text-emerald-700">{notice}</p>}
    {mode === 'extract' && extracted.length > 0 && <div className="mt-5 grid gap-2">{extracted.map((file, index) => <a key={`${file.name}-${index}`} href={file.url} download={file.name} className="flex items-center justify-between rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-blue-700 hover:border-blue-200 hover:bg-blue-50"><span className="min-w-0 truncate">{file.name}</span><span className="ms-3 shrink-0 text-xs font-normal text-slate-500">{formatBytes(file.size)}</span></a>)}</div>}
  </section>;
}
