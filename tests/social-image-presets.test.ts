import assert from 'node:assert/strict';
import test from 'node:test';
import { SOCIAL_IMAGE_LIMITS, SOCIAL_IMAGE_PRESETS, validateSocialImageInput } from '../client/src/lib/social-image-presets';

test('provides distinct square, portrait, landscape, banner and preview templates', () => {
  const ids = SOCIAL_IMAGE_PRESETS.map((preset) => preset.id);
  assert.equal(new Set(ids).size, ids.length);
  assert.ok(ids.includes('square-post'));
  assert.ok(ids.includes('vertical-story'));
  assert.ok(ids.includes('wide-post'));
  assert.ok(ids.includes('link-preview'));
  assert.ok(SOCIAL_IMAGE_PRESETS.every((preset) => preset.width > 0 && preset.height > 0 && preset.width * preset.height <= 4_000_000));
});

test('accepts ordinary source images and rejects unsafe decoded dimensions or file sizes', () => {
  assert.doesNotThrow(() => validateSocialImageInput(1920, 1080, 2 * 1024 * 1024));
  assert.throws(() => validateSocialImageInput(20_001, 100, 100), /20,000 px/);
  assert.throws(() => validateSocialImageInput(7_000, 6_000, 100), /40 megapixels/);
  assert.throws(() => validateSocialImageInput(100, 100, SOCIAL_IMAGE_LIMITS.maxInputBytes + 1), /64 MiB/);
});
