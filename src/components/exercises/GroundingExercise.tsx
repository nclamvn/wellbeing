"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Check } from "lucide-react";
import type { ExerciseStep } from "@/types/exercise";

interface GroundingExerciseProps {
  steps: ExerciseStep[];
  onComplete: () => void;
}

export function GroundingExercise({ steps, onComplete }: GroundingExerciseProps) {
  const [currentStep, setCurrentStep] = useState(0);
  const [completed, setCompleted] = useState<boolean[]>(new Array(steps.length).fill(false));

  const handleMark = () => {
    const next = [...completed];
    next[currentStep] = true;
    setCompleted(next);

    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      onComplete();
    }
  };

  return (
    <div className="space-y-6">
      {steps.map((step, i) => (
        <Card
          key={i}
          className={`transition-all ${
            i === currentStep
              ? "ring-2 ring-sage/30 bg-cream"
              : completed[i]
              ? "opacity-60"
              : "opacity-40"
          }`}
        >
          <div className="flex items-start gap-3">
            <div
              className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                completed[i] ? "bg-success text-white" : "bg-warm-gray-light/30 text-warm-gray"
              }`}
            >
              {completed[i] ? <Check size={16} /> : <span className="text-sm font-medium">{i + 1}</span>}
            </div>
            <p className="text-base pt-1">{step.instruction}</p>
          </div>
        </Card>
      ))}

      {!completed.every(Boolean) && (
        <Button size="lg" onClick={handleMark}>
          {currentStep === steps.length - 1 ? "Hoàn tất" : "Xong bước này"}
        </Button>
      )}
    </div>
  );
}
