export interface AIMessage {
  role: "user" | "assistant";
  content: string;
}

export interface AIRequest {
  messages: AIMessage[];
  emotionContext?: string;
  responseStyle?: string;
  sessionType?: string;
}

export interface AIStreamChunk {
  type: "text" | "done" | "error";
  content: string;
}

export interface SafetyCheck {
  isCrisis: boolean;
  keywords: string[];
  severity: "low" | "medium" | "high";
}
