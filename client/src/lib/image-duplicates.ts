export type DuplicateImage = {
  readonly id: string;
  readonly width: number;
  readonly height: number;
  readonly data: ArrayLike<number>;
};

export type ImageHash = string;

export type ImageHashRecord = { readonly id: string; readonly hash: ImageHash };

export type DuplicateGroup = {
  readonly ids: string[];
  readonly hash: ImageHash;
  readonly pairDistances: number[];
};

export const IMAGE_DUPLICATE_LIMITS = {
  maxImages: 100,
  maxPixelsPerImage: 100_000_000,
  hashSide: 8,
  maxDistance: 64,
} as const;

function validateImage(image: DuplicateImage, index: number): number {
  if (!image || typeof image !== 'object') throw new TypeError(`Image ${index + 1} must be an image object.`);
  if (typeof image.id !== 'string' || !image.id.trim()) throw new Error(`Image ${index + 1} must have a non-empty id.`);
  if (!Number.isSafeInteger(image.width) || image.width < 1 || !Number.isSafeInteger(image.height) || image.height < 1) {
    throw new Error(`Image ${index + 1} dimensions must be positive safe integers.`);
  }
  const pixels = image.width * image.height;
  if (!Number.isSafeInteger(pixels) || pixels > IMAGE_DUPLICATE_LIMITS.maxPixelsPerImage) {
    throw new Error(`Image ${index + 1} exceeds the 100-megapixel safety limit.`);
  }
  if (!image.data || typeof image.data.length !== 'number' || image.data.length !== pixels * 4) {
    throw new Error(`Image ${index + 1} data must contain exactly ${pixels * 4} RGBA values.`);
  }
  return pixels;
}

function channel(value: number): number {
  return Math.max(0, Math.min(255, Number(value) || 0));
}

function luminance(image: DuplicateImage, x: number, y: number): number {
  const offset = (y * image.width + x) * 4;
  const alpha = channel(image.data[offset + 3]) / 255;
  const red = channel(image.data[offset]) * alpha + 255 * (1 - alpha);
  const green = channel(image.data[offset + 1]) * alpha + 255 * (1 - alpha);
  const blue = channel(image.data[offset + 2]) * alpha + 255 * (1 - alpha);
  return 0.2126 * red + 0.7152 * green + 0.0722 * blue;
}

/**
 * Produce a 64-bit average hash as 16 lowercase hexadecimal characters.
 * The image is sampled into an 8×8 grid, composited over white, and each
 * sample is compared with the grid mean. This is intentionally resistant to
 * modest resizing, JPEG quality changes, and small colour adjustments.
 */
export function computeImageHash(image: DuplicateImage): ImageHash {
  validateImage(image, 0);
  const side = IMAGE_DUPLICATE_LIMITS.hashSide;
  const samples = new Array<number>(side * side);
  let total = 0;
  for (let row = 0; row < side; row += 1) {
    const y = Math.min(image.height - 1, Math.floor((row + 0.5) * image.height / side));
    for (let column = 0; column < side; column += 1) {
      const x = Math.min(image.width - 1, Math.floor((column + 0.5) * image.width / side));
      const value = luminance(image, x, y);
      samples[row * side + column] = value;
      total += value;
    }
  }
  const mean = total / samples.length;
  let hash = '';
  for (let offset = 0; offset < samples.length; offset += 4) {
    let nibble = 0;
    for (let bit = 0; bit < 4; bit += 1) if (samples[offset + bit] >= mean) nibble |= 1 << (3 - bit);
    hash += nibble.toString(16);
  }
  return hash;
}

function validateHash(hash: string, name: string): void {
  if (!/^[0-9a-f]{16}$/.test(hash)) throw new Error(`${name} must be a 16-character hexadecimal image hash.`);
}

