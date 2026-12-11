import { useState } from 'react';

const CHECKLIST_ITEMS = [
  'Units & legibility: wrote clear units on every contextual answer and checked that digits (like 900 vs 90) cannot be misread.',
  'Answered every sub-part: tested BOTH equations, found BOTH outlier fences, or stated BOTH ± branches.',
  'Transcription & rounding: re-read final answers for stray variable typos and rounded non-exact decimals to 3 significant figures.',
  'Sign & domain guards: double-checked negative distribution, extraneous roots, leading factor a ≠ 1 balancing, and sorted data order.',
];

interface HygieneChecklistProps {
  resetKey: string;
}

export function HygieneChecklist({ resetKey }: HygieneChecklistProps) {
  const [checked, setChecked] = useState<Record<number, boolean>>({});
  const [prevKey, setPrevKey] = useState(resetKey);

  if (prevKey !== resetKey) {
    setPrevKey(resetKey);
    setChecked({});
  }

  return (
    <section className="checklist-card" aria-label="Pre-Submit Exam-Hygiene Checklist">
      <h3>Pre-Submit Exam-Hygiene Checklist (Before Photographing Work)</h3>
      <div className="checklist-items">
        {CHECKLIST_ITEMS.map((label, idx) => (
          <label key={idx} className="checklist-item">
            <input
              type="checkbox"
              checked={Boolean(checked[idx])}
              onChange={() =>
                setChecked((prev) => ({ ...prev, [idx]: !prev[idx] }))
              }
            />
            <span>{label}</span>
          </label>
        ))}
      </div>
    </section>
  );
}
