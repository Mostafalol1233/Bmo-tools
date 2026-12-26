export const IMAGE_BASE64_LIMITS = {
  maxInputBytes: 8 * 1024 * 1024,
  bytesPerChunk: 24_576,
} as const;

export type ImageBase64Format = 'base64' | 'data-url' | 'html-img';
const BASE64_CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/';

export function encodeBase64(bytes: Uint8Array): string {
  if (bytes.length < 1) throw new Error('Choose a non-empty image.');
  if (bytes.length > IMAGE_BASE64_LIMITS.maxInputBytes) throw new Error('Image input is limited to 8 MiB.');
  if (typeof btoa !== 'function') throw new Error('Base64 encoding is unavailable in this browser.');
  const parts: string[] = [];
  const chunkSize = IMAGE_BASE64_LIMITS.bytesPerChunk;
  for (let offset = 0; offset < bytes.length; offset += chunkSize) {
    const chunk = bytes.subarray(offset, Math.min(offset + chunkSize, bytes.length));
    parts.push(btoa(String.fromCharCode(...chunk)));
  }
  return parts.join('');
}

export function formatImageBase64(bytes: Uint8Array, mimeType: string, format: ImageBase64Format): string {
  if (!['base64', 'data-url', 'html-img'].includes(format)) throw new Error('Choose Base64, data URL or HTML image output.');
  const safeMime = /^image\/[a-z0-9!#$&^_.+-]+$/i.test(mimeType) ? mimeType.toLowerCase() : 'application/octet-stream';
  const encoded = encodeBase64(bytes);
  if (format === 'base64') return encoded;
  const dataUrl = `data:${safeMime};base64,${encoded}`;
  if (format === 'data-url') return dataUrl;
  return `<!doctype html>\n<html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Embedded image</title></head><body><img alt="" src="${dataUrl}"></body></html>\n`;
}
