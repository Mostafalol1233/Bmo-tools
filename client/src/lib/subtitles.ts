import { fileStem, makeOutput, type OutputFile } from './second-tools/common';

export const SUBTITLE_LIMITS = {
  maxInputBytes: 10 * 1024 * 1024,
  maxCues: 10_000,
  maxShiftMs: 600_000,
  maxCpsThreshold: 100,
} as const;

type SubtitleFormat = 'srt' | 'vtt';
type SubtitleOptions = {
  shiftMs?: number;
  fpsRatio?: string;
  repairOverlaps?: boolean;
  stripSdh?: boolean;
  cpsThreshold?: number;
};
type Cue = {
  blockIndex: number;
  lineIndex: number;
  originalLine: string;
  startMs: number;
  endMs: number;
  startText: string;
  endText: string;
  arrow: string;
  suffix: string;
  textLines: string[];
};
export type SubtitleTransform = {
  text: string;
  format: SubtitleFormat;
  cueCount: number;
  repairedOverlaps: number;
  remainingOverlaps: number;
  strippedSdhLines: number;
  removedSdhCues: number;
  cpsWarnings: string[];
  shiftMs: number;
  fpsRatio: number;
};

const TIMING_LINE = /^(\s*)((?:\d{1,3}:)?\d{2}:\d{2}[,.]\d{3})(\s*-->\s*)((?:\d{1,3}:)?\d{2}:\d{2}[,.]\d{3})(.*)$/;
const FPS_RATIOS: Record<string, number> = {
  none: 1,
  '23.976-to-25': (24_000 / 1_001) / 25,
  '25-to-23.976': 25 / (24_000 / 1_001),
  '24-to-25': 24 / 25,
  '25-to-24': 25 / 24,
  '30-to-25': 30 / 25,
  '25-to-30': 25 / 30,
  '24-to-30': 24 / 30,
  '30-to-24': 30 / 24,
};

function parseTimestamp(value: string): number {
  const parts = value.split(/[:,.]/).map(Number);
  if (parts.length !== 3 && parts.length !== 4) throw new Error(`Invalid subtitle timestamp: ${value}`);
  const hasHours = parts.length === 4;
  const hours = hasHours ? parts[0] : 0;
  const minutes = hasHours ? parts[1] : parts[0];
  const seconds = hasHours ? parts[2] : parts[1];
  const milliseconds = parts[parts.length - 1];
  if (![hours, minutes, seconds, milliseconds].every(Number.isInteger) || hours < 0 || minutes < 0 || minutes > 59 || seconds < 0 || seconds > 59 || milliseconds < 0 || milliseconds > 999) {
    throw new Error(`Invalid subtitle timestamp: ${value}`);
  }
  return ((hours * 60 + minutes) * 60 + seconds) * 1000 + milliseconds;
}

function formatTimestamp(milliseconds: number, original: string): string {
  if (!Number.isSafeInteger(milliseconds) || milliseconds < 0) throw new Error('Subtitle timestamps must be non-negative whole milliseconds.');
  const separator = original.includes(',') ? ',' : '.';
  const hadHours = original.split(':').length === 3;
  const hours = Math.floor(milliseconds / 3_600_000);
  const minutes = Math.floor(milliseconds / 60_000) % 60;
  const seconds = Math.floor(milliseconds / 1000) % 60;
  const ms = milliseconds % 1000;
  const pad = (value: number, width = 2) => String(value).padStart(width, '0');
  if (hadHours || hours > 0) return `${pad(hours)}:${pad(minutes)}:${pad(seconds)}${separator}${pad(ms, 3)}`;
  return `${pad(Math.floor(milliseconds / 60_000))}:${pad(seconds)}${separator}${pad(ms, 3)}`;
}

function stripInlineTags(text: string) {
  return text.replace(/<[^>]*>/g, '').replace(/&nbsp;/gi, ' ');
}

function isStandaloneSdhLine(line: string) {
  const trimmed = stripInlineTags(line).trim();
  return /^[\[(][^\])]+[\])]$/.test(trimmed);
}

