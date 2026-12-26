export const subtitleFormatLimits = Object.freeze({
  maxInputCharacters: 1_000_000,
  maxOutputCharacters: 1_000_000,
  maxCues: 10_000,
});

type Cue = { start: string; end: string; text: string };
type ParsedTime = { normalized: string; milliseconds: number };

function fail(message: string): never {
  throw new Error(message);
}

function normalizeInput(input: string, format: string): string {
  if (typeof input !== 'string') return fail(`${format} input must be text / يجب أن يكون إدخال ${format} نصًا`);
  if (input.length > subtitleFormatLimits.maxInputCharacters) return fail(`${format} input exceeds 1,000,000 characters / يتجاوز إدخال ${format} مليون محرف`);
  return input.replace(/^\uFEFF/, '').replace(/\r\n?/g, '\n');
}

function splitBlocks(input: string): string[][] {
  const blocks: string[][] = [];
  let block: string[] = [];
  for (const line of input.split('\n')) {
    if (/^[\t ]*$/.test(line)) {
      if (block.length) blocks.push(block);
      block = [];
    } else {
      block.push(line);
    }
  }
  if (block.length) blocks.push(block);
  return blocks;
}

function parseTime(value: string, separator: ',' | '.', format: string): ParsedTime {
  const escaped = separator === ',' ? ',' : '\\.';
  const match = value.match(new RegExp(`^(?:(\\d{2,}):)?([0-5]\\d):([0-5]\\d)${escaped}(\\d{3})$`));
  if (!match) return fail(`Invalid ${format} timestamp ${JSON.stringify(value)} / توقيت ${format} غير صالح ${JSON.stringify(value)}`);
  const hours = Number(match[1] ?? '0');
  const minutes = Number(match[2]);
  const seconds = Number(match[3]);
  const milliseconds = Number(match[4]);
  const total = ((hours * 60 + minutes) * 60 + seconds) * 1000 + milliseconds;
  if (!Number.isSafeInteger(hours) || !Number.isSafeInteger(total)) return fail(`${format} timestamp exceeds the supported range / يتجاوز توقيت ${format} النطاق المدعوم`);
  return {
    normalized: `${String(hours).padStart(2, '0')}:${match[2]}:${match[3]}.${match[4]}`,
    milliseconds: total,
  };
}

function parseTiming(line: string, format: 'SRT' | 'WebVTT') {
  const timing = format === 'SRT'
    ? line.trim().match(/^(\S+)\s+-->\s+(\S+)$/)
    : line.trim().match(/^(\S+)\s+-->\s+(\S+)(?:[\t ]+(.+))?$/);
  if (!timing) return fail(`Invalid ${format} cue timing line / سطر توقيت مقطع ${format} غير صالح`);
  const separator = format === 'SRT' ? ',' : '.';
  const start = parseTime(timing[1], separator, format);
  const end = parseTime(timing[2], separator, format);
  if (end.milliseconds <= start.milliseconds) return fail(`${format} cue end must be later than its start / يجب أن يكون توقيت نهاية المقطع لاحقًا لبدايته`);
  return { start: start.normalized, end: end.normalized, settings: timing[3]?.trim() ?? '' };
}

function validateCueCount(count: number): void {
  if (!count) fail('At least one subtitle cue is required / يجب إدخال مقطع ترجمة واحد على الأقل');
  if (count > subtitleFormatLimits.maxCues) fail('Subtitle files may contain at most 10,000 cues / الحد الأقصى لملف الترجمة 10000 مقطع');
}

function checkOutput(output: string): string {
  if (output.length > subtitleFormatLimits.maxOutputCharacters) fail('Subtitle output exceeds 1,000,000 characters / يتجاوز ناتج الترجمة مليون محرف');
  return output;
}

export function convertSrtToVtt(input: string): { text: string; cues: number } {
  const source = normalizeInput(input, 'SRT');
  const blocks = splitBlocks(source);
  validateCueCount(blocks.length);
  const seenNumbers = new Set<string>();
  const cues: Cue[] = blocks.map((block) => {
    if (block.length < 3 || !/^[1-9]\d*$/.test(block[0].trim())) fail('Each SRT cue needs a unique positive number, timing line, and subtitle text / يحتاج كل مقطع SRT إلى رقم موجب فريد وسطر توقيت ونص ترجمة');
    const number = block[0].trim();
    if (seenNumbers.has(number)) fail(`Duplicate SRT cue number ${number} / رقم مقطع SRT مكرر ${number}`);
    seenNumbers.add(number);
    const timing = parseTiming(block[1], 'SRT');
    const text = block.slice(2).join('\n');
    if (!text.trim()) fail(`SRT cue ${number} has no subtitle text / لا يحتوي مقطع SRT ${number} على نص ترجمة`);
    return { start: timing.start, end: timing.end, text };
  });
  const body = cues.map((cue) => `${cue.start} --> ${cue.end}\n${cue.text}`).join('\n\n');
  return { text: checkOutput(`WEBVTT\n\n${body}\n`), cues: cues.length };
}

export function convertVttToSrt(input: string): { text: string; cues: number; discardedSettings: number; discardedHeaderLines: number } {
  const source = normalizeInput(input, 'WebVTT');
  const blocks = splitBlocks(source);
  if (!blocks.length || !/^WEBVTT(?:[\t ].*)?$/.test(blocks[0][0])) fail('WebVTT must begin with its WEBVTT header / يجب أن يبدأ WebVTT بعنوان WEBVTT');
  if (blocks[0].slice(1).some((line) => line.includes('-->'))) fail('WebVTT header metadata must end before the first cue / يجب أن تنتهي بيانات عنوان WebVTT قبل أول مقطع');
  const header = blocks.shift()!;
  if (blocks.some((block) => /^(?:NOTE(?:[\t ]|$)|STYLE$|REGION$)/.test(block[0]))) fail('WebVTT NOTE, STYLE, and REGION blocks are not supported by SRT conversion / لا يدعم التحويل إلى SRT كتل NOTE وSTYLE وREGION في WebVTT');
  validateCueCount(blocks.length);
  let discardedSettings = 0;
  const cues: Cue[] = blocks.map((block) => {
    const timingIndex = block[0].includes('-->') ? 0 : 1;
    if (block.length <= timingIndex + 1) fail('Each WebVTT cue needs a timing line and subtitle text / يحتاج كل مقطع WebVTT إلى سطر توقيت ونص ترجمة');
    const timing = parseTiming(block[timingIndex], 'WebVTT');
    if (timing.settings) discardedSettings += 1;
    const text = block.slice(timingIndex + 1).join('\n');
    if (!text.trim()) fail('WebVTT cues must contain subtitle text / يجب أن تحتوي مقاطع WebVTT على نص ترجمة');
    return { start: timing.start, end: timing.end, text };
  });
  const body = cues.map((cue, index) => `${index + 1}\n${cue.start.replace('.', ',')} --> ${cue.end.replace('.', ',')}\n${cue.text}`).join('\n\n');
  return { text: checkOutput(`${body}\n`), cues: cues.length, discardedSettings, discardedHeaderLines: Math.max(0, header.length - 1) };
}
