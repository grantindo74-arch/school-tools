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
    status: 'assigned',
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
  },
];
