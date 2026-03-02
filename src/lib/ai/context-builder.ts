import { getEmotionById } from "@/lib/constants/emotions";
import { JOURNAL_TAGS } from "@/lib/constants/tags";
import type { EmotionSelection } from "@/types/emotion";

export function buildEmotionContext(
  emotions: EmotionSelection[],
  tags: string[],
  heaviness: number,
  content: string
): string {
  const emotionLines = emotions.map((e) => {
    const emotion = getEmotionById(e.emotionId);
    return `- ${emotion?.label ?? e.emotionId} (cường độ: ${e.intensity}/10)`;
  });

  const tagLabels = tags.map((t) => {
    const tag = JOURNAL_TAGS.find((jt) => jt.id === t);
    return tag?.label ?? t;
  });

  let ctx = `Cảm xúc:\n${emotionLines.join("\n")}`;
  if (tagLabels.length > 0) {
    ctx += `\n\nChủ đề liên quan: ${tagLabels.join(", ")}`;
  }
  ctx += `\n\nMức nặng nề: ${heaviness}/10`;
  if (content.trim()) {
    ctx += `\n\nNgười dùng viết:\n"${content}"`;
  }
  return ctx;
}
