import '@testing-library/jest-dom/vitest';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import { ASSIGNED_SETS } from '../assignedSets';
import { AssignedSetsView } from './AssignedSetsView';

afterEach(() => {
  cleanup();
});

describe('AssignedSetsView', () => {
  it('defaults to active assigned Set #02 as problems-only with zero worked solutions or feedback', () => {
    render(<AssignedSetsView sets={ASSIGNED_SETS} />);

    expect(screen.getByText('Set #02')).toBeInTheDocument();
    expect(screen.getByText('Assigned — Problems Only')).toBeInTheDocument();
    expect(
      screen.getByText(/Completing the Square Balancing/i),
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

  it('switches to Set #01 and renders anonymous math-only feedback and worked solutions', () => {
    render(<AssignedSetsView sets={ASSIGNED_SETS} />);

    fireEvent.click(screen.getByRole('button', { name: /Set #01 · Reviewed/i }));

    expect(screen.getByText(/Graded Review \(2026-12-11\)/)).toBeInTheDocument();
    expect(
      screen.getByText(/always set quadratic equations equal to 0/i),
    ).toBeInTheDocument();
    expect(screen.getByText('Solid')).toBeInTheDocument();
    expect(screen.getByText('Needs Review')).toBeInTheDocument();
    expect(screen.getAllByText(/Worked Solution & Trap Check/)).toHaveLength(4);
    expect(
      screen.queryByText(/Pre-Submit Exam-Hygiene Checklist/i),
    ).not.toBeInTheDocument();
  });
});
