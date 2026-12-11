import { MathBlock } from '../../../components/MathBlock';
import type {
  ProblemFeedback,
  ProblemPrompt,
  WorkedSolution,
} from '../types';

interface ProblemCardProps {
  problem: ProblemPrompt;
  feedback?: ProblemFeedback;
  solution?: WorkedSolution;
}

const FEEDBACK_BADGE: Record<
  ProblemFeedback['status'],
  { label: string; className: string }
> = {
  solid: { label: 'Solid', className: 'pill pill-calc' },
  'minor-slip': { label: 'Minor Slip', className: 'pill pill-warn' },
  'needs-review': { label: 'Needs Review', className: 'pill pill-nocalc' },
};

export function ProblemCard({ problem, feedback, solution }: ProblemCardProps) {
  return (
    <article className="problem-card">
      <header className="problem-header">
        <div className="problem-title-wrap">
          <span className="problem-number">Q{problem.number}.</span>
          <h3 className="problem-title">{problem.title}</h3>
        </div>
        <div className="problem-badges">
          <span className="pill pill-muted">{problem.topicTag}</span>
          <span className="pill pill-accent">[{problem.marks} marks]</span>
          {problem.calculator === 'no-calc' ? (
            <span className="pill pill-nocalc">No Calculator</span>
          ) : (
            <span className="pill pill-calc">Calculator Allowed</span>
          )}
        </div>
      </header>

      <div className="problem-body">
        {problem.parts.map((part, idx) => {
          switch (part.kind) {
            case 'text':
              return <p key={idx}>{part.text}</p>;
            case 'math':
              return <MathBlock key={idx} latex={part.latex} display />;
            case 'subpart':
              return (
                <div key={idx} className="subpart">
                  <p>
                    <span className="subpart-label">{part.label}</span>
                    {part.text}
                  </p>
                  {part.latex && <MathBlock latex={part.latex} display />}
                </div>
              );
            case 'steps':
              return (
                <div key={idx} className="steps-box">
                  {part.intro && <p>{part.intro}</p>}
                  {part.steps.map((s) => (
                    <div key={s.stepNum} className="student-step-row">
                      <span className="student-step-num">Step {s.stepNum}:</span>
                      <MathBlock latex={s.latex} />
                    </div>
                  ))}
                </div>
              );
            case 'dataset':
              return (
                <div key={idx} className="dataset-box">
                  {part.label ? `${part.label}: ` : ''}
                  {part.values.join(', ')} ({part.unit})
                </div>
              );
            case 'table':
              return (
                <div key={idx}>
                  {part.caption && <p>{part.caption}</p>}
                  <table className="data-table">
                    <thead>
                      <tr>
                        {part.headers.map((h) => (
                          <th key={h}>{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {part.rows.map((row, rIdx) => (
                        <tr key={rIdx}>
                          {row.map((cell, cIdx) => (
                            <td key={cIdx}>{cell}</td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              );
          }
        })}
      </div>

      {feedback && (
        <section className="feedback-box" aria-label="Procedural feedback">
          <p>
            <span className={FEEDBACK_BADGE[feedback.status].className}>
              {FEEDBACK_BADGE[feedback.status].label}
            </span>
          </p>
          <p>
            <strong>What worked:</strong> {feedback.whatWorked}
          </p>
          <p>
            <strong>Procedural note:</strong> {feedback.proceduralNote}
          </p>
        </section>
      )}

      {solution && (
        <section className="solution-box" aria-label="Worked solution">
          <h4>Worked Solution &amp; Trap Check</h4>
          {solution.steps.map((step, sIdx) => (
            <div key={sIdx} className="solution-step">
              {step.label && (
                <div className="solution-step-label">{step.label}:</div>
              )}
              {step.text && <div>{step.text}</div>}
              {step.latex && <MathBlock latex={step.latex} display />}
            </div>
          ))}
          <div className="solution-step">
            <div className="solution-step-label">Final Answer:</div>
            <MathBlock latex={solution.finalAnswerLatex} display />
          </div>
          {solution.trapNotes.length > 0 && (
            <ul className="trap-list">
              {solution.trapNotes.map((note, nIdx) => (
                <li key={nIdx}>{note}</li>
              ))}
            </ul>
          )}
        </section>
      )}
    </article>
  );
}
