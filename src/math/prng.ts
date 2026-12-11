export type Rng = () => number;

export type SetMode = 'ALG' | 'STAT' | 'MIX' | '1QA' | '1QS';

const VALID_MODES = new Set<SetMode>(['ALG', 'STAT', 'MIX', '1QA', '1QS']);

/**
 * Deterministic Mulberry32 PRNG so any Set # reproduces the exact same worksheet.
 */
export function createRng(seed: number): Rng {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function randInt(rng: Rng, min: number, max: number): number {
  return Math.floor(rng() * (max - min + 1)) + min;
}

export function pick<T>(rng: Rng, items: readonly T[]): T {
  if (items.length === 0) {
    throw new Error('Cannot pick from an empty array');
  }
  return items[Math.floor(rng() * items.length)];
}

export function shuffle<T>(rng: Rng, items: readonly T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(rng() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function randomSeed(rng: Rng = Math.random): number {
  return Math.floor(rng() * 9000) + 1000;
}

export function encodeSetCode(mode: SetMode, seed: number): string {
  const normalizedSeed = Math.abs(Math.trunc(seed)) % 9000 + 1000;
  const exactSeed = seed >= 1000 && seed <= 9999 ? Math.trunc(seed) : normalizedSeed;
  return `H9-${mode}-${exactSeed}`;
}

export function decodeSetCode(
  raw: string,
): { mode: SetMode; seed: number; code: string } | null {
  const trimmed = raw.trim().toUpperCase();
  const match = /^(?:SET\s*#?\s*|#)?H9-(ALG|STAT|MIX|1QA|1QS)-(\d{4})$/.exec(trimmed);
  if (!match) {
    return null;
  }
  const mode = match[1] as SetMode;
  const seed = Number.parseInt(match[2], 10);
  if (!VALID_MODES.has(mode) || Number.isNaN(seed) || seed < 1000 || seed > 9999) {
    return null;
  }
  return { mode, seed, code: encodeSetCode(mode, seed) };
}
