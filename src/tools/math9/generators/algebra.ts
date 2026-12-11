import {
  formatFractionLatex,
  formatRadicalLatex,
  formatSignedConst,
  formatSignedTerm,
  simplifyRadical,
} from '../../../math/format';
import { pick, randInt, type Rng } from '../../../math/prng';
import type { GeneratedProblem } from '../types';

export function genRationalNegDist(rng: Rng, problemNumber: number): GeneratedProblem {
  const r = pick(rng, [2, 3, 4, 5]);
  const vChoices = [2, 3, 4, 5, 6, 7].filter((n) => n !== r);
  const v = pick(rng, vChoices);
  const c = 2 * r * v;

  const bSum = v + r;
  const prod = r * v;

  return {
    prompt: {
      id: `alg-rat-${problemNumber}`,
      number: problemNumber,
      title: 'Rational Quadratic & Negative Distribution',
      topicTag: 'Negative Distribution & Extraneous Roots',
      marks: 4,
      calculator: 'no-calc',
      parts: [
        {
          kind: 'text',
          text: 'Solve the rational equation completely by hand. Show every distribution line and state any excluded or extraneous roots.',
        },
        {
          kind: 'math',
          latex: `\\frac{${v}}{x - ${r}} - \\frac{x}{x + ${r}} = \\frac{${c}}{x^2 - ${r * r}}`,
        },
      ],
    },
    solution: {
      steps: [
        {
          label: 'Restrictions & LCD',
          latex: `x \\neq ${r},\\; x \\neq -${r};\\quad \\text{LCD} = (x - ${r})(x + ${r})`,
        },
        {
          label: 'Clear denominators',
          latex: `${v}(x + ${r}) - x(x - ${r}) = ${c}`,
        },
        {
          label: 'Distribute carefully (watch -x · -r)',
          latex: `${v}x + ${prod} - x^2 + ${r}x = ${c}`,
        },
        {
          label: 'Standard form & factor',
          latex: `x^2 - ${bSum}x + ${prod} = 0 \\implies (x - ${v})(x - ${r}) = 0`,
        },
        {
          label: 'Extraneous check',
          text: `x = ${r} makes (x - ${r}) = 0 and is extraneous; only x = ${v} is valid.`,
        },
      ],
      finalAnswerLatex: `x = ${v}`,
      trapNotes: [
        `Distributing -x(x - ${r}) as -x² - ${r}x instead of -x² + ${r}x breaks the factoring.`,
        `Forgetting to reject x = ${r} as an extraneous root loses 1 mark.`,
      ],
    },
    meta: { kind: 'rational', r, v, c },
  };
}

