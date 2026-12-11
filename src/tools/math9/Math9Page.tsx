import { useState } from 'react';
import { AssignedSetsView } from './components/AssignedSetsView';
import { ExtraPracticeView } from './components/ExtraPracticeView';

type Math9Tab = 'assigned' | 'extra';

export function Math9Page() {
  const [activeTab, setActiveTab] = useState<Math9Tab>('assigned');

  return (
    <main className="container">
      <header className="page-header">
        <div>
          <h1>Grade 9 Honors Math — Fluency Lab</h1>
          <p>
            Paper-first procedural drills built for notebook work. Solve by
            hand, check the hygiene list, and upload photos for line-by-line
            review.
          </p>
        </div>
      </header>

      <div className="tab-bar no-print" role="tablist" aria-label="Practice mode tabs">
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'assigned'}
          className={`tab-btn ${activeTab === 'assigned' ? 'tab-btn-active' : ''}`}
          onClick={() => setActiveTab('assigned')}
        >
          Assigned Daily Sets
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'extra'}
          className={`tab-btn ${activeTab === 'extra' ? 'tab-btn-active' : ''}`}
          onClick={() => setActiveTab('extra')}
        >
          Extra Practice Generator
        </button>
      </div>

      {activeTab === 'assigned' ? <AssignedSetsView /> : <ExtraPracticeView />}
    </main>
  );
}
