"use client";

import { useReducer } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Header } from "@/components/layout/Header";
import { Button } from "@/components/ui/Button";
import { EmotionWheel } from "@/components/emotion/EmotionWheel";
import { TagPicker } from "@/components/journal/TagPicker";
import { JournalEditor } from "@/components/journal/JournalEditor";
import { HeavinessScale } from "@/components/session/HeavinessScale";
import { AIResponse } from "@/components/session/AIResponse";
import { SafetyBanner } from "@/components/session/SafetyBanner";
import { SessionClosing } from "@/components/session/SessionClosing";
import { useAIResponse } from "@/lib/hooks/useAIResponse";
import { buildEmotionContext } from "@/lib/ai/context-builder";
import { buildDeepWritePrompt } from "@/lib/ai/prompts";
import { checkSafety } from "@/lib/ai/safety";
import { createEntry, updateEntry } from "@/lib/db/entries";
import type { EmotionSelection } from "@/types/emotion";

type Step = "emotion" | "writing" | "tags" | "heaviness" | "ai" | "closing";

interface State {
  step: Step;
  emotions: EmotionSelection[];
  tags: string[];
  heaviness: number;
  content: string;
  showSafety: boolean;
  entryId: number | null;
}

type Action =
  | { type: "SET_STEP"; step: Step }
  | { type: "SET_EMOTIONS"; emotions: EmotionSelection[] }
  | { type: "SET_TAGS"; tags: string[] }
  | { type: "SET_HEAVINESS"; heaviness: number }
  | { type: "SET_CONTENT"; content: string }
  | { type: "SET_SAFETY"; show: boolean }
  | { type: "SET_ENTRY_ID"; id: number };

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case "SET_STEP": return { ...state, step: action.step };
    case "SET_EMOTIONS": return { ...state, emotions: action.emotions };
    case "SET_TAGS": return { ...state, tags: action.tags };
    case "SET_HEAVINESS": return { ...state, heaviness: action.heaviness };
    case "SET_CONTENT": return { ...state, content: action.content };
    case "SET_SAFETY": return { ...state, showSafety: action.show };
    case "SET_ENTRY_ID": return { ...state, entryId: action.id };
    default: return state;
  }
}

const STEPS: Step[] = ["emotion", "writing", "tags", "heaviness", "ai", "closing"];

export default function DeepWritePage() {
  const router = useRouter();
  const ai = useAIResponse();
  const [state, dispatch] = useReducer(reducer, {
    step: "emotion",
    emotions: [],
    tags: [],
    heaviness: 5,
    content: "",
    showSafety: false,
    entryId: null,
  });

  const stepIndex = STEPS.indexOf(state.step);
  const progress = ((stepIndex + 1) / STEPS.length) * 100;

  const canNext = (): boolean => {
    switch (state.step) {
      case "emotion": return state.emotions.length > 0;
      case "writing": return state.content.trim().length >= 20;
      case "tags": return true;
      case "heaviness": return true;
      case "ai": return !ai.isStreaming;
      default: return true;
    }
  };

  const handleNext = async () => {
    const idx = STEPS.indexOf(state.step);

    if (state.step === "heaviness") {
      const safety = checkSafety(state.content);
      if (safety.isCrisis) {
        dispatch({ type: "SET_SAFETY", show: true });
      }

      const id = await createEntry({
        emotions: state.emotions,
        tags: state.tags,
        content: state.content,
        heavinessBefore: state.heaviness,
      });
      dispatch({ type: "SET_ENTRY_ID", id });

      dispatch({ type: "SET_STEP", step: "ai" });
      const ctx = buildEmotionContext(state.emotions, state.tags, state.heaviness, state.content);
      const prompt = buildDeepWritePrompt(ctx);
      const full = await ai.sendMessage([{ role: "user", content: prompt }], "gentle");

      if (full && id) {
        await updateEntry(id, { aiResponseSummary: full.slice(0, 200) });
      }
      return;
    }

    if (idx < STEPS.length - 1) {
      dispatch({ type: "SET_STEP", step: STEPS[idx + 1] });
    }
  };

  const handleClosing = async (data: { heavinessAfter: number; whatHelped: string[] }) => {
    if (state.entryId) {
      await updateEntry(state.entryId, {
        heavinessAfter: data.heavinessAfter,
        whatHelped: data.whatHelped,
        helpful: data.heavinessAfter < state.heaviness,
      });
    }
    router.push("/home");
  };

  return (
    <div className="min-h-dvh max-w-lg mx-auto">
      <Header title="Viết sâu" showBack />

      <div className="px-4 mb-4">
        <div className="h-1 bg-warm-gray-light/30 rounded-full overflow-hidden">
          <div
            className="h-full bg-lavender rounded-full transition-all duration-500"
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
                <p className="text-lg font-medium">Trước khi viết, bạn đang cảm thấy gì?</p>
                <EmotionWheel
                  value={state.emotions}
                  onChange={(e) => dispatch({ type: "SET_EMOTIONS", emotions: e })}
                />
              </div>
            )}

            {state.step === "writing" && (
              <div className="space-y-4">
                <p className="text-lg font-medium">Hãy viết tự do</p>
                <p className="text-warm-gray text-sm">
                  Viết mọi thứ đang trong lòng bạn. Không cần chỉnh sửa, không cần đẹp — chỉ cần thật.
                </p>
                <JournalEditor
                  value={state.content}
                  onChange={(c) => dispatch({ type: "SET_CONTENT", content: c })}
                  placeholder="Mình muốn nói rằng..."
                  minRows={10}
                />
                {state.content.length > 0 && state.content.length < 20 && (
                  <p className="text-xs text-warm-gray">Hãy viết thêm một chút nữa nhé...</p>
                )}
              </div>
            )}

            {state.step === "tags" && (
              <div className="space-y-4">
                <p className="text-lg font-medium">Điều này liên quan đến chủ đề nào?</p>
                <TagPicker
                  value={state.tags}
                  onChange={(t) => dispatch({ type: "SET_TAGS", tags: t })}
                />
              </div>
            )}

            {state.step === "heaviness" && (
              <div className="space-y-4 pt-4">
                <HeavinessScale
                  value={state.heaviness}
                  onChange={(h) => dispatch({ type: "SET_HEAVINESS", heaviness: h })}
                />
              </div>
            )}

            {state.step === "ai" && (
              <div className="space-y-4">
                {state.showSafety && <SafetyBanner />}
                <AIResponse
                  response={ai.response}
                  isStreaming={ai.isStreaming}
                  error={ai.error}
                />
              </div>
            )}

            {state.step === "closing" && (
              <SessionClosing
                heavinessBefore={state.heaviness}
                onComplete={handleClosing}
              />
            )}
          </motion.div>
        </AnimatePresence>

        {state.step !== "closing" && (
          <div className="mt-8">
            <Button
              size="lg"
              onClick={handleNext}
              disabled={!canNext()}
              loading={state.step === "ai" && ai.isStreaming}
              className={state.step === "heaviness" || state.step === "ai" ? "" : ""}
            >
              {state.step === "ai" ? (ai.isStreaming ? "Đang phản hồi..." : "Tiếp tục") : "Tiếp"}
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