export function transformSubtitles(source: string, format: SubtitleFormat, options: SubtitleOptions = {}): SubtitleTransform {
  if (typeof source !== 'string' || !source.trim()) throw new Error('The subtitle file is empty.');
  const shiftMs = options.shiftMs ?? 0;
  const fpsRatio = FPS_RATIOS[options.fpsRatio ?? 'none'];
  const cpsThreshold = options.cpsThreshold ?? 0;
  if (!Number.isFinite(shiftMs) || Math.abs(shiftMs) > SUBTITLE_LIMITS.maxShiftMs) throw new Error(`Time shift must be between -${SUBTITLE_LIMITS.maxShiftMs.toLocaleString()} and ${SUBTITLE_LIMITS.maxShiftMs.toLocaleString()} milliseconds.`);
  if (!Number.isFinite(fpsRatio)) throw new Error('Choose a supported frame-rate conversion.');
  if (!Number.isFinite(cpsThreshold) || cpsThreshold < 0 || cpsThreshold > SUBTITLE_LIMITS.maxCpsThreshold) throw new Error(`CPS threshold must be between 0 and ${SUBTITLE_LIMITS.maxCpsThreshold}.`);

  const blocks = source.split(/(\r?\n[ \t]*\r?\n)/);
  const cues: Cue[] = [];
  const lineEnding = source.includes('\r\n') ? '\r\n' : '\n';
  for (let blockIndex = 0; blockIndex < blocks.length; blockIndex += 2) {
    const lines = blocks[blockIndex].split(/\r?\n/);
    const timeLines = lines.map((line, lineIndex) => ({ line, lineIndex, match: line.match(TIMING_LINE) })).filter((entry) => entry.match !== null);
    if (timeLines.length > 1) throw new Error(`Subtitle block ${Math.floor(blockIndex / 2) + 1} contains more than one timing line.`);
    if (!timeLines.length) continue;
    if (cues.length >= SUBTITLE_LIMITS.maxCues) throw new Error(`Subtitle files are limited to ${SUBTITLE_LIMITS.maxCues.toLocaleString()} cues.`);
    const entry = timeLines[0];
    const match = entry.match!;
    const startMs = parseTimestamp(match[2]);
    const endMs = parseTimestamp(match[4]);
    if (endMs <= startMs) throw new Error(`Subtitle cue ${cues.length + 1} must end after it starts.`);
    const textLines = lines.slice(entry.lineIndex + 1);
    cues.push({
      blockIndex, lineIndex: entry.lineIndex, originalLine: entry.line, startMs, endMs,
      startText: match[2], endText: match[4], arrow: match[3], suffix: match[5], textLines,
    });
  }
  if (!cues.length) throw new Error('No valid SRT or WebVTT timing cues were found.');

  let repairedOverlaps = 0;
  let remainingOverlaps = 0;
  let previousEnd = -1;
  const changed = cues.map((cue, index) => {
    let start = Math.round(cue.startMs * fpsRatio) + shiftMs;
    let end = Math.round(cue.endMs * fpsRatio) + shiftMs;
    if (start < 0 || end < 0) throw new Error(`The selected shift moves subtitle cue ${index + 1} before zero; reduce the negative shift.`);
    if (end <= start) throw new Error(`The selected frame-rate conversion makes subtitle cue ${index + 1} invalid.`);
    if (start < previousEnd) {
      if (options.repairOverlaps) {
        const duration = end - start;
        start = previousEnd;
        end = start + duration;
        repairedOverlaps += 1;
      } else {
        remainingOverlaps += 1;
      }
    }
    previousEnd = Math.max(previousEnd, end);
    return { start, end };
  });

  const cpsWarnings: string[] = [];
  let strippedSdhLines = 0;
  let removedSdhCues = 0;
  for (let cueIndex = 0; cueIndex < cues.length; cueIndex += 1) {
    const cue = cues[cueIndex];
    const blockLines = blocks[cue.blockIndex].split(/\r?\n/);
    const newLine = `${cue.originalLine.match(TIMING_LINE)?.[1] ?? ''}${formatTimestamp(changed[cueIndex].start, cue.startText)}${cue.arrow}${formatTimestamp(changed[cueIndex].end, cue.endText)}${cue.suffix}`;
    blockLines[cue.lineIndex] = newLine;
    let cueTextLines = blockLines.slice(cue.lineIndex + 1);
    if (options.stripSdh) {
      const before = cueTextLines.length;
      cueTextLines = cueTextLines.filter((line) => !isStandaloneSdhLine(line));
      strippedSdhLines += before - cueTextLines.length;
      const hasReadableText = cueTextLines.some((line) => stripInlineTags(line).trim().length > 0);
      if (!hasReadableText) {
        blocks[cue.blockIndex] = '';
        removedSdhCues += 1;
        continue;
      }
      blockLines.splice(cue.lineIndex + 1, blockLines.length - cue.lineIndex - 1, ...cueTextLines);
    }
    const visibleText = cueTextLines.map(stripInlineTags).join(' ').replace(/\s+/g, ' ').trim();
    const durationSeconds = (changed[cueIndex].end - changed[cueIndex].start) / 1000;
    const characters = Array.from(visibleText.replace(/\s/g, '')).length;
    if (cpsThreshold > 0 && durationSeconds > 0 && characters / durationSeconds > cpsThreshold) {
      cpsWarnings.push(`Cue ${cueIndex + 1}: ${(characters / durationSeconds).toFixed(1)} CPS`);
    }
    blocks[cue.blockIndex] = blockLines.join(lineEnding);
  }

  return {
    text: blocks.join(''), format, cueCount: cues.length, repairedOverlaps, remainingOverlaps,
    strippedSdhLines, removedSdhCues, cpsWarnings, shiftMs, fpsRatio,
  };
}

