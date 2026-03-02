export type SessionType = "quick-release" | "deep-write" | "check-in";

export type SessionStep =
  | "emotion-select"
  | "tags"
  | "heaviness-before"
  | "writing"
  | "ai-response"
  | "closing"
  | "exercise";

export interface SessionConfig {
  type: SessionType;
  label: string;
  description: string;
  steps: SessionStep[];
  icon: string;
}

export interface Session {
  id: string;
  type: SessionType;
  startedAt: Date;
  completedAt?: Date;
  currentStep: number;
  entryId?: number;
}

export interface SessionState {
  session: Session;
  step: SessionStep;
  emotions: import("./emotion").EmotionSelection[];
  tags: string[];
  heavinessBefore: number;
  content: string;
  aiResponse: string;
  heavinessAfter: number;
  whatHelped: string[];
}
