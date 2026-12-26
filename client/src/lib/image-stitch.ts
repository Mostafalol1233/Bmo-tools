export type StitchDirection = 'vertical' | 'horizontal';
export type StitchSize = { width: number; height: number };
export type StitchPlacement = { x: number; y: number; width: number; height: number };
export type StitchLayout = { width: number; height: number; placements: StitchPlacement[] };

export const IMAGE_STITCH_LIMITS = {
  maxFiles: 20,
  maxGap: 200,
  maxSide: 20_000,
  maxTotalSourcePixels: 40_000_000,
  maxOutputPixels: 50_000_000,
} as const;

export function calculateImageStitchLayout(sizes: StitchSize[], direction: StitchDirection, gap: number): StitchLayout {
  if (!Array.isArray(sizes) || sizes.length < 2 || sizes.length > IMAGE_STITCH_LIMITS.maxFiles) {
    throw new Error(`Choose between 2 and ${IMAGE_STITCH_LIMITS.maxFiles} images.`);
  }
  if (direction !== 'vertical' && direction !== 'horizontal') throw new Error('Choose vertical or horizontal stitching.');
  if (!Number.isSafeInteger(gap) || gap < 0 || gap > IMAGE_STITCH_LIMITS.maxGap) throw new Error(`Gap must be an integer from 0 to ${IMAGE_STITCH_LIMITS.maxGap}px.`);
  let totalSourcePixels = 0;
  for (const { width, height } of sizes) {
    if (!Number.isSafeInteger(width) || !Number.isSafeInteger(height) || width < 1 || height < 1 || width > IMAGE_STITCH_LIMITS.maxSide || height > IMAGE_STITCH_LIMITS.maxSide) {
      throw new Error(`Each decoded image must be within ${IMAGE_STITCH_LIMITS.maxSide}px per side.`);
    }
    totalSourcePixels += width * height;
    if (totalSourcePixels > IMAGE_STITCH_LIMITS.maxTotalSourcePixels) throw new Error('Combined source images are limited to 40 megapixels.');
  }
  const width = direction === 'vertical' ? Math.max(...sizes.map((size) => size.width)) : sizes.reduce((sum, size) => sum + size.width, 0) + gap * (sizes.length - 1);
  const height = direction === 'vertical' ? sizes.reduce((sum, size) => sum + size.height, 0) + gap * (sizes.length - 1) : Math.max(...sizes.map((size) => size.height));
  if (width > IMAGE_STITCH_LIMITS.maxSide || height > IMAGE_STITCH_LIMITS.maxSide || width * height > IMAGE_STITCH_LIMITS.maxOutputPixels) {
    throw new Error('Stitched canvas is limited to 20,000 px per side and 50 megapixels.');
  }
  let offset = 0;
  const placements = sizes.map(({ width: imageWidth, height: imageHeight }) => {
    const placement = direction === 'vertical'
      ? { x: Math.floor((width - imageWidth) / 2), y: offset, width: imageWidth, height: imageHeight }
      : { x: offset, y: Math.floor((height - imageHeight) / 2), width: imageWidth, height: imageHeight };
    offset += (direction === 'vertical' ? imageHeight : imageWidth) + gap;
    return placement;
  });
  return { width, height, placements };
}
