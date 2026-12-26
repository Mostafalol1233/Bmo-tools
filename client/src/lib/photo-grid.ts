export const PHOTO_GRID_LIMITS = {
  maxCopies: 100,
  maxGapMm: 10,
  gapStepMm: 0.5,
  maxPages: 50,
} as const;

export type PhotoGridLayout = {
  photoWidthMm: number;
  photoHeightMm: number;
  sheetWidthMm: number;
  sheetHeightMm: number;
  copies: number;
  gapMm: number;
  marginMm: number;
  columns: number;
  rowsPerPage: number;
  copiesPerPage: number[];
};

export function calculatePhotoGridLayout(
  photoWidthMm: number,
  photoHeightMm: number,
  sheetWidthMm: number,
  sheetHeightMm: number,
  copies: number,
  requestedGapMm = 2,
): PhotoGridLayout {
  const measurements = [photoWidthMm, photoHeightMm, sheetWidthMm, sheetHeightMm];
  if (!measurements.every((value) => Number.isFinite(value) && value > 0 && value <= 1_000)) throw new Error('Photo and paper dimensions must be positive millimeter values up to 1,000 mm.');
  if (!Number.isInteger(copies) || copies < 1 || copies > PHOTO_GRID_LIMITS.maxCopies) throw new Error(`Copies must be a whole number from 1 to ${PHOTO_GRID_LIMITS.maxCopies}.`);
  if (!Number.isFinite(requestedGapMm) || requestedGapMm < 0 || requestedGapMm > PHOTO_GRID_LIMITS.maxGapMm) throw new Error(`Spacing must be between 0 and ${PHOTO_GRID_LIMITS.maxGapMm} mm.`);

  const gaps: number[] = [];
  for (let gap = requestedGapMm; gap > 0; gap = Math.max(0, Math.round((gap - PHOTO_GRID_LIMITS.gapStepMm) * 100) / 100)) gaps.push(gap);
  gaps.push(0);

  let chosen: { gap: number; columns: number; rows: number } | undefined;
  for (const gap of gaps) {
    const columns = Math.floor((sheetWidthMm - gap + 1e-9) / (photoWidthMm + gap));
    const rows = Math.floor((sheetHeightMm - gap + 1e-9) / (photoHeightMm + gap));
    if (columns < 1 || rows < 1) continue;
    chosen = { gap, columns, rows };
    if (columns * rows >= copies) break;
  }
  if (!chosen) throw new Error('The selected photo is larger than the chosen paper sheet.');
  const capacity = chosen.columns * chosen.rows;
  const pages = Math.ceil(copies / capacity);
  if (pages > PHOTO_GRID_LIMITS.maxPages) throw new Error(`This layout needs ${pages} pages; the limit is ${PHOTO_GRID_LIMITS.maxPages}. Choose a larger sheet or smaller photo size.`);
  const copiesPerPage = Array.from({ length: pages }, (_, index) => Math.min(capacity, copies - index * capacity));
  return {
    photoWidthMm, photoHeightMm, sheetWidthMm, sheetHeightMm, copies,
    gapMm: chosen.gap, marginMm: chosen.gap, columns: chosen.columns, rowsPerPage: chosen.rows, copiesPerPage,
  };
}
