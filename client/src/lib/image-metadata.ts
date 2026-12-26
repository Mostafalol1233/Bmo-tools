export const IMAGE_METADATA_LIMITS = {
  maxInputBytes: 64 * 1024 * 1024,
  maxExifBytes: 2 * 1024 * 1024,
  maxEntriesPerIfd: 500,
  maxIfdDepth: 3,
} as const;

type TagValue = string | number | number[];
export type ImageMetadataReport = {
  format: 'JPEG' | 'PNG' | 'TIFF' | 'other';
  exifFound: boolean;
  fields: Record<string, string>;
  warnings: string[];
};

const JPEG_PREFIX = [0xff, 0xd8];
const PNG_PREFIX = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];
const TIFF_BYTE_ORDER = new Set(['II', 'MM']);

function isPrefix(bytes: Uint8Array, prefix: number[]): boolean {
  return prefix.every((value, index) => bytes[index] === value);
}

function numberText(value: number): string {
  if (!Number.isFinite(value)) return '';
  if (Number.isInteger(value)) return String(value);
  return value.toFixed(5).replace(/0+$/, '').replace(/\.$/, '');
}

function valueAt(view: DataView, offset: number, type: number, count: number, tiffStart: number, tiffEnd: number, little: boolean, entryOffset: number): TagValue | undefined {
  const width = type === 1 || type === 2 || type === 7 ? 1 : type === 3 ? 2 : type === 4 || type === 9 ? 4 : type === 5 || type === 10 ? 8 : 0;
  if (!width || !Number.isInteger(count) || count < 1 || count > 4096) return undefined;
  const bytes = width * count;
  const dataOffset = bytes <= 4 ? entryOffset + 8 : tiffStart + view.getUint32(entryOffset + 8, little);
  if (dataOffset < tiffStart || dataOffset + bytes > tiffEnd) return undefined;
  if (type === 2) {
    let text = '';
    for (let index = 0; index < count; index += 1) {
      const code = view.getUint8(dataOffset + index);
      if (code === 0) break;
      text += code >= 32 && code <= 126 ? String.fromCharCode(code) : '\ufffd';
    }
    return text.trim();
  }
  const values: number[] = [];
  for (let index = 0; index < count; index += 1) {
    const at = dataOffset + index * width;
    if (type === 1 || type === 7) values.push(view.getUint8(at));
    else if (type === 3) values.push(view.getUint16(at, little));
    else if (type === 4) values.push(view.getUint32(at, little));
    else if (type === 9) values.push(view.getInt32(at, little));
    else if (type === 5 || type === 10) {
      const numerator = type === 5 ? view.getUint32(at, little) : view.getInt32(at, little);
      const denominator = type === 5 ? view.getUint32(at + 4, little) : view.getInt32(at + 4, little);
      values.push(denominator ? numerator / denominator : Number.NaN);
    }
  }
  return count === 1 ? values[0] : values;
}

function parseTiff(data: Uint8Array, tiffStart: number, tiffLength: number): Map<number, TagValue> {
  if (tiffLength < 8 || tiffLength > IMAGE_METADATA_LIMITS.maxExifBytes || tiffStart < 0 || tiffStart + tiffLength > data.byteLength) throw new Error('The EXIF TIFF block is truncated or too large.');
  const view = new DataView(data.buffer, data.byteOffset, data.byteLength);
  const byteOrder = String.fromCharCode(view.getUint8(tiffStart), view.getUint8(tiffStart + 1));
  if (!TIFF_BYTE_ORDER.has(byteOrder)) throw new Error('The EXIF TIFF byte order is invalid.');
  const little = byteOrder === 'II';
  if (view.getUint16(tiffStart + 2, little) !== 42) throw new Error('The EXIF TIFF signature is invalid.');
  const tiffEnd = tiffStart + tiffLength;
  const values = new Map<number, TagValue>();
  const visited = new Set<number>();

  const readIfd = (relativeOffset: number, depth: number) => {
    if (depth > IMAGE_METADATA_LIMITS.maxIfdDepth) throw new Error('The EXIF directory nesting limit was exceeded.');
    const absolute = tiffStart + relativeOffset;
    if (visited.has(absolute)) return;
    visited.add(absolute);
    if (absolute < tiffStart || absolute + 2 > tiffEnd) throw new Error('An EXIF directory points outside the metadata block.');
    const count = view.getUint16(absolute, little);
    if (count > IMAGE_METADATA_LIMITS.maxEntriesPerIfd || absolute + 2 + count * 12 + 4 > tiffEnd) throw new Error('An EXIF directory is malformed or exceeds the tag limit.');
    for (let index = 0; index < count; index += 1) {
      const entryOffset = absolute + 2 + index * 12;
      const tag = view.getUint16(entryOffset, little);
      const type = view.getUint16(entryOffset + 2, little);
      const valueCount = view.getUint32(entryOffset + 4, little);
      const value = valueAt(view, entryOffset, type, valueCount, tiffStart, tiffEnd, little, entryOffset);
      if (value !== undefined) values.set(tag, value);
    }
  };

  const firstIfd = view.getUint32(tiffStart + 4, little);
  readIfd(firstIfd, 0);
  const exifPointer = values.get(0x8769);
  if (typeof exifPointer === 'number') readIfd(exifPointer, 1);
  const gpsPointer = values.get(0x8825);
  if (typeof gpsPointer === 'number') readIfd(gpsPointer, 1);
  return values;
}

