import { formatSigFigs } from '../../../math/format';
import { pick, randInt, shuffle, type Rng } from '../../../math/prng';
import {
  applyLinearTransform,
  computeFiveNumberSummary,
  computeGroupedMean,
  type FrequencyClass,
} from '../../../math/stats';
import type { GeneratedProblem } from '../types';

const STATS_CONTEXTS = [
  { topic: 'daily sprint times', unit: 'seconds' },
  { topic: 'quiz scores', unit: 'points' },
  { topic: 'plant heights', unit: 'cm' },
  { topic: 'daily reading times', unit: 'minutes' },
];

export function genUnsortedQuartilesOutliers(
  rng: Rng,
  problemNumber: number,
): GeneratedProblem {
  const ctx = pick(rng, STATS_CONTEXTS);
  const n = pick(rng, [9, 10, 11]);
  const center = randInt(rng, 22, 42);
  const baseValues = Array.from({ length: n - 1 }, () =>
    center + randInt(rng, -9, 9),
  );
  const includeOutlier = rng() < 0.7;
  const outlierVal = includeOutlier ? center + randInt(rng, 28, 38) : center + randInt(rng, -4, 4);
  const rawSortedCheck = [...baseValues, outlierVal].sort((a, b) => a - b);

  let unsorted = shuffle(rng, rawSortedCheck);
  // Ensure dataset is genuinely not already sorted
  if (unsorted.every((v, i) => v === rawSortedCheck[i])) {
    unsorted = [unsorted[unsorted.length - 1], ...unsorted.slice(0, -1)];
  }

  const summary = computeFiveNumberSummary(unsorted);
  const outlierText =
    summary.outliers.length > 0
      ? `Yes: ${summary.outliers.join(', ')} ${ctx.unit} (outside [${summary.lowerFence}, ${summary.upperFence}])`
      : `None (all values fall inside [${summary.lowerFence}, ${summary.upperFence}])`;

  return {
    prompt: {
      id: `stat-iqr-${problemNumber}`,
      number: problemNumber,
      title: 'Unsorted Quartiles, IQR, & Outlier Fences',
      topicTag: 'Sorting & Outlier Fences',
      marks: 5,
      calculator: 'no-calc',
      parts: [
        {
          kind: 'text',
          text: `A sample of ${n} ${ctx.topic} (in ${ctx.unit}) is recorded below:`,
        },
        {
          kind: 'dataset',
          label: `Data (n = ${n})`,
          values: unsorted,
          unit: ctx.unit,
        },
        {
          kind: 'subpart',
          label: 'a) [3 marks]',
          text: 'Sort the data and find the Median, lower quartile (Q₁), upper quartile (Q₃), and interquartile range (IQR) using the exclusive median-split method. Include units.',
        },
        {
          kind: 'subpart',
          label: 'b) [2 marks]',
          text: 'Calculate BOTH the lower and upper outlier fences (Q₁ − 1.5·IQR and Q₃ + 1.5·IQR) and state clearly whether any outliers exist.',
        },
      ],
    },
    solution: {
      steps: [
        {
          label: 'Sorted list',
          text: summary.sorted.join(', '),
        },
        {
          label: 'Part (a) Quartiles & IQR',
          latex: `\\text{Median} = ${summary.median}\\text{ ${ctx.unit}},\\; Q_1 = ${summary.q1}\\text{ ${ctx.unit}},\\; Q_3 = ${summary.q3}\\text{ ${ctx.unit}},\\; \\text{IQR} = ${summary.iqr}\\text{ ${ctx.unit}}`,
        },
        {
          label: 'Part (b) Both outlier fences',
          latex: `\\text{Lower} = ${summary.q1} - 1.5(${summary.iqr}) = ${summary.lowerFence},\\quad \\text{Upper} = ${summary.q3} + 1.5(${summary.iqr}) = ${summary.upperFence}`,
        },
        {
          label: 'Outlier verdict',
          text: outlierText,
        },
      ],
      finalAnswerLatex: `\\text{Med}=${summary.median},\\; Q_1=${summary.q1},\\; Q_3=${summary.q3},\\; \\text{IQR}=${summary.iqr};\\; \\text{Fences } [${summary.lowerFence},\\; ${summary.upperFence}]`,
      trapNotes: [
        'Always sort the dataset first before finding Median, Q₁, and Q₃.',
        'Compute BOTH fences (lower and upper), even if an outlier only looks obvious on one end.',
        'TI-84 / IB exclusive convention: when n is odd, omit the middle value before splitting lower and upper halves.',
      ],
    },
    meta: {
      kind: 'quartiles',
      n,
      q1: summary.q1,
      median: summary.median,
      q3: summary.q3,
      iqr: summary.iqr,
      lowerFence: summary.lowerFence,
      upperFence: summary.upperFence,
    },
  };
}

