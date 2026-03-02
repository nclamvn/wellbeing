"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { Header } from "@/components/layout/Header";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { getEntry, deleteEntry, updateEntry } from "@/lib/db/entries";
import { getEmotionById } from "@/lib/constants/emotions";
import { JOURNAL_TAGS } from "@/lib/constants/tags";
import { formatFullDate, formatTime } from "@/lib/utils/date";
import { Trash2, ThumbsUp } from "lucide-react";
import type { JournalEntry } from "@/types/entry";

export default function JournalDetailPage() {
  const params = useParams();
  const router = useRouter();
  const [entry, setEntry] = useState<JournalEntry | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const id = Number(params.id);
    if (isNaN(id)) return;
    getEntry(id).then((e) => {
      setEntry(e ?? null);
      setLoading(false);
    });
  }, [params.id]);

  const handleDelete = async () => {
    if (!entry?.id || !confirm("Bạn có chắc muốn xóa ghi chép này?")) return;
    await deleteEntry(entry.id);
    router.back();
  };

  const toggleHelpful = async () => {
    if (!entry?.id) return;
    const newVal = !entry.helpful;
    await updateEntry(entry.id, { helpful: newVal });
    setEntry({ ...entry, helpful: newVal });
  };

  if (loading) {
    return (
      <div>
        <Header showBack />
        <div className="px-4 space-y-4">
          <div className="h-8 w-48 bg-cream rounded-lg animate-pulse" />
          <div className="h-32 bg-cream rounded-xl animate-pulse" />
        </div>
      </div>
    );
  }

  if (!entry) {
    return (
      <div>
        <Header showBack />
        <div className="px-4 py-12 text-center text-warm-gray">
          Không tìm thấy ghi chép
        </div>
      </div>
    );
  }

  const date = new Date(entry.createdAt);

  return (
    <div>
      <Header
        showBack
        right={
          <button onClick={handleDelete} className="p-1.5 rounded-full hover:bg-error/10">
            <Trash2 size={18} className="text-error" />
          </button>
        }
      />

      <div className="px-4 space-y-4 pb-8">
        <div>
          <p className="text-sm text-warm-gray">{formatFullDate(date)}</p>
          <p className="text-xs text-warm-gray">{formatTime(date)}</p>
        </div>

        {/* Emotions */}
        <div className="flex flex-wrap gap-2">
          {entry.emotions.map((e) => {
            const emotion = getEmotionById(e.emotionId);
            return (
              <span
                key={e.emotionId}
                className="px-3 py-1 rounded-full text-sm font-medium text-white"
                style={{ backgroundColor: emotion?.color ?? "#8A8580" }}
              >
                {emotion?.label} ({e.intensity}/10)
              </span>
            );
          })}
        </div>

        {/* Tags */}
        {entry.tags.length > 0 && (
          <div className="flex flex-wrap gap-1.5">
            {entry.tags.map((t) => {
              const tag = JOURNAL_TAGS.find((jt) => jt.id === t);
              return (
                <span key={t} className="px-2 py-0.5 rounded-full text-xs bg-cream text-warm-gray border border-warm-gray-light/50">
                  {tag?.label ?? t}
                </span>
              );
            })}
          </div>
        )}

        {/* Content */}
        {entry.content && (
          <Card>
            <p className="text-foreground/90 leading-relaxed whitespace-pre-wrap">{entry.content}</p>
          </Card>
        )}

        {/* Heaviness */}
        <div className="flex items-center gap-4 text-sm">
          {entry.heavinessBefore !== undefined && (
            <span className="text-warm-gray">Trước: <strong>{entry.heavinessBefore}/10</strong></span>
          )}
          {entry.heavinessAfter !== undefined && (
            <>
              <span className="text-warm-gray">→</span>
              <span className="text-warm-gray">Sau: <strong>{entry.heavinessAfter}/10</strong></span>
              {entry.heavinessBefore !== undefined && entry.heavinessAfter < entry.heavinessBefore && (
                <span className="text-success text-xs font-medium">
                  (-{entry.heavinessBefore - entry.heavinessAfter})
                </span>
              )}
            </>
          )}
        </div>

        {/* AI Response */}
        {entry.aiResponseSummary && (
          <Card className="bg-sage/5 border border-sage/10">
            <p className="text-xs text-sage-dark font-medium mb-1">Phản hồi AI:</p>
            <p className="text-sm text-foreground/80 leading-relaxed">{entry.aiResponseSummary}</p>
          </Card>
        )}

        {/* Helpful toggle */}
        <Button
          variant={entry.helpful ? "primary" : "secondary"}
          size="sm"
          onClick={toggleHelpful}
          className="gap-2"
        >
          <ThumbsUp size={16} />
          {entry.helpful ? "Đã đánh dấu hữu ích" : "Đánh dấu hữu ích"}
        </Button>
      </div>
    </div>
  );
}
