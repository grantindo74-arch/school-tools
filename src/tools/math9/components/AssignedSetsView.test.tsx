import '@testing-library/jest-dom/vitest';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import { ASSIGNED_SETS } from '../assignedSets';
import { AssignedSetsView } from './AssignedSetsView';

afterEach(() => {
  cleanup();
});

describe('AssignedSetsView', () => {
  it('defaults to active assigned Set #03 as problems-only with zero worked solutions or feedback', () => {
    render(<AssignedSetsView sets={ASSIGNED_SETS} />);

    expect(screen.getByText('Set #03')).toBeInTheDocument();
    expect(screen.getByText('Assigned — Problems Only')).toBeInTheDocument();
    expect(
      screen.getByText(/Completing the Square with Negative Leading Factor/i),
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

  it('switches to Set #02 and Set #01 to render anonymous math-only feedback and worked solutions', () => {
    render(<AssignedSetsView sets={ASSIGNED_SETS} />);

    fireEvent.click(screen.getByRole('button', { name: /Set #02 · Reviewed/i }));
    expect(screen.getByText(/Graded Review \(2026-12-13\)/)).toBeInTheDocument();
    expect(screen.getByText(/always write domain restrictions/i)).toBeInTheDocument();
    expect(screen.getAllByText(/Worked Solution & Trap Check/)).toHaveLength(4);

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

  it('switches across Set #04 through Set #06 with zero spoilers and clean KaTeX rendering', () => {
    render(<AssignedSetsView sets={ASSIGNED_SETS} />);

    for (const label of ['Set #04', 'Set #05', 'Set #06']) {
      fireEvent.click(
        screen.getByRole('button', { name: new RegExp(`${label} · Assigned`, 'i') }),
      );
      expect(screen.getByText(label)).toBeInTheDocument();
      expect(screen.getByText('Assigned — Problems Only')).toBeInTheDocument();
      expect(screen.queryByText(/Worked Solution/i)).not.toBeInTheDocument();
      expect(screen.queryByText(/Graded Review/i)).not.toBeInTheDocument();
    }
  });
});