export function genGroupedFrequencyMean(
  rng: Rng,
  problemNumber: number,
): GeneratedProblem {
  const ctx = pick(rng, STATS_CONTEXTS);
  const start = pick(rng, [10, 20, 30, 40]);
  const width = pick(rng, [4, 6, 8, 10]);
  const classes: FrequencyClass[] = Array.from({ length: 5 }, (_, idx) => ({
    lower: start + idx * width,
    upper: start + (idx + 1) * width,
    freq: randInt(rng, 3, 12),
  }));

  const res = computeGroupedMean(classes);
  const rows = classes.map((c) => [`${c.lower} ≤ x < ${c.upper}`, String(c.freq)]);

  return {
    prompt: {
      id: `stat-grouped-${problemNumber}`,
      number: problemNumber,
      title: 'Grouped Frequency Table — Estimated Mean',
      topicTag: 'Midpoints, Σf, & 3 Sig Figs',
      marks: 4,
      calculator: 'calc',
      parts: [
        {
          kind: 'text',
          text: `The grouped frequency table summarizes ${ctx.topic} (measured in ${ctx.unit}) for ${res.totalFreq} observations.`,
        },
        {
          kind: 'table',
          headers: [`Interval (${ctx.unit})`, 'Frequency (f)'],
          rows,
        },
        {
          kind: 'subpart',
          label: 'a) [1 mark]',
          text: 'State the class midpoint (m) for each interval.',
        },
        {
          kind: 'subpart',
          label: 'b) [3 marks]',
          text: 'Estimate the mean of the dataset. Round your final answer to 3 significant figures and include units.',
        },
      ],
    },
    solution: {
      steps: [
        {
          label: 'Part (a) Class midpoints',
          text: res.midpoints.join(', '),
        },
        {
          label: 'Multiply f · m and sum',
          latex: `\\sum f = ${res.totalFreq},\\quad \\sum (f \\cdot m) = ${res.sumFM}`,
        },
        {
          label: 'Part (b) Divide by total frequency Σf (3 sig figs)',
          latex: `\\bar{x} \\approx \\frac{${res.sumFM}}{${res.totalFreq}} = ${res.exactMean.toFixed(4)}\\ldots \\approx ${res.mean3sf}\\text{ ${ctx.unit}}`,
        },
      ],
      finalAnswerLatex: `\\bar{x} \\approx ${res.mean3sf}\\text{ ${ctx.unit}}`,
      trapNotes: [
        'Use class MIDPOINTS, not lower or upper endpoints.',
        `Divide by total frequency Σf = ${res.totalFreq}, NOT by 5 (the number of rows).`,
        'Round to 3 significant figures and include units.',
      ],
    },
    meta: {
      kind: 'grouped-mean',
      totalFreq: res.totalFreq,
      sumFM: res.sumFM,
      mean3sf: res.mean3sf,
    },
  };
}

