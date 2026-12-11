export type CalculatorPolicy = 'no-calc' | 'calc';

export type PromptPart =
  | { kind: 'text'; text: string }
  | { kind: 'math'; latex: string }
  | { kind: 'subpart'; label: string; text: string; latex?: string }
  | { kind: 'steps'; intro?: string; steps: { stepNum: number; latex: string }[] }
  | { kind: 'table'; caption?: string; headers: string[]; rows: string[][] }
  | { kind: 'dataset'; label?: string; values: number[]; unit: string };

export interface ProblemPrompt {
  id: string;
  number: number;
  title: string;
  topicTag: string;
  marks: number;
  calculator: CalculatorPolicy;
  parts: PromptPart[];
}

export interface SolutionStep {
  label?: string;
  text?: string;
  latex?: string;
}

export interface WorkedSolution {
  steps: SolutionStep[];
  finalAnswerLatex: string;
  trapNotes: string[];
}

export interface ProblemFeedback {
  problemId: string;
  status: 'solid' | 'minor-slip' | 'needs-review';
  whatWorked: string;
  proceduralNote: string;
}

export interface AssignedSetReview {
  reviewedDate: string;
  focusTakeaway: string;
  problemFeedback: ProblemFeedback[];
  solutions: Record<string, WorkedSolution>;
}

export interface AssignedSet {
  id: string;
  label: string;
  title: string;
  topicScope: string;
  estimatedMinutes: number;
  status: 'assigned' | 'reviewed';
  instructions?: string;
  problems: ProblemPrompt[];
  review?: AssignedSetReview;
}

export interface GeneratedProblem {
  prompt: ProblemPrompt;
  solution: WorkedSolution;
  meta?: Record<string, number | string | boolean | number[]>;
}
