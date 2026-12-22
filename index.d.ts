export interface ChunkOptions { size?: number; overlap?: number; length?: (s: string) => number; separator?: 'auto' | string }
export function chunk(text: string, opts?: ChunkOptions): string[];
export function chunkWithMeta(text: string, opts?: ChunkOptions): { text: string; index: number; start: number; end: number }[];
export default chunk;
