"use client";

import { Tag } from "@/components/ui/Tag";
import { JOURNAL_TAGS } from "@/lib/constants/tags";

interface TagPickerProps {
  value: string[];
  onChange: (value: string[]) => void;
}

export function TagPicker({ value, onChange }: TagPickerProps) {
  const toggle = (tagId: string) => {
    if (value.includes(tagId)) {
      onChange(value.filter((t) => t !== tagId));
    } else {
      onChange([...value, tagId]);
    }
  };

  return (
    <div className="space-y-2">
      <p className="text-sm text-warm-gray">Liên quan đến:</p>
      <div className="flex flex-wrap gap-2">
        {JOURNAL_TAGS.map((tag) => (
          <Tag
            key={tag.id}
            label={tag.label}
            selected={value.includes(tag.id)}
            onClick={() => toggle(tag.id)}
          />
        ))}
      </div>
    </div>
  );
}
