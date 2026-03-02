"use client";

import { cn } from "@/lib/utils/cn";
import { forwardRef, type TextareaHTMLAttributes } from "react";

interface TextAreaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  hint?: string;
}

export const TextArea = forwardRef<HTMLTextAreaElement, TextAreaProps>(
  ({ className, label, hint, ...props }, ref) => {
    return (
      <div className="space-y-1.5">
        {label && (
          <label className="block text-sm font-medium text-foreground">{label}</label>
        )}
        <textarea
          ref={ref}
          className={cn(
            "w-full rounded-xl bg-cream border border-warm-gray-light px-4 py-3",
            "text-foreground placeholder:text-warm-gray",
            "focus:outline-none focus:ring-2 focus:ring-sage/50 focus:border-sage",
            "resize-none transition-colors duration-200",
            "min-h-[120px]",
            className
          )}
          {...props}
        />
        {hint && (
          <p className="text-xs text-warm-gray">{hint}</p>
        )}
      </div>
    );
  }
);

TextArea.displayName = "TextArea";