export function genCompoundDiscriminant(
  rng: Rng,
  problemNumber: number,
): GeneratedProblem {
  const m = pick(rng, [-5, -4, -3, -2, -1, 1, 2, 3, 4, 5]);
  const s = pick(rng, [2, 3, 4, 5]);
  const c = s * s;
  const twoS = 2 * s;
  const kHigh = twoS - m;
  const kLow = -twoS - m;
  const askNoRoots = rng() < 0.45;
  const kShiftLatex = `k ${formatSignedConst(m)}`;

  return {
    prompt: {
      id: `alg-disc-${problemNumber}`,
      number: problemNumber,
      title: 'Parameter Discriminant & Quadratic Inequalities',
      topicTag: 'Compound Substitution & ± Bounds',
      marks: 4,
      calculator: 'no-calc',
      parts: [
        {
          kind: 'text',
          text: 'Consider the quadratic function where k is a real constant:',
        },
        {
          kind: 'math',
          latex: `f(x) = x^2 + (${kShiftLatex})x + ${c}`,
        },
        {
          kind: 'subpart',
          label: 'i) [2 marks]',
          text: 'Find all exact value(s) of k for which f(x) has exactly one real root.',
        },
        {
          kind: 'subpart',
          label: 'ii) [2 marks]',
          text: askNoRoots
            ? 'Find the exact range of values of k for which f(x) has no real roots.'
            : 'Find the exact range of values of k for which f(x) has two distinct real roots.',
        },
      ],
    },
    solution: {
      steps: [
        {
          label: 'Identify full compound coefficient b',
          latex: `a = 1,\\; b = (${kShiftLatex}),\\; c = ${c}`,
        },
        {
          label: 'Discriminant setup',
          latex: `\\Delta = (${kShiftLatex})^2 - 4(1)(${c}) = (${kShiftLatex})^2 - ${4 * c}`,
        },
        {
          label: 'Part (i): Δ = 0 (keep both ± branches)',
          latex: `(${kShiftLatex})^2 = ${4 * c} \\implies ${kShiftLatex} = \\pm ${twoS} \\implies k = ${kHigh}\\text{ or } k = ${kLow}`,
        },
        {
          label: askNoRoots ? 'Part (ii): Δ < 0' : 'Part (ii): Δ > 0',
          latex: askNoRoots
            ? `(${kShiftLatex})^2 < ${4 * c} \\implies ${kLow} < k < ${kHigh}`
            : `(${kShiftLatex})^2 > ${4 * c} \\implies k < ${kLow}\\text{ or } k > ${kHigh}`,
        },
      ],
      finalAnswerLatex: askNoRoots
        ? `\\text{i) } k = ${kLow},\\; ${kHigh};\\quad \\text{ii) } ${kLow} < k < ${kHigh}`
        : `\\text{i) } k = ${kLow},\\; ${kHigh};\\quad \\text{ii) } k < ${kLow}\\text{ or } k > ${kHigh}`,
      trapNotes: [
        `Do not drop the constant inside b = (${kShiftLatex}); substituting b = k loses the shift.`,
        `Taking square roots gives ±${twoS}, producing two k-values and a two-sided inequality.`,
      ],
    },
    meta: { kind: 'discriminant', m, s, c, kLow, kHigh, askNoRoots },
  };
}

