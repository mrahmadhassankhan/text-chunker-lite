// Split text for RAG / embeddings: paragraph, then sentence, then word boundaries, with overlap. Sizes in characters (or pass `length`).
const sentences = (t) => t.match(/[^.!?\n]+(?:[.!?]+["')\]]*|\n|$)\s*/g)?.map((s) => s) ?? [t];
export function chunk(text, { size = 1000, overlap = 100, length = (s) => s.length, separator = 'auto' } = {}) {
  if (overlap >= size) throw new Error('text-chunker-lite: overlap must be smaller than size');
  text = String(text).replace(/\r\n/g, '\n').trim(); if (!text) return [];
  let units = [];
  const split = (t, level) => {
    if (length(t) <= size) return [t];
    const parts = level === 0 ? t.split(/(?<=\n[ \t]*\n\s*)/) : level === 1 ? sentences(t) : level === 2 ? t.split(/(?<=\s)/) : [...t];
    if (parts.length <= 1 && level < 3) return split(t, level + 1);
    return parts.flatMap((p) => (length(p) > size ? split(p, level + 1) : [p]));
  };
  units = separator === 'auto' ? split(text, 0) : text.split(separator).map((p, i, a) => (i < a.length - 1 ? p + separator : p)).flatMap((p) => (length(p) > size ? split(p, 1) : [p]));
  const out = []; let cur = '';
  for (const u of units) {
    const glue = '';
    if (cur && length(cur + glue + u) > size) {
      out.push(cur.trim());
      let tail = ''; if (overlap > 0) { const words = cur.split(/(?<=\s)/); while (words.length && length(words.join('') + '') > overlap) words.shift(); tail = words.join(''); }
      cur = tail + u;
      if (length(cur) > size) cur = u;
    } else cur += glue + u;
  }
  if (cur.trim()) out.push(cur.trim());
  return out;
}
export function chunkWithMeta(text, opts) { let pos = 0; return chunk(text, opts).map((t, i) => { const at = text.indexOf(t.slice(0, 30), Math.max(0, pos - (opts?.overlap ?? 100) * 2)); const start = at < 0 ? pos : at; pos = start + t.length; return { text: t, index: i, start, end: start + t.length }; }); }
export default chunk;
