import { CRISIS_KEYWORDS } from "@/lib/constants/safety";
import type { SafetyCheck } from "@/types/ai";

export function checkSafety(text: string): SafetyCheck {
  const lower = text.toLowerCase();
  const found = CRISIS_KEYWORDS.filter((kw) => lower.includes(kw.toLowerCase()));

  if (found.length === 0) {
    return { isCrisis: false, keywords: [], severity: "low" };
  }

  const highSeverity = ["tự tử", "tự sát", "muốn chết", "suicide", "kill myself"];
  const hasHigh = found.some((kw) => highSeverity.includes(kw.toLowerCase()));

  return {
    isCrisis: true,
    keywords: found,
    severity: hasHigh ? "high" : "medium",
  };
}
