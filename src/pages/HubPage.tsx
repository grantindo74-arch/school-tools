import { ASSIGNED_SETS } from '../tools/math9/assignedSets';

interface HubPageProps {
  onNavigate: (hashRoute: string) => void;
}

export function HubPage({ onNavigate }: HubPageProps) {
  const activeSet =
    ASSIGNED_SETS.find((s) => s.status === 'assigned') ?? ASSIGNED_SETS[0];

  return (
    <main className="container">
      <section className="hub-hero">
        <h1>School Tools</h1>
        <p>
          Focused, paper-first high-school fluency labs. Read clean exam-style
          problems on screen, work every step by hand in your notebook, and
          review line-by-line procedural feedback.
        </p>
      </section>

      <section className="course-grid" aria-label="Available courses">
        <a
          href="#/math-9"
          className="course-card course-card-active"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('#/math-9');
          }}
        >
          <div>
            <span className="pill pill-accent">
              Active · {activeSet ? activeSet.label : 'Ready'}
            </span>
            <h2>Grade 9 Honors Math</h2>
            <p>
              15-minute daily fluency drills targeting negative distribution,
              compound substitution, completing the square, transformation
              order, and core descriptive statistics.
            </p>
          </div>
          <span className="card-cta">Open Fluency Lab →</span>
        </a>

        <div className="course-card course-card-muted" aria-disabled="true">
          <div>
            <span className="pill pill-muted">Planned</span>
            <h2>Grade 11 Coursework</h2>
            <p>
              Space reserved for future Grade 11 study and procedural drill
              modules.
            </p>
          </div>
          <span className="pill pill-muted">Coming later</span>
        </div>
      </section>
    </main>
  );
}
