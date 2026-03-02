"use client";

import { Modal } from "@/components/ui/Modal";
import { Phone } from "lucide-react";
import { CRISIS_RESOURCES, SAFETY_MESSAGE } from "@/lib/constants/safety";

interface SafetyModalProps {
  open: boolean;
  onClose: () => void;
}

export function SafetyModal({ open, onClose }: SafetyModalProps) {
  return (
    <Modal open={open} onClose={onClose} title="Bạn không đơn độc">
      <p className="text-foreground/80 mb-4 leading-relaxed whitespace-pre-line">
        {SAFETY_MESSAGE}
      </p>
      <div className="space-y-3">
        {CRISIS_RESOURCES.map((r) => (
          <a
            key={r.phone}
            href={`tel:${r.phone}`}
            className="flex items-center gap-3 p-3 rounded-xl bg-background hover:bg-sage-light/20 transition-colors"
          >
            <div className="w-10 h-10 rounded-full bg-sage/10 flex items-center justify-center flex-shrink-0">
              <Phone size={18} className="text-sage" />
            </div>
            <div>
              <p className="font-medium text-sm">{r.name}</p>
              <p className="text-sage font-semibold">{r.phone}</p>
              <p className="text-xs text-warm-gray">{r.description}</p>
            </div>
          </a>
        ))}
      </div>
    </Modal>
  );
}
