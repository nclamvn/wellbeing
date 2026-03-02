"use client";

import { useState } from "react";
import { cn } from "@/lib/utils/cn";
import { EMOTION_CATEGORIES, getEmotionsByCategory } from "@/lib/constants/emotions";
import { Slider } from "@/components/ui/Slider";
import type { EmotionCategory, EmotionSelection } from "@/types/emotion";
import { motion, AnimatePresence } from "framer-motion";

interface EmotionWheelProps {
  value: EmotionSelection[];
  onChange: (value: EmotionSelection[]) => void;
  maxSelections?: number;
}

export function EmotionWheel({ value, onChange, maxSelections = 3 }: EmotionWheelProps) {
  const [expandedCategory, setExpandedCategory] = useState<EmotionCategory | null>(null);

  const selectedIds = value.map((v) => v.emotionId);

  const toggleEmotion = (emotionId: string) => {
    if (selectedIds.includes(emotionId)) {
      onChange(value.filter((v) => v.emotionId !== emotionId));
    } else if (value.length < maxSelections) {
      onChange([...value, { emotionId, intensity: 5 }]);
    }
  };

  const updateIntensity = (emotionId: string, intensity: number) => {
    onChange(value.map((v) => (v.emotionId === emotionId ? { ...v, intensity } : v)));
  };

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-2">
        {EMOTION_CATEGORIES.map((cat) => {
          const emotions = getEmotionsByCategory(cat.id);
          const hasSelected = emotions.some((e) => selectedIds.includes(e.id));
          const isExpanded = expandedCategory === cat.id;

          return (
            <div key={cat.id} className="col-span-2">
              <button
                onClick={() => setExpandedCategory(isExpanded ? null : cat.id)}
                className={cn(
                  "w-full px-4 py-3 rounded-xl text-left flex items-center justify-between transition-all",
                  isExpanded ? "bg-cream shadow-sm" : "bg-cream/50 hover:bg-cream",
                  hasSelected && "ring-2 ring-sage/30"
                )}
              >
                <span className="font-medium flex items-center gap-2">
                  <span
                    className="w-3 h-3 rounded-full"
                    style={{ backgroundColor: cat.color }}
                  />
                  {cat.label}
                </span>
                <span className="text-warm-gray text-sm">
                  {emotions.filter((e) => selectedIds.includes(e.id)).length > 0 &&
                    `${emotions.filter((e) => selectedIds.includes(e.id)).length} chọn`}
                </span>
              </button>

              <AnimatePresence>
                {isExpanded && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    className="overflow-hidden"
                  >
                    <div className="flex flex-wrap gap-2 pt-2 px-1">
                      {emotions.map((emotion) => {
                        const isSelected = selectedIds.includes(emotion.id);
                        return (
                          <button
                            key={emotion.id}
                            onClick={() => toggleEmotion(emotion.id)}
                            disabled={!isSelected && value.length >= maxSelections}
                            className={cn(
                              "px-3 py-1.5 rounded-full text-sm font-medium transition-all",
                              isSelected
                                ? "text-white shadow-sm"
                                : "bg-background text-foreground/70 hover:text-foreground disabled:opacity-40",
                            )}
                            style={isSelected ? { backgroundColor: emotion.color } : undefined}
                          >
                            {emotion.label}
                          </button>
                        );
                      })}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>

      {value.length > 0 && (
        <div className="space-y-3 pt-2">
          <p className="text-sm text-warm-gray">Cường độ cảm xúc:</p>
          {value.map((sel) => {
            const emotion = getEmotionsByCategory(
              EMOTION_CATEGORIES.find((c) =>
                getEmotionsByCategory(c.id).some((e) => e.id === sel.emotionId)
              )?.id ?? "joy"
            ).find((e) => e.id === sel.emotionId);

            return (
              <Slider
                key={sel.emotionId}
                label={emotion?.label ?? sel.emotionId}
                value={sel.intensity}
                onChange={(v) => updateIntensity(sel.emotionId, v)}
                min={1}
                max={10}
              />
            );
          })}
        </div>
      )}

      {value.length > 0 && (
        <p className="text-xs text-warm-gray text-center">
          Đã chọn {value.length}/{maxSelections} cảm xúc
        </p>
      )}
    </div>
  );
}
