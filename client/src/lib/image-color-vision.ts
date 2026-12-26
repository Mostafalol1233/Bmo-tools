export const IMAGE_CVD_LIMITS = {
  maxInputBytes: 64 * 1024 * 1024,
  maxSourceSide: 20_000,
  maxPixels: 4_000_000,
  maxTotalOutputBytes: 64 * 1024 * 1024,
} as const;

export type ColorVisionSimulation = 'protanopia' | 'deuteranopia' | 'tritanopia';
export const COLOR_VISION_SIMULATIONS: Array<{ type: ColorVisionSimulation; label: string }> = [
  { type: 'protanopia', label: 'protanopia' },
  { type: 'deuteranopia', label: 'deuteranopia' },
  { type: 'tritanopia', label: 'tritanopia' },
];

// Machado, Oliveira & Fernandes (2009), authors' RGB matrices at severity 1.0.
const MATRICES: Record<ColorVisionSimulation, readonly number[]> = {
  protanopia: [0.152286, 1.052583, -0.204868, 0.114503, 0.786281, 0.099216, -0.003882, -0.048116, 1.051998],
  deuteranopia: [0.367322, 0.860646, -0.227968, 0.280085, 0.672501, 0.047413, -0.011820, 0.042940, 0.968881],
  tritanopia: [1.255528, -0.076749, -0.178779, -0.078411, 0.930809, 0.147602, 0.004733, 0.691367, 0.303900],
};

function clampByte(value: number): number {
  return Math.max(0, Math.min(255, Math.round(value)));
}

/** Apply the selected full-severity RGB simulation matrix, retaining each pixel's alpha channel. */
export function simulateColorVisionPixels(source: Uint8ClampedArray, type: ColorVisionSimulation): Uint8ClampedArray {
  const matrix = MATRICES[type];
  if (!matrix) throw new Error('Choose protanopia, deuteranopia or tritanopia.');
  if (!(source instanceof Uint8ClampedArray) || source.length < 4 || source.length % 4 !== 0) throw new Error('Image pixels must be a non-empty RGBA array.');

  const output = new Uint8ClampedArray(source.length);
  for (let index = 0; index < source.length; index += 4) {
    const red = source[index];
    const green = source[index + 1];
    const blue = source[index + 2];
    output[index] = clampByte(matrix[0] * red + matrix[1] * green + matrix[2] * blue);
    output[index + 1] = clampByte(matrix[3] * red + matrix[4] * green + matrix[5] * blue);
    output[index + 2] = clampByte(matrix[6] * red + matrix[7] * green + matrix[8] * blue);
    output[index + 3] = source[index + 3];
  }
  return output;
}
