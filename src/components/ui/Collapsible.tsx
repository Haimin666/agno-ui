"use client";

import { useState, ReactNode } from "react";

interface CollapsibleProps {
  title: string;
  defaultOpen?: boolean;
  count?: number;
  children: ReactNode;
  actions?: ReactNode;
}

export default function Collapsible({
  title,
  defaultOpen = true,
  count,
  children,
  actions,
}: CollapsibleProps) {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <div className="border border-white/10 rounded-lg overflow-hidden">
      <button
        onClick={() => setOpen(!open)}
        className="flex w-full items-center gap-2 px-4 py-3 text-xs font-semibold uppercase tracking-wider text-[#a1a1aa] hover:bg-white/5 transition-colors"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={`size-3 transition-transform ${open ? "rotate-180" : ""}`}
        >
          <path d="m6 9 6 6 6-6" />
        </svg>
        {title}
        {count !== undefined && (
          <span className="ml-1 rounded-full bg-white/10 px-1.5 py-0.5 text-[10px]">
            {count}
          </span>
        )}
        {actions && <div className="ml-auto" onClick={(e) => e.stopPropagation()}>{actions}</div>}
      </button>
      {open && <div className="px-4 pb-4">{children}</div>}
    </div>
  );
}
