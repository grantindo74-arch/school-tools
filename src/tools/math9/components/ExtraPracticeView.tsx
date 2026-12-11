import { useState, type FormEvent } from 'react';
import { TimerBar } from '../../../components/TimerBar';
import { decodeSetCode, encodeSetCode, randomSeed, type SetMode } from '../../../math/prng';
import {
  generateExtraPracticeSet,
  type ExtraPracticeSet,
} from '../generators/extraPractice';
import { HygieneChecklist } from './HygieneChecklist';
import { ProblemCard } from './ProblemCard';

const MODE_OPTIONS: { mode: SetMode; label: string }[] = [
  { mode: 'ALG', label: 'Algebra & Quadratics (15m)' },
  { mode: 'STAT', label: 'Statistics (15m)' },
  { mode: 'MIX', label: 'Mixed (15m)' },
  { mode: '1QA', label: '1 Problem: Algebra' },
  { mode: '1QS', label: '1 Problem: Statistics' },
];

export function ExtraPracticeView() {
  const [mode, setMode] = useState<SetMode>('MIX');
  const [practiceSet, setPracticeSet] = useState<ExtraPracticeSet>(() =>
    generateExtraPracticeSet(encodeSetCode('MIX', 4821)),
  );
  const [lookupInput, setLookupInput] = useState('');
  const [lookupError, setLookupError] = useState('');
  const [showSolutions, setShowSolutions] = useState(false);

  const handleModeChange = (nextMode: SetMode) => {
    setMode(nextMode);
    setLookupError('');
    setShowSolutions(false);
    setPracticeSet(generateExtraPracticeSet(encodeSetCode(nextMode, randomSeed())));
  };

  const handleNewSet = () => {
    setLookupError('');
    setShowSolutions(false);
    setPracticeSet(generateExtraPracticeSet(encodeSetCode(mode, randomSeed())));
  };

  const handleLoadSet = (e: FormEvent) => {
    e.preventDefault();
    const decoded = decodeSetCode(lookupInput);
    if (!decoded) {
      setLookupError('Enter a valid Set # like H9-MIX-4821 or H9-STAT-1920.');
      return;
    }
    setLookupError('');
    setMode(decoded.mode);
    setShowSolutions(false);
    setPracticeSet(generateExtraPracticeSet(decoded.code));
  };

  return (
    <div>
      <div className="toolbar no-print">
        <div className="control-group" aria-label="Extra practice mode">
          {MODE_OPTIONS.map((opt) => (
            <button
              key={opt.mode}
              type="button"
              className={`btn ${mode === opt.mode ? 'btn-active' : ''}`}
              onClick={() => handleModeChange(opt.mode)}
            >
              {opt.label}
            </button>
          ))}
        </div>

        <div className="control-group">
          <button
            type="button"
            className="btn btn-primary"
            onClick={handleNewSet}
          >
            New Set
          </button>
          <TimerBar defaultMinutes={practiceSet.estimatedMinutes} />
          <button
            type="button"
            className="btn"
            onClick={() => window.print()}
          >
            Print / Save PDF
          </button>
        </div>
      </div>

      <form className="toolbar no-print" onSubmit={handleLoadSet}>
        <div className="control-group">
          <label htmlFor="set-lookup-input">
            <strong>Load Set #:</strong>
          </label>
          <input
            id="set-lookup-input"
            type="text"
            className="text-input"
            placeholder="e.g. H9-MIX-4821"
            value={lookupInput}
            onChange={(e) => setLookupInput(e.target.value)}
          />
          <button type="submit" className="btn">
            Load
          </button>
          {lookupError && <span className="error-msg">{lookupError}</span>}
        </div>

        <button
          type="button"
          className="btn"
          aria-expanded={showSolutions}
          onClick={() => setShowSolutions((prev) => !prev)}
        >
          {showSolutions
            ? 'Hide Worked Solutions & Trap Notes'
            : 'Show Worked Solutions & Trap Notes'}
        </button>
      </form>

      <section className="sheet-header">
        <div className="sheet-meta-row">
          <div className="control-group">
            <span className="set-badge" data-testid="extra-set-code">
              {practiceSet.code}
            </span>
            <span className="pill pill-accent">Extra Practice</span>
          </div>
          <span className="pill pill-muted">
            ~{practiceSet.estimatedMinutes} min · {practiceSet.totalMarks} marks
          </span>
        </div>
        <h2>{practiceSet.title}</h2>
        <p className="sheet-rules">
          Write <strong>{practiceSet.code}</strong> at the top of your notebook
          page. Round non-exact answers to 3 significant figures unless
          otherwise indicated and include units.
        </p>
      </section>

      <div className="problem-list">
        {practiceSet.problems.map((item) => (
          <ProblemCard
            key={`${practiceSet.code}-${item.prompt.id}`}
            problem={item.prompt}
            solution={showSolutions ? item.solution : undefined}
          />
        ))}
      </div>

      <HygieneChecklist resetKey={practiceSet.code} />
    </div>
  );
}
