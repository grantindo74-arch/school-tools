import { describe, expect, it } from 'vitest';
import { createRng, decodeSetCode, encodeSetCode } from './prng';
import {
  formatFractionLatex,
  formatRadicalLatex,
  formatSigFigs,
  formatSignedConst,
  formatSignedTerm,
  gcd,
  simplifyRadical,
} from './format';
import {
  applyLinearTransform,
  computeFiveNumberSummary,
  computeGroupedMean,
} from './stats';

describe('prng and Set # encoding', () => {
  it('produces deterministic sequence for identical seeds', () => {
    const a = createRng(4821);
    const b = createRng(4821);
    const seqA = Array.from({ length: 10 }, () => a());
    const seqB = Array.from({ length: 10 }, () => b());
    expect(seqA).toEqual(seqB);
  });

  it('encodes and decodes Set # codes case-insensitively', () => {
    const code = encodeSetCode('MIX', 4821);
    expect(code).toBe('H9-MIX-4821');
    expect(decodeSetCode('h9-mix-4821')).toEqual({
      mode: 'MIX',
      seed: 4821,
      code: 'H9-MIX-4821',
    });
    expect(decodeSetCode('  Set #H9-STAT-1920 ')).toEqual({
      mode: 'STAT',
      seed: 1920,
      code: 'H9-STAT-1920',
    });
    expect(decodeSetCode('H9-BAD-1234')).toBeNull();
    expect(decodeSetCode('H9-ALG-999')).toBeNull();
  });
});

describe('math formatters', () => {
  it('computes gcd and reduces fractions with negative sign outside', () => {
    expect(gcd(24, 36)).toBe(12);
    expect(formatFractionLatex(6, 9)).toBe('\\frac{2}{3}');
    expect(formatFractionLatex(-6, 9)).toBe('-\\frac{2}{3}');
    expect(formatFractionLatex(6, -9)).toBe('-\\frac{2}{3}');
    expect(formatFractionLatex(-8, -2)).toBe('4');
    expect(formatFractionLatex(0, 5)).toBe('0');
  });

  it('simplifies radicals cleanly', () => {
    expect(simplifyRadical(48)).toEqual({ outside: 4, inside: 3 });
    expect(simplifyRadical(14)).toEqual({ outside: 1, inside: 14 });
    expect(simplifyRadical(36)).toEqual({ outside: 6, inside: 1 });
    expect(formatRadicalLatex(4, 3)).toBe('4\\sqrt{3}');
    expect(formatRadicalLatex(1, 14)).toBe('\\sqrt{14}');
    expect(formatRadicalLatex(6, 1)).toBe('6');
  });

  it('formats signed algebra terms without awkward double signs', () => {
    expect(formatSignedTerm(1, 'x', true)).toBe('x');
    expect(formatSignedTerm(-1, 'x', true)).toBe('-x');
    expect(formatSignedTerm(-3, 'x', false)).toBe('- 3x');
    expect(formatSignedTerm(3, 'x', false)).toBe('+ 3x');
    expect(formatSignedConst(-5, false)).toBe('- 5');
    expect(formatSignedConst(5, false)).toBe('+ 5');
  });

  it('rounds and formats to 3 significant figures accurately', () => {
    expect(formatSigFigs(12.34, 3)).toBe('12.3');
    expect(formatSigFigs(12.35, 3)).toBe('12.4');
    expect(formatSigFigs(0.04567, 3)).toBe('0.0457');
    expect(formatSigFigs(1452, 3)).toBe('1450');
    expect(formatSigFigs(9.996, 3)).toBe('10.0');
    expect(formatSigFigs(100, 3)).toBe('100');
  });
});

describe('statistics helpers (TI-84 / IB exclusive median split)', () => {
  it('computes five-number summary and outlier fences for odd n', () => {
    // Sorted: 2, 5, 7, 8, | 10 |, 12, 13, 15, 29
    // Lower half: 2, 5, 7, 8 -> Q1 = 6
    // Upper half: 12, 13, 15, 29 -> Q3 = 14
    // IQR = 8, lowerFence = -6, upperFence = 26 -> 29 is an outlier
    const res = computeFiveNumberSummary([13, 2, 29, 10, 7, 15, 5, 12, 8]);
    expect(res.median).toBe(10);
    expect(res.q1).toBe(6);
    expect(res.q3).toBe(14);
    expect(res.iqr).toBe(8);
    expect(res.lowerFence).toBe(-6);
    expect(res.upperFence).toBe(26);
    expect(res.outliers).toEqual([29]);
  });

  it('computes five-number summary for even n', () => {
    // Sorted: 4, 6, 8, 10 | 12, 14, 16, 20
    // Q1 = 7, Median = 11, Q3 = 15, IQR = 8
    const res = computeFiveNumberSummary([20, 4, 14, 8, 12, 6, 16, 10]);
    expect(res.q1).toBe(7);
    expect(res.median).toBe(11);
    expect(res.q3).toBe(15);
    expect(res.iqr).toBe(8);
    expect(res.outliers).toEqual([]);
  });

  it('computes grouped mean using midpoints and total frequency', () => {
    const grouped = computeGroupedMean([
      { lower: 0, upper: 10, freq: 4 }, // m=5 -> 20
      { lower: 10, upper: 20, freq: 8 }, // m=15 -> 120
      { lower: 20, upper: 30, freq: 6 }, // m=25 -> 150
      { lower: 30, upper: 40, freq: 2 }, // m=35 -> 70
    ]);
    expect(grouped.midpoints).toEqual([5, 15, 25, 35]);
    expect(grouped.totalFreq).toBe(20);
    expect(grouped.sumFM).toBe(360);
    expect(grouped.exactMean).toBe(18);
    expect(grouped.mean3sf).toBe('18.0');
  });

  it('keeps spread non-negative under negative linear scaling y = ax + b', () => {
    const out = applyLinearTransform(
      { mean: 20, median: 18, iqr: 6, sd: 4, range: 15 },
      -2,
      50,
    );
    expect(out.mean).toBe(10);
    expect(out.median).toBe(14);
    expect(out.iqr).toBe(12);
    expect(out.sd).toBe(8);
    expect(out.range).toBe(30);
  });
});
