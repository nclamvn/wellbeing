"use client";

import { useReducer } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Header } from "@/components/layout/Header";
import { Button } from "@/components/ui/Button";
import { EmotionWheel } from "@/components/emotion/EmotionWheel";
import { JournalEditor } from "@/components/journal/JournalEditor";
import { AIResponse } from "@/components/session/AIResponse";
import { useAIResponse } from "@/lib/hooks/useAIResponse";
import { buildEmotionContext } from "@/lib/ai/context-builder";
import { buildCheckInPrompt } from "@/lib/ai/prompts";
import { createEntry, updateEntry } from "@/lib/db/entries";
import type { EmotionSelection } from "@/types/emotion";

type Step = "emotion" | "note" | "ai" | "done";

interface State {
  step: Step;
  emotions: EmotionSelection[];
  content: string;
  entryId: number | null;
}

type Action =
  | { type: "SET_STEP"; step: Step }
  | { type: "SET_EMOTIONS"; emotions: EmotionSelection[] }
  | { type: "SET_CONTENT"; content: string }
  | { type: "SET_ENTRY_ID"; id: number };

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case "SET_STEP": return { ...state, step: action.step };
    case "SET_EMOTIONS": return { ...state, emotions: action.emotions };
    case "SET_CONTENT": return { ...state, content: action.content };
    case "SET_ENTRY_ID": return { ...state, entryId: action.id };
    default: return state;
  }
}

const STEPS: Step[] = ["emotion", "note", "ai", "done"];

export default function CheckInPage() {
  const router = useRouter();
  const ai = useAIResponse();
  const [state, dispatch] = useReducer(reducer, {
    step: "emotion",
    emotions: [],
    content: "",
    entryId: null,
  });

  const stepIndex = STEPS.indexOf(state.step);
  const progress = ((stepIndex + 1) / STEPS.length) * 100;

  const canNext = (): boolean => {
    switch (state.step) {
      case "emotion": return state.emotions.length > 0;
      case "note": return true;
      case "ai": return !ai.isStreaming;
      default: return true;
    }
  };

  const handleNext = async () => {
    if (state.step === "note") {
      const id = await createEntry({
        emotions: state.emotions,
        tags: [],
        content: state.content,
        heavinessBefore: state.emotions[0]?.intensity ?? 5,
      });
      dispatch({ type: "SET_ENTRY_ID", id });

      dispatch({ type: "SET_STEP", step: "ai" });
      const ctx = buildEmotionContext(state.emotions, [], state.emotions[0]?.intensity ?? 5, state.content);
      const prompt = buildCheckInPrompt(ctx);
      const full = await ai.sendMessage([{ role: "user", content: prompt }], "gentle");

      if (full && id) {
        await updateEntry(id, { aiResponseSummary: full.slice(0, 200) });
      }
      return;
    }

    const idx = STEPS.indexOf(state.step);
    if (idx < STEPS.length - 1) {
      dispatch({ type: "SET_STEP", step: STEPS[idx + 1] });
    }
  };

  return (
    <div className="min-h-dvh max-w-lg mx-auto">
      <Header title="Check-in" showBack />

      <div className="px-4 mb-4">
        <div className="h-1 bg-warm-gray-light/30 rounded-full overflow-hidden">
          <div
            className="h-full bg-amber rounded-full transition-all duration-500"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      <div className="px-4 pb-8">
        <AnimatePresence mode="wait">
          <motion.div
            key={state.step}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.2 }}
          >
            {state.step === "emotion" && (
              <div className="space-y-4">
                <p className="text-lg font-medium">Giờ này bạn cảm thấy thế nào?</p>
                <EmotionWheel
                  value={state.emotions}
                  onChange={(e) => dispatch({ type: "SET_EMOTIONS", emotions: e })}
                  maxSelections={2}
                />
              </div>
            )}

            {state.step === "note" && (
              <div className="space-y-4">
                <p className="text-lg font-medium">Ghi chú nhanh (tuỳ chọn)</p>
                <JournalEditor
                  value={state.content}
                  onChange={(c) => dispatch({ type: "SET_CONTENT", content: c })}
                  placeholder="Một dòng ngắn về hôm nay..."
                  minRows={3}
                />
              </div>
            )}

            {state.step === "ai" && (
              <div className="space-y-4">
                <AIResponse
                  response={ai.response}
                  isStreaming={ai.isStreaming}
                  error={ai.error}
                />
              </div>
            )}

            {state.step === "done" && (
              <div className="text-center space-y-4 pt-8">
                <div className="text-4xl">🌿</div>
                <p className="text-lg font-medium">Check-in xong rồi!</p>
                <p className="text-warm-gray text-sm">Cảm ơn bạn đã dành thời gian cho bản thân</p>
                <Button size="lg" onClick={() => router.push("/home")}>
                  Về trang chủ
                </Button>
              </div>
            )}
          </motion.div>
        </AnimatePresence>

        {state.step !== "done" && (
          <div className="mt-8">
            <Button
              size="lg"
              onClick={handleNext}
              disabled={!canNext()}
              loading={state.step === "ai" && ai.isStreaming}
            >
              {state.step === "note" ? "Gửi" : state.step === "ai" ? (ai.isStreaming ? "Đang phản hồi..." : "Xong") : "Tiếp"}
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
