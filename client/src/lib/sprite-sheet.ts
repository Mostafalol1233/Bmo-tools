export const SPRITE_SHEET_LIMITS = {
  minImages: 2,
  maxImages: 50,
  minCellSize: 16,
  maxCellSize: 512,
  maxColumns: 16,
  maxGapPx: 32,
  maxCanvasSide: 16_384,
  maxCanvasPixels: 40_000_000,
  maxSourceSide: 10_000,
  maxSourcePixels: 40_000_000,
  maxTotalSourcePixels: 80_000_000,
  maxFileBytes: 64 * 1024 * 1024,
  maxTotalInputBytes: 128 * 1024 * 1024,
  maxOutputBytes: 128 * 1024 * 1024,
} as const;

export type SpriteSheetSlot = { index: number; x: number; y: number };
export type SpriteSheetLayout = {
  imageCount: number;
  cellWidth: number;
  cellHeight: number;
  columns: number;
  rows: number;
  gapPx: number;
  width: number;
  height: number;
  slots: SpriteSheetSlot[];
};

export function calculateSpriteSheetLayout(
  imageCount: number,
  cellWidth: number,
  cellHeight: number,
  requestedColumns: number,
  gapPx = 0,
): SpriteSheetLayout {
  if (!Number.isInteger(imageCount) || imageCount < SPRITE_SHEET_LIMITS.minImages || imageCount > SPRITE_SHEET_LIMITS.maxImages) {
    throw new Error(`Choose between ${SPRITE_SHEET_LIMITS.minImages} and ${SPRITE_SHEET_LIMITS.maxImages} images.`);
  }
  for (const [value, label] of [[cellWidth, 'Cell width'], [cellHeight, 'Cell height']] as const) {
    if (!Number.isInteger(value) || value < SPRITE_SHEET_LIMITS.minCellSize || value > SPRITE_SHEET_LIMITS.maxCellSize) {
      throw new Error(`${label} must be a whole number from ${SPRITE_SHEET_LIMITS.minCellSize} to ${SPRITE_SHEET_LIMITS.maxCellSize} px.`);
    }
  }
  if (!Number.isInteger(requestedColumns) || requestedColumns < 1 || requestedColumns > SPRITE_SHEET_LIMITS.maxColumns) {
    throw new Error(`Columns must be a whole number from 1 to ${SPRITE_SHEET_LIMITS.maxColumns}.`);
  }
  if (!Number.isInteger(gapPx) || gapPx < 0 || gapPx > SPRITE_SHEET_LIMITS.maxGapPx) {
    throw new Error(`Spacing must be a whole number from 0 to ${SPRITE_SHEET_LIMITS.maxGapPx} px.`);
  }
  const columns = Math.min(requestedColumns, imageCount);
  const rows = Math.ceil(imageCount / columns);
  const width = columns * cellWidth + (columns - 1) * gapPx;
  const height = rows * cellHeight + (rows - 1) * gapPx;
  if (width > SPRITE_SHEET_LIMITS.maxCanvasSide || height > SPRITE_SHEET_LIMITS.maxCanvasSide || width * height > SPRITE_SHEET_LIMITS.maxCanvasPixels) {
    throw new Error(`The sprite sheet exceeds the ${SPRITE_SHEET_LIMITS.maxCanvasSide}px side or ${SPRITE_SHEET_LIMITS.maxCanvasPixels / 1_000_000} MP canvas limit. Use smaller cells, fewer images, or more columns.`);
  }
  const slots = Array.from({ length: imageCount }, (_, index) => ({
    index,
    x: (index % columns) * (cellWidth + gapPx),
    y: Math.floor(index / columns) * (cellHeight + gapPx),
  }));
  return { imageCount, cellWidth, cellHeight, columns, rows, gapPx, width, height, slots };
}
