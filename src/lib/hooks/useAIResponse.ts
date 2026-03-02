"use client";

import { useState, useCallback } from "react";
import type { AIMessage } from "@/types/ai";

interface UseAIResponseReturn {
  response: string;
  isStreaming: boolean;
  error: string | null;
  sendMessage: (messages: AIMessage[], responseStyle?: string, systemExtra?: string) => Promise<string>;
  reset: () => void;
}

export function useAIResponse(): UseAIResponseReturn {
  const [response, setResponse] = useState("");
  const [isStreaming, setIsStreaming] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const reset = useCallback(() => {
    setResponse("");
    setError(null);
    setIsStreaming(false);
  }, []);

  const sendMessage = useCallback(
    async (messages: AIMessage[], responseStyle?: string, systemExtra?: string): Promise<string> => {
      setResponse("");
      setError(null);
      setIsStreaming(true);

      try {
        const res = await fetch("/api/chat", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ messages, responseStyle, systemExtra }),
        });

        if (!res.ok) {
          const err = await res.json().catch(() => ({ error: "Lỗi không xác định" }));
          throw new Error(err.error || "Có lỗi xảy ra");
        }

        const reader = res.body?.getReader();
        if (!reader) throw new Error("No stream reader");

        const decoder = new TextDecoder();
        let full = "";

        while (true) {
          const { done, value } = await reader.read();
          if (done) break;
          const chunk = decoder.decode(value, { stream: true });
          full += chunk;
          setResponse(full);
        }

        setIsStreaming(false);
        return full;
      } catch (err) {
        const message = err instanceof Error ? err.message : "Có lỗi xảy ra";
        setError(message);
        setIsStreaming(false);
        return "";
      }
    },
    []
  );

  return { response, isStreaming, error, sendMessage, reset };
}
