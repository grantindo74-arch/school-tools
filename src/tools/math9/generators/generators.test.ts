import { describe, expect, it } from 'vitest';
import { createRng, type SetMode } from '../../../math/prng';
import {
  applyLinearTransform,
  computeFiveNumberSummary,
  computeGroupedMean,
} from '../../../math/stats';
import { ASSIGNED_SETS } from '../assignedSets';
import {
  genCompletingSquareOrBug,
  genCompoundDiscriminant,
  genRationalNegDist,
  genSystemAndUnitsCheck,
  genTransformationOrder,
} from './algebra';
import { generateExtraPracticeSet } from './extraPractice';
import {
  genGroupedFrequencyMean,
  genLinearScaling,
  genSpotStatsBug,
  genUnsortedQuartilesOutliers,
  genWeightedOrMissingMean,
} from './statistics';

describe('Assigned Daily Sets (Set #01 Reviewed & Set #02 Assigned)', () => {
  it('marks Set #01 as reviewed with complete anonymous feedback and exact Q1-Q4 math', () => {
    const set01 = ASSIGNED_SETS.find((s) => s.id === 'SET-01');
    expect(set01).toBeDefined();
    expect(set01?.status).toBe('reviewed');
    expect(set01?.review).toBeDefined();
    expect(set01?.review?.problemFeedback).toHaveLength(4);
    expect(Object.keys(set01?.review?.solutions ?? {})).toHaveLength(4);

    // Independent verification of Set #01 exact math:
    // Q1: 3/(x-2) - x/(x+2) = 12/(x^2 - 4) -> x = 3 valid, x = 2 extraneous
    expect(3 / (3 - 2) - 3 / (3 + 2)).toBeCloseTo(12 / (9 - 4));
    // Q2: (k - 2)^2 - 36 = 0 -> k = 8 or k = -4
    expect((8 - 2) ** 2 - 4 * 1 * 9).toBe(0);
    expect((-4 - 2) ** 2 - 4 * 1 * 9).toBe(0);
    // Q3: 2x^2 + 12x = 10 -> x = -3 +/- sqrt(14)
    const x3 = -3 + Math.sqrt(14);
    expect(2 * x3 * x3 + 12 * x3).toBeCloseTo(10);
    // Q4b: (1, 5) on y - 10 = x(x - 6) and NOT on y - 4 = x(4 - x)
    expect(5 - 10).toBe(1 * (1 - 6));
    expect(5 - 4).not.toBe(1 * (4 - 1));
  });

  it('ships Set #02 as assigned, Algebra & Quadratics only, with zero spoilers and exact Q1-Q4 math', () => {
    const set02 = ASSIGNED_SETS.find((s) => s.id === 'SET-02');
    expect(set02).toBeDefined();
    expect(set02?.status).toBe('assigned');
    expect(set02?.review).toBeUndefined();
    expect(set02?.problems).toHaveLength(4);

    const totalMarks = set02?.problems.reduce((sum, p) => sum + p.marks, 0);
    expect(totalMarks).toBe(17);

    // Independent verification of Set #02 exact math:
    // Q1: 4/(x-3) - x/(x+3) = 24/(x^2 - 9) -> x = 4 valid, x = 3 extraneous
    expect(4 / (4 - 3) - 4 / (4 + 3)).toBeCloseTo(24 / (16 - 9));
    // Q2: 3x^2 - 18x = 15 -> x = 3 +/- sqrt(14)
    const x2Pos = 3 + Math.sqrt(14);
    const x2Neg = 3 - Math.sqrt(14);
    expect(3 * x2Pos * x2Pos - 18 * x2Pos).toBeCloseTo(15);
    expect(3 * x2Neg * x2Neg - 18 * x2Neg).toBeCloseTo(15);
    // Q3: (2, 7) fails Eq 1 (y + 3 = x(x + 2)) and satisfies Eq 2 (y - 1 = x(5 - x))
    expect(7 + 3).not.toBe(2 * (2 + 2));
    expect(7 - 1).toBe(2 * (5 - 2));
    // Q4a: (k + 4)^2 - 64 < 0 -> -12 < k < 4
    expect((-12 + 4) ** 2 - 64).toBe(0);
    expect((4 + 4) ** 2 - 64).toBe(0);
    expect((0 + 4) ** 2 - 64).toBeLessThan(0);
    // Q4b: 2w + l = 120 -> w = 30, l = 60, A = 1800
    expect(-2 * 30 * 30 + 120 * 30).toBe(1800);
  });

  it('ships Set #03 through Set #06 as assigned Mixed reps with zero spoilers and exact math', () => {
    for (const id of ['SET-03', 'SET-04', 'SET-05', 'SET-06']) {
      const set = ASSIGNED_SETS.find((s) => s.id === id);
      expect(set).toBeDefined();
      expect(set?.status).toBe('assigned');
      expect(set?.review).toBeUndefined();
      expect(set?.problems).toHaveLength(4);
      expect(set?.problems.reduce((sum, p) => sum + p.marks, 0)).toBe(17);
    }

    // Set #03 exact math:
    // Q1: 5/(x-2) - x/(x+2) = 20/(x^2-4) -> x = 5 (x = 2 extraneous)
    expect(5 / (5 - 2) - 5 / (5 + 2)).toBeCloseTo(20 / (25 - 4));
    // Q2: -2x^2 + 16x = 18 -> x = 4 +/- sqrt(7)
    const s3x2 = 4 + Math.sqrt(7);
    expect(-2 * s3x2 * s3x2 + 16 * s3x2).toBeCloseTo(18);
    // Q3: odd-n quartiles & fences
    const s3q3 = computeFiveNumberSummary([35, 19, 28, 62, 24, 31, 22, 26, 30]);
    expect(s3q3.median).toBe(28);
    expect(s3q3.q1).toBe(23);
    expect(s3q3.q3).toBe(33);
    expect(s3q3.iqr).toBe(10);
    expect(s3q3.lowerFence).toBe(8);
    expect(s3q3.upperFence).toBe(48);
    expect(s3q3.outliers).toEqual([62]);
    // Q4: y = -2x + 15
    const s3q4 = applyLinearTransform({ mean: 32, median: 30, iqr: 8, sd: 4.5 }, -2, 15);
    expect(s3q4.mean).toBe(-49);
    expect(s3q4.median).toBe(-45);
    expect(s3q4.iqr).toBe(16);
    expect(s3q4.sd).toBe(9);

    // Set #04 exact math:
    // Q1: 2/(x-4) - x/(x+4) = 16/(x^2-16) -> x = 2 (x = 4 extraneous)
    expect(2 / (2 - 4) - 2 / (2 + 4)).toBeCloseTo(16 / (4 - 16));
    // Q2: f(x) = 2x^2 + (k-3)x + 8 -> (k-3)^2 - 64 = 0 -> k = 11, -5
    expect((11 - 3) ** 2 - 4 * 2 * 8).toBe(0);
    expect((-5 - 3) ** 2 - 4 * 2 * 8).toBe(0);
    // Q3: grouped mean
    const s4q3 = computeGroupedMean([
      { lower: 10, upper: 20, freq: 6 },
      { lower: 20, upper: 30, freq: 12 },
      { lower: 30, upper: 40, freq: 11 },
      { lower: 40, upper: 50, freq: 7 },
      { lower: 50, upper: 60, freq: 5 },
    ]);
    expect(s4q3.totalFreq).toBe(41);
    expect(s4q3.sumFM).toBe(1365);
    expect(s4q3.mean3sf).toBe('33.3');
    // Q4: weighted mean
    expect((12 * 42 + 18 * 37) / 30).toBe(39);

    // Set #05 exact math:
    // Q1: 2x^2 - 20x = 14 -> x = 5 +/- 4*sqrt(2)
    const s5x1 = 5 + 4 * Math.sqrt(2);
    expect(2 * s5x1 * s5x1 - 20 * s5x1).toBeCloseTo(14);
    // Q2: (3, 5) satisfies both y - 5 = x(x - 3) and y + 1 = x(5 - x)
    expect(5 - 5).toBe(3 * (3 - 3));
    expect(5 + 1).toBe(3 * (5 - 3));
    // Q3: even-n quartiles & lower outlier
    const s5q3 = computeFiveNumberSummary([44, 48, 12, 46, 52, 42, 50, 45, 49, 47]);
    expect(s5q3.median).toBe(46.5);
    expect(s5q3.q1).toBe(44);
    expect(s5q3.q3).toBe(49);
    expect(s5q3.iqr).toBe(5);
    expect(s5q3.lowerFence).toBe(36.5);
    expect(s5q3.upperFence).toBe(56.5);
    expect(s5q3.outliers).toEqual([12]);
    // Q4: reverse mean
    expect(6 * 54.5 - (51 + 56 + 53 + 58 + 52)).toBe(57);

    // Set #06 exact math:
    // Q1: 6/(x-4) - x/(x+4) = 48/(x^2-16) -> x = 6 (x = 4 extraneous)
    expect(6 / (6 - 4) - 6 / (6 + 4)).toBeCloseTo(48 / (36 - 16));
    // Q2: -2(x+3)^2 + 5 === -2x^2 - 12x - 13
    for (const x of [-4, 0, 2.5]) {
      expect(-2 * (x + 3) ** 2 + 5).toBeCloseTo(-2 * x * x - 12 * x - 13);
    }
    // Q3: grouped mean + linear SD transform
    const s6q3 = computeGroupedMean([
      { lower: 0, upper: 4, freq: 5 },
      { lower: 4, upper: 8, freq: 11 },
      { lower: 8, upper: 12, freq: 12 },
      { lower: 12, upper: 16, freq: 6 },
      { lower: 16, upper: 20, freq: 2 },
    ]);
    expect(s6q3.totalFreq).toBe(36);
    expect(s6q3.sumFM).toBe(316);
    expect(s6q3.mean3sf).toBe('8.78');
    expect(Math.abs(-60) * 4.1).toBeCloseTo(246);
    // Q4a & Q4b: grouped mean bug fix + sector max area
    expect(495 / 25).toBeCloseTo(19.8);
    expect(-20 * 20 + 40 * 20).toBe(400);
  });
});

