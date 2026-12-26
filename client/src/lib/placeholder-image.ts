export const PLACEHOLDER_IMAGE_LIMITS = {
  maxSide: 4096,
  maxPixels: 16_000_000,
  maxLabelLength: 160,
  minFontSize: 8,
  maxFontSize: 256,
} as const;

export type PlaceholderImageOptions = {
  width: number;
  height: number;
  format: 'png' | 'jpg' | 'webp';
  background: string;
  textColor: string;
  label: string;
  fontSize: number;
};

function parseColor(value: string, label: string): string {
  const normalized = String(value || '').trim().replace(/^#/, '');
  const full = normalized.length === 3 ? [...normalized].map((digit) => digit + digit).join('') : normalized;
  if (!/^[0-9a-f]{6}$/i.test(full)) throw new Error(`${label} must be a 3- or 6-digit hex color.`);
  return `#${full.toLowerCase()}`;
}

function parseDimension(value: string, label: string): number {
  const parsed = Number(value);
  if (!Number.isInteger(parsed) || parsed < 1 || parsed > PLACEHOLDER_IMAGE_LIMITS.maxSide) throw new Error(`${label} must be a whole number from 1 to ${PLACEHOLDER_IMAGE_LIMITS.maxSide}.`);
  return parsed;
}

export function validatePlaceholderImageOptions(values: Record<string, string>): PlaceholderImageOptions {
  const width = parseDimension(values.width || '1280', 'Width');
  const height = parseDimension(values.height || '720', 'Height');
  if (width * height > PLACEHOLDER_IMAGE_LIMITS.maxPixels) throw new Error(`The image is limited to ${PLACEHOLDER_IMAGE_LIMITS.maxPixels.toLocaleString()} pixels total.`);
  const format = (values.format || 'png').toLowerCase();
  if (format !== 'png' && format !== 'jpg' && format !== 'webp') throw new Error('Choose PNG, JPG or WebP output.');
  const fontSize = Number(values.fontSize || '48');
  if (!Number.isInteger(fontSize) || fontSize < PLACEHOLDER_IMAGE_LIMITS.minFontSize || fontSize > PLACEHOLDER_IMAGE_LIMITS.maxFontSize) throw new Error(`Font size must be a whole number from ${PLACEHOLDER_IMAGE_LIMITS.minFontSize} to ${PLACEHOLDER_IMAGE_LIMITS.maxFontSize}.`);
  const label = String(values.label ?? '').trim();
  if (label.length > PLACEHOLDER_IMAGE_LIMITS.maxLabelLength) throw new Error(`Caption is limited to ${PLACEHOLDER_IMAGE_LIMITS.maxLabelLength} characters.`);
  return {
    width,
    height,
    format: format as PlaceholderImageOptions['format'],
    background: parseColor(values.background || '#e2e8f0', 'Background color'),
    textColor: parseColor(values.textColor || '#334155', 'Text color'),
    label,
    fontSize,
  };
}
