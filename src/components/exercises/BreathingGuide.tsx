"use client";

import { useState, useEffect, useCallback } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/Button";
import type { ExerciseStep } from "@/types/exercise";

interface BreathingGuideProps {
  steps: ExerciseStep[];
  cycles?: number;
  onComplete: () => void;
}

export function BreathingGuide({ steps, cycles = 4, onComplete }: BreathingGuideProps) {
  const [isRunning, setIsRunning] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);
  const [currentCycle, setCurrentCycle] = useState(1);
  const [timer, setTimer] = useState(0);

  const step = steps[currentStep];
  const duration = step?.duration ?? 4;

  const tick = useCallback(() => {
    setTimer((t) => {
      if (t >= duration) {
        // Next step
        const nextStep = currentStep + 1;
        if (nextStep >= steps.length) {
          // Next cycle
          if (currentCycle >= cycles) {
            setIsRunning(false);
            onComplete();
            return 0;
          }
          setCurrentCycle((c) => c + 1);
          setCurrentStep(0);
        } else {
          setCurrentStep(nextStep);
        }
        return 0;
      }
      return t + 1;
    });
  }, [currentStep, currentCycle, cycles, duration, steps.length, onComplete]);

  useEffect(() => {
    if (!isRunning) return;
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [isRunning, tick]);

  const circleScale = step?.type === "inhale" ? 1.5 : step?.type === "exhale" ? 0.8 : 1.2;

  return (
    <div className="flex flex-col items-center gap-8">
      <div className="relative">
        <motion.div
          animate={{
            scale: isRunning ? circleScale : 1,
          }}
          transition={{ duration: duration, ease: "easeInOut" }}
          className="w-40 h-40 rounded-full bg-sage/20 flex items-center justify-center"
        >
          <motion.div
            animate={{
              scale: isRunning ? circleScale * 0.9 : 0.9,
            }}
            transition={{ duration: duration, ease: "easeInOut" }}
            className="w-28 h-28 rounded-full bg-sage/30 flex items-center justify-center"
          >
            <span className="text-2xl font-semibold text-sage">
              {isRunning ? duration - timer : ""}
            </span>
          </motion.div>
        </motion.div>
      </div>

      <div className="text-center">
        <p className="text-lg font-medium">
          {isRunning ? step?.instruction : "Sẵn sàng?"}
        </p>
        {isRunning && (
          <p className="text-sm text-warm-gray mt-1">
            Vòng {currentCycle}/{cycles}
          </p>
        )}
      </div>

      <Button
        size="lg"
        variant={isRunning ? "secondary" : "primary"}
        onClick={() => {
          if (isRunning) {
            setIsRunning(false);
            setCurrentStep(0);
            setCurrentCycle(1);
            setTimer(0);
          } else {
            setIsRunning(true);
          }
        }}
      >
        {isRunning ? "Dừng lại" : "Bắt đầu"}
      </Button>
    </div>
  );
}
