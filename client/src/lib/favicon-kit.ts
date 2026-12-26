export const FAVICON_KIT_LIMITS = {
  maxInputBytes: 64 * 1024 * 1024,
  maxSourceSide: 20_000,
  maxSourcePixels: 40_000_000,
  maxOutputBytes: 64 * 1024 * 1024,
} as const;

export const FAVICON_PNG_ASSETS = [
  { size: 16, fileName: 'favicon-16x16.png' },
  { size: 32, fileName: 'favicon-32x32.png' },
  { size: 48, fileName: 'favicon-48x48.png' },
  { size: 180, fileName: 'apple-touch-icon.png' },
  { size: 192, fileName: 'android-chrome-192x192.png' },
  { size: 512, fileName: 'android-chrome-512x512.png' },
] as const;

export const FAVICON_ICO_SIZES = [16, 32, 48] as const;
export type PngIconResource = { size: number; bytes: Uint8Array };

const PNG_SIGNATURE = [137, 80, 78, 71, 13, 10, 26, 10];
const MAX_ICO_BYTES = 64 * 1024 * 1024;

function validatePngResource(resource: PngIconResource): void {
  if (!Number.isInteger(resource.size) || resource.size < 1 || resource.size > 256) {
    throw new Error('ICO icon sizes must be whole numbers from 1 to 256 pixels.');
  }
  const { bytes } = resource;
  if (!(bytes instanceof Uint8Array) || bytes.byteLength < 24 || !PNG_SIGNATURE.every((value, index) => bytes[index] === value)) {
    throw new Error('Each ICO image must contain a valid PNG signature and IHDR header.');
  }
  if (String.fromCharCode(...bytes.subarray(12, 16)) !== 'IHDR') throw new Error('Each ICO PNG must start with an IHDR chunk.');
  const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  const width = view.getUint32(16, false);
  const height = view.getUint32(20, false);
  if (width !== resource.size || height !== resource.size) throw new Error('PNG dimensions must match the ICO directory size.');
}

/** Build an ICO directory containing PNG-backed entries, suitable for modern browser icon workflows. */
export function buildPngBackedIco(resources: PngIconResource[]): Uint8Array {
  if (!Array.isArray(resources) || resources.length < 1 || resources.length > 16) throw new Error('Choose between 1 and 16 PNG icon sizes.');
  const seenSizes = new Set<number>();
  let totalBytes = 6 + resources.length * 16;
  for (const resource of resources) {
    validatePngResource(resource);
    if (seenSizes.has(resource.size)) throw new Error('ICO icon sizes must be unique.');
    seenSizes.add(resource.size);
    totalBytes += resource.bytes.byteLength;
    if (totalBytes > MAX_ICO_BYTES) throw new Error('ICO output is limited to 64 MiB.');
  }

  const output = new Uint8Array(totalBytes);
  const view = new DataView(output.buffer);
  view.setUint16(0, 0, true);
  view.setUint16(2, 1, true);
  view.setUint16(4, resources.length, true);
  let imageOffset = 6 + resources.length * 16;

  resources.forEach(({ size, bytes }, index) => {
    const entryOffset = 6 + index * 16;
    view.setUint8(entryOffset, size === 256 ? 0 : size);
    view.setUint8(entryOffset + 1, size === 256 ? 0 : size);
    view.setUint8(entryOffset + 2, 0);
    view.setUint8(entryOffset + 3, 0);
    view.setUint16(entryOffset + 4, 1, true);
    view.setUint16(entryOffset + 6, 32, true);
    view.setUint32(entryOffset + 8, bytes.byteLength, true);
    view.setUint32(entryOffset + 12, imageOffset, true);
    output.set(bytes, imageOffset);
    imageOffset += bytes.byteLength;
  });
  return output;
}

export function buildFaviconSiteFiles(): { manifestJson: string; htmlSnippet: string } {
  const manifest = {
    name: 'My App',
    short_name: 'My App',
    icons: [
      { src: '/android-chrome-192x192.png', sizes: '192x192', type: 'image/png' },
      { src: '/android-chrome-512x512.png', sizes: '512x512', type: 'image/png' },
    ],
    theme_color: '#ffffff',
    background_color: '#ffffff',
    display: 'standalone',
  };
  const htmlSnippet = [
    '<!-- Copy into <head>; upload these assets to the same site root. -->',
    '<link rel="icon" href="/favicon.ico" sizes="any">',
    '<link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png">',
    '<link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png">',
    '<link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png">',
    '<link rel="manifest" href="/site.webmanifest">',
    '<meta name="theme-color" content="#ffffff">',
  ].join('\n') + '\n';
  return { manifestJson: `${JSON.stringify(manifest, null, 2)}\n`, htmlSnippet };
}
