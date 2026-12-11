import { useEffect, useState } from 'react';

interface TimerBarProps {
  defaultMinutes: number;
}

export function TimerBar({ defaultMinutes }: TimerBarProps) {
  const initialSeconds = defaultMinutes * 60;
  const [secondsLeft, setSecondsLeft] = useState(initialSeconds);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    setSecondsLeft(defaultMinutes * 60);
    setRunning(false);
  }, [defaultMinutes]);

  useEffect(() => {
    if (!running) {
      return;
    }
    const id = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setRunning(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [running]);

  const mins = String(Math.floor(secondsLeft / 60)).padStart(2, '0');
  const secs = String(secondsLeft % 60).padStart(2, '0');

  return (
    <div className="control-group no-print" aria-label="Optional practice timer">
      <span className="pill pill-muted">Timer</span>
      <span className="timer-readout" data-testid="timer-readout">
        {mins}:{secs}
      </span>
      <button
        type="button"
        className="btn"
        onClick={() => setRunning((prev) => !prev)}
      >
        {running ? 'Pause' : 'Start'}
      </button>
      <button
        type="button"
        className="btn"
        onClick={() => {
          setRunning(false);
          setSecondsLeft(initialSeconds);
        }}
      >
        Reset
      </button>
    </div>
  );
}
