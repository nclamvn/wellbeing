"use client";

import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from "react";
import { getSettings } from "@/lib/db/settings";
import { verifyPasscode } from "@/lib/utils/crypto";

interface LockContextValue {
  isLocked: boolean;
  hasPasscode: boolean;
  unlock: (passcode: string) => Promise<boolean>;
  lock: () => void;
  checkPasscode: () => Promise<void>;
}

const LockContext = createContext<LockContextValue | null>(null);

export function LockProvider({ children }: { children: ReactNode }) {
  const [isLocked, setIsLocked] = useState(false);
  const [hasPasscode, setHasPasscode] = useState(false);
  const [hash, setHash] = useState<string | null>(null);

  const checkPasscode = useCallback(async () => {
    try {
      const settings = await getSettings();
      if (settings.passcodeHash) {
        setHasPasscode(true);
        setHash(settings.passcodeHash);
        setIsLocked(true);
      } else {
        setHasPasscode(false);
        setIsLocked(false);
      }
    } catch {
      setHasPasscode(false);
      setIsLocked(false);
    }
  }, []);

  useEffect(() => {
    checkPasscode();
  }, [checkPasscode]);

  const unlock = useCallback(
    async (passcode: string) => {
      if (!hash) return true;
      const valid = await verifyPasscode(passcode, hash);
      if (valid) setIsLocked(false);
      return valid;
    },
    [hash]
  );

  const lock = useCallback(() => {
    if (hasPasscode) setIsLocked(true);
  }, [hasPasscode]);

  return (
    <LockContext.Provider value={{ isLocked, hasPasscode, unlock, lock, checkPasscode }}>
      {children}
    </LockContext.Provider>
  );
}

export function useLock() {
  const ctx = useContext(LockContext);
  if (!ctx) throw new Error("useLock must be used within LockProvider");
  return ctx;
}
