export type ExerciseType = "breathing" | "grounding" | "emotion-naming" | "self-compassion" | "three-things";

export interface Exercise {
  id: string;
  type: ExerciseType;
  title: string;
  description: string;
  duration: string;        // e.g., "3-5 phút"
  icon: string;
  steps?: ExerciseStep[];
}

export interface ExerciseStep {
  instruction: string;
  duration?: number;       // seconds
  type?: "inhale" | "hold" | "exhale" | "pause" | "text";
}
