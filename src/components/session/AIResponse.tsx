"use client";

import { LoadingSpinner } from "@/components/ui/LoadingSpinner";
import { cn } from "@/lib/utils/cn";

interface AIResponseProps {
  response: string;
  isStreaming: boolean;
  error: string | null;
  className?: string;
}

export function AIResponse({ response, isStreaming, error, className }: AIResponseProps) {
  if (error) {
    return (
      <div className={cn("p-4 rounded-xl bg-error/10 text-error text-sm", className)}>
        {error}
      </div>
    );
  }

  if (!response && isStreaming) {
    return (
      <div className={cn("flex items-center gap-3 p-4", className)}>
        <LoadingSpinner size="sm" />
        <span className="text-warm-gray text-sm">Đang lắng nghe và suy nghĩ...</span>
      </div>
    );
  }

  if (!response) return null;

  return (
    <div className={cn("p-4 rounded-xl bg-sage/5 border border-sage/10", className)}>
      <p className="text-sm text-sage-dark font-medium mb-2">Lặng phản hồi:</p>
      <div className="text-foreground/90 leading-relaxed whitespace-pre-wrap text-[15px]">
        {response}
        {isStreaming && (
          <span className="inline-block w-1.5 h-4 bg-sage/50 ml-0.5 animate-pulse" />
        )}
      </div>
    </div>
  );
}