function scalar(values: Map<number, TagValue>, tag: number): string | undefined {
  const value = values.get(tag);
  if (typeof value === 'string' && value) return value;
  if (typeof value === 'number' && Number.isFinite(value)) return numberText(value);
  if (Array.isArray(value) && value.length) return value.map(numberText).join(', ');
  return undefined;
}

function rationalList(values: Map<number, TagValue>, tag: number): number[] | undefined {
  const value = values.get(tag);
  if (typeof value === 'number' && Number.isFinite(value)) return [value];
  if (Array.isArray(value) && value.every(Number.isFinite)) return value;
  return undefined;
}

function gpsCoordinate(values: Map<number, TagValue>, refTag: number, coordinateTag: number): string | undefined {
  const ref = scalar(values, refTag)?.toUpperCase();
  const parts = rationalList(values, coordinateTag);
  if (!parts || parts.length < 3) return undefined;
  const decimal = parts[0] + parts[1] / 60 + parts[2] / 3600;
  const signed = ref === 'S' || ref === 'W' ? -decimal : decimal;
  return `${numberText(signed)}°`;
}

function extractFields(values: Map<number, TagValue>): Record<string, string> {
  const fields: Record<string, string> = {};
  const put = (name: string, value: string | undefined) => { if (value !== undefined && value !== '') fields[name] = value; };
  put('cameraMake', scalar(values, 0x010f));
  put('cameraModel', scalar(values, 0x0110));
  put('software', scalar(values, 0x0131));
  const orientation = scalar(values, 0x0112);
  const orientationLabels: Record<string, string> = { '1': '1 (normal)', '2': '2 (mirrored)', '3': '3 (rotated 180°)', '4': '4 (mirrored vertically)', '5': '5 (mirrored, then rotated 90°)', '6': '6 (rotated 90° clockwise)', '7': '7 (mirrored, then rotated 270°)', '8': '8 (rotated 270° clockwise)' };
  put('orientation', orientation ? orientationLabels[orientation] || orientation : undefined);
  put('dateTime', scalar(values, 0x0132));
  put('dateTimeOriginal', scalar(values, 0x9003));
  put('dateTimeDigitized', scalar(values, 0x9004));
  put('lensModel', scalar(values, 0xa434));
  put('iso', scalar(values, 0x8827));
  const aperture = rationalList(values, 0x829d)?.[0];
  if (aperture !== undefined) put('fNumber', `f/${numberText(aperture)}`);
  const exposure = rationalList(values, 0x829a)?.[0];
  if (exposure !== undefined) put('exposureTime', `${numberText(exposure)} s`);
  const focalLength = rationalList(values, 0x920a)?.[0];
  if (focalLength !== undefined) put('focalLength', `${numberText(focalLength)} mm`);
  put('pixelWidth', scalar(values, 0xa002));
  put('pixelHeight', scalar(values, 0xa003));
  put('gpsLatitude', gpsCoordinate(values, 0x0001, 0x0002));
  put('gpsLongitude', gpsCoordinate(values, 0x0003, 0x0004));
  const altitude = rationalList(values, 0x0006)?.[0];
  if (altitude !== undefined) {
    const belowSeaLevel = scalar(values, 0x0005) === '1';
    put('gpsAltitudeMeters', `${numberText(belowSeaLevel ? -altitude : altitude)} m`);
  }
  return fields;
}

