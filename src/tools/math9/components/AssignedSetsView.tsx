import { useState } from 'react';
import { TimerBar } from '../../../components/TimerBar';
import { ASSIGNED_SETS } from '../assignedSets';
import type { AssignedSet } from '../types';
import { HygieneChecklist } from './HygieneChecklist';
import { ProblemCard } from './ProblemCard';

interface AssignedSetsViewProps {
  sets?: AssignedSet[];
}

export function AssignedSetsView({ sets = ASSIGNED_SETS }: AssignedSetsViewProps) {
  const defaultSet = sets.find((s) => s.status === 'assigned') ?? sets[0];
  const [selectedId, setSelectedId] = useState<string>(defaultSet?.id ?? '');

  const activeSet = sets.find((s) => s.id === selectedId) ?? defaultSet;
  if (!activeSet) {
    return <p>No assigned sets available yet.</p>;
  }

  const totalMarks = activeSet.problems.reduce((sum, p) => sum + p.marks, 0);
  const isReviewed = activeSet.status === 'reviewed' && Boolean(activeSet.review);

  return (
    <div>
      <div className="toolbar no-print">
        <div className="control-group" aria-label="Select assigned set">
          {sets.map((s) => (
            <button
              key={s.id}
              type="button"
              className={`btn ${s.id === activeSet.id ? 'btn-active' : ''}`}
              onClick={() => setSelectedId(s.id)}
            >
              {s.label} · {s.status === 'reviewed' ? 'Reviewed' : 'Assigned'}
            </button>
          ))}
        </div>
        <div className="control-group">
          <TimerBar defaultMinutes={activeSet.estimatedMinutes} />
          <button
            type="button"
            className="btn"
            onClick={() => window.print()}
          >
            Print / Save PDF
          </button>
        </div>
      </div>

      <section className="sheet-header">
        <div className="sheet-meta-row">
          <div className="control-group">
            <span className="set-badge">{activeSet.label}</span>
            <span className="pill pill-accent">{activeSet.topicScope}</span>
            <span
              className={`pill ${
                isReviewed ? 'pill-calc' : 'pill-warn'
              }`}
            >
              {isReviewed ? 'Reviewed' : 'Assigned — Problems Only'}
            </span>
          </div>
          <span className="pill pill-muted">
            ~{activeSet.estimatedMinutes} min · {totalMarks} marks
          </span>
        </div>
        <h2>{activeSet.title}</h2>
        <p className="sheet-rules">
          {activeSet.instructions ??
            'Show all working clearly in your notebook. Round non-exact answers to 3 significant figures unless otherwise indicated and include units.'}
        </p>
      </section>

      {isReviewed && activeSet.review && (
        <section className="review-banner" aria-label="Graded review summary">
          <h3>
            Graded Review ({activeSet.review.reviewedDate}) — Focus Takeaway
          </h3>
          <p>{activeSet.review.focusTakeaway}</p>
        </section>
      )}

      <div className="problem-list">
        {activeSet.problems.map((problem) => {
          const feedback =
            isReviewed && activeSet.review
              ? activeSet.review.problemFeedback.find(
                  (f) => f.problemId === problem.id,
                )
              : undefined;
          const solution =
            isReviewed && activeSet.review
              ? activeSet.review.solutions[problem.id]
              : undefined;

          return (
            <ProblemCard
              key={problem.id}
              problem={problem}
              feedback={feedback}
              solution={solution}
            />
          );
        })}
      </div>

      {!isReviewed && <HygieneChecklist resetKey={activeSet.id} />}
    </div>
  );
}
