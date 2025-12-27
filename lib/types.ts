export type ContextOption =
  | "Student"
  | "Employed professional"
  | "Entrepreneur / Founder"
  | "Specialist (doctor, engineer, etc.)"
  | "Other";

export type ResourceOption =
  | "Time"
  | "Energy"
  | "Money"
  | "Skills"
  | "People / connections"
  | "Other";

export type BlockerOption =
  | "Laziness"
  | "Fear of failure"
  | "Procrastination"
  | "Perfectionism"
  | "Self-doubt"
  | "Other";

export interface SessionAnswers {
  context: ContextOption | "";
  contextOther: string;
  directions: string;
  postponing: string;
  fear: string;
  trueIn3Months: string;
  resource: ResourceOption | "";
  resourceOther: string;
  blocker: BlockerOption | "";
  blockerOther: string;
  outcome30: string;
  action7days: string;
  avoidingDecision: string;
}

export interface SessionData {
  answers: SessionAnswers;
  createdAt: string;
}

export interface SessionDraft {
  answers: SessionAnswers;
  currentStep: number;
  updatedAt: string;
}

export interface AnalysisSection {
  title: string;
  items: string[];
}

export type AnalysisData = AnalysisSection[];

export interface HistoryItem {
  id: string;
  createdAt: string;
  contextLabel: string;
  answers: SessionAnswers;
  analysis: AnalysisData;
}
