import assert from 'node:assert/strict';
import test from 'node:test';
import {
  buildPhotoEditorFilter,
  getPhotoEditorOutputSize,
  PHOTO_EDITOR_LIMITS,
  type PhotoEditorSettings,
} from '../client/src/lib/photo-editor';

const defaults: PhotoEditorSettings = {
  brightness: 0,
  contrast: 100,
  saturation: 100,
  effect: 'none',
  rotation: 0,
  scalePercent: 100,
  flipHorizontal: false,
};

test('photo editor output size accounts for rotation, scale, and pixel limits', () => {
  assert.deepEqual(getPhotoEditorOutputSize(1200, 800, 0, 100), { width: 1200, height: 800 });
  assert.deepEqual(getPhotoEditorOutputSize(1200, 800, 90, 100), { width: 800, height: 1200 });
  assert.deepEqual(getPhotoEditorOutputSize(1200, 800, 270, 50), { width: 400, height: 600 });
  assert.deepEqual(getPhotoEditorOutputSize(1, 1, 180, 25), { width: 1, height: 1 });
  assert.throws(() => getPhotoEditorOutputSize(0, 5, 0, 100), /positive whole pixels/);
  assert.throws(() => getPhotoEditorOutputSize(10_001, 1, 0, 100), /input limit/);
  assert.throws(() => getPhotoEditorOutputSize(7000, 6000, 0, 100), /input limit/);
  assert.throws(() => getPhotoEditorOutputSize(6000, 6000, 0, 200), /output limit/);
  assert.throws(() => getPhotoEditorOutputSize(10, 10, 45 as never, 100), /Rotation must/);
  assert.throws(() => getPhotoEditorOutputSize(10, 10, 0, 201), /Scale must/);
  assert.equal(PHOTO_EDITOR_LIMITS.maxInputBytes, 32 * 1024 * 1024);
});

test('photo editor filter has a neutral default and supported preset effects', () => {
  assert.equal(buildPhotoEditorFilter(defaults), 'brightness(100%) contrast(100%) saturate(100%)');
  assert.equal(buildPhotoEditorFilter({ ...defaults, brightness: 25, contrast: 130, saturation: 60 }), 'brightness(125%) contrast(130%) saturate(60%)');
  assert.equal(buildPhotoEditorFilter({ ...defaults, effect: 'grayscale' }), 'brightness(100%) contrast(100%) saturate(100%) grayscale(100%)');
  assert.equal(buildPhotoEditorFilter({ ...defaults, effect: 'sepia' }), 'brightness(100%) contrast(100%) saturate(100%) sepia(100%)');
  assert.equal(buildPhotoEditorFilter({ ...defaults, effect: 'invert' }), 'brightness(100%) contrast(100%) saturate(100%) invert(100%)');
  assert.throws(() => buildPhotoEditorFilter({ ...defaults, brightness: 101 }), /Brightness/);
  assert.throws(() => buildPhotoEditorFilter({ ...defaults, contrast: -1 }), /Contrast/);
  assert.throws(() => buildPhotoEditorFilter({ ...defaults, saturation: 201 }), /Saturation/);
  assert.throws(() => buildPhotoEditorFilter({ ...defaults, effect: 'posterize' as never }), /supported image effect/);
});
