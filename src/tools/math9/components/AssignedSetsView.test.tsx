import '@testing-library/jest-dom/vitest';
import { cleanup, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import { ASSIGNED_SETS } from '../assignedSets';
import type { AssignedSet } from '../types';
import { AssignedSetsView } from './AssignedSetsView';

afterEach(() => {
  cleanup();
});

describe('AssignedSetsView', () => {
  it('renders Set #01 as problems-only with zero worked solutions or feedback', () => {
    render(<AssignedSetsView sets={ASSIGNED_SETS} />);

    expect(screen.getByText('Set #01')).toBeInTheDocument();
    expect(screen.getByText('Assigned — Problems Only')).toBeInTheDocument();
    expect(
      screen.getByText(/Rational Quadratic Equation/i),
    ).toBeInTheDocument();
    expect(
      screen.getByText(/Pre-Submit Exam-Hygiene Checklist/i),
    ).toBeInTheDocument();

    expect(
      screen.queryByText(/Worked Solution/i),
    ).not.toBeInTheDocument();
    expect(
      screen.queryByText(/Graded Review/i),
    ).not.toBeInTheDocument();
  });

  it('renders anonymous math-only feedback and worked solutions when status is reviewed', () => {
    const mockReviewed: AssignedSet[] = [
      {
        ...ASSIGNED_SETS[0],
        status: 'reviewed',
        review: {
          reviewedDate: '2026-12-12',
          focusTakeaway:
            'Keep negative distribution signs explicit on every line before combining like terms.',
          problemFeedback: [
            {
              problemId: 'set01-q1',
              status: 'minor-slip',
              whatWorked: 'Cleared the LCD cleanly and spotted the restriction.',
              proceduralNote: 'Flipped -x(-2) to -2x on the expansion line.',
            },
          ],
          solutions: {
            'set01-q1': {
              steps: [{ label: 'Expansion', latex: '3(x+2) - x(x-2) = 12' }],
              finalAnswerLatex: 'x = 3',
              trapNotes: ['Check extraneous root x = 2.'],
            },
          },
        },
      },
    ];

    render(<AssignedSetsView sets={mockReviewed} />);

    expect(screen.getByText(/Graded Review \(2026-12-12\)/)).toBeInTheDocument();
    expect(
      screen.getByText(/Keep negative distribution signs explicit/),
    ).toBeInTheDocument();
    expect(screen.getByText(/Minor Slip/)).toBeInTheDocument();
    expect(screen.getByText(/Worked Solution & Trap Check/)).toBeInTheDocument();
    expect(
      screen.queryByText(/Pre-Submit Exam-Hygiene Checklist/i),
    ).not.toBeInTheDocument();
  });
});
