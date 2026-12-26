export const SOCIAL_IMAGE_LIMITS = {
  maxInputBytes: 64 * 1024 * 1024,
  maxSourceSide: 20_000,
  maxSourcePixels: 40_000_000,
  maxTotalOutputBytes: 128 * 1024 * 1024,
} as const;

export const SOCIAL_IMAGE_PRESETS = [
  { id: 'square-post', label: { en: 'Square post', ar: 'منشور مربع' }, width: 1080, height: 1080 },
  { id: 'vertical-story', label: { en: 'Vertical story', ar: 'قصة رأسية' }, width: 1080, height: 1920 },
  { id: 'wide-post', label: { en: 'Wide post', ar: 'منشور عريض' }, width: 1600, height: 900 },
  { id: 'profile-square', label: { en: 'Profile image', ar: 'صورة ملف شخصي' }, width: 800, height: 800 },
  { id: 'cover-wide', label: { en: 'Wide cover', ar: 'غلاف عريض' }, width: 1500, height: 500 },
  { id: 'link-preview', label: { en: 'Link preview', ar: 'معاينة رابط' }, width: 1200, height: 630 },
  { id: 'video-thumbnail', label: { en: 'Video thumbnail', ar: 'صورة مصغرة للفيديو' }, width: 1280, height: 720 },
  { id: 'channel-banner', label: { en: 'Large channel banner', ar: 'لافتة قناة كبيرة' }, width: 2560, height: 1440 },
  { id: 'professional-banner', label: { en: 'Professional profile banner', ar: 'لافتة ملف مهني' }, width: 1584, height: 396 },
] as const;

export function validateSocialImageInput(width: number, height: number, fileBytes: number): void {
  if (!Number.isFinite(width) || !Number.isFinite(height) || width < 1 || height < 1) throw new Error('Decoded image dimensions must be positive.');
  if (width > SOCIAL_IMAGE_LIMITS.maxSourceSide || height > SOCIAL_IMAGE_LIMITS.maxSourceSide || width * height > SOCIAL_IMAGE_LIMITS.maxSourcePixels) {
    throw new Error('Decoded source dimensions are limited to 20,000 px per side and 40 megapixels.');
  }
  if (!Number.isFinite(fileBytes) || fileBytes < 1 || fileBytes > SOCIAL_IMAGE_LIMITS.maxInputBytes) {
    throw new Error('Choose a non-empty image up to 64 MiB.');
  }
}
