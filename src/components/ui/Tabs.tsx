"use client";

import { useState, ReactNode } from "react";

interface Tab {
  id: string;
  label: string;
  count?: number;
}

interface TabsProps {
  tabs: Tab[];
  activeTab: string;
  onChange: (id: string) => void;
  rightContent?: ReactNode;
}

export default function Tabs({ tabs, activeTab, onChange, rightContent }: TabsProps) {
  return (
    <div className="flex items-center justify-between border-b border-white/10">
      <div className="flex">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => onChange(tab.id)}
            className={`relative px-4 py-2.5 text-xs font-medium transition-colors ${
              activeTab === tab.id
                ? "text-white"
                : "text-[#a1a1aa] hover:text-white"
            }`}
          >
            <span className="flex items-center gap-1.5">
              {tab.label}
              {tab.count !== undefined && (
                <span className="rounded-full bg-white/10 px-1.5 py-0.5 text-[10px]">
                  {tab.count}
                </span>
              )}
            </span>
            {activeTab === tab.id && (
              <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#FF4017]" />
            )}
          </button>
        ))}
      </div>
      {rightContent && <div className="pr-4">{rightContent}</div>}
    </div>
  );
}
