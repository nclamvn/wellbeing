"use client";

import { Slider } from "@/components/ui/Slider";

interface HeavinessScaleProps {
  value: number;
  onChange: (value: number) => void;
  label?: string;
}

const HEAVINESS_LABELS: Record<number, string> = {
  1: "Rất nhẹ",
  2: "Nhẹ",
  3: "Hơi nhẹ",
  4: "Bình thường",
  5: "Hơi nặng",
  6: "Nặng",
  7: "Khá nặng",
  8: "Rất nặng",
  9: "Cực kỳ nặng",
  10: "Không chịu nổi",
};

export function HeavinessScale({
  value,
  onChange,
  label = "Bạn cảm thấy nặng nề bao nhiêu?",
}: HeavinessScaleProps) {
  return (
    <div className="space-y-4">
      <p className="text-base font-medium text-center">{label}</p>
      <Slider value={value} onChange={onChange} min={1} max={10} />
      <p className="text-center text-sage font-medium">
        {HEAVINESS_LABELS[value]}
      </p>
      <div className="flex justify-between text-xs text-warm-gray px-1">
        <span>Nhẹ nhàng</span>
        <span>Nặng nề</span>
      </div>
    </div>
  );
}
