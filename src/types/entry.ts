import type { EmotionSelection } from "./emotion";

export interface JournalEntry {
  id?: number;
  createdAt: Date;
  updatedAt: Date;
  emotions: EmotionSelection[];
  tags: string[];
  content: string;
  heavinessBefore: number;   // 1-10
  heavinessAfter?: number;   // 1-10
  sessionId?: string;
  aiResponseSummary?: string;
  helpful?: boolean;
  whatHelped?: string[];
}