export function genCompletingSquareOrBug(
  rng: Rng,
  problemNumber: number,
): GeneratedProblem {
  const a = pick(rng, [2, 3]);
  const h = pick(rng, [-4, -3, -2, 2, 3, 4]);
  const candidates = [2, 3, 5, 6, 7, 8, 10, 11].map((delta) => h * h + delta);
  const nonSquares = candidates.filter((val) => {
    const root = Math.round(Math.sqrt(val));
    return root * root !== val;
  });
  const d = pick(rng, nonSquares);
  const h2 = h * h;
  const c = a * (d - h2); // strictly > 0 because d > h^2
  const b = 2 * a * h;
  const isSpotBug = rng() < 0.55;

  const innerSign = formatSignedTerm(2 * h, 'x');
  const eqLatex = `${a}x^2 ${formatSignedTerm(b, 'x')} = ${c}`;
  const radical = simplifyRadical(d);
  const radLatex = formatRadicalLatex(radical.outside, radical.inside);
  const finalSolLatex = `x = ${-h} \\pm ${radLatex}`;
  const fakeRhs = c + h2;
  const factorInner = `x ${formatSignedConst(h)}`;

  if (isSpotBug) {
    return {
      prompt: {
        id: `alg-cts-bug-${problemNumber}`,
        number: problemNumber,
        title: 'Spot the Bug & Fix — Completing the Square',
        topicTag: 'Equation Balancing (a ≠ 1)',
        marks: 4,
        calculator: 'no-calc',
        parts: [
          {
            kind: 'text',
            text: `A student attempted to solve ${a}x² ${formatSignedTerm(b, 'x')} = ${c} by completing the square:`,
          },
          {
            kind: 'steps',
            steps: [
              { stepNum: 1, latex: `${a}(x^2 ${innerSign}) = ${c}` },
              { stepNum: 2, latex: `${a}(x^2 ${innerSign} + ${h2}) = ${c} + ${h2}` },
              { stepNum: 3, latex: `${a}(${factorInner})^2 = ${fakeRhs}` },
              { stepNum: 4, latex: `(${factorInner})^2 = ${formatFractionLatex(fakeRhs, a)}` },
              {
                stepNum: 5,
                latex: `x = ${-h} \\pm \\sqrt{${formatFractionLatex(fakeRhs, a)}}`,
              },
            ],
          },
          {
            kind: 'subpart',
            label: 'a) [1 mark]',
            text: 'Identify the step number where the error begins and explain what went wrong.',
          },
          {
            kind: 'subpart',
            label: 'b) [3 marks]',
            text: 'Fix the error and solve the equation in simplest radical form.',
          },
        ],
      },
      solution: {
        steps: [
          {
            label: 'Part (a) Error identification',
            text: `Error begins at Step 2: adding +${h2} inside parentheses scaled by ${a} actually adds ${a} × ${h2} = ${a * h2} to the left side, so ${a * h2} (not ${h2}) must be added to the right side.`,
          },
          {
            label: 'Corrected Step 2 & 3',
            latex: `${a}(x^2 ${innerSign} + ${h2}) = ${c} + ${a * h2} \\implies ${a}(${factorInner})^2 = ${a * d}`,
          },
          {
            label: 'Divide by leading coefficient & solve',
            latex: `(${factorInner})^2 = ${d} \\implies ${factorInner} = \\pm ${radLatex} \\implies ${finalSolLatex}`,
          },
        ],
        finalAnswerLatex: finalSolLatex,
        trapNotes: [
          `Always multiply the completed square ${h2} by the outside factor ${a} before balancing the right-hand side.`,
          'Keep both ± branches when taking square roots.',
        ],
      },
      meta: { kind: 'cts', a, h, d, b, c, isSpotBug: true },
    };
  }

  return {
    prompt: {
      id: `alg-cts-solve-${problemNumber}`,
      number: problemNumber,
      title: 'Completing the Square (Leading Factor a ≠ 1)',
      topicTag: 'Equation Balancing (a ≠ 1)',
      marks: 3,
      calculator: 'no-calc',
      parts: [
        {
          kind: 'text',
          text: 'Solve the quadratic equation by completing the square. Express your final answer in simplest radical form.',
        },
        {
          kind: 'math',
          latex: eqLatex,
        },
      ],
    },
    solution: {
      steps: [
        {
          label: 'Factor out leading coefficient',
          latex: `${a}(x^2 ${innerSign}) = ${c}`,
        },
        {
          label: 'Balance both sides carefully',
          latex: `${a}(x^2 ${innerSign} + ${h2}) = ${c} + ${a}(${h2}) = ${a * d}`,
        },
        {
          label: 'Divide & take square roots',
          latex: `(${factorInner})^2 = ${d} \\implies ${factorInner} = \\pm ${radLatex}`,
        },
      ],
      finalAnswerLatex: finalSolLatex,
      trapNotes: [
        `Do not add ${h2} to the right side without multiplying by ${a} first.`,
        'Simplify any square factor inside the radical.',
      ],
    },
    meta: { kind: 'cts', a, h, d, b, c, isSpotBug: false },
  };
}