function jpegExifRange(data: Uint8Array): { start: number; length: number } | undefined {
  if (data.byteLength < 4 || !isPrefix(data, JPEG_PREFIX)) return undefined;
  const view = new DataView(data.buffer, data.byteOffset, data.byteLength);
  let offset = 2;
  while (offset + 4 <= data.byteLength) {
    if (data[offset] !== 0xff) throw new Error('The JPEG marker sequence is malformed.');
    while (offset < data.byteLength && data[offset] === 0xff) offset += 1;
    if (offset >= data.byteLength) break;
    const marker = data[offset];
    offset += 1;
    if (marker === 0xd9 || marker === 0xda) break;
    if (marker === 0x01 || (marker >= 0xd0 && marker <= 0xd7)) continue;
    if (offset + 2 > data.byteLength) throw new Error('A JPEG segment length is truncated.');
    const segmentLength = view.getUint16(offset, false);
    if (segmentLength < 2 || offset + segmentLength > data.byteLength) throw new Error('A JPEG segment is malformed.');
    const payloadStart = offset + 2;
    const payloadLength = segmentLength - 2;
    if (marker === 0xe1 && payloadLength >= 6 && data[payloadStart] === 0x45 && data[payloadStart + 1] === 0x78 && data[payloadStart + 2] === 0x69 && data[payloadStart + 3] === 0x66 && data[payloadStart + 4] === 0 && data[payloadStart + 5] === 0) {
      return { start: payloadStart + 6, length: payloadLength - 6 };
    }
    offset += segmentLength;
  }
  return undefined;
}

function pngExifRange(data: Uint8Array): { start: number; length: number } | undefined {
  if (data.byteLength < 8 || !isPrefix(data, PNG_PREFIX)) return undefined;
  const view = new DataView(data.buffer, data.byteOffset, data.byteLength);
  let offset = 8;
  while (offset + 12 <= data.byteLength) {
    const length = view.getUint32(offset, false);
    if (length > IMAGE_METADATA_LIMITS.maxExifBytes || offset + length + 12 > data.byteLength) throw new Error('A PNG chunk is malformed or exceeds the metadata size limit.');
    const type = String.fromCharCode(data[offset + 4], data[offset + 5], data[offset + 6], data[offset + 7]);
    const payloadStart = offset + 8;
    if (type === 'eXIf') return { start: payloadStart, length };
    offset += length + 12;
    if (type === 'IEND') break;
  }
  return undefined;
}

export function inspectImageMetadata(data: Uint8Array): ImageMetadataReport {
  if (!(data instanceof Uint8Array) || data.byteLength < 1 || data.byteLength > IMAGE_METADATA_LIMITS.maxInputBytes) throw new Error('Choose a non-empty image up to 64 MiB.');
  let format: ImageMetadataReport['format'] = 'other';
  let range: { start: number; length: number } | undefined;
  try {
    if (isPrefix(data, JPEG_PREFIX)) { format = 'JPEG'; range = jpegExifRange(data); }
    else if (isPrefix(data, PNG_PREFIX)) { format = 'PNG'; range = pngExifRange(data); }
    else if (data.length >= 4 && TIFF_BYTE_ORDER.has(String.fromCharCode(data[0], data[1]))) { format = 'TIFF'; range = { start: 0, length: data.length }; }
    if (!range) return { format, exifFound: false, fields: {}, warnings: [] };
    if (range.length > IMAGE_METADATA_LIMITS.maxExifBytes) throw new Error('The EXIF TIFF block exceeds the 2 MiB metadata limit.');
    const fields = extractFields(parseTiff(data, range.start, range.length));
    return { format, exifFound: true, fields, warnings: [] };
  } catch (error) {
    return { format, exifFound: Boolean(range), fields: {}, warnings: [error instanceof Error ? error.message : 'EXIF metadata could not be read.'] };
  }
}