/** Count differing bits between two 64-bit hexadecimal average hashes. */
export function imageHashDistance(first: ImageHash, second: ImageHash): number {
  validateHash(first, 'first hash');
  validateHash(second, 'second hash');
  let distance = 0;
  for (let index = 0; index < first.length; index += 1) {
    let bits = Number.parseInt(first[index], 16) ^ Number.parseInt(second[index], 16);
    while (bits) { distance += bits & 1; bits >>>= 1; }
  }
  return distance;
}

/**
 * Group images whose hash distance is within the requested threshold.
 * Matching is transitive, so A≈B and B≈C produce one cleanup group even when
 * A and C are just beyond the threshold. Singletons are omitted.
 */
export function findDuplicateImageGroups(images: readonly DuplicateImage[], maxDistance = 6): DuplicateGroup[] {
  if (!Array.isArray(images) || images.length < 2 || images.length > IMAGE_DUPLICATE_LIMITS.maxImages) {
    throw new Error(`Choose between 2 and ${IMAGE_DUPLICATE_LIMITS.maxImages} images.`);
  }
  if (!Number.isSafeInteger(maxDistance) || maxDistance < 0 || maxDistance > IMAGE_DUPLICATE_LIMITS.maxDistance) {
    throw new Error(`Maximum hash distance must be an integer from 0 to ${IMAGE_DUPLICATE_LIMITS.maxDistance}.`);
  }
  const seenIds = new Set<string>();
  const records = images.map((image, index) => {
    validateImage(image, index);
    if (seenIds.has(image.id)) throw new Error(`Image ids must be unique: “${image.id}”.`);
    seenIds.add(image.id);
    return { id: image.id, hash: computeImageHash(image) };
  });
  return findDuplicateImageGroupsFromHashes(records, maxDistance);
}

/** Group already-computed compact hashes without keeping source pixel buffers alive. */
export function findDuplicateImageGroupsFromHashes(records: readonly ImageHashRecord[], maxDistance = 6): DuplicateGroup[] {
  if (!Array.isArray(records) || records.length < 2 || records.length > IMAGE_DUPLICATE_LIMITS.maxImages) {
    throw new Error(`Choose between 2 and ${IMAGE_DUPLICATE_LIMITS.maxImages} images.`);
  }
  if (!Number.isSafeInteger(maxDistance) || maxDistance < 0 || maxDistance > IMAGE_DUPLICATE_LIMITS.maxDistance) {
    throw new Error(`Maximum hash distance must be an integer from 0 to ${IMAGE_DUPLICATE_LIMITS.maxDistance}.`);
  }
  const seenIds = new Set<string>();
  for (const record of records) {
    if (!record || typeof record.id !== 'string' || !record.id.trim()) throw new Error('Every image must have a non-empty id.');
    if (seenIds.has(record.id)) throw new Error(`Image ids must be unique: “${record.id}”.`);
    seenIds.add(record.id);
    validateHash(record.hash, 'image hash');
  }
  const hashes = records.map((record) => record.hash);
  const parent = records.map((_, index) => index);
  const find = (index: number): number => {
    while (parent[index] !== index) { parent[index] = parent[parent[index]]; index = parent[index]; }
    return index;
  };
  const join = (first: number, second: number) => {
    const firstRoot = find(first); const secondRoot = find(second);
    if (firstRoot !== secondRoot) parent[secondRoot] = firstRoot;
  };
  for (let first = 0; first < hashes.length; first += 1) {
    for (let second = first + 1; second < hashes.length; second += 1) {
      if (imageHashDistance(hashes[first], hashes[second]) <= maxDistance) join(first, second);
    }
  }
  const groups = new Map<number, number[]>();
  records.forEach((_, index) => {
    const root = find(index);
    const members = groups.get(root) ?? [];
    members.push(index); groups.set(root, members);
  });
  return [...groups.values()]
    .filter((members) => members.length > 1)
    .sort((first, second) => first[0] - second[0])
    .map((members) => ({
      ids: members.map((index) => records[index].id),
      hash: hashes[members[0]],
      pairDistances: members.slice(1).map((index) => imageHashDistance(hashes[members[0]], hashes[index])),
    }));
}
