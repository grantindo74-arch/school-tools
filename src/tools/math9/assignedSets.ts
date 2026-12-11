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
    status: 'assigned',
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
  },
];
