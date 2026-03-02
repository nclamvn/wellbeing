"use client";

import { useParams, useRouter } from "next/navigation";
import { useState } from "react";
import { Header } from "@/components/layout/Header";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { BreathingGuide } from "@/components/exercises/BreathingGuide";
import { GroundingExercise } from "@/components/exercises/GroundingExercise";
import { getExerciseById } from "@/lib/constants/exercises";

export default function ExercisePage() {
  const params = useParams();
  const router = useRouter();
  const [done, setDone] = useState(false);

  const exercise = getExerciseById(params.exerciseId as string);

  if (!exercise) {
    return (
      <div>
        <Header showBack title="Bài tập" />
        <div className="px-4 py-12 text-center text-warm-gray">
          Không tìm thấy bài tập
        </div>
      </div>
    );
  }

  const handleComplete = () => setDone(true);

  return (
    <div className="min-h-dvh max-w-lg mx-auto">
      <Header showBack title={exercise.title} />

      <div className="px-4 pb-8">
        {done ? (
          <div className="text-center space-y-4 pt-12">
            <div className="text-4xl">✨</div>
            <p className="text-lg font-medium">Tuyệt vời!</p>
            <p className="text-warm-gray text-sm">
              Bạn đã hoàn thành bài tập. Hãy dành thêm vài giây cảm nhận sự thay đổi.
            </p>
            <div className="space-y-2 pt-4">
              <Button size="lg" onClick={() => router.push("/toolbox")}>
                Về công cụ
              </Button>
              <Button size="lg" variant="ghost" onClick={() => router.push("/home")}>
                Về trang chủ
              </Button>
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            <p className="text-warm-gray text-sm text-center">{exercise.description}</p>

            {exercise.type === "breathing" && exercise.steps && (
              <BreathingGuide steps={exercise.steps} onComplete={handleComplete} />
            )}

            {exercise.type === "grounding" && exercise.steps && (
              <GroundingExercise steps={exercise.steps} onComplete={handleComplete} />
            )}

            {(exercise.type === "emotion-naming" || exercise.type === "self-compassion" || exercise.type === "three-things") && exercise.steps && (
              <GroundingExercise steps={exercise.steps} onComplete={handleComplete} />
            )}
          </div>
        )}
      </div>
    </div>
  );
}