export async function runSubtitleTool(file: File, values: Record<string, string>, progress?: (value: number) => void): Promise<{ files: OutputFile[]; summary: string; detail: string }> {
  const extension = file.name.toLowerCase().split('.').pop();
  if (extension !== 'srt' && extension !== 'vtt') throw new Error('Choose an .srt or .vtt subtitle file.');
  if (file.size < 1 || file.size > SUBTITLE_LIMITS.maxInputBytes) throw new Error('Subtitle input must be non-empty and no larger than 10 MiB.');
  const format: SubtitleFormat = extension;
  const shiftMs = Number(values.shiftMs || 0);
  const cpsThreshold = Number(values.cpsThreshold || 0);
  progress?.(10);
  const result = transformSubtitles(await file.text(), format, {
    shiftMs,
    fpsRatio: values.fpsRatio || 'none',
    repairOverlaps: values.repairOverlaps === 'yes',
    stripSdh: values.stripSdh === 'yes',
    cpsThreshold,
  });
  progress?.(90);
  const mime = format === 'vtt' ? 'text/vtt;charset=utf-8' : 'application/x-subrip;charset=utf-8';
  const output = makeOutput(`${fileStem(file)}-edited.${format}`, new Blob([result.text], { type: mime }), mime);
  const detailParts = [
    `${result.cueCount} cue${result.cueCount === 1 ? '' : 's'} processed in original order.`,
    result.shiftMs ? `Time shift: ${result.shiftMs} ms.` : 'Time shift: none.',
    result.fpsRatio !== 1 ? `Frame-rate timing ratio applied: ${result.fpsRatio.toFixed(6)}.` : '',
    result.repairedOverlaps ? `Repaired ${result.repairedOverlaps} overlapping cue${result.repairedOverlaps === 1 ? '' : 's'}.` : '',
    result.remainingOverlaps ? `${result.remainingOverlaps} overlapping cue${result.remainingOverlaps === 1 ? '' : 's'} remain; enable overlap repair to adjust them.` : '',
    result.strippedSdhLines ? `Removed ${result.strippedSdhLines} standalone bracketed SDH line${result.strippedSdhLines === 1 ? '' : 's'}${result.removedSdhCues ? ` and ${result.removedSdhCues} cue${result.removedSdhCues === 1 ? '' : 's'} with no remaining text` : ''}.` : '',
    result.cpsWarnings.length ? `CPS warnings (whitespace excluded):\n${result.cpsWarnings.slice(0, 50).join('\n')}${result.cpsWarnings.length > 50 ? '\nAdditional warnings omitted.' : ''}` : '',
    'The subtitle file is edited locally; no video is re-encoded. / يُحرر ملف الترجمة محليًا دون إعادة ترميز الفيديو.',
  ].filter(Boolean);
  progress?.(100);
  return {
    files: [output],
    summary: `${result.cueCount} subtitle cue${result.cueCount === 1 ? '' : 's'} processed; saved as ${format.toUpperCase()}.`,
    detail: detailParts.join('\n'),
  };
}
