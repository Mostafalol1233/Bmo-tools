type Node = { kind: 'scalar'; raw: string } | { kind: 'array'; items: Node[] } | { kind: 'object'; entries: { key: string; rawKey: string; value: Node }[] };

/** Sort object keys without converting numeric tokens to JavaScript numbers. */
export function sortJsonKeys(source: string): string {
  if (source.length > 250_000) throw new Error('JSON may not exceed 250,000 characters / يجب ألا يتجاوز JSON ‏250000 محرف');
  try { JSON.parse(source); } catch { throw new Error('Invalid JSON / JSON غير صالح'); }
  let pos = 0, nodes = 0;
  const skip = () => { while (pos < source.length && /[\t\n\r ]/.test(source[pos])) pos++; };
  const readString = () => {
    const start = pos++;
    while (pos < source.length) {
      if (source[pos] === '\\') { pos += 2; continue; }
      if (source[pos++] === '"') break;
    }
    return source.slice(start, pos);
  };
  const parse = (depth: number): Node => {
    if (depth > 256) throw new Error('JSON nesting may not exceed 256 levels / يجب ألا يتجاوز عمق JSON ‏256 مستوى');
    if (++nodes > 50_000) throw new Error('JSON may not exceed 50,000 values / يجب ألا يتجاوز JSON ‏50000 قيمة');
    skip();
    if (source[pos] === '"') return { kind: 'scalar', raw: readString() };
    if (source[pos] === '[') {
      pos++; skip();
      const items: Node[] = [];
      if (source[pos] !== ']') {
        while (true) {
          items.push(parse(depth + 1)); skip();
          if (source[pos] !== ',') break;
          pos++;
        }
      }
      pos++; return { kind: 'array', items };
    }
    if (source[pos] === '{') {
      pos++; skip();
      const entries: { key: string; rawKey: string; value: Node }[] = [], seen = new Set<string>();
      if (source[pos] !== '}') {
        while (true) {
          skip(); const rawKey = readString(), key: string = JSON.parse(rawKey);
          if (seen.has(key)) throw new Error('Duplicate object keys are not supported / مفاتيح الكائن المكررة غير مدعومة');
          seen.add(key); skip(); pos++;
          entries.push({ key, rawKey, value: parse(depth + 1) }); skip();
          if (source[pos] !== ',') break;
          pos++;
        }
      }
      pos++; entries.sort((a, b) => a.key < b.key ? -1 : a.key > b.key ? 1 : 0);
      return { kind: 'object', entries };
    }
    const start = pos;
    while (pos < source.length && !/[\t\n\r ,\]}]/.test(source[pos])) pos++;
    return { kind: 'scalar', raw: source.slice(start, pos) };
  };
  const root = parse(0), parts: string[] = [];
  let outputLength = 0;
  const emit = (part: string) => {
    outputLength += part.length;
    if (outputLength > 5_000_000) throw new Error('Formatted output exceeds 5,000,000 characters / يتجاوز الناتج المنسق 5000000 محرف');
    parts.push(part);
  };
  const render = (node: Node, depth: number): void => {
    if (node.kind === 'scalar') { emit(node.raw); return; }
    const items = node.kind === 'array' ? node.items : node.entries;
    const open = node.kind === 'array' ? '[' : '{', close = node.kind === 'array' ? ']' : '}';
    emit(open);
    if (items.length) {
      for (let i = 0; i < items.length; i++) {
        emit(`${i ? ',' : ''}\n${'  '.repeat(depth + 1)}`);
        if (node.kind === 'array') render(node.items[i], depth + 1);
        else { const entry = node.entries[i]; emit(`${entry.rawKey}: `); render(entry.value, depth + 1); }
      }
      emit(`\n${'  '.repeat(depth)}`);
    }
    emit(close);
  };
  render(root, 0);
  return parts.join('');
}
