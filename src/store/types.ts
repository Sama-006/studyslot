export type Confidence = 'Low' | 'Medium' | 'High';

export type Exam = {
  id: string;
  name: string;
  date: string; // YYYY-MM-DD
  topics: string[];
  planned: boolean;
  hoursPerDay?: number;
};

export type SessionStatus = 'upcoming' | 'done' | 'skipped';

export type Session = {
  id: string;
  examId: string;
  topic: string;
  date: string; // YYYY-MM-DD
  start: string; // HH:MM
  minutes: number;
  status: SessionStatus;
};

export type PlanInput = {
  examId: string;
  hoursPerDay: number;
  confidence: Record<string, Confidence>;
};
