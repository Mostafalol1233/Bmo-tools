/**
 * Practical PDF page geometry reporting.
 *
 * Box coordinates and dimensions are reported in default PDF user-space units
 * (points only when /UserUnit is 1). PDF defines 1/72 inch as the default
 * user-space unit; a page's /UserUnit can scale it, so physical measurements
 * and standard-paper matching use userUnit * 1/72 inch. CropBox is the
 * effective clipping box returned by pdf-lib and defaults to MediaBox when it
 * is omitted. A CropBox may be shifted or extend beyond MediaBox in an input
 * PDF; displayed dimensions therefore use their actual rectangle intersection.
 */
import { PDFDocument, PDFName, PDFNumber, PDFPage } from 'pdf-lib';

export type PageOrientation = 'portrait' | 'landscape' | 'square';

export interface PdfRectangle {
  x: number;
  y: number;
  width: number;
  height: number;
  area: number;
}

export interface StandardPaperSize {
  name: string;
  width: number;
  height: number;
}

export interface StandardSizeMatch {
  name: string;
  nominalWidth: number;
  nominalHeight: number;
  tolerancePoints: number;
  matchedBy: 'width-height' | 'height-width';
}

export interface PdfPageDimensionReport {
  /** Geometry in PDF default user-space units, not necessarily physical points. */
  mediaBox: PdfRectangle;
  cropBox: PdfRectangle;
  /** The portion of CropBox that is inside MediaBox; null when disjoint. */
  cropBoxIntersection: PdfRectangle | null;
  cropBoxDiffers: boolean;
  /** Raw user-space square-unit difference: MediaBox area minus CropBox area. */
  areaDifference: number;
  /** Same area difference converted to square inches using /UserUnit. */
  physicalAreaDifferenceInchesSquared: number;
  areaExplanation: string;
  /** PDF /UserUnit, defaulting to 1 when absent. */
  userUnit: number;
  /** Physical dimensions in inches after applying /UserUnit. */
  physicalMediaBox: PdfRectangle;
  physicalCropBox: PdfRectangle;
  physicalCropBoxIntersection: PdfRectangle | null;
  rotation: number;
  /** Intersection dimensions in raw PDF user-space units. */
  displayedWidth: number;
  displayedHeight: number;
  /** Intersection dimensions in physical inches. */
  displayedWidthInches: number;
  displayedHeightInches: number;
  displayOrientation: PageOrientation;
  mediaBoxStandardSize: StandardSizeMatch | null;
  cropBoxStandardSize: StandardSizeMatch | null;
}

export interface PdfPageDimensionOptions {
  /** Absolute tolerance in PDF points for physical standard-size matching. Defaults to 1 point. */
  tolerancePoints?: number;
}

/** Common ISO, ANSI, and North-American paper sizes, expressed in PDF points. */
export const STANDARD_PAPER_SIZES: readonly StandardPaperSize[] = [
  { name: 'A0', width: 2383.937, height: 3370.394 },
  { name: 'A1', width: 1683.78, height: 2383.937 },
  { name: 'A2', width: 1190.551, height: 1683.78 },
  { name: 'A3', width: 841.89, height: 1190.551 },
  { name: 'A4', width: 595.276, height: 841.89 },
  { name: 'A5', width: 419.528, height: 595.276 },
  { name: 'A6', width: 297.638, height: 419.528 },
  { name: 'B0', width: 2834.646, height: 4008.189 },
  { name: 'B1', width: 2004.094, height: 2834.646 },
  { name: 'B2', width: 1417.323, height: 2004.094 },
  { name: 'B3', width: 1000.63, height: 1417.323 },
  { name: 'B4', width: 708.661, height: 1000.63 },
  { name: 'B5', width: 498.898, height: 708.661 },
  { name: 'Letter', width: 612, height: 792 },
  { name: 'Legal', width: 612, height: 1008 },
  { name: 'Tabloid', width: 792, height: 1224 },
  { name: 'Ledger', width: 1224, height: 792 },
] as const;

function assertTolerance(value: number): void {
  if (!Number.isFinite(value) || value < 0) {
    throw new RangeError('tolerancePoints must be a finite non-negative number');
  }
}

function rectangle(rectangle: { x: number; y: number; width: number; height: number }): PdfRectangle {
  return { ...rectangle, area: rectangle.width * rectangle.height };
}

function scaledRectangle(value: PdfRectangle, scale: number): PdfRectangle {
  return rectangle({ x: value.x * scale, y: value.y * scale, width: value.width * scale, height: value.height * scale });
}

function intersection(first: PdfRectangle, second: PdfRectangle): PdfRectangle | null {
  const left = Math.max(first.x, second.x);
  const bottom = Math.max(first.y, second.y);
  const right = Math.min(first.x + first.width, second.x + second.width);
  const top = Math.min(first.y + first.height, second.y + second.height);
  if (right <= left || top <= bottom) return null;
  return rectangle({ x: left, y: bottom, width: right - left, height: top - bottom });
}

