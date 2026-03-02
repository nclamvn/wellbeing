export type EmotionCategory = "joy" | "sadness" | "anger" | "fear" | "surprise" | "disgust" | "trust" | "anticipation";

export interface Emotion {
  id: string;
  label: string;          // Vietnamese label
  category: EmotionCategory;
  color: string;
  icon?: string;
}

export interface EmotionSelection {
  emotionId: string;
  intensity: number;       // 1-10
}
