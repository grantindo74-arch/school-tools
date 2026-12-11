import { createRng, decodeSetCode, encodeSetCode, pick, randomSeed, type SetMode } from '../../../math/prng';
import type { GeneratedProblem } from '../types';
import {
  genCompletingSquareOrBug,
  genCompoundDiscriminant,
  genRationalNegDist,
  genSystemAndUnitsCheck,
  genTransformationOrder,
} from './algebra';
import {
  genGroupedFrequencyMean,
  genLinearScaling,
  genSpotStatsBug,
  genUnsortedQuartilesOutliers,
  genWeightedOrMissingMean,
} from './statistics';

export interface ExtraPracticeSet {
  code: string;
  mode: SetMode;
  seed: number;
  title: string;
  estimatedMinutes: number;
  totalMarks: number;
  problems: GeneratedProblem[];
}

const MODE_TITLES: Record<SetMode, string> = {
  ALG: 'Extra Practice — Algebra & Quadratics Fluency',
  STAT: 'Extra Practice — Core Descriptive Statistics',
  MIX: 'Extra Practice — Mixed Daily Fluency (Algebra + Statistics)',
  '1QA': 'Single Tricky Problem — Algebra & Quadratics',
  '1QS': 'Single Tricky Problem — Core Descriptive Statistics',
};

export function generateExtraPracticeSet(codeOrMode: string): ExtraPracticeSet {
  const decoded = decodeSetCode(codeOrMode);
  const mode: SetMode = decoded ? decoded.mode : (codeOrMode as SetMode);
  const seed = decoded ? decoded.seed : randomSeed();
  const code = encodeSetCode(mode, seed);
  const rng = createRng(seed);

  let problems: GeneratedProblem[];

  switch (mode) {
    case 'ALG': {
      const fifth = pick(rng, [genTransformationOrder, genSystemAndUnitsCheck]);
      problems = [
        genRationalNegDist(rng, 1),
        genCompoundDiscriminant(rng, 2),
        genCompletingSquareOrBug(rng, 3),
        fifth(rng, 4),
      ];
      break;
    }
    case 'STAT': {
      const fourth = pick(rng, [genWeightedOrMissingMean, genSpotStatsBug]);
      problems = [
        genUnsortedQuartilesOutliers(rng, 1),
        genGroupedFrequencyMean(rng, 2),
        genLinearScaling(rng, 3),
        fourth(rng, 4),
      ];
      break;
    }
    case 'MIX': {
      const alg1 = pick(rng, [genRationalNegDist, genCompoundDiscriminant]);
      const alg2 = pick(rng, [genCompletingSquareOrBug, genTransformationOrder, genSystemAndUnitsCheck]);
      const stat1 = pick(rng, [genUnsortedQuartilesOutliers, genGroupedFrequencyMean]);
      const stat2 = pick(rng, [genLinearScaling, genWeightedOrMissingMean, genSpotStatsBug]);
      problems = [
        alg1(rng, 1),
        alg2(rng, 2),
        stat1(rng, 3),
        stat2(rng, 4),
      ];
      break;
    }
    case '1QA': {
      const gen = pick(rng, [
        genRationalNegDist,
        genCompoundDiscriminant,
        genCompletingSquareOrBug,
        genTransformationOrder,
        genSystemAndUnitsCheck,
      ]);
      problems = [gen(rng, 1)];
      break;
    }
    case '1QS': {
      const gen = pick(rng, [
        genUnsortedQuartilesOutliers,
        genGroupedFrequencyMean,
        genLinearScaling,
        genWeightedOrMissingMean,
        genSpotStatsBug,
      ]);
      problems = [gen(rng, 1)];
      break;
    }
  }

  const totalMarks = problems.reduce((sum, p) => sum + p.prompt.marks, 0);
  const estimatedMinutes = mode === '1QA' || mode === '1QS' ? 4 : 15;

  return {
    code,
    mode,
    seed,
    title: MODE_TITLES[mode],
    estimatedMinutes,
    totalMarks,
    problems,
  };
}
