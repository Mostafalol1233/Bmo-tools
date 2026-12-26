export const IMAGE_HISTOGRAM_LIMITS = {
  maxInputBytes: 64 * 1024 * 1024,
  maxSide: 20_000,
  maxPixels: 20_000_000,
} as const;

export type HistogramChannel = 'red' | 'green' | 'blue' | 'luminance';
export type HistogramStats = { min: number | null; max: number | null; mean: number | null; p50: number | null; p95: number | null };
export type ImageHistogram = {
  totalPixels: number;
  analyzedPixels: number;
  transparentPixels: number;
  bins: Record<HistogramChannel, number[]>;
  stats: Record<HistogramChannel, HistogramStats>;
};

function percentile(bins: Uint32Array, total: number, quantile: number): number | null {
  if (!total) return null;
  const rank = Math.max(1, Math.ceil(total * quantile));
  let cumulative = 0;
  for (let index = 0; index < bins.length; index += 1) {
    cumulative += bins[index];
    if (cumulative >= rank) return index;
  }
  return 255;
}

function summarize(bins: Uint32Array, total: number): HistogramStats {
  if (!total) return { min: null, max: null, mean: null, p50: null, p95: null };
  let min = 0;
  while (min < 256 && bins[min] === 0) min += 1;
  let max = 255;
  while (max >= 0 && bins[max] === 0) max -= 1;
  const weightedSum = bins.reduce((sum, count, value) => sum + count * value, 0);
  return {
    min: min < 256 ? min : null,
    max: max >= 0 ? max : null,
    mean: weightedSum / total,
    p50: percentile(bins, total, 0.5),
    p95: percentile(bins, total, 0.95),
  };
}

/** Compute 8-bit RGB and Rec. 709-weighted luminance bins; partial alpha is composited over white. */
export function computeRgbaHistogram(rgba: ArrayLike<number>): ImageHistogram {
  if (!Number.isSafeInteger(rgba.length) || rgba.length % 4 !== 0) throw new Error('RGBA data must contain complete four-byte pixels.');
  const totalPixels = rgba.length / 4;
  if (totalPixels > IMAGE_HISTOGRAM_LIMITS.maxPixels) throw new Error(`Image histograms are limited to ${IMAGE_HISTOGRAM_LIMITS.maxPixels.toLocaleString()} pixels.`);
  const red = new Uint32Array(256); const green = new Uint32Array(256); const blue = new Uint32Array(256); const luminance = new Uint32Array(256);
  let analyzedPixels = 0; let transparentPixels = 0;
  for (let offset = 0; offset < rgba.length; offset += 4) {
    const alphaByte = Number(rgba[offset + 3]);
    if (![rgba[offset], rgba[offset + 1], rgba[offset + 2], alphaByte].every((value) => Number.isFinite(Number(value)) && Number(value) >= 0 && Number(value) <= 255)) {
      throw new Error('RGBA channel values must be finite bytes from 0 to 255.');
    }
    if (alphaByte === 0) { transparentPixels += 1; continue; }
    const alpha = alphaByte / 255;
    const r = Math.round(Number(rgba[offset]) * alpha + 255 * (1 - alpha));
    const g = Math.round(Number(rgba[offset + 1]) * alpha + 255 * (1 - alpha));
    const b = Math.round(Number(rgba[offset + 2]) * alpha + 255 * (1 - alpha));
    const y = Math.round(0.2126 * r + 0.7152 * g + 0.0722 * b);
    red[r] += 1; green[g] += 1; blue[b] += 1; luminance[y] += 1;
    analyzedPixels += 1;
  }
  const all = { red, green, blue, luminance };
  return {
    totalPixels,
    analyzedPixels,
    transparentPixels,
    bins: { red: Array.from(red), green: Array.from(green), blue: Array.from(blue), luminance: Array.from(luminance) },
    stats: {
      red: summarize(red, analyzedPixels),
      green: summarize(green, analyzedPixels),
      blue: summarize(blue, analyzedPixels),
      luminance: summarize(luminance, analyzedPixels),
    },
  };
}
