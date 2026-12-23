const MAX_PROMPT_CHARS = 250_000;
const SUPPORTED_ENCODINGS = new Set(['cl100k_base', 'o200k_base']);

export async function countPromptTokens(text: string, encoding: string): Promise<number> {
  if (typeof text !== 'string' || !text.trim()) {
    throw new Error('text is required / حقل النص مطلوب');
  }
  if (text.length > MAX_PROMPT_CHARS) {
    throw new Error('Text is too large (maximum 250,000 characters) / النص كبير جدًا (الحد الأقصى 250000 حرف)');
  }
  if (!SUPPORTED_ENCODINGS.has(encoding)) {
    throw new Error('Choose cl100k_base or o200k_base / اختر cl100k_base أو o200k_base');
  }

  const mod: any = await import(encoding === 'cl100k_base'
    ? 'gpt-tokenizer/encoding/cl100k_base'
    : 'gpt-tokenizer/encoding/o200k_base');
  const encode = mod.encode ?? mod.default?.encode;
  return encode(text, { allowedSpecial: 'all' }).length;
}
