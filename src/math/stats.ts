import { formatSigFigs, roundSigFigs } from './format';

export interface FiveNumberSummary {
  sorted: number[];
  min: number;
  q1: number;
  median: number;
  q3: number;
  max: number;
  iqr: number;
  lowerFence: number;
  upperFence: number;
  outliers: number[];
}

export interface FrequencyClass {
  lower: number;
  upper: number;
  freq: number;
}

export interface GroupedMeanResult {
  midpoints: number[];
  totalFreq: number;
  sumFM: number;
  exactMean: number;
  mean3sf: string;
  meanRounded: number;
}

export interface LinearStatsInput {
  mean: number;
  median: number;
  iqr: number;
  sd: number;
  range?: number;
}

export interface LinearStatsOutput {
  mean: number;
  median: number;
  iqr: number;
  sd: number;
  range?: number;
}

export function median(sortedValues: readonly number[]): number {
  const n = sortedValues.length;
  if (n === 0) {
    throw new Error('Cannot compute median of empty array');
  }
  const mid = Math.floor(n / 2);
  if (n % 2 === 1) {
    return sortedValues[mid];
  }
  return (sortedValues[mid - 1] + sortedValues[mid]) / 2;
}

/**
 * TI-84 / IB exclusive median-split quartile calculation:
 * when n is odd, omit the middle value before splitting lower and upper halves.
 */
export function computeFiveNumberSummary(values: readonly number[]): FiveNumberSummary {
  if (values.length < 4) {
    throw new Error('Need at least 4 values for five-number summary');
  }
  const sorted = [...values].sort((a, b) => a - b);
  const n = sorted.length;
  const med = median(sorted);
  const half = Math.floor(n / 2);
  const lowerHalf = sorted.slice(0, half);
  const upperHalf = n % 2 === 1 ? sorted.slice(half + 1) : sorted.slice(half);

  const q1 = median(lowerHalf);
  const q3 = median(upperHalf);
  const iqr = q3 - q1;
  const lowerFence = q1 - 1.5 * iqr;
  const upperFence = q3 + 1.5 * iqr;
  const outliers = sorted.filter((v) => v < lowerFence || v > upperFence);

  return {
    sorted,
    min: sorted[0],
    q1,
    median: med,
    q3,
    max: sorted[n - 1],
    iqr,
    lowerFence,
    upperFence,
    outliers,
  };
}

export function computeGroupedMean(classes: readonly FrequencyClass[]): GroupedMeanResult {
  if (classes.length === 0) {
    throw new Error('Frequency table cannot be empty');
  }
  const midpoints = classes.map((c) => (c.lower + c.upper) / 2);
  let totalFreq = 0;
  let sumFM = 0;
  classes.forEach((c, idx) => {
    totalFreq += c.freq;
    sumFM += c.freq * midpoints[idx];
  });
  if (totalFreq <= 0) {
    throw new Error('Total frequency must be positive');
  }
  const exactMean = sumFM / totalFreq;
  return {
    midpoints,
    totalFreq,
    sumFM,
    exactMean,
    mean3sf: formatSigFigs(exactMean, 3),
    meanRounded: roundSigFigs(exactMean, 3),
  };
}

/**
 * Applies y = a*x + b: center shifts & scales by a; spread scales by |a| (never negative).
 */
export function applyLinearTransform(
  stats: LinearStatsInput,
  a: number,
  b: number,
): LinearStatsOutput {
  const absA = Math.abs(a);
  return {
    mean: a * stats.mean + b,
    median: a * stats.median + b,
    iqr: absA * stats.iqr,
    sd: absA * stats.sd,
    range: stats.range !== undefined ? absA * stats.range : undefined,
  };
}
