export type BatchFormat = 'jpg' | 'png' | 'webp';

export type BatchOptions = {
  format: BatchFormat;
  mimeType: `image/${string}`;
  extension: BatchFormat;
  quality: number;
  maxWidth: number;
  maxHeight: number;
};

export const BATCH_LIMITS = {
  maxWidth: { min: 1, max: 10000 },
  maxHeight: { min: 1, max: 10000 },
  quality: { min: 10, max: 100 },
} as const;

const finiteInteger = (value: string | undefined, fallback: number, min: number, max: number) => {
  const parsed = value === undefined || value.trim() === '' ? fallback : Number(value);
  if (!Number.isFinite(parsed)) throw new Error('Image settings must use valid numbers.');
  return Math.max(min, Math.min(max, Math.round(parsed)));
};

export function parseBatchOptions(values: Record<string, string>): BatchOptions {
  const requestedFormat = values.format || 'jpg';
  if (!['jpg', 'png', 'webp'].includes(requestedFormat)) throw new Error('Choose JPG, PNG, or WebP.');
  const format = requestedFormat as BatchFormat;
  return {
    format,
    mimeType: format === 'jpg' ? 'image/jpeg' : `image/${format}`,
    extension: format,
    quality: finiteInteger(values.quality, 90, BATCH_LIMITS.quality.min, BATCH_LIMITS.quality.max),
    maxWidth: finiteInteger(values.maxWidth, 1600, BATCH_LIMITS.maxWidth.min, BATCH_LIMITS.maxWidth.max),
    maxHeight: finiteInteger(values.maxHeight, 1600, BATCH_LIMITS.maxHeight.min, BATCH_LIMITS.maxHeight.max),
  };
}

export function batchOutputName(stem: string, extension: BatchFormat, usedNames: Set<string>): string {
  const base = `${stem}-resized`;
  let name = `${base}.${extension}`;
  let suffix = 2;
  while (usedNames.has(name.toLocaleLowerCase())) name = `${base}-${suffix++}.${extension}`;
  usedNames.add(name.toLocaleLowerCase());
  return name;
}

export function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / 1024 / 1024).toFixed(2)} MB`;
}