export function genLinearScaling(rng: Rng, problemNumber: number): GeneratedProblem {
  const mean = randInt(rng, 18, 42);
  const median = mean + pick(rng, [-2, -1, 1, 2]);
  const iqr = pick(rng, [4, 6, 8, 10]);
  const sd = pick(rng, [2, 3, 4, 5]);
  const a = pick(rng, [-3, -2, -0.5, 2, 3]);
  const b = pick(rng, [-12, -8, -5, 5, 10, 15, 20]);

  const out = applyLinearTransform({ mean, median, iqr, sd }, a, b);
  const bLatex = b >= 0 ? `+ ${b}` : `- ${Math.abs(b)}`;

  return {
    prompt: {
      id: `stat-scale-${problemNumber}`,
      number: problemNumber,
      title: 'Linear Scaling & Shifting (y = ax + b)',
      topicTag: 'Negative Scale Factor & Spread',
      marks: 4,
      calculator: 'no-calc',
      parts: [
        {
          kind: 'text',
          text: `A dataset X (in points) has Mean = ${mean} points, Median = ${median} points, IQR = ${iqr} points, and Standard Deviation (SD) = ${sd} points. Every observation x is transformed using:`,
        },
        {
          kind: 'math',
          latex: `y = ${a}x ${bLatex}`,
        },
        {
          kind: 'text',
          text: 'Find the new Mean, Median, IQR, and Standard Deviation for Y. Include units.',
        },
      ],
    },
    solution: {
      steps: [
        {
          label: 'Measures of center (shift AND scale)',
          latex: `\\text{Mean}_Y = ${a}(${mean}) ${bLatex} = ${out.mean}\\text{ points},\\quad \\text{Median}_Y = ${a}(${median}) ${bLatex} = ${out.median}\\text{ points}`,
        },
        {
          label: 'Measures of spread (scale by |a| only; ignore +b)',
          latex: `\\text{IQR}_Y = |${a}|(${iqr}) = ${out.iqr}\\text{ points},\\quad \\text{SD}_Y = |${a}|(${sd}) = ${out.sd}\\text{ points}`,
        },
      ],
      finalAnswerLatex: `\\text{Mean}=${out.mean},\\; \\text{Med}=${out.median},\\; \\text{IQR}=${out.iqr},\\; \\text{SD}=${out.sd}\\text{ points}`,
      trapNotes: [
        'Spread (IQR, SD, Range) is NEVER negative—always multiply by |a|, never by a when a < 0.',
        'Adding or subtracting a constant b shifts center only and leaves IQR and SD completely unchanged.',
      ],
    },
    meta: {
      kind: 'linear-scaling',
      a,
      b,
      meanOut: out.mean,
      medianOut: out.median,
      iqrOut: out.iqr,
      sdOut: out.sd,
    },
  };
}

export function genWeightedOrMissingMean(
  rng: Rng,
  problemNumber: number,
): GeneratedProblem {
  const isMissingValue = rng() < 0.45;
  const ctx = pick(rng, STATS_CONTEXTS);

  if (isMissingValue) {
    const n = 5;
    const targetMean = randInt(rng, 16, 30);
    const known = Array.from({ length: n - 1 }, () =>
      targetMean + randInt(rng, -6, 6),
    );
    const knownSum = known.reduce((acc, v) => acc + v, 0);
    const totalNeeded = n * targetMean;
    const missing = totalNeeded - knownSum;

    return {
      prompt: {
        id: `stat-missing-${problemNumber}`,
        number: problemNumber,
        title: 'Reverse Mean — Finding a Missing Value',
        topicTag: 'Total Sum Conservation',
        marks: 3,
        calculator: 'calc',
        parts: [
          {
            kind: 'text',
            text: `Five ${ctx.topic} (in ${ctx.unit}) have an exact mean of ${targetMean} ${ctx.unit}. Four of the observations are ${known.join(', ')}. Find the fifth observation clearly, showing your algebraic setup and units.`,
          },
        ],
      },
      solution: {
        steps: [
          {
            label: 'Sum of all 5 observations',
            latex: `\\sum x = 5 \\times ${targetMean} = ${totalNeeded}\\text{ ${ctx.unit}}`,
          },
          {
            label: 'Subtract known sum',
            latex: `x_5 = ${totalNeeded} - (${known.join(' + ')}) = ${totalNeeded} - ${knownSum} = ${missing}\\text{ ${ctx.unit}}`,
          },
        ],
        finalAnswerLatex: `x_5 = ${missing}\\text{ ${ctx.unit}}`,
        trapNotes: [
          'Multiply the target mean by ALL 5 observations (not 4) to find the total sum first.',
        ],
      },
      meta: { kind: 'missing-value', n, targetMean, missing },
    };
  }

  const n1 = randInt(rng, 8, 15);
  const n2 = randInt(rng, 18, 28);
  const mean1 = randInt(rng, 68, 84);
  const mean2 = randInt(rng, 72, 92);
  const combinedExact = (n1 * mean1 + n2 * mean2) / (n1 + n2);
  const combined3sf = formatSigFigs(combinedExact, 3);

  return {
    prompt: {
      id: `stat-weighted-${problemNumber}`,
      number: problemNumber,
      title: 'Weighted Mean Across Unequal Groups',
      topicTag: 'Weighted Sums & 3 Sig Figs',
      marks: 4,
      calculator: 'calc',
      parts: [
        {
          kind: 'text',
          text: `Section A has ${n1} students with a mean score of ${mean1} points. Section B has ${n2} students with a mean score of ${mean2} points. Calculate the combined mean score across all ${n1 + n2} students. Round to 3 significant figures and include units.`,
        },
      ],
    },
    solution: {
      steps: [
        {
          label: 'Total points in each section',
          latex: `\\text{Sum}_A = ${n1} \\times ${mean1} = ${n1 * mean1},\\quad \\text{Sum}_B = ${n2} \\times ${mean2} = ${n2 * mean2}`,
        },
        {
          label: 'Combined weighted mean',
          latex: `\\bar{x}_{\\text{all}} = \\frac{${n1 * mean1} + ${n2 * mean2}}{${n1} + ${n2}} = \\frac{${n1 * mean1 + n2 * mean2}}{${n1 + n2}} \\approx ${combined3sf}\\text{ points}`,
        },
      ],
      finalAnswerLatex: `\\bar{x}_{\\text{all}} \\approx ${combined3sf}\\text{ points}`,
      trapNotes: [
        'Never average the two section means directly as (mean₁ + mean₂)/2 when the group sizes differ.',
      ],
    },
    meta: { kind: 'weighted-mean', n1, n2, mean1, mean2, combined3sf },
  };
}

