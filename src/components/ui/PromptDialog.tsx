"use client";

import { useState, ReactNode } from "react";

interface PromptDialogProps {
  open: boolean;
  onClose: () => void;
  onConfirm: (value: string) => void;
  title: string;
  placeholder?: string;
  initialValue?: string;
  confirmLabel?: string;
}

export default function PromptDialog({
  open,
  onClose,
  onConfirm,
  title,
  placeholder = "",
  initialValue = "",
  confirmLabel = "Confirm",
}: PromptDialogProps) {
  const [value, setValue] = useState(initialValue);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center" onClick={onClose}>
      <div className="fixed inset-0 bg-black/60 backdrop-blur-sm" />
      <div className="relative w-full max-w-md mx-4 rounded-lg border border-white/10 bg-[#0a0a0a] p-6 shadow-xl">
        <h3 className="text-sm font-medium mb-4">{title}</h3>
        <input
          type="text"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder={placeholder}
          className="w-full rounded-md border border-white/10 bg-[#111] px-3 py-2 text-sm text-white placeholder-[#a1a1aa] focus:outline-none focus:border-[#FF4017]/50 mb-4"
          autoFocus
          onKeyDown={(e) => {
            if (e.key === "Enter" && value.trim()) {
              onConfirm(value.trim());
              onClose();
            }
          }}
        />
        <div className="flex justify-end gap-2">
          <button
            onClick={onClose}
            className="rounded-md border border-white/10 px-3 py-1.5 text-xs text-[#a1a1aa] hover:bg-white/5 transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={() => {
              if (value.trim()) {
                onConfirm(value.trim());
                onClose();
              }
            }}
            className="rounded-md bg-[#FF4017] px-3 py-1.5 text-xs font-medium text-white hover:bg-[#FF4017]/90 transition-colors"
          >
            {confirmLabel}
          </button>
        </div>
      </div>
    </div>
  );
}
