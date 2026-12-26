export const VIDEO_EDIT_LIMITS = {
  minDimension: 16,
  maxDimension: 3840,
  maxPixels: 16_000_000,
  maxRotationDegrees: 359,
  maxVolumePercent: 200,
} as const;

export type VideoFit = 'contain' | 'stretch';
export type VideoFlip = 'none' | 'horizontal' | 'vertical' | 'both';

function dimension(value: number | string, label: string): number {
  const parsed = Number(value);
  if (!Number.isInteger(parsed) || parsed < VIDEO_EDIT_LIMITS.minDimension || parsed > VIDEO_EDIT_LIMITS.maxDimension) {
    throw new Error(`${label} must be a whole number from ${VIDEO_EDIT_LIMITS.minDimension} to ${VIDEO_EDIT_LIMITS.maxDimension}.`);
  }
  return parsed;
}

export function validateCustomVideoSize(widthValue: number | string, heightValue: number | string, fitValue: string = 'contain') {
  const width = dimension(widthValue, 'Width');
  const height = dimension(heightValue, 'Height');
  if (width * height > VIDEO_EDIT_LIMITS.maxPixels) throw new Error(`The output is limited to ${VIDEO_EDIT_LIMITS.maxPixels.toLocaleString()} pixels per frame.`);
  if (fitValue !== 'contain' && fitValue !== 'stretch') throw new Error('Choose contain or stretch fitting.');
  return { width, height, fit: fitValue as VideoFit };
}

export function validateVideoRotation(sourceWidth: number, sourceHeight: number, degreesValue: number | string) {
  const width = dimension(sourceWidth, 'Source width');
  const height = dimension(sourceHeight, 'Source height');
  const degrees = Number(degreesValue);
  if (!Number.isInteger(degrees) || degrees < 0 || degrees > VIDEO_EDIT_LIMITS.maxRotationDegrees) throw new Error(`Rotation must be a whole number from 0 to ${VIDEO_EDIT_LIMITS.maxRotationDegrees} degrees.`);
  const radians = degrees * Math.PI / 180;
  const rawCos = Math.abs(Math.cos(radians));
  const rawSin = Math.abs(Math.sin(radians));
  const cos = rawCos < 1e-10 ? 0 : rawCos;
  const sin = rawSin < 1e-10 ? 0 : rawSin;
  const outputWidth = Math.ceil(width * cos + height * sin - 1e-9);
  const outputHeight = Math.ceil(height * cos + width * sin - 1e-9);
  if (outputWidth > VIDEO_EDIT_LIMITS.maxDimension || outputHeight > VIDEO_EDIT_LIMITS.maxDimension || outputWidth * outputHeight > VIDEO_EDIT_LIMITS.maxPixels) {
    throw new Error('This rotation would exceed the supported output dimensions. Choose a smaller video or a different angle.');
  }
  return { width: outputWidth, height: outputHeight, radians, degrees };
}

export function validateVideoFlip(value: string = 'none'): VideoFlip {
  if (value === 'none' || value === 'horizontal' || value === 'vertical' || value === 'both') return value;
  throw new Error('Choose no flip, horizontal, vertical, or both.');
}

export function videoVolumeGain(percentValue: number | string): number {
  const percent = Number(percentValue);
  if (!Number.isInteger(percent) || percent < 0 || percent > VIDEO_EDIT_LIMITS.maxVolumePercent) throw new Error(`Volume must be a whole percentage from 0 to ${VIDEO_EDIT_LIMITS.maxVolumePercent}.`);
  return percent / 100;
}
