"use client";

import { useState } from "react";
import { Phone, ChevronDown, ChevronUp } from "lucide-react";
import { CRISIS_RESOURCES } from "@/lib/constants/safety";

export function SafetyBanner() {
  const [expanded, setExpanded] = useState(false);

  return (
    <div className="bg-amber-light/20 border border-amber/30 rounded-xl p-4">
      <button
        onClick={() => setExpanded(!expanded)}
        className="w-full flex items-center justify-between"
      >
        <p className="text-sm text-foreground font-medium text-left">
          Bạn không đơn độc. Nếu cần hỗ trợ ngay, hãy liên hệ:
        </p>
        {expanded ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
      </button>

      {expanded && (
        <div className="mt-3 space-y-2">
          {CRISIS_RESOURCES.map((r) => (
            <a
              key={r.phone}
              href={`tel:${r.phone}`}
              className="flex items-center gap-2 p-2 rounded-lg hover:bg-amber/10 transition-colors"
            >
              <Phone size={16} className="text-amber-dark flex-shrink-0" />
              <div>
                <p className="text-sm font-medium">{r.name}</p>
                <p className="text-sm text-amber-dark font-semibold">{r.phone}</p>
              </div>
            </a>
          ))}
        </div>
      )}
    </div>
  );
}
