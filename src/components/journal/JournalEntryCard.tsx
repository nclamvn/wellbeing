"use client";

import Link from "next/link";
import { Card } from "@/components/ui/Card";
import { getEmotionById } from "@/lib/constants/emotions";
import { formatRelativeDate, formatTime } from "@/lib/utils/date";
import type { JournalEntry } from "@/types/entry";

interface JournalEntryCardProps {
  entry: JournalEntry;
}

export function JournalEntryCard({ entry }: JournalEntryCardProps) {
  const date = new Date(entry.createdAt);

  return (
    <Link href={`/journal/${entry.id}`}>
      <Card className="hover:shadow-sm transition-shadow">
        <div className="flex items-start justify-between mb-2">
          <div className="flex gap-1.5">
            {entry.emotions.slice(0, 3).map((e) => {
              const emotion = getEmotionById(e.emotionId);
              return (
                <span
                  key={e.emotionId}
                  className="px-2 py-0.5 rounded-full text-xs font-medium text-white"
                  style={{ backgroundColor: emotion?.color ?? "#8A8580" }}
                >
                  {emotion?.label ?? e.emotionId}
                </span>
              );
            })}
          </div>
          <span className="text-xs text-warm-gray flex-shrink-0">
            {formatRelativeDate(date)} {formatTime(date)}
          </span>
        </div>

        {entry.content && (
          <p className="text-sm text-foreground/80 line-clamp-2 mb-2">
            {entry.content}
          </p>
        )}

        <div className="flex items-center gap-3 text-xs text-warm-gray">
          {entry.heavinessBefore !== undefined && (
            <span>Trước: {entry.heavinessBefore}/10</span>
          )}
          {entry.heavinessAfter !== undefined && (
            <>
              <span>→</span>
              <span>Sau: {entry.heavinessAfter}/10</span>
            </>
          )}
          {entry.helpful && (
            <span className="text-success">Hữu ích</span>
          )}
        </div>
      </Card>
    </Link>
  );
}