export function genTransformationOrder(
  rng: Rng,
  problemNumber: number,
): GeneratedProblem {
  const a = pick(rng, [-4, -3, -2, 2, 3]);
  const h = pick(rng, [-4, -3, -2, -1, 1, 2, 3, 4]);
  const k = pick(rng, [-6, -5, -4, -3, -2, 2, 3, 4, 5, 6]);

  const absA = Math.abs(a);
  const hInside = h > 0 ? `x - ${h}` : `x + ${Math.abs(h)}`;
  const kOutside = formatSignedConst(k);
  const gxLatex = `g(x) = ${a}(${hInside})^2 ${kOutside}`;

  const horizText =
    h > 0
      ? `Horizontal translation right ${h} unit${h === 1 ? '' : 's'}`
      : `Horizontal translation left ${Math.abs(h)} unit${Math.abs(h) === 1 ? '' : 's'}`;
  const stretchText = `Vertical stretch (dilation) by a factor of ${absA}`;
  const reflectText = a < 0 ? 'Reflection across the x-axis' : null;
  const vertText =
    k > 0
      ? `Vertical translation up ${k} units`
      : `Vertical translation down ${Math.abs(k)} units`;

  const orderedList = [stretchText, reflectText, horizText, vertText]
    .filter((item): item is string => item !== null)
    .map((item, i) => `${i + 1}. ${item}`)
    .join(' → ');

  const rangeLatex =
    a < 0 ? `\\{ y \\mid y \\le ${k},\\; y \\in \\mathbb{R} \\}` : `\\{ y \\mid y \\ge ${k},\\; y \\in \\mathbb{R} \\}`;

  return {
    prompt: {
      id: `alg-trans-${problemNumber}`,
      number: problemNumber,
      title: 'Transformation Sequence & Vertex Features',
      topicTag: 'Transformation Order & Precision',
      marks: 4,
      calculator: 'no-calc',
      parts: [
        {
          kind: 'text',
          text: 'Consider the quadratic function:',
        },
        {
          kind: 'math',
          latex: gxLatex,
        },
        {
          kind: 'subpart',
          label: 'a) [2 marks]',
          text: 'List the exact sequence of geometric transformations (in valid order) that maps y = x² onto g(x).',
        },
        {
          kind: 'subpart',
          label: 'b) [2 marks]',
          text: 'State the exact coordinates of the vertex and state the Domain and Range using set notation.',
        },
      ],
    },
    solution: {
      steps: [
        {
          label: 'Valid transformation order (stretch/reflect BEFORE vertical shift)',
          text: orderedList,
        },
        {
          label: 'Vertex & Domain/Range',
          latex: `\\text{Vertex: } (${h},\\; ${k});\\quad \\text{Domain: } \\mathbb{R};\\quad \\text{Range: } ${rangeLatex}`,
        },
      ],
      finalAnswerLatex: `\\text{Vertex } (${h},\\; ${k}),\\; \\text{Range } ${rangeLatex}`,
      trapNotes: [
        a < 0
          ? 'Never put vertical translation before reflection across the x-axis: shifting first and then reflecting flips the sign of k.'
          : 'Perform vertical dilation before vertical translation so the shift is not multiplied by the stretch factor.',
        `Watch the inside sign: (${hInside})² shifts ${h > 0 ? 'right' : 'left'}, not ${h > 0 ? 'left' : 'right'}.`,
      ],
    },
    meta: { kind: 'transform', a, h, k },
  };
}

