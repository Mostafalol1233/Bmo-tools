import { fileStem, makeOutput, requireFile, type RunResult } from '../second-tools/common';

type Signature = { format: string; mime: string };

function starts(bytes: Uint8Array, signature: number[]) {
  return bytes.length >= signature.length && signature.every((byte, index) => bytes[index] === byte);
}
function ascii(bytes: Uint8Array, start: number, length: number) {
  return String.fromCharCode(...bytes.slice(start, start + length));
}

/** Identify only byte signatures that are directly present in the bounded header sample. */
export function detectFileSignature(header: Uint8Array): Signature | null {
  if (starts(header, [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a])) return { format: 'PNG image', mime: 'image/png' };
  if (starts(header, [0xff, 0xd8, 0xff])) return { format: 'JPEG image', mime: 'image/jpeg' };
  if (ascii(header, 0, 6) === 'GIF87a' || ascii(header, 0, 6) === 'GIF89a') return { format: 'GIF image', mime: 'image/gif' };
  if (ascii(header, 0, 2) === 'BM') return { format: 'BMP image', mime: 'image/bmp' };
  if (ascii(header, 0, 4) === 'RIFF' && ascii(header, 8, 4) === 'WEBP') return { format: 'WebP image', mime: 'image/webp' };
  if (ascii(header, 0, 4) === 'II*\0' || ascii(header, 0, 4) === 'MM\0*') return { format: 'TIFF image', mime: 'image/tiff' };
  if (ascii(header, 0, 5) === '%PDF-') return { format: 'PDF document', mime: 'application/pdf' };
  if (ascii(header, 0, 4) === 'PK\x03\x04' || ascii(header, 0, 4) === 'PK\x05\x06' || ascii(header, 0, 4) === 'PK\x07\x08') return { format: 'ZIP archive', mime: 'application/zip' };
  if (starts(header, [0x1f, 0x8b])) return { format: 'GZIP archive', mime: 'application/gzip' };
  if (starts(header, [0x37, 0x7a, 0xbc, 0xaf, 0x27, 0x1c])) return { format: '7-Zip archive', mime: 'application/x-7z-compressed' };
  if (ascii(header, 0, 4) === 'Rar!') return { format: 'RAR archive', mime: 'application/vnd.rar' };
  if (ascii(header, 0, 4) === 'RIFF' && ascii(header, 8, 4) === 'WAVE') return { format: 'WAVE audio', mime: 'audio/wav' };
  if (ascii(header, 0, 4) === 'OggS') return { format: 'Ogg container', mime: 'application/ogg' };
  if (ascii(header, 0, 4) === 'fLaC') return { format: 'FLAC audio', mime: 'audio/flac' };
  if (ascii(header, 0, 3) === 'ID3' || (header.length >= 2 && header[0] === 0xff && (header[1] & 0xe0) === 0xe0)) return { format: 'MPEG audio frame', mime: 'audio/mpeg' };
  if (ascii(header, 4, 4) === 'ftyp') return { format: 'ISO Base Media container (MP4/MOV family)', mime: 'video/mp4' };
  if (ascii(header, 0, 16) === 'SQLite format 3\0') return { format: 'SQLite database', mime: 'application/vnd.sqlite3' };
  if (starts(header, [0x7f, 0x45, 0x4c, 0x46])) return { format: 'ELF executable', mime: 'application/x-elf' };
  if (ascii(header, 0, 5) === '{\\rtf') return { format: 'Rich Text Format document', mime: 'application/rtf' };
  return null;
}

export function formatBytePreview(bytes: Uint8Array) {
  const hex = Array.from(bytes, (byte) => byte.toString(16).padStart(2, '0').toUpperCase()).join(' ');
  const asciiPreview = Array.from(bytes, (byte) => byte >= 0x20 && byte <= 0x7e ? String.fromCharCode(byte) : '.').join('');
  return { hex, ascii: asciiPreview };
}

export async function runFileInspectorTool(files: File[]): Promise<RunResult> {
  const file = requireFile(files);
  const sampleSize = 32;
  const header = new Uint8Array(await file.slice(0, sampleSize).arrayBuffer());
  const tail = file.size > sampleSize ? new Uint8Array(await file.slice(Math.max(0, file.size - sampleSize), file.size).arrayBuffer()) : header;
  const signature = detectFileSignature(header);
  const extension = file.name.includes('.') ? file.name.split('.').pop()!.toLowerCase() : '';
  const report = {
    fileName: file.name,
    extension: extension || null,
    sizeBytes: file.size,
    browserMimeHint: file.type || null,
    lastModified: file.lastModified ? new Date(file.lastModified).toISOString() : null,
    detectedSignature: signature,
    signatureAssessment: signature ? 'Recognized from header bytes; this is not a full integrity or safety scan.' : 'No recognized signature in the sampled header; format is unknown.',
    sampleBytesPerEnd: sampleSize,
    headerPreview: formatBytePreview(header),
    tailPreview: formatBytePreview(tail),
    readNote: 'Only up to the first and last 32 bytes were read; the complete file contents were not scanned.',
  };
  const json = JSON.stringify(report, null, 2);
  const output = makeOutput(`${fileStem(file)}-file-inspection.json`, new Blob([json], { type: 'application/json;charset=utf-8' }), 'application/json;charset=utf-8');
  return {
    files: [output],
    summary: signature ? `Recognized ${signature.format} from the sampled header bytes.` : 'No known signature was recognized; the report marks the file type as unknown.',
    detail: 'The browser MIME value is only a hint and can be missing or inaccurate. Signature matching is limited to a short header sample, not a malware scan or full integrity check. The report includes bounded first/last byte previews; processing is local.',
  };
}
