"use client";

import Link from "next/link";
import { Header } from "@/components/layout/Header";
import { Card } from "@/components/ui/Card";
import { EXERCISES } from "@/lib/constants/exercises";
import { Wind, Footprints, Heart, Sparkles, Clock, ArrowRight } from "lucide-react";

const ICON_MAP: Record<string, React.ComponentType<{ size?: number; className?: string }>> = {
  Wind, Footprints, Heart, Sparkles,
  HandHeart: Heart,
};

export default function ToolboxPage() {
  return (
    <div>
      <Header title="Công cụ thư giãn" />

      <div className="px-4 space-y-3">
        <p className="text-warm-gray text-sm">Chọn một bài tập để bắt đầu</p>

        {EXERCISES.map((exercise) => {
          const Icon = ICON_MAP[exercise.icon] || Sparkles;
          return (
            <Link key={exercise.id} href={`/toolbox/${exercise.id}`}>
              <Card className="flex items-center gap-4 hover:shadow-sm transition-shadow mb-3">
                <div className="w-11 h-11 rounded-xl bg-lavender/10 flex items-center justify-center flex-shrink-0">
                  <Icon size={22} className="text-lavender-dark" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-medium">{exercise.title}</p>
                  <p className="text-sm text-warm-gray line-clamp-1">{exercise.description}</p>
                  <div className="flex items-center gap-1 mt-0.5">
                    <Clock size={12} className="text-warm-gray" />
                    <span className="text-xs text-warm-gray">{exercise.duration}</span>
                  </div>
                </div>
                <ArrowRight size={18} className="text-warm-gray-light flex-shrink-0" />
              </Card>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
