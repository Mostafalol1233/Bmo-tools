import assert from 'node:assert/strict';
import { File } from 'node:buffer';
import test from 'node:test';
import { runSubtitleTool, SUBTITLE_LIMITS, transformSubtitles } from '../client/src/lib/subtitles';

const srt = (timing: string, text = 'Hello') => `1\n${timing}\n${text}`;

test('SRT shift preserves comma milliseconds and cue text', () => {
  const result = transformSubtitles(srt('00:00:01,000 --> 00:00:02,500', 'Hello there'), 'srt', { shiftMs: 500 });
  assert.match(result.text, /00:00:01,500 --> 00:00:03,000/);
  assert.match(result.text, /Hello there/);
  assert.equal(result.cueCount, 1);
});

test('WebVTT header, cue identifier, settings, and period milliseconds survive FPS resync', () => {
  const source = 'WEBVTT\n\nNOTE keep this note\n\nintro\n00:00:10.000 --> 00:00:11.000 align:start\nHello';
  const result = transformSubtitles(source, 'vtt', { fpsRatio: '24-to-30' });
  assert.match(result.text, /^WEBVTT\n\nNOTE keep this note/);
  assert.match(result.text, /intro\n00:00:08\.000 --> 00:00:08\.800 align:start\nHello/);
  assert.equal(result.fpsRatio, 0.8);
});

test('negative shifts are rejected if any cue would start before zero', () => {
  assert.throws(() => transformSubtitles(srt('00:00:00,250 --> 00:00:01,000'), 'srt', { shiftMs: -300 }), /before zero/);
});

test('overlap repair moves a cue and preserves its duration', () => {
  const source = `1\n00:00:00,000 --> 00:00:02,000\nFirst\n\n2\n00:00:01,000 --> 00:00:03,000\nSecond`;
  const kept = transformSubtitles(source, 'srt');
  assert.equal(kept.remainingOverlaps, 1);
  const fixed = transformSubtitles(source, 'srt', { repairOverlaps: true });
  assert.equal(fixed.repairedOverlaps, 1);
  assert.equal(fixed.remainingOverlaps, 0);
  assert.match(fixed.text, /00:00:02,000 --> 00:00:04,000\nSecond/);
});

test('SDH cleanup removes bracketed lines and captions left empty', () => {
  const source = `WEBVTT\n\n1\n00:00:00.000 --> 00:00:01.000\n[Door slams]\n\n2\n00:00:01.000 --> 00:00:02.000\nHello\n[Music]`;
  const result = transformSubtitles(source, 'vtt', { stripSdh: true });
  assert.equal(result.strippedSdhLines, 2);
  assert.equal(result.removedSdhCues, 1);
  assert.doesNotMatch(result.text, /Door slams|\[Music\]/);
  assert.match(result.text, /Hello/);
});

test('CPS notices count non-whitespace visible characters and ignore zero threshold', () => {
  const source = srt('00:00:00,000 --> 00:00:01,000', '<i>HELLO WORLD</i>');
  assert.deepEqual(transformSubtitles(source, 'srt', { cpsThreshold: 5 }).cpsWarnings, ['Cue 1: 10.0 CPS']);
  assert.deepEqual(transformSubtitles(source, 'srt', { cpsThreshold: 0 }).cpsWarnings, []);
});

test('invalid timestamps, unsupported ratios, bad options, and missing cues are rejected', () => {
  assert.throws(() => transformSubtitles(srt('00:00:61,000 --> 00:01:02,000'), 'srt'), /Invalid subtitle timestamp/);
  assert.throws(() => transformSubtitles(srt('00:00:01,000 --> 00:00:02,000'), 'srt', { fpsRatio: 'unsupported' }), /frame-rate conversion/);
  assert.throws(() => transformSubtitles(srt('00:00:01,000 --> 00:00:02,000'), 'srt', { shiftMs: SUBTITLE_LIMITS.maxShiftMs + 1 }), /Time shift/);
  assert.throws(() => transformSubtitles('just text, no cue', 'srt'), /No valid/);
});

test('cue and byte limits reject over-sized input', async () => {
  const oneCue = '1\n00:00:00,000 --> 00:00:01,000\nText';
  const tooMany = Array.from({ length: SUBTITLE_LIMITS.maxCues + 1 }, (_, i) => `${i + 1}\n00:00:00,000 --> 00:00:01,000\nText`).join('\n\n');
  assert.throws(() => transformSubtitles(tooMany, 'srt'), /limited to 10,000 cues/);
  const tooLarge = { name: 'large.srt', size: SUBTITLE_LIMITS.maxInputBytes + 1, text: async () => oneCue } as File;
  await assert.rejects(runSubtitleTool(tooLarge, {}), /no larger than 10 MiB/);
});

test('tool writes an edited file in the original SRT/VTT format', async () => {
  const file = new File([srt('00:00:01,000 --> 00:00:02,000')], 'clip.srt', { type: 'application/x-subrip' });
  const result = await runSubtitleTool(file, { shiftMs: '100' });
  assert.equal(result.files[0].name, 'clip-edited.srt');
  assert.match(await result.files[0].blob.text(), /00:00:01,100 --> 00:00:02,100/);
  assert.match(result.detail, /edited locally/);
});
