export const PHOTO_EDITOR_LIMITS = {
  maxInputBytes: 32 * 1024 * 1024,
  maxInputDimension: 10_000,
  maxInputPixels: 40_000_000,
  maxOutputDimension: 10_000,
  maxOutputPixels: 40_000_000,
  maxOutputBytes: 64 * 1024 * 1024,
  minScalePercent: 25,
  maxScalePercent: 200,
} as const;

export type PhotoEditorEffect = 'none' | 'grayscale' | 'sepia' | 'invert';
export type PhotoEditorRotation = 0 | 90 | 180 | 270;
export type PhotoEditorSettings = {
  brightness: number;
  contrast: number;
  saturation: number;
  effect: PhotoEditorEffect;
  rotation: PhotoEditorRotation;
  scalePercent: number;
  flipHorizontal: boolean;
};

export const DEFAULT_PHOTO_EDITOR_SETTINGS: PhotoEditorSettings = {
  brightness: 0,
  contrast: 100,
  saturation: 100,
  effect: 'none',
  rotation: 0,
  scalePercent: 100,
  flipHorizontal: false,
};

export function getPhotoEditorOutputSize(width: number, height: number, rotation: PhotoEditorRotation, scalePercent: number): { width: number; height: number } {
  if (!Number.isSafeInteger(width) || !Number.isSafeInteger(height) || width < 1 || height < 1) {
    throw new Error('Image dimensions must be positive whole pixels.');
  }
  if (width > PHOTO_EDITOR_LIMITS.maxInputDimension || height > PHOTO_EDITOR_LIMITS.maxInputDimension || width * height > PHOTO_EDITOR_LIMITS.maxInputPixels) {
    throw new Error('Image exceeds the 10,000 px per side or 40 megapixel input limit.');
  }
  if (![0, 90, 180, 270].includes(rotation)) throw new Error('Rotation must be 0°, 90°, 180°, or 270°.');
  if (!Number.isInteger(scalePercent) || scalePercent < PHOTO_EDITOR_LIMITS.minScalePercent || scalePercent > PHOTO_EDITOR_LIMITS.maxScalePercent) {
    throw new Error(`Scale must be from ${PHOTO_EDITOR_LIMITS.minScalePercent}% to ${PHOTO_EDITOR_LIMITS.maxScalePercent}%.`);
  }
  const rotatedWidth = rotation === 90 || rotation === 270 ? height : width;
  const rotatedHeight = rotation === 90 || rotation === 270 ? width : height;
  const scale = scalePercent / 100;
  const outputWidth = Math.max(1, Math.round(rotatedWidth * scale));
  const outputHeight = Math.max(1, Math.round(rotatedHeight * scale));
  if (outputWidth > PHOTO_EDITOR_LIMITS.maxOutputDimension || outputHeight > PHOTO_EDITOR_LIMITS.maxOutputDimension || outputWidth * outputHeight > PHOTO_EDITOR_LIMITS.maxOutputPixels) {
    throw new Error('Edited image exceeds the 10,000 px per side or 40 megapixel output limit. Reduce its scale.');
  }
  return { width: outputWidth, height: outputHeight };
}

export function buildPhotoEditorFilter(settings: Pick<PhotoEditorSettings, 'brightness' | 'contrast' | 'saturation' | 'effect'>): string {
  const { brightness, contrast, saturation, effect } = settings;
  if (!Number.isFinite(brightness) || brightness < -100 || brightness > 100) throw new Error('Brightness must be from −100% to +100%.');
  if (!Number.isFinite(contrast) || contrast < 0 || contrast > 200) throw new Error('Contrast must be from 0% to 200%.');
  if (!Number.isFinite(saturation) || saturation < 0 || saturation > 200) throw new Error('Saturation must be from 0% to 200%.');
  const effects: Record<PhotoEditorEffect, string> = {
    none: '',
    grayscale: ' grayscale(100%)',
    sepia: ' sepia(100%)',
    invert: ' invert(100%)',
  };
  if (!(effect in effects)) throw new Error('Choose a supported image effect.');
  return `brightness(${100 + brightness}%) contrast(${contrast}%) saturate(${saturation}%)${effects[effect]}`;
}
