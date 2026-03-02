import type { Emotion, EmotionCategory } from "@/types/emotion";

export const EMOTION_CATEGORIES: { id: EmotionCategory; label: string; color: string }[] = [
  { id: "sadness", label: "Buồn", color: "#7BA7A7" },
  { id: "anger", label: "Giận", color: "#D4726A" },
  { id: "fear", label: "Sợ", color: "#B8A9C9" },
  { id: "joy", label: "Vui", color: "#C4956A" },
  { id: "surprise", label: "Ngạc nhiên", color: "#D4AD8A" },
  { id: "disgust", label: "Chán ghét", color: "#8A8580" },
  { id: "trust", label: "Tin tưởng", color: "#7BAA7B" },
  { id: "anticipation", label: "Mong đợi", color: "#C9B86C" },
];

export const EMOTIONS: Emotion[] = [
  // Buồn
  { id: "sad", label: "Buồn", category: "sadness", color: "#7BA7A7" },
  { id: "lonely", label: "Cô đơn", category: "sadness", color: "#7BA7A7" },
  { id: "hopeless", label: "Tuyệt vọng", category: "sadness", color: "#7BA7A7" },
  { id: "disappointed", label: "Thất vọng", category: "sadness", color: "#7BA7A7" },
  { id: "grief", label: "Đau buồn", category: "sadness", color: "#7BA7A7" },
  { id: "empty", label: "Trống rỗng", category: "sadness", color: "#7BA7A7" },

  // Giận
  { id: "angry", label: "Tức giận", category: "anger", color: "#D4726A" },
  { id: "frustrated", label: "Bực bội", category: "anger", color: "#D4726A" },
  { id: "resentful", label: "Phẫn uất", category: "anger", color: "#D4726A" },
  { id: "irritated", label: "Khó chịu", category: "anger", color: "#D4726A" },
  { id: "jealous", label: "Ghen tị", category: "anger", color: "#D4726A" },

  // Sợ
  { id: "anxious", label: "Lo lắng", category: "fear", color: "#B8A9C9" },
  { id: "scared", label: "Sợ hãi", category: "fear", color: "#B8A9C9" },
  { id: "worried", label: "Lo âu", category: "fear", color: "#B8A9C9" },
  { id: "insecure", label: "Bất an", category: "fear", color: "#B8A9C9" },
  { id: "overwhelmed", label: "Quá tải", category: "fear", color: "#B8A9C9" },
  { id: "panicked", label: "Hoảng loạn", category: "fear", color: "#B8A9C9" },

  // Vui
  { id: "happy", label: "Vui vẻ", category: "joy", color: "#C4956A" },
  { id: "grateful", label: "Biết ơn", category: "joy", color: "#C4956A" },
  { id: "peaceful", label: "Bình yên", category: "joy", color: "#C4956A" },
  { id: "excited", label: "Phấn khích", category: "joy", color: "#C4956A" },
  { id: "proud", label: "Tự hào", category: "joy", color: "#C4956A" },
  { id: "loved", label: "Được yêu", category: "joy", color: "#C4956A" },

  // Ngạc nhiên
  { id: "surprised", label: "Bất ngờ", category: "surprise", color: "#D4AD8A" },
  { id: "confused", label: "Bối rối", category: "surprise", color: "#D4AD8A" },
  { id: "amazed", label: "Kinh ngạc", category: "surprise", color: "#D4AD8A" },

  // Chán ghét
  { id: "disgusted", label: "Ghê tởm", category: "disgust", color: "#8A8580" },
  { id: "bored", label: "Chán nản", category: "disgust", color: "#8A8580" },
  { id: "shame", label: "Xấu hổ", category: "disgust", color: "#8A8580" },
  { id: "guilt", label: "Tội lỗi", category: "disgust", color: "#8A8580" },

  // Tin tưởng
  { id: "trusting", label: "Tin tưởng", category: "trust", color: "#7BAA7B" },
  { id: "safe", label: "An toàn", category: "trust", color: "#7BAA7B" },
  { id: "accepted", label: "Được chấp nhận", category: "trust", color: "#7BAA7B" },

  // Mong đợi
  { id: "hopeful", label: "Hy vọng", category: "anticipation", color: "#C9B86C" },
  { id: "curious", label: "Tò mò", category: "anticipation", color: "#C9B86C" },
  { id: "motivated", label: "Có động lực", category: "anticipation", color: "#C9B86C" },
];

export function getEmotionById(id: string): Emotion | undefined {
  return EMOTIONS.find((e) => e.id === id);
}

export function getEmotionsByCategory(category: EmotionCategory): Emotion[] {
  return EMOTIONS.filter((e) => e.category === category);
}