export function genSpotStatsBug(rng: Rng, problemNumber: number): GeneratedProblem {
  const variant = pick(rng, ['unsorted-median', 'negative-sd', 'unweighted-mean', 'row-count-div'] as const);

  if (variant === 'unsorted-median') {
    const raw = [18, 9, 25, 14, 21]; // wrong middle is 25; sorted [9,14,18,21,25] -> 18
    return {
      prompt: {
        id: `stat-bug-sort-${problemNumber}`,
        number: problemNumber,
        title: 'Spot the Stats Bug & Fix',
        topicTag: 'Sorting Before Median',
        marks: 3,
        calculator: 'no-calc',
        parts: [
          {
            kind: 'text',
            text: `A student tried to find the median of the quiz scores ${raw.join(', ')} (points):`,
          },
          {
            kind: 'steps',
            steps: [
              { stepNum: 1, latex: `\\text{Count } n = 5\\text{ observations}` },
              { stepNum: 2, latex: `\\text{Middle position } = \\frac{5 + 1}{2} = 3\\text{rd value}` },
              { stepNum: 3, latex: `\\text{3rd value in the list is } 25` },
              { stepNum: 4, latex: `\\text{Median } = 25\\text{ points}` },
            ],
          },
          {
            kind: 'text',
            text: 'Identify where the error begins, explain why, and find the true median with units.',
          },
        ],
      },
      solution: {
        steps: [
          {
            label: 'Error begins at Step 3',
            text: 'The student took the 3rd value of the UNSORTED list instead of sorting from least to greatest first.',
          },
          {
            label: 'Corrected work',
            latex: `\\text{Sorted: } 9,\\; 14,\\; 18,\\; 21,\\; 25 \\implies \\text{Median} = 18\\text{ points}`,
          },
        ],
        finalAnswerLatex: `\\text{Median} = 18\\text{ points}`,
        trapNotes: ['Always sort the data ascending before taking positional statistics.'],
      },
      meta: { kind: 'spot-stats-bug', variant },
    };
  }

  if (variant === 'negative-sd') {
    const sd = pick(rng, [3, 4, 5]);
    const a = pick(rng, [-2, -3]);
    const b = 10;
    return {
      prompt: {
        id: `stat-bug-sd-${problemNumber}`,
        number: problemNumber,
        title: 'Spot the Stats Bug & Fix',
        topicTag: 'Non-Negative Spread Under Scaling',
        marks: 3,
        calculator: 'no-calc',
        parts: [
          {
            kind: 'text',
            text: `Dataset X has Standard Deviation SD = ${sd} units. A student transformed every value by y = ${a}x + ${b} and wrote:`,
          },
          {
            kind: 'steps',
            steps: [
              { stepNum: 1, latex: `\\text{Original SD}_X = ${sd}` },
              { stepNum: 2, latex: `\\text{Additive shift } +${b}\\text{ does not affect spread}` },
              { stepNum: 3, latex: `\\text{Multiply by scale factor } ${a}:\\; \\text{SD}_Y = ${a}(${sd})` },
              { stepNum: 4, latex: `\\text{SD}_Y = ${a * sd}\\text{ units}` },
            ],
          },
          {
            kind: 'text',
            text: 'Identify where the error begins, explain why, and state the true SD_Y with units.',
          },
        ],
      },
      solution: {
        steps: [
          {
            label: 'Error begins at Step 3',
            text: `Spread scales by |${a}| = ${Math.abs(a)}, never by negative ${a}. Standard deviation cannot be negative.`,
          },
          {
            label: 'Corrected calculation',
            latex: `\\text{SD}_Y = |${a}|(${sd}) = ${Math.abs(a) * sd}\\text{ units}`,
          },
        ],
        finalAnswerLatex: `\\text{SD}_Y = ${Math.abs(a) * sd}\\text{ units}`,
        trapNotes: ['Standard deviation and IQR are always ≥ 0; use |a|.'],
      },
      meta: { kind: 'spot-stats-bug', variant },
    };
  }

  if (variant === 'unweighted-mean') {
    const n1 = 10;
    const n2 = 20;
    const m1 = 70;
    const m2 = 85;
    const trueMean = (n1 * m1 + n2 * m2) / (n1 + n2); // 2400 / 30 = 80
    return {
      prompt: {
        id: `stat-bug-wt-${problemNumber}`,
        number: problemNumber,
        title: 'Spot the Stats Bug & Fix',
        topicTag: 'Weighted Mean Across Groups',
        marks: 3,
        calculator: 'no-calc',
        parts: [
          {
            kind: 'text',
            text: `Group A (${n1} students) averaged ${m1} points, and Group B (${n2} students) averaged ${m2} points. A student wrote:`,
          },
          {
            kind: 'steps',
            steps: [
              { stepNum: 1, latex: `\\bar{x}_A = ${m1},\\quad \\bar{x}_B = ${m2}` },
              { stepNum: 2, latex: `\\bar{x}_{\\text{combined}} = \\frac{${m1} + ${m2}}{2}` },
              { stepNum: 3, latex: `\\bar{x}_{\\text{combined}} = ${(m1 + m2) / 2}\\text{ points}` },
            ],
          },
          {
            kind: 'text',
            text: 'Identify where the error begins, explain why, and find the true combined mean with units.',
          },
        ],
      },
      solution: {
        steps: [
          {
            label: 'Error begins at Step 2',
            text: `The groups have unequal sizes (${n1} vs ${n2}), so you cannot average ${m1} and ${m2} equally—you must weight by group size.`,
          },
          {
            label: 'Corrected calculation',
            latex: `\\bar{x}_{\\text{combined}} = \\frac{${n1}(${m1}) + ${n2}(${m2})}{${n1} + ${n2}} = \\frac{${n1 * m1 + n2 * m2}}{${n1 + n2}} = ${trueMean}\\text{ points}`,
          },
        ],
        finalAnswerLatex: `\\bar{x}_{\\text{combined}} = ${trueMean}\\text{ points}`,
        trapNotes: ['Always multiply each group mean by its sample size n before combining.'],
      },
      meta: { kind: 'spot-stats-bug', variant },
    };
  }

  // row-count-div
  const classes: FrequencyClass[] = [
    { lower: 0, upper: 10, freq: 5 },
    { lower: 10, upper: 20, freq: 10 },
    { lower: 20, upper: 30, freq: 5 },
  ];
  const grouped = computeGroupedMean(classes);
  return {
    prompt: {
      id: `stat-bug-freq-${problemNumber}`,
      number: problemNumber,
      title: 'Spot the Stats Bug & Fix',
      topicTag: 'Dividing by Σf vs Row Count',
      marks: 3,
      calculator: 'no-calc',
      parts: [
        {
          kind: 'text',
          text: 'For 20 measurements (cm) with midpoints 5, 15, 25 and frequencies 5, 10, 5, a student estimated the mean:',
        },
        {
          kind: 'steps',
          steps: [
            { stepNum: 1, latex: `\\text{Midpoints: } 5,\\; 15,\\; 25` },
            { stepNum: 2, latex: `\\sum (f \\cdot m) = 5(5) + 10(15) + 5(25) = ${grouped.sumFM}` },
            { stepNum: 3, latex: `\\bar{x} \\approx \\frac{${grouped.sumFM}}{3} = ${grouped.sumFM / 3}\\text{ cm}` },
          ],
        },
        {
          kind: 'text',
          text: 'Identify where the error begins, explain why, and compute the true estimated mean with units.',
        },
      ],
    },
    solution: {
      steps: [
        {
          label: 'Error begins at Step 3',
          text: `Divided by 3 (number of table rows) instead of total frequency Σf = ${grouped.totalFreq}.`,
        },
        {
          label: 'Corrected calculation',
          latex: `\\bar{x} \\approx \\frac{${grouped.sumFM}}{${grouped.totalFreq}} = ${grouped.exactMean}\\text{ cm}`,
        },
      ],
      finalAnswerLatex: `\\bar{x} \\approx ${grouped.exactMean}\\text{ cm}`,
      trapNotes: ['Always divide Σ(f·m) by Σf, never by the number of intervals.'],
    },
    meta: { kind: 'spot-stats-bug', variant },
  };
}
