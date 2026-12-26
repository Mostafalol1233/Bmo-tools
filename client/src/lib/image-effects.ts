const MAX_EFFECT_PIXELS = 100_000_000;

type Rgb = [number, number, number];

function assertPixels(data: Uint8ClampedArray, width: number, height: number): void {
  if (!Number.isSafeInteger(width) || !Number.isSafeInteger(height) || width < 1 || height < 1 || width * height > MAX_EFFECT_PIXELS) {
    throw new Error('Image dimensions must be positive and no larger than 100 megapixels.');
  }
  if (!(data instanceof Uint8ClampedArray) || data.length !== width * height * 4) {
    throw new Error('Pixel data does not match the image dimensions.');
  }
}

function parseHexColor(value: string): Rgb {
  const raw = value.trim().replace(/^#/, '');
  const normalized = raw.length === 3 ? [...raw].map((part) => part + part).join('') : raw;
  if (!/^[0-9a-f]{6}$/i.test(normalized)) throw new Error('Choose a valid image-effect color.');
  return [Number.parseInt(normalized.slice(0, 2), 16), Number.parseInt(normalized.slice(2, 4), 16), Number.parseInt(normalized.slice(4, 6), 16)];
}

export function applyThreshold(data: Uint8ClampedArray, width: number, height: number, threshold: number): Uint8ClampedArray {
  assertPixels(data, width, height);
  if (!Number.isFinite(threshold) || threshold < 0 || threshold > 255) throw new Error('Threshold must be from 0 to 255.');
  for (let i = 0; i < data.length; i += 4) {
    const luminance = 0.2126 * data[i] + 0.7152 * data[i + 1] + 0.0722 * data[i + 2];
    const value = luminance >= threshold ? 255 : 0;
    data[i] = value; data[i + 1] = value; data[i + 2] = value;
  }
  return data;
}

export function applyDuotone(data: Uint8ClampedArray, width: number, height: number, shadowHex: string, highlightHex: string): Uint8ClampedArray {
  assertPixels(data, width, height);
  const shadow = parseHexColor(shadowHex);
  const highlight = parseHexColor(highlightHex);
  for (let i = 0; i < data.length; i += 4) {
    const luminance = (0.2126 * data[i] + 0.7152 * data[i + 1] + 0.0722 * data[i + 2]) / 255;
    for (let channel = 0; channel < 3; channel += 1) data[i + channel] = shadow[channel] + (highlight[channel] - shadow[channel]) * luminance;
  }
  return data;
}

function rgbToHsl(r8: number, g8: number, b8: number): [number, number, number] {
  const r = r8 / 255; const g = g8 / 255; const b = b8 / 255;
  const max = Math.max(r, g, b); const min = Math.min(r, g, b); const lightness = (max + min) / 2;
  if (max === min) return [0, 0, lightness];
  const delta = max - min;
  const saturation = lightness > 0.5 ? delta / (2 - max - min) : delta / (max + min);
  let hue: number;
  if (max === r) hue = (g - b) / delta + (g < b ? 6 : 0);
  else if (max === g) hue = (b - r) / delta + 2;
  else hue = (r - g) / delta + 4;
  return [hue * 60, saturation, lightness];
}

function hslToRgb(hueDegrees: number, saturation: number, lightness: number): Rgb {
  const hue = ((hueDegrees % 360) + 360) % 360;
  const chroma = (1 - Math.abs(2 * lightness - 1)) * saturation;
  const x = chroma * (1 - Math.abs((hue / 60) % 2 - 1));
  const m = lightness - chroma / 2;
  const sector = Math.floor(hue / 60);
  const rgb: Rgb = sector === 0 ? [chroma, x, 0] : sector === 1 ? [x, chroma, 0] : sector === 2 ? [0, chroma, x] : sector === 3 ? [0, x, chroma] : sector === 4 ? [x, 0, chroma] : [chroma, 0, x];
  return rgb.map((value) => Math.round((value + m) * 255)) as Rgb;
}

export function shiftImageHue(data: Uint8ClampedArray, width: number, height: number, degrees: number): Uint8ClampedArray {
  assertPixels(data, width, height);
  if (!Number.isFinite(degrees) || degrees < -180 || degrees > 180) throw new Error('Hue shift must be from −180 to 180 degrees.');
  if (degrees === 0) return data;
  for (let i = 0; i < data.length; i += 4) {
    const [hue, saturation, lightness] = rgbToHsl(data[i], data[i + 1], data[i + 2]);
    if (saturation === 0) continue;
    const [r, g, b] = hslToRgb(hue + degrees, saturation, lightness);
    data[i] = r; data[i + 1] = g; data[i + 2] = b;
  }
  return data;
}

const clampByte = (value: number) => Math.max(0, Math.min(255, value));

export function applyPosterize(data: Uint8ClampedArray, width: number, height: number, levels: number): Uint8ClampedArray {
  assertPixels(data, width, height);
  if (!Number.isSafeInteger(levels) || levels < 2 || levels > 16) throw new Error('Posterize levels must be an integer from 2 to 16.');
  const step = 255 / (levels - 1);
  for (let i = 0; i < data.length; i += 4) for (let c = 0; c < 3; c += 1) data[i + c] = Math.round(data[i + c] / step) * step;
  return data;
}

export function applySolarize(data: Uint8ClampedArray, width: number, height: number, threshold: number): Uint8ClampedArray {
  assertPixels(data, width, height);
  if (!Number.isFinite(threshold) || threshold < 0 || threshold > 255) throw new Error('Solarize threshold must be from 0 to 255.');
  for (let i = 0; i < data.length; i += 4) for (let c = 0; c < 3; c += 1) if (data[i + c] >= threshold) data[i + c] = 255 - data[i + c];
  return data;
}

export function applyEmboss(data: Uint8ClampedArray, width: number, height: number): Uint8ClampedArray {
  assertPixels(data, width, height);
  if (width * height > 25_000_000) throw new Error('Emboss processing is limited to 25 megapixels.');
  const source = new Uint8ClampedArray(data);
  const kernel = [-2, -1, 0, -1, 0, 1, 0, 1, 2];
  for (let y = 0; y < height; y += 1) for (let x = 0; x < width; x += 1) {
    const i = (y * width + x) * 4;
    for (let c = 0; c < 3; c += 1) {
      let value = 0; let k = 0;
      for (let dy = -1; dy <= 1; dy += 1) for (let dx = -1; dx <= 1; dx += 1) {
        const sx = Math.max(0, Math.min(width - 1, x + dx)); const sy = Math.max(0, Math.min(height - 1, y + dy));
        value += source[(sy * width + sx) * 4 + c] * kernel[k++];
      }
      data[i + c] = clampByte(128 + value);
    }
  }
  return data;
}

export function applyEdgeDetection(data: Uint8ClampedArray, width: number, height: number, threshold: number): Uint8ClampedArray {
  assertPixels(data, width, height);
  if (width * height > 25_000_000) throw new Error('Edge detection is limited to 25 megapixels.');
  if (!Number.isFinite(threshold) || threshold < 0 || threshold > 255) throw new Error('Edge threshold must be from 0 to 255.');
  const source = new Uint8ClampedArray(data);
  const gray = (x: number, y: number) => {
    const i = (Math.max(0, Math.min(height - 1, y)) * width + Math.max(0, Math.min(width - 1, x))) * 4;
    return 0.2126 * source[i] + 0.7152 * source[i + 1] + 0.0722 * source[i + 2];
  };
  for (let y = 0; y < height; y += 1) for (let x = 0; x < width; x += 1) {
    const gx = gray(x + 1, y) - gray(x - 1, y); const gy = gray(x, y + 1) - gray(x, y - 1);
    const magnitude = Math.min(255, Math.hypot(gx, gy) / 2);
    const value = magnitude < threshold ? 0 : magnitude;
    const i = (y * width + x) * 4;
    data[i] = value; data[i + 1] = value; data[i + 2] = value;
  }
  return data;
}

export function applyFilmGrain(data: Uint8ClampedArray, width: number, height: number, strength: number): Uint8ClampedArray {
  assertPixels(data, width, height);
  if (!Number.isFinite(strength) || strength < 0 || strength > 100) throw new Error('Film grain strength must be from 0 to 100.');
  let seed = 0x6d2b79f5;
  const amplitude = strength * 0.65;
  for (let i = 0; i < data.length; i += 4) for (let c = 0; c < 3; c += 1) {
    seed = (Math.imul(seed ^ (seed >>> 15), 1 | seed) + 0x6d2b79f5) | 0;
    const noise = ((seed >>> 0) / 0xffffffff) * 2 - 1;
    data[i + c] = clampByte(data[i + c] + noise * amplitude);
  }
  return data;
}

export function applyPhotoFilter(data: Uint8ClampedArray, width: number, height: number, preset: string): Uint8ClampedArray {
  assertPixels(data, width, height);
  if (!['noir', 'warm', 'cool', 'matte', 'vintage'].includes(preset)) throw new Error('Choose a supported photo filter preset.');
  for (let i = 0; i < data.length; i += 4) {
    const [r, g, b] = [data[i], data[i + 1], data[i + 2]];
    let values: number[];
    if (preset === 'noir') {
      const gray = 0.2126 * r + 0.7152 * g + 0.0722 * b;
      values = [gray, gray, gray].map((channel) => (channel - 128) * 1.2 + 128);
    } else if (preset === 'warm') values = [r + 16, g + 6, b - 14];
    else if (preset === 'cool') values = [r - 14, g + 4, b + 16];
    else if (preset === 'matte') values = [r, g, b].map((channel) => (channel - 128) * 0.78 + 145);
    else values = [0.393 * r + 0.769 * g + 0.189 * b, 0.349 * r + 0.686 * g + 0.168 * b, 0.272 * r + 0.534 * g + 0.131 * b].map((channel) => (channel - 128) * 0.88 + 136);
    data[i] = clampByte(values[0]); data[i + 1] = clampByte(values[1]); data[i + 2] = clampByte(values[2]);
  }
  return data;
}

export function applyGammaCorrection(data: Uint8ClampedArray, width: number, height: number, gamma: number): Uint8ClampedArray {
  assertPixels(data, width, height);
  if (!Number.isFinite(gamma) || gamma < 0.1 || gamma > 4) throw new Error('Gamma must be from 0.1 to 4.');
  const lookup = Uint8Array.from({ length: 256 }, (_, value) => Math.round(255 * (value / 255) ** (1 / gamma)));
  for (let i = 0; i < data.length; i += 4) for (let c = 0; c < 3; c += 1) data[i + c] = lookup[data[i + c]];
  return data;
}

export function applyPencilSketch(data: Uint8ClampedArray, width: number, height: number, threshold: number): Uint8ClampedArray {
  assertPixels(data, width, height);
  if (width * height > 10_000_000) throw new Error('Pencil sketch is limited to 10 megapixels.');
  applyEdgeDetection(data, width, height, threshold);
  for (let i = 0; i < data.length; i += 4) {
    const value = 255 - data[i];
    data[i] = value; data[i + 1] = value; data[i + 2] = value;
  }
  return data;
}

export function applyVignette(data: Uint8ClampedArray, width: number, height: number, strength: number): Uint8ClampedArray {
  assertPixels(data, width, height);
  if (!Number.isFinite(strength) || strength < 0 || strength > 1) throw new Error('Vignette strength must be from 0 to 1.');
  if (strength === 0) return data;
  for (let y = 0; y < height; y += 1) {
    const dy = height === 1 ? 0 : ((y + 0.5) - height / 2) / (height / 2);
    for (let x = 0; x < width; x += 1) {
      const dx = width === 1 ? 0 : ((x + 0.5) - width / 2) / (width / 2);
      const radius = Math.min(1, Math.sqrt(dx * dx + dy * dy) / Math.SQRT2);
      const edge = Math.max(0, Math.min(1, (radius - 0.2) / 0.8));
      const factor = 1 - strength * edge * edge;
      const i = (y * width + x) * 4;
      data[i] *= factor; data[i + 1] *= factor; data[i + 2] *= factor;
    }
  }
  return data;
}
