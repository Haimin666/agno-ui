"use client";

import { ReactNode } from "react";

interface EmptyStateProps {
  icon?: ReactNode;
  title: string;
  description?: string;
  action?: ReactNode;
}

export default function EmptyState({ icon, title, description, action }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-20">
      {icon && <div className="mb-4 text-[#a1a1aa]">{icon}</div>}
      <h3 className="text-sm font-medium mb-1">{title}</h3>
      {description && <p className="text-xs text-[#a1a1aa] mb-4">{description}</p>}
      {action}
    </div>
  );
}
