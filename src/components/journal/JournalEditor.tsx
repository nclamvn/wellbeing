"use client";

import { TextArea } from "@/components/ui/TextArea";

interface JournalEditorProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  minRows?: number;
}

export function JournalEditor({
  value,
  onChange,
  placeholder = "Viết ra những gì bạn đang cảm thấy...",
  minRows = 6,
}: JournalEditorProps) {
  return (
    <div className="space-y-2">
      <TextArea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        rows={minRows}
        className="text-base leading-relaxed"
      />
      <p className="text-xs text-warm-gray text-right">
        {value.length > 0 ? `${value.length} ký tự` : ""}
      </p>
    </div>
  );
}