export function genSystemAndUnitsCheck(
  rng: Rng,
  problemNumber: number,
): GeneratedProblem {
  const isOptimization = rng() < 0.45;

  if (isOptimization) {
    const totalFencing = pick(rng, [80, 100, 120, 160, 200]);
    const optWidth = totalFencing / 4; // 2w + l = P -> A = w(P - 2w) -> max at w = P/4
    const optLength = totalFencing / 2;
    const maxArea = optWidth * optLength;

    return {
      prompt: {
        id: `alg-opt-${problemNumber}`,
        number: problemNumber,
        title: 'Quadratic Area Modeling & Units Check',
        topicTag: 'Modeling, Units & Multi-Part Precision',
        marks: 5,
        calculator: 'calc',
        parts: [
          {
            kind: 'text',
            text: `A rectangular garden borders a straight brick wall on one side, so fencing is needed only along its two equal sides of width w meters and one side of length l meters. A total of ${totalFencing} meters of fencing is available.`,
          },
          {
            kind: 'subpart',
            label: 'a) [2 marks]',
            text: 'Express the enclosed area A(w) as a quadratic function strictly in terms of w.',
          },
          {
            kind: 'subpart',
            label: 'b) [2 marks]',
            text: 'Find the dimensions w and l that maximize the enclosed area. Include units.',
          },
          {
            kind: 'subpart',
            label: 'c) [1 mark]',
            text: 'Calculate the maximum possible area of the garden. Include exact units.',
          },
        ],
      },
      solution: {
        steps: [
          {
            label: 'Constraint equation',
            latex: `2w + l = ${totalFencing} \\implies l = ${totalFencing} - 2w`,
          },
          {
            label: 'Part (a) Area model',
            latex: `A(w) = w(${totalFencing} - 2w) = -2w^2 + ${totalFencing}w`,
          },
          {
            label: 'Part (b) Vertex & dimensions',
            latex: `w = -\\frac{${totalFencing}}{2(-2)} = ${optWidth}\\text{ m},\\quad l = ${totalFencing} - 2(${optWidth}) = ${optLength}\\text{ m}`,
          },
          {
            label: 'Part (c) Maximum area',
            latex: `A_{\\max} = ${optWidth} \\times ${optLength} = ${maxArea}\\text{ m}^2`,
          },
        ],
        finalAnswerLatex: `w = ${optWidth}\\text{ m},\\; l = ${optLength}\\text{ m},\\; A_{\\max} = ${maxArea}\\text{ m}^2`,
        trapNotes: [
          'Always include explicit units on BOTH the dimensions (m) and the area (m²).',
          'Double-check digit spacing so 900 m² cannot be misread as 90 cm².',
        ],
      },
      meta: { kind: 'optimization', totalFencing, optWidth, optLength, maxArea },
    };
  }

  // Non-linear system verification: point satisfies Eq 1 ONLY
  const x0 = pick(rng, [-2, -1, 1, 2, 3]);
  const p = randInt(rng, 2, 6);
  const q = randInt(rng, 2, 6);
  const rhs1 = x0 * (x0 - p);
  const y0 = rhs1 + randInt(rng, 4, 12);
  const c1 = y0 - rhs1; // guarantees y0 - c1 === x0(x0 - p)
  const offset = pick(rng, [-4, -3, 3, 4]);
  const rhs2 = x0 * (q - x0);
  const c2 = y0 - rhs2 - offset; // guarantees y0 - c2 !== x0(q - x0)

  return {
    prompt: {
      id: `alg-sys-${problemNumber}`,
      number: problemNumber,
      title: 'Non-Linear System Point Proof',
      topicTag: 'Multi-Part Verification',
      marks: 3,
      calculator: 'no-calc',
      parts: [
        {
          kind: 'text',
          text: `Consider the non-linear system below. Show with clear algebraic proof whether the point (${x0}, ${y0}) is a solution to the system, lies on only one graph, or lies on neither graph.`,
        },
        {
          kind: 'math',
          latex: `\\begin{cases} y ${formatSignedConst(-c1)} = x(x - ${p}) \\\\ y ${formatSignedConst(-c2)} = x(${q} - x) \\end{cases}`,
        },
      ],
    },
    solution: {
      steps: [
        {
          label: `Substitute (${x0}, ${y0}) into Equation 1`,
          latex: `${y0} ${formatSignedConst(-c1)} = ${x0}(${x0} - ${p}) \\implies ${y0 - c1} = ${rhs1}\\; (\\text{True})`,
        },
        {
          label: `Substitute (${x0}, ${y0}) into Equation 2`,
          latex: `${y0} ${formatSignedConst(-c2)} = ${x0}(${q} - ${x0}) \\implies ${y0 - c2} \\neq ${rhs2}\\; (\\text{False})`,
        },
        {
          label: 'Conclusion',
          text: `(${x0}, ${y0}) lies on the first graph only, so it is NOT a solution to the system.`,
        },
      ],
      finalAnswerLatex: `\\text{Lies on Equation 1 only; NOT a solution to the system}`,
      trapNotes: [
        'Never stop after testing only the first equation—you must test BOTH equations and state the system conclusion explicitly.',
      ],
    },
    meta: { kind: 'system-proof', x0, y0, c1, c2, p, q },
  };
}
