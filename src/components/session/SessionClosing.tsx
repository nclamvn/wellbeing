"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { Tag } from "@/components/ui/Tag";
import { HeavinessScale } from "./HeavinessScale";
import { WHAT_HELPED_OPTIONS } from "@/lib/constants/tags";
import { Check } from "lucide-react";

interface SessionClosingProps {
  heavinessBefore: number;
  onComplete: (data: { heavinessAfter: number; whatHelped: string[] }) => void;
}

export function SessionClosing({ heavinessBefore, onComplete }: SessionClosingProps) {
  const [heavinessAfter, setHeavinessAfter] = useState(Math.max(1, heavinessBefore - 2));
  const [whatHelped, setWhatHelped] = useState<string[]>([]);

  const diff = heavinessBefore - heavinessAfter;

  const toggleHelped = (item: string) => {
    if (whatHelped.includes(item)) {
      setWhatHelped(whatHelped.filter((w) => w !== item));
    } else {
      setWhatHelped([...whatHelped, item]);
    }
  };

  return (
    <div className="space-y-6">
      <div className="text-center">
        <p className="text-lg font-medium mb-1">Cảm ơn bạn đã chia sẻ</p>
        <p className="text-warm-gray text-sm">Hãy đánh giá lại cảm giác của bạn</p>
      </div>

      <HeavinessScale
        value={heavinessAfter}
        onChange={setHeavinessAfter}
        label="Bây giờ bạn cảm thấy thế nào?"
      />

      {diff > 0 && (
        <div className="text-center">
          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-success/10 text-success text-sm font-medium">
            <Check size={16} />
            Nhẹ hơn {diff} điểm
          </span>
        </div>
      )}

      <div className="space-y-2">
        <p className="text-sm text-warm-gray">Điều gì giúp bạn hôm nay?</p>
        <div className="flex flex-wrap gap-2">
          {WHAT_HELPED_OPTIONS.map((opt) => (
            <Tag
              key={opt}
              label={opt}
              selected={whatHelped.includes(opt)}
              onClick={() => toggleHelped(opt)}
            />
          ))}
        </div>
      </div>

      <Button
        size="lg"
        onClick={() => onComplete({ heavinessAfter, whatHelped })}
      >
        Hoàn tất phiên
      </Button>
    </div>
  );
}
