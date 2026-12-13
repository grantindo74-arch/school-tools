import type { AssignedSet } from './types';

/**
 * Tailored Assigned Daily Sets.
 * Keep every entry strictly free of personally identifying information.
 * While status === 'assigned', omit all solutions and review blocks so the
 * student view shows problems only.
 */
export const ASSIGNED_SETS: AssignedSet[] = [
  {
    id: 'SET-01',
    label: 'Set #01',
    title: 'Algebra & Quadratics Procedural Fluency',
    topicScope: 'Algebra & Quadratics Only',
    estimatedMinutes: 15,
    status: 'reviewed',
    instructions:
      'Write Set #01 at the top of your notebook page. Show every line of working clearly, obey Calculator / No Calculator badges, and check the Exam-Hygiene Checklist before photographing your work.',
    problems: [
      {
        id: 'set01-q1',
        number: 1,
        title: 'Rational Quadratic Equation & Extraneous Root Check',
        topicTag: 'Negative Distribution & Rational Equations',
        marks: 4,
        calculator: 'no-calc',
        parts: [
          {
            kind: 'text',
            text: 'Solve the following rational equation completely by hand. Show every distribution step clearly and state any excluded or extraneous values.',
          },
          {
            kind: 'math',
            latex: '\\frac{3}{x - 2} - \\frac{x}{x + 2} = \\frac{12}{x^2 - 4}',
          },
        ],
      },
      {
        id: 'set01-q2',
        number: 2,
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
            latex: 'f(x) = x^2 + (k - 2)x + 9',
          },
          {
            kind: 'subpart',
            label: 'i) [2 marks]',
            text: 'Determine all exact value(s) of k for which f(x) has exactly one real root.',
          },
          {
            kind: 'subpart',
            label: 'ii) [2 marks]',
            text: 'Determine all exact value(s) of k for which f(x) has two distinct real roots.',
          },
        ],
      },
      {
        id: 'set01-q3',
        number: 3,
        title: 'Spot the Bug & Fix — Completing the Square',
        topicTag: 'Equation Balancing (a ≠ 1)',
        marks: 4,
        calculator: 'no-calc',
        parts: [
          {
            kind: 'text',
            text: 'A student attempted to solve 2x² + 12x = 10 by completing the square:',
          },
          {
            kind: 'steps',
            steps: [
              { stepNum: 1, latex: '2(x^2 + 6x) = 10' },
              { stepNum: 2, latex: '2(x^2 + 6x + 9) = 10 + 9' },
              { stepNum: 3, latex: '2(x + 3)^2 = 19' },
              { stepNum: 4, latex: '(x + 3)^2 = \\frac{19}{2}' },
              { stepNum: 5, latex: 'x = -3 \\pm \\sqrt{\\frac{19}{2}}' },
            ],
          },
          {
            kind: 'subpart',
            label: 'a) [1 mark]',
            text: 'Identify the exact step number where the error begins and explain what went wrong in one clear sentence.',
          },
          {
            kind: 'subpart',
            label: 'b) [3 marks]',
            text: 'Fix the error and solve the equation completely in simplest radical form.',
          },
        ],
      },
      {
        id: 'set01-q4',
        number: 4,
        title: 'Transformation Order & System Point Verification',
        topicTag: 'Precision & Multi-Part Proof',
        marks: 5,
        calculator: 'calc',
        parts: [
          {
            kind: 'subpart',
            label: 'a) [2 marks]',
            text: 'List the exact sequence of geometric transformations (in valid order) that maps the parent function y = x² onto:',
            latex: 'g(x) = -3(x + 2)^2 + 5',
          },
          {
            kind: 'subpart',
            label: 'b) [3 marks]',
            text: 'Consider the non-linear system below. Show with clear algebraic proof whether the point (1, 5) is a solution to the system, lies on only one graph, or lies on neither graph.',
            latex: '\\begin{cases} y - 10 = x(x - 6) \\\\ y - 4 = x(4 - x) \\end{cases}',
          },
        ],
      },
    ],
    review: {
      reviewedDate: '2026-12-11',
      focusTakeaway:
        'Strong progress on negative distribution, compound discriminant substitution, ± bounds, and transformation order. Next focus: (1) always set quadratic equations equal to 0 and multiply EVERY term when flipping signs, (2) multiply the completed square by the outside factor a before adding to the right-hand side, and (3) test BOTH equations and state the full system conclusion on multi-part proofs.',
      problemFeedback: [
        {
          problemId: 'set01-q1',
          status: 'minor-slip',
          whatWorked:
            'Cleared the LCD cleanly, distributed -x(x - 2) accurately as -x² + 2x, and collected terms to -x² + 5x + 6 = 12.',
          proceduralNote:
            'Three slips after line 3: (1) flipped -x² to +x² without flipping the signs of +5x, +6, and 12; (2) applied the quadratic formula while the right-hand side was still 12 instead of subtracting 12 to get = 0; (3) did not list excluded values (x ≠ 2, -2) or reject an extraneous root.',
        },
        {
          problemId: 'set01-q2',
          status: 'solid',
          whatWorked:
            'Kept b = (k - 2) intact inside parentheses, preserved both ±6 branches to get k = 8 or k = -4, and gave the full two-sided inequality k > 8 or k < -4.',
          proceduralNote:
            'Solid execution. For full exam-working clarity in part (ii), write one setup line showing (k - 2)² - 36 > 0 before the final inequality.',
        },
        {
          problemId: 'set01-q3',
          status: 'needs-review',
          whatWorked:
            'Correctly spotted Step 2 as where the error begins and rationalized the radical cleanly at the end.',
          proceduralNote:
            'In part (a), include the one-sentence explanation of WHY Step 2 is wrong. In part (b), the fix still used 10 + 9 = 19 instead of adding 2 × 9 = 18 to get 10 + 18 = 28. Also watch small transcription slips (writing (x + 3x)² and dropping the radical sign on line 3).',
        },
        {
          problemId: 'set01-q4',
          status: 'minor-slip',
          whatWorked:
            'Part (a) transformation order was valid (vertical dilation and x-axis reflection placed before vertical translation). Part (b) verified Equation 1 cleanly and labeled Graph 1 clearly.',
          proceduralNote:
            'Part (b) stopped after Equation 1: always substitute the point into Equation 2 as well (5 - 4 = 1 ≠ 3) and state explicitly that (1, 5) is NOT a solution to the system (it lies on Graph 1 only).',
        },
      ],
      solutions: {
        'set01-q1': {
          steps: [
            {
              label: 'Excluded values & LCD',
              latex: 'x \\neq 2,\\; x \\neq -2;\\quad \\text{LCD} = (x - 2)(x + 2)',
            },
            {
              label: 'Clear denominators & distribute -x(x - 2)',
              latex: '3(x + 2) - x(x - 2) = 12 \\implies 3x + 6 - x^2 + 2x = 12',
            },
            {
              label: 'Set equal to 0 BEFORE flipping all signs',
              latex: '-x^2 + 5x + 6 = 12 \\implies -x^2 + 5x - 6 = 0 \\implies x^2 - 5x + 6 = 0',
            },
            {
              label: 'Factor & check extraneous root',
              latex: '(x - 2)(x - 3) = 0 \\implies x = 2\\text{ (extraneous) or } x = 3',
            },
          ],
          finalAnswerLatex: 'x = 3\\; (x = 2\\text{ rejected as extraneous})',
          trapNotes: [
            'Never apply the quadratic formula until the equation equals 0.',
            'Multiplying both sides by -1 must flip EVERY term on both sides, not just -x².',
            'Always check candidate roots against the domain restrictions x ≠ 2, -2.',
          ],
        },
        'set01-q2': {
          steps: [
            {
              label: 'Compound coefficient b & discriminant',
              latex: '\\Delta = (k - 2)^2 - 4(1)(9) = (k - 2)^2 - 36',
            },
            {
              label: 'Part (i): Exactly one real root (Δ = 0)',
              latex: '(k - 2)^2 = 36 \\implies k - 2 = \\pm 6 \\implies k = 8\\text{ or } k = -4',
            },
            {
              label: 'Part (ii): Two distinct real roots (Δ > 0)',
              latex: '(k - 2)^2 - 36 > 0 \\implies (k - 2)^2 > 36 \\implies k > 8\\text{ or } k < -4',
            },
          ],
          finalAnswerLatex: '\\text{i) } k = 8,\\; -4;\\quad \\text{ii) } k > 8\\text{ or } k < -4',
          trapNotes: [
            'Show the Δ > 0 inequality line explicitly before writing the solution intervals.',
          ],
        },
        'set01-q3': {
          steps: [
            {
              label: 'Part (a) Error & reason',
              text: 'Error begins at Step 2: adding +9 inside 2(x² + 6x + 9) adds 2 × 9 = 18 to the left side, so 18 (not 9) must be added to the right side.',
            },
            {
              label: 'Part (b) Balance & factor',
              latex: '2(x^2 + 6x + 9) = 10 + 18 \\implies 2(x + 3)^2 = 28',
            },
            {
              label: 'Divide by 2 & take square roots',
              latex: '(x + 3)^2 = 14 \\implies x + 3 = \\pm \\sqrt{14} \\implies x = -3 \\pm \\sqrt{14}',
            },
          ],
          finalAnswerLatex: 'x = -3 \\pm \\sqrt{14}',
          trapNotes: [
            'Adding +9 inside a(x² + ...) means adding a · 9 to the other side of the equation.',
            'Double-check each line so (x + 3)² never accidentally picks up an extra x.',
          ],
        },
        'set01-q4': {
          steps: [
            {
              label: 'Part (a) Transformation sequence',
              text: '1. Vertical dilation (stretch) by factor 3 → 2. Reflection across the x-axis → 3. Vertical translation up 5 units (and horizontal translation left 2 units).',
            },
            {
              label: 'Part (b) Test Equation 1',
              latex: '5 - 10 = 1(1 - 6) \\implies -5 = -5\\; (\\text{True — lies on Graph 1})',
            },
            {
              label: 'Part (b) Test Equation 2',
              latex: '5 - 4 = 1(4 - 1) \\implies 1 \\neq 3\\; (\\text{False — does not lie on Graph 2})',
            },
          ],
          finalAnswerLatex: '\\text{(1, 5) lies on Graph 1 only; NOT a solution to the system}',
          trapNotes: [
            'Always test BOTH equations in a system and state the final system verdict explicitly.',
          ],
        },
      },
    },
  },
  {
    id: 'SET-02',
    label: 'Set #02',
    title: 'Algebra & Quadratics — Targeted Follow-Up',
    topicScope: 'Algebra & Quadratics Only',
    estimatedMinutes: 15,
    status: 'reviewed',
    instructions:
      'Write Set #02 at the top of your notebook page. Focus on: (1) setting equations to 0 before flipping all signs, (2) multiplying by the outside factor a when balancing, and (3) testing BOTH equations and writing full explanations.',
    problems: [
      {
        id: 'set02-q1',
        number: 1,
        title: 'Rational Quadratic — Standard Form = 0 & Sign Check',
        topicTag: 'Standard Form & Extraneous Roots',
        marks: 4,
        calculator: 'no-calc',
        parts: [
          {
            kind: 'text',
            text: 'Solve the following rational equation completely by hand. First list the excluded values of x, show every step to rewrite the equation equal to 0 before solving, and check your final root(s) against the restrictions.',
          },
          {
            kind: 'math',
            latex: '\\frac{4}{x - 3} - \\frac{x}{x + 3} = \\frac{24}{x^2 - 9}',
          },
        ],
      },
      {
        id: 'set02-q2',
        number: 2,
        title: 'Completing the Square Balancing (a = 3)',
        topicTag: 'Equation Balancing (a ≠ 1)',
        marks: 4,
        calculator: 'no-calc',
        parts: [
          {
            kind: 'text',
            text: 'Consider the quadratic equation:',
          },
          {
            kind: 'math',
            latex: '3x^2 - 18x = 15',
          },
          {
            kind: 'subpart',
            label: 'a) [1 mark]',
            text: 'After factoring out 3 to write 3(x² − 6x) = 15, when you add +9 inside the parentheses, what exact number must be added to the right-hand side (15), and why? Answer in one clear sentence.',
          },
          {
            kind: 'subpart',
            label: 'b) [3 marks]',
            text: 'Solve 3x² − 18x = 15 completely by completing the square. Express your final answer in simplest radical form and show every line cleanly.',
          },
        ],
      },
      {
        id: 'set02-q3',
        number: 3,
        title: 'Complete Two-Equation System Point Proof',
        topicTag: 'Multi-Part Verification',
        marks: 4,
        calculator: 'no-calc',
        parts: [
          {
            kind: 'text',
            text: 'Consider the non-linear system of equations and the test point (2, 7):',
          },
          {
            kind: 'math',
            latex: '\\begin{cases} y + 3 = x(x + 2) \\\\ y - 1 = x(5 - x) \\end{cases}',
          },
          {
            kind: 'subpart',
            label: 'a) [2 marks]',
            text: 'Substitute (2, 7) into BOTH Equation 1 and Equation 2, showing the left-hand side and right-hand side values clearly for each.',
          },
          {
            kind: 'subpart',
            label: 'b) [2 marks]',
            text: 'Write a complete conclusion stating (i) which graph(s), if any, the point (2, 7) lies on, and (ii) whether (2, 7) is a solution to the system.',
          },
        ],
      },
      {
        id: 'set02-q4',
        number: 4,
        title: 'Discriminant Interval & Optimization Units Check',
        topicTag: 'Inequality Setup & Units Precision',
        marks: 5,
        calculator: 'calc',
        parts: [
          {
            kind: 'subpart',
            label: 'a) [2 marks]',
            text: 'Consider f(x) = x² + (k + 4)x + 16. Write the discriminant inequality setup clearly and find all values of k for which f(x) has NO real roots.',
          },
          {
            kind: 'subpart',
            label: 'b) [3 marks]',
            text: 'A rectangular courtyard borders a straight building wall on one side, so fencing is needed along two equal sides of width w meters and one side of length l meters, using 120 meters of fencing total. Write the area A(w) as a quadratic function in w, find the dimensions w and l that maximize the area, and calculate the maximum possible area. Include exact units on every answer.',
          },
        ],
      },
    ],
    review: {
      reviewedDate: '2026-12-13',
      focusTakeaway:
        'Major step forward: rearranging to = 0, flipping every sign, balancing a ≠ 1 when completing the square, testing both equations in system proofs, and writing clear units all clicked cleanly. Two quick habits left to lock in: (1) always write domain restrictions (e.g., x ≠ ±3) at the very top of rational equations and reject extraneous roots, and (2) do a 2-second sanity check on basic mental facts (like 9 × 3 = 27 and √64 = 8) and keep standard inequality notation (-8 < k + 4 < 8 instead of k + 4 < ±8).',
      problemFeedback: [
        {
          problemId: 'set02-q1',
          status: 'minor-slip',
          whatWorked:
            'Cleared the LCD cleanly, distributed -x(x - 3) as -x² + 3x, multiplied EVERY term on both sides by -1 (x² - 7x - 12 = -24), added 24 to set equal to 0 (x² - 7x + 12 = 0), and solved accurately for x = 3 or x = 4.',
          proceduralNote:
            'Missing the domain restriction check: write x ≠ 3, -3 on line 1 and reject x = 3 as an extraneous root (it makes x - 3 = 0 in the denominator), leaving x = 4 as the only valid solution.',
        },
        {
          problemId: 'set02-q2',
          status: 'minor-slip',
          whatWorked:
            'Part (b) completing-the-square algebra was spotless: factored 3, balanced 3 × 9 = 27 cleanly to get 3(x - 3)² = 42, kept all radical signs and ±, and reached exact x = 3 ± √14. Part (a) showed the exact balancing concept (multiplying 9 by the outside factor 3).',
          proceduralNote:
            'Quick arithmetic slip in the part (a) sentence: wrote 9 × 3 = 18 instead of 27 (even though part (b) used 27 accurately right next to it). A 2-second sanity check catches that instantly.',
        },
        {
          problemId: 'set02-q3',
          status: 'solid',
          whatWorked:
            'Tested BOTH Equation 1 and Equation 2 cleanly side by side, identified that (2, 7) lies on Graph 2 only, and explicitly concluded that it is not a solution to the system.',
          proceduralNote:
            'Full marks. Tiny notation polish: write 10 ≠ 8 (instead of 10 = 8) on the false equation line.',
        },
        {
          problemId: 'set02-q4',
          status: 'minor-slip',
          whatWorked:
            'Part (a) wrote the exact inequality setup (k + 4)² - 4(16)(1) < 0 and correctly structured a bounded middle interval. Part (b) nailed the area model, optimal dimensions w = 30 m and l = 60 m, and maximum area A = 1800 m² with clear units and legible digits.',
          proceduralNote:
            'In part (a), evaluated √64 as 4 instead of 8 (leading to -8 < k < 0 instead of -12 < k < 4), and avoid writing "< ±" — write the compound inequality -8 < k + 4 < 8 instead. In part (b), keep A(w) = -2w² + 120w as a downward-opening function rather than flipping its signs to 2w² - 120w without an "= 0".',
        },
      ],
      solutions: {
        'set02-q1': {
          steps: [
            {
              label: 'Excluded values & LCD',
              latex: 'x \\neq 3,\\; x \\neq -3;\\quad \\text{LCD} = (x - 3)(x + 3)',
            },
            {
              label: 'Clear denominators & distribute -x(x - 3)',
              latex: '4(x + 3) - x(x - 3) = 24 \\implies 4x + 12 - x^2 + 3x = 24',
            },
            {
              label: 'Set equal to 0 & flip every sign',
              latex: '-x^2 + 7x - 12 = 0 \\implies x^2 - 7x + 12 = 0',
            },
            {
              label: 'Factor & reject extraneous root',
              latex: '(x - 3)(x - 4) = 0 \\implies x = 3\\text{ (extraneous) or } x = 4',
            },
          ],
          finalAnswerLatex: 'x = 4\\; (x = 3\\text{ rejected as extraneous})',
          trapNotes: [
            'Always state domain restrictions x ≠ ±3 at the very start so you remember to reject extraneous roots.',
          ],
        },
        'set02-q2': {
          steps: [
            {
              label: 'Part (a) Balancing explanation',
              text: 'Add 3 × 9 = 27 to the right-hand side (15), because adding +9 inside 3(x² − 6x + 9) adds 27 to the left-hand side.',
            },
            {
              label: 'Part (b) Balance & divide by 3',
              latex: '3(x^2 - 6x + 9) = 15 + 27 \\implies 3(x - 3)^2 = 42 \\implies (x - 3)^2 = 14',
            },
            {
              label: 'Take square roots',
              latex: 'x - 3 = \\pm \\sqrt{14} \\implies x = 3 \\pm \\sqrt{14}',
            },
          ],
          finalAnswerLatex: 'x = 3 \\pm \\sqrt{14}',
          trapNotes: [
            'Double-check basic mental facts (9 × 3 = 27) in written explanations so they match your algebra.',
          ],
        },
        'set02-q3': {
          steps: [
            {
              label: 'Test Equation 1 with (2, 7)',
              latex: '7 + 3 = 2(2 + 2) \\implies 10 \\neq 8\\; (\\text{False — does not lie on Graph 1})',
            },
            {
              label: 'Test Equation 2 with (2, 7)',
              latex: '7 - 1 = 2(5 - 2) \\implies 6 = 6\\; (\\text{True — lies on Graph 2})',
            },
          ],
          finalAnswerLatex: '\\text{(2, 7) lies on Graph 2 only; NOT a solution to the system}',
          trapNotes: [
            'Use ≠ clearly on a false test line (10 ≠ 8).',
          ],
        },
        'set02-q4': {
          steps: [
            {
              label: 'Part (a) Discriminant < 0 (remember √64 = 8)',
              latex: '(k + 4)^2 - 4(1)(16) < 0 \\implies (k + 4)^2 < 64 \\implies -8 < k + 4 < 8 \\implies -12 < k < 4',
            },
            {
              label: 'Part (b) Area model & vertex',
              latex: 'A(w) = w(120 - 2w) = -2w^2 + 120w,\\quad w = -\\frac{120}{2(-2)} = 30\\text{ m}',
            },
            {
              label: 'Length & maximum area with units',
              latex: 'l = 120 - 2(30) = 60\\text{ m},\\quad A_{\\max} = 30 \\times 60 = 1800\\text{ m}^2',
            },
          ],
          finalAnswerLatex: '\\text{a) } -12 < k < 4;\\quad \\text{b) } w = 30\\text{ m},\\; l = 60\\text{ m},\\; A_{\\max} = 1800\\text{ m}^2',
          trapNotes: [
            'Never write "< ±": write a bounded compound inequality (-8 < k + 4 < 8).',
            'Slow down on basic square roots (√64 = 8, not 4).',
          ],
        },
      },
    },
  },
  {
    id: 'SET-03',
    label: 'Set #03',
    title: 'Mixed Daily Fluency — Negative Factors & Intro to Statistics',
    topicScope: 'Algebra/Quadratics + Statistics',
    estimatedMinutes: 15,
    status: 'assigned',
    instructions:
      'Write Set #03 at the top of your notebook page. Show every algebraic and sorting step clearly, obey Calculator / No Calculator badges, and round non-exact answers to 3 significant figures with units.',
    problems: [
      {
        id: 'set03-q1',
        number: 1,
        title: 'Rational Quadratic — Standard Form & Restrictions',
        topicTag: 'Standard Form & Extraneous Roots',
        marks: 4,
        calculator: 'no-calc',
        parts: [
          {
            kind: 'text',
            text: 'Solve the following rational equation completely by hand. First state the excluded values of x, then rewrite the equation equal to 0 before solving, and check your candidate roots against the restrictions.',
          },
          {
            kind: 'math',
            latex: '\\frac{5}{x - 2} - \\frac{x}{x + 2} = \\frac{20}{x^2 - 4}',
          },
        ],
      },
      {
        id: 'set03-q2',
        number: 2,
        title: 'Completing the Square with Negative Leading Factor',
        topicTag: 'Equation Balancing (a = -2)',
        marks: 4,
        calculator: 'no-calc',
        parts: [
          {
            kind: 'text',
            text: 'Consider the quadratic equation:',
          },
          {
            kind: 'math',
            latex: '-2x^2 + 16x = 18',
          },
          {
            kind: 'subpart',
            label: 'a) [1 mark]',
            text: 'After factoring out −2 to write −2(x² − 8x) = 18, when you add +16 inside the parentheses, what exact number must be added to the right-hand side (18), and why? Explain in one clear sentence.',
          },
          {
            kind: 'subpart',
            label: 'b) [3 marks]',
            text: 'Solve −2x² + 16x = 18 completely by completing the square. Express your answer in simplest radical form.',
          },
        ],
      },
      {
        id: 'set03-q3',
        number: 3,
        title: 'Unsorted Dataset — Quartiles, IQR & Outlier Fences',
        topicTag: 'Sorting & Outlier Fences',
        marks: 5,
        calculator: 'no-calc',
        parts: [
          {
            kind: 'text',
            text: 'Nine quiz scores (in points) are recorded below:',
          },
          {
            kind: 'dataset',
            label: 'Scores (n = 9)',
            values: [35, 19, 28, 62, 24, 31, 22, 26, 30],
            unit: 'points',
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
      {
        id: 'set03-q4',
        number: 4,
        title: 'Linear Scaling & Negative Multiplier Effect on Spread',
        topicTag: 'Linear Transform y = ax + b',
        marks: 4,
        calculator: 'calc',
        parts: [
          {
            kind: 'text',
            text: 'A dataset X (in points) has Mean = 32 points, Median = 30 points, IQR = 8 points, and Standard Deviation (SD) = 4.5 points. Every value x is transformed using:',
          },
          {
            kind: 'math',
            latex: 'y = -2x + 15',
          },
          {
            kind: 'subpart',
            label: 'a) [3 marks]',
            text: 'Find the new Mean, Median, IQR, and Standard Deviation for Y. Include units.',
          },
          {
            kind: 'subpart',
            label: 'b) [1 mark]',
            text: 'Explain in one clear sentence why the new Standard Deviation is positive even though the multiplier is −2.',
          },
        ],
      },
    ],
  },
  {
    id: 'SET-04',
    label: 'Set #04',
    title: 'Mixed Daily Fluency — Distribution Bugs, Grouped Mean & Weights',
    topicScope: 'Algebra/Quadratics + Statistics',
    estimatedMinutes: 15,
    status: 'assigned',
    instructions:
      'Write Set #04 at the top of your notebook page. Show every distribution line, write full one-sentence explanations when asked, and round grouped/weighted means to 3 significant figures with units.',
    problems: [
      {
        id: 'set04-q1',
        number: 1,
        title: 'Spot the Bug & Fix — Rational Negative Distribution',
        topicTag: 'Negative Distribution & Extraneous Roots',
        marks: 4,
        calculator: 'no-calc',
        parts: [
          {
            kind: 'text',
            text: 'A student attempted to solve the rational equation below (where x ≠ 4, −4):',
          },
          {
            kind: 'math',
            latex: '\\frac{2}{x - 4} - \\frac{x}{x + 4} = \\frac{16}{x^2 - 16}',
          },
          {
            kind: 'steps',
            steps: [
              { stepNum: 1, latex: '2(x + 4) - x(x - 4) = 16' },
              { stepNum: 2, latex: '2x + 8 - x^2 - 4x = 16' },
              { stepNum: 3, latex: '-x^2 - 2x - 8 = 0' },
              {
                stepNum: 4,
                latex: 'x^2 + 2x + 8 = 0 \\implies \\text{No real solutions}',
              },
            ],
          },
          {
            kind: 'subpart',
            label: 'a) [1 mark]',
            text: 'Identify the exact step number where the error begins and explain what went wrong in one sentence.',
          },
          {
            kind: 'subpart',
            label: 'b) [3 marks]',
            text: 'Fix the error, rewrite the equation equal to 0 cleanly, solve, and check excluded values.',
          },
        ],
      },
      {
        id: 'set04-q2',
        number: 2,
        title: 'Compound Discriminant with Leading Coefficient a = 2',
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
            latex: 'f(x) = 2x^2 + (k - 3)x + 8',
          },
          {
            kind: 'subpart',
            label: 'i) [2 marks]',
            text: 'Find all exact value(s) of k for which f(x) has exactly one real root.',
          },
          {
            kind: 'subpart',
            label: 'ii) [2 marks]',
            text: 'Show the discriminant inequality line clearly and find the exact range of values of k for which f(x) has two distinct real roots.',
          },
        ],
      },
      {
        id: 'set04-q3',
        number: 3,
        title: 'Grouped Frequency Table — Midpoints & Total Frequency',
        topicTag: 'Grouped Mean & 3 Sig Figs',
        marks: 5,
        calculator: 'calc',
        parts: [
          {
            kind: 'text',
            text: 'The table summarizes daily commute times (in minutes) for 41 students.',
          },
          {
            kind: 'table',
            headers: ['Commute Time t (minutes)', 'Frequency (f)'],
            rows: [
              ['10 ≤ t < 20', '6'],
              ['20 ≤ t < 30', '12'],
              ['30 ≤ t < 40', '11'],
              ['40 ≤ t < 50', '7'],
              ['50 ≤ t < 60', '5'],
            ],
          },
          {
            kind: 'subpart',
            label: 'a) [1 mark]',
            text: 'List the 5 class midpoints (m).',
          },
          {
            kind: 'subpart',
            label: 'b) [3 marks]',
            text: 'Show Σf and Σ(f · m) clearly, then estimate the mean commute time to 3 significant figures. Include units.',
          },
          {
            kind: 'subpart',
            label: 'c) [1 mark]',
            text: 'Explain in one short sentence why this calculated mean is only an estimate.',
          },
        ],
      },
      {
        id: 'set04-q4',
        number: 4,
        title: 'Spot the Stats Bug & Fix — Combined Group Means',
        topicTag: 'Weighted Mean Across Unequal Groups',
        marks: 4,
        calculator: 'no-calc',
        parts: [
          {
            kind: 'text',
            text: 'Group A (12 runners) had a mean sprint time of 42.0 seconds, and Group B (18 runners) had a mean sprint time of 37.0 seconds. A student wrote:',
          },
          {
            kind: 'steps',
            steps: [
              { stepNum: 1, latex: '\\bar{x}_A = 42.0,\\quad \\bar{x}_B = 37.0' },
              {
                stepNum: 2,
                latex: '\\bar{x}_{\\text{all}} = \\frac{42.0 + 37.0}{2}',
              },
              { stepNum: 3, latex: '\\bar{x}_{\\text{all}} = 39.5\\text{ seconds}' },
            ],
          },
          {
            kind: 'subpart',
            label: 'a) [1 mark]',
            text: 'Identify where the error begins and explain why in one sentence.',
          },
          {
            kind: 'subpart',
            label: 'b) [3 marks]',
            text: 'Calculate the true combined mean sprint time across all 30 runners. Include units.',
          },
        ],
      },
    ],
  },
  {
    id: 'SET-05',
    label: 'Set #05',
    title: 'Mixed Daily Fluency — Balancing, Full Proofs & Even-n Outliers',
    topicScope: 'Algebra/Quadratics + Statistics',
    estimatedMinutes: 15,
    status: 'assigned',
    instructions:
      'Write Set #05 at the top of your notebook page. Check BOTH equations in Q2, compute BOTH outlier fences in Q3, and keep exact units on every statistical answer.',
    problems: [
      {
        id: 'set05-q1',
        number: 1,
        title: 'Spot the Bug & Fix — Completing the Square (a = 2)',
        topicTag: 'Equation Balancing (a ≠ 1)',
        marks: 4,
        calculator: 'no-calc',
        parts: [
          {
            kind: 'text',
            text: 'A student attempted to solve 2x² − 20x = 14 by completing the square:',
          },
          {
            kind: 'steps',
            steps: [
              { stepNum: 1, latex: '2(x^2 - 10x) = 14' },
              { stepNum: 2, latex: '2(x - 5)^2 = 14' },
              { stepNum: 3, latex: '(x - 5)^2 = 7' },
              { stepNum: 4, latex: 'x = 5 \\pm \\sqrt{7}' },
            ],
          },
          {
            kind: 'subpart',
            label: 'a) [1 mark]',
            text: 'Identify the step number where the error begins, state the exact number missing from the right-hand side, and explain why.',
          },
          {
            kind: 'subpart',
            label: 'b) [3 marks]',
            text: 'Fix the error and solve 2x² − 20x = 14 completely in simplest radical form.',
          },
        ],
      },
      {
        id: 'set05-q2',
        number: 2,
        title: 'Complete Two-Equation System Point Proof',
        topicTag: 'Multi-Part Verification',
        marks: 4,
        calculator: 'no-calc',
        parts: [
          {
            kind: 'text',
            text: 'Consider the non-linear system of equations and the test point (3, 5):',
          },
          {
            kind: 'math',
            latex: '\\begin{cases} y - 5 = x(x - 3) \\\\ y + 1 = x(5 - x) \\end{cases}',
          },
          {
            kind: 'subpart',
            label: 'a) [2 marks]',
            text: 'Substitute (3, 5) into BOTH Equation 1 and Equation 2, showing LHS and RHS clearly for each.',
          },
          {
            kind: 'subpart',
            label: 'b) [2 marks]',
            text: 'State clearly which graph(s) the point (3, 5) lies on AND whether (3, 5) is a solution to the system.',
          },
        ],
      },
      {
        id: 'set05-q3',
        number: 3,
        title: 'Even-Sample Quartiles, IQR & Lower Outlier Check',
        topicTag: 'Sorting & Outlier Fences (Even n)',
        marks: 5,
        calculator: 'no-calc',
        parts: [
          {
            kind: 'text',
            text: 'Ten stem lengths (in cm) are measured below:',
          },
          {
            kind: 'dataset',
            label: 'Lengths (n = 10)',
            values: [44, 48, 12, 46, 52, 42, 50, 45, 49, 47],
            unit: 'cm',
          },
          {
            kind: 'subpart',
            label: 'a) [3 marks]',
            text: 'Sort the data and find the Median, Q₁, Q₃, and IQR using the exclusive median-split method. Include units.',
          },
          {
            kind: 'subpart',
            label: 'b) [2 marks]',
            text: 'Calculate BOTH the lower and upper outlier fences and state clearly whether any outliers exist.',
          },
        ],
      },
      {
        id: 'set05-q4',
        number: 4,
        title: 'Reverse Mean & Additive Shift Invariance',
        topicTag: 'Total Sum & Center vs. Spread',
        marks: 4,
        calculator: 'calc',
        parts: [
          {
            kind: 'subpart',
            label: 'a) [2 marks]',
            text: 'Six lap times (in seconds) have an exact mean of 54.5 seconds. Five of the lap times are 51, 56, 53, 58, and 52. Show your algebraic setup and find the sixth lap time with units.',
          },
          {
            kind: 'subpart',
            label: 'b) [2 marks]',
            text: 'A timing calibration subtracts 2.5 seconds from every lap time (y = x − 2.5). State the new Mean (with units) and explain in one sentence what happens to the Standard Deviation.',
          },
        ],
      },
    ],
  },
  {
    id: 'SET-06',
    label: 'Set #06',
    title: 'Mixed Daily Fluency — Cumulative Algebra & Statistics Check',
    topicScope: 'Algebra/Quadratics + Statistics',
    estimatedMinutes: 15,
    status: 'assigned',
    instructions:
      'Write Set #06 at the top of your notebook page. Watch every negative sign, transformation order, Σf denominator, and final unit.',
    problems: [
      {
        id: 'set06-q1',
        number: 1,
        title: 'Rational Quadratic — Full Sign & Domain Check',
        topicTag: 'Standard Form & Extraneous Roots',
        marks: 4,
        calculator: 'no-calc',
        parts: [
          {
            kind: 'text',
            text: 'Solve the following rational equation completely by hand. List excluded values first, rearrange cleanly to = 0 before solving, and verify your final answer against the domain restrictions.',
          },
          {
            kind: 'math',
            latex: '\\frac{6}{x - 4} - \\frac{x}{x + 4} = \\frac{48}{x^2 - 16}',
          },
        ],
      },
      {
        id: 'set06-q2',
        number: 2,
        title: 'Vertex Form Balancing (a = −2), Order & Range',
        topicTag: 'Completing the Square & Transformation Order',
        marks: 4,
        calculator: 'no-calc',
        parts: [
          {
            kind: 'text',
            text: 'Consider the quadratic function:',
          },
          {
            kind: 'math',
            latex: 'g(x) = -2x^2 - 12x - 13',
          },
          {
            kind: 'subpart',
            label: 'a) [2 marks]',
            text: 'Rewrite g(x) in vertex form a(x − h)² + k by completing the square. Watch the −2 factor carefully.',
          },
          {
            kind: 'subpart',
            label: 'b) [2 marks]',
            text: 'List the exact sequence of geometric transformations (in valid order) that maps y = x² onto g(x), and state the Range of g(x) in set notation.',
          },
        ],
      },
      {
        id: 'set06-q3',
        number: 3,
        title: 'Grouped Mean & Negative Linear SD Scaling',
        topicTag: 'Midpoints, 3 Sig Figs & |a| Scaling',
        marks: 5,
        calculator: 'calc',
        parts: [
          {
            kind: 'text',
            text: 'The table summarizes weekly study hours (h) for 36 students.',
          },
          {
            kind: 'table',
            headers: ['Weekly Study Time h (hours)', 'Frequency (f)'],
            rows: [
              ['0 ≤ h < 4', '5'],
              ['4 ≤ h < 8', '11'],
              ['8 ≤ h < 12', '12'],
              ['12 ≤ h < 16', '6'],
              ['16 ≤ h < 20', '2'],
            ],
          },
          {
            kind: 'subpart',
            label: 'a) [3 marks]',
            text: 'Find the class midpoints, show Σf and Σ(f · m) clearly, and estimate the mean weekly study time to 3 significant figures. Include units.',
          },
          {
            kind: 'subpart',
            label: 'b) [2 marks]',
            text: 'Minutes away from a 600-minute target are given by d = 600 − 60h. If the original standard deviation is SD_h = 4.1 hours, find the new standard deviation SD_d in minutes.',
          },
        ],
      },
      {
        id: 'set06-q4',
        number: 4,
        title: 'Stats Bug Check & Circular Sector Optimization Units',
        topicTag: 'Σf Check & Exact Units',
        marks: 4,
        calculator: 'no-calc',
        parts: [
          {
            kind: 'subpart',
            label: 'a) [2 marks]',
            text: 'For 25 measurements (cm) with midpoints 5, 15, 25, 35 and frequencies 4, 9, 8, 4, a student wrote the steps below. Identify where the error begins, explain why, and calculate the true estimated mean to 3 significant figures with units.',
          },
          {
            kind: 'steps',
            steps: [
              { stepNum: 1, latex: '\\text{Midpoints: } 5,\\; 15,\\; 25,\\; 35' },
              {
                stepNum: 2,
                latex: '\\sum(f \\cdot m) = 4(5) + 9(15) + 8(25) + 4(35) = 495',
              },
              {
                stepNum: 3,
                latex: '\\bar{x} \\approx \\frac{495}{4} = 123.75\\text{ cm}',
              },
            ],
          },
          {
            kind: 'subpart',
            label: 'b) [2 marks]',
            text: 'A circular-sector dog park uses 80 meters of fencing along two radii r and one arc length s (so 2r + s = 80), with area A = ½rs. Express A(r) in terms of r, find optimal r and s, and calculate the maximum area. Include exact units on every answer.',
          },
        ],
      },
    ],
  },
];