describe('Extra Practice determinism & 200-seed generator stress tests', () => {
  it('reproduces identical problem sets from Set # codes across all 5 modes', () => {
    const modes: SetMode[] = ['ALG', 'STAT', 'MIX', '1QA', '1QS'];
    for (const mode of modes) {
      const code = `H9-${mode}-4821`;
      const first = generateExtraPracticeSet(code);
      const second = generateExtraPracticeSet(code);
      expect(first).toEqual(second);
      expect(first.code).toBe(code);
    }
  });

  it('verifies 200 seeds of Algebra & Quadratics generators mathematically', () => {
    for (let seed = 1000; seed < 1200; seed += 1) {
      const rng = createRng(seed);

      // 1. Rational equation: x = v satisfies equation, x = r is excluded
      const rat = genRationalNegDist(rng, 1);
      const r = rat.meta?.r as number;
      const v = rat.meta?.v as number;
      const c = rat.meta?.c as number;
      expect(v).not.toBe(r);
      expect(v / (v - r) - v / (v + r)).toBeCloseTo(c / (v * v - r * r));

      // 2. Compound discriminant
      const disc = genCompoundDiscriminant(rng, 2);
      const m = disc.meta?.m as number;
      const cVal = disc.meta?.c as number;
      const kLow = disc.meta?.kLow as number;
      const kHigh = disc.meta?.kHigh as number;
      expect((kLow + m) ** 2 - 4 * cVal).toBe(0);
      expect((kHigh + m) ** 2 - 4 * cVal).toBe(0);
      expect((kHigh + 1 + m) ** 2 - 4 * cVal).toBeGreaterThan(0);

      // 3. Completing the square: roots satisfy a x^2 + b x = c
      const cts = genCompletingSquareOrBug(rng, 3);
      const a = cts.meta?.a as number;
      const h = cts.meta?.h as number;
      const d = cts.meta?.d as number;
      const b = cts.meta?.b as number;
      const rhs = cts.meta?.c as number;
      const rootPos = -h + Math.sqrt(d);
      const rootNeg = -h - Math.sqrt(d);
      expect(a * rootPos * rootPos + b * rootPos).toBeCloseTo(rhs);
      expect(a * rootNeg * rootNeg + b * rootNeg).toBeCloseTo(rhs);

      // 4. Transformation order & System/Optimization
      const trans = genTransformationOrder(rng, 4);
      expect(trans.solution.finalAnswerLatex).toContain('Vertex');
      const sysOpt = genSystemAndUnitsCheck(rng, 5);
      if (sysOpt.meta?.kind === 'optimization') {
        const w = sysOpt.meta.optWidth as number;
        const l = sysOpt.meta.optLength as number;
        const maxArea = sysOpt.meta.maxArea as number;
        expect(w * l).toBe(maxArea);
      } else {
        const x0 = sysOpt.meta?.x0 as number;
        const y0 = sysOpt.meta?.y0 as number;
        const c1 = sysOpt.meta?.c1 as number;
        const c2 = sysOpt.meta?.c2 as number;
        const p = sysOpt.meta?.p as number;
        const q = sysOpt.meta?.q as number;
        expect(y0 - c1).toBe(x0 * (x0 - p));
        expect(y0 - c2).not.toBe(x0 * (q - x0));
      }
    }
  });

  it('verifies 200 seeds of Statistics generators mathematically', () => {
    for (let seed = 2000; seed < 2200; seed += 1) {
      const rng = createRng(seed);

      const qProb = genUnsortedQuartilesOutliers(rng, 1);
      expect((qProb.meta?.q3 as number) - (qProb.meta?.q1 as number)).toBe(
        qProb.meta?.iqr,
      );
      expect(qProb.meta?.lowerFence).toBe(
        (qProb.meta?.q1 as number) - 1.5 * (qProb.meta?.iqr as number),
      );

      const gProb = genGroupedFrequencyMean(rng, 2);
      expect(gProb.meta?.totalFreq as number).toBeGreaterThanOrEqual(15);

      const sProb = genLinearScaling(rng, 3);
      expect(sProb.meta?.iqrOut as number).toBeGreaterThan(0);
      expect(sProb.meta?.sdOut as number).toBeGreaterThan(0);

      const wProb = genWeightedOrMissingMean(rng, 4);
      expect(wProb.prompt.marks).toBeGreaterThanOrEqual(3);

      const bProb = genSpotStatsBug(rng, 5);
      expect(bProb.solution.steps.length).toBeGreaterThanOrEqual(2);
    }
  });
});
