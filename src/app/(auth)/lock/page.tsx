"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui";
import { Lock } from "lucide-react";
import { LockProvider, useLock } from "@/lib/hooks/useLock";

function LockScreen() {
  const [passcode, setPasscode] = useState("");
  const [error, setError] = useState(false);
  const { unlock } = useLock();
  const router = useRouter();

  const handleDigit = (digit: string) => {
    if (passcode.length >= 4) return;
    const next = passcode + digit;
    setPasscode(next);
    setError(false);

    if (next.length === 4) {
      unlock(next).then((ok) => {
        if (ok) {
          router.replace("/home");
        } else {
          setError(true);
          setPasscode("");
        }
      });
    }
  };

  const handleDelete = () => {
    setPasscode((p) => p.slice(0, -1));
    setError(false);
  };

  return (
    <div className="min-h-dvh flex flex-col items-center justify-center px-6">
      <div className="w-14 h-14 rounded-full bg-sage/10 flex items-center justify-center mb-6">
        <Lock size={28} className="text-sage" />
      </div>
      <h1 className="text-xl font-semibold mb-2">Lặng</h1>
      <p className="text-warm-gray text-sm mb-8">Nhập mã PIN để mở khóa</p>

      <div className="flex gap-3 mb-8">
        {[0, 1, 2, 3].map((i) => (
          <div
            key={i}
            className={`w-3.5 h-3.5 rounded-full transition-colors ${
              i < passcode.length
                ? error ? "bg-error" : "bg-sage"
                : "bg-warm-gray-light"
            }`}
          />
        ))}
      </div>

      {error && (
        <p className="text-error text-sm mb-4">Mã PIN không đúng</p>
      )}

      <div className="grid grid-cols-3 gap-4 max-w-[240px]">
        {["1","2","3","4","5","6","7","8","9","","0","←"].map((key) => (
          <button
            key={key || "empty"}
            onClick={() => {
              if (key === "←") handleDelete();
              else if (key) handleDigit(key);
            }}
            disabled={!key}
            className={`w-16 h-16 rounded-full flex items-center justify-center text-xl font-medium transition-colors ${
              key
                ? "bg-cream hover:bg-warm-gray-light/30 active:bg-warm-gray-light/50"
                : ""
            }`}
          >
            {key}
          </button>
        ))}
      </div>
    </div>
  );
}

export default function LockPage() {
  return (
    <LockProvider>
      <LockScreen />
    </LockProvider>
  );
}