function normalizedRotation(page: PDFPage): number {
  const angle = page.getRotation().angle;
  return ((angle % 360) + 360) % 360;
}

function userUnit(page: PDFPage): number {
  const value = page.node.getInheritableAttribute(PDFName.of('UserUnit'));
  const number = value instanceof PDFNumber ? value.asNumber() : 1;
  if (!Number.isFinite(number) || number <= 0) {
    throw new RangeError('PDF /UserUnit must be a finite positive number');
  }
  return number;
}

function standardMatch(width: number, height: number, tolerancePoints: number): StandardSizeMatch | null {
  for (const size of STANDARD_PAPER_SIZES) {
    if (Math.abs(width - size.width) <= tolerancePoints && Math.abs(height - size.height) <= tolerancePoints) {
      return { name: size.name, nominalWidth: size.width, nominalHeight: size.height, tolerancePoints, matchedBy: 'width-height' };
    }
    if (Math.abs(width - size.height) <= tolerancePoints && Math.abs(height - size.width) <= tolerancePoints) {
      return { name: size.name, nominalWidth: size.width, nominalHeight: size.height, tolerancePoints, matchedBy: 'height-width' };
    }
  }
  return null;
}

function orientation(width: number, height: number): PageOrientation {
  if (Math.abs(width - height) < 1e-9) return 'square';
  return width > height ? 'landscape' : 'portrait';
}

/** Reports effective MediaBox/CropBox geometry, UserUnit, and their display intersection. */
export function reportPdfPageDimensions(
  page: PDFPage,
  options: PdfPageDimensionOptions = {},
): PdfPageDimensionReport {
  const tolerancePoints = options.tolerancePoints ?? 1;
  assertTolerance(tolerancePoints);
  const mediaBox = rectangle(page.getMediaBox());
  const cropBox = rectangle(page.getCropBox());
  const cropBoxIntersection = intersection(mediaBox, cropBox);
  const cropBoxDiffers = mediaBox.x !== cropBox.x || mediaBox.y !== cropBox.y
    || mediaBox.width !== cropBox.width || mediaBox.height !== cropBox.height;
  const areaDifference = mediaBox.area - cropBox.area;
  const userUnitValue = userUnit(page);
  const inchesPerUnit = userUnitValue / 72;
  const rotation = normalizedRotation(page);
  const displayedRawWidth = cropBoxIntersection?.width ?? 0;
  const displayedRawHeight = cropBoxIntersection?.height ?? 0;
  const swapsAxes = rotation === 90 || rotation === 270;
  const displayedWidth = swapsAxes ? displayedRawHeight : displayedRawWidth;
  const displayedHeight = swapsAxes ? displayedRawWidth : displayedRawHeight;

  return {
    mediaBox,
    cropBox,
    cropBoxIntersection,
    cropBoxDiffers,
    areaDifference,
    physicalAreaDifferenceInchesSquared: areaDifference * inchesPerUnit ** 2,
    areaExplanation: cropBoxDiffers
      ? cropBoxIntersection
        ? `CropBox and MediaBox describe different areas: CropBox has ${Math.abs(areaDifference).toFixed(3)} square user units ${areaDifference >= 0 ? 'less than' : 'more than'} MediaBox; the displayable intersection is ${cropBoxIntersection.area.toFixed(3)} square user units.`
        : 'CropBox does not intersect MediaBox; the displayable intersection has zero area.'
      : 'MediaBox and CropBox describe the same area.',
    userUnit: userUnitValue,
    physicalMediaBox: scaledRectangle(mediaBox, inchesPerUnit),
    physicalCropBox: scaledRectangle(cropBox, inchesPerUnit),
    physicalCropBoxIntersection: cropBoxIntersection ? scaledRectangle(cropBoxIntersection, inchesPerUnit) : null,
    rotation,
    displayedWidth,
    displayedHeight,
    displayedWidthInches: displayedWidth * inchesPerUnit,
    displayedHeightInches: displayedHeight * inchesPerUnit,
    displayOrientation: orientation(displayedWidth, displayedHeight),
    mediaBoxStandardSize: standardMatch(mediaBox.width * userUnitValue, mediaBox.height * userUnitValue, tolerancePoints),
    cropBoxStandardSize: standardMatch(cropBox.width * userUnitValue, cropBox.height * userUnitValue, tolerancePoints),
  };
}

/** Reports pages in document order (zero-based array indexes). */
export function reportPdfDocumentPageDimensions(
  document: PDFDocument,
  options: PdfPageDimensionOptions = {},
): PdfPageDimensionReport[] {
  return document.getPages().map((page) => reportPdfPageDimensions(page, options));
}
