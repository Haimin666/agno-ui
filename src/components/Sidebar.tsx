"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, memo } from "react";
import {
  HomeIcon,
  ChatIcon,
  PlayIcon,
  ListIcon,
  WindowIcon,
  BrainIcon,
  DatabaseIcon,
  ChartIcon,
  FlaskIcon,
  ShieldIcon,
  ClockIcon,
  SettingsIcon,
  ChevronRight,
  PanelRightOpen,
  ChevronsUpDown,
} from "./Icons";

interface NavItem {
  label: string;
  href: string;
  icon: React.ReactNode;
  children?: { label: string; href: string }[];
}

const navItems: NavItem[] = [
  { label: "Home", href: "/", icon: <HomeIcon /> },
  { label: "Chat", href: "/chat", icon: <ChatIcon /> },
  { label: "Sessions", href: "/sessions", icon: <PlayIcon /> },
  { label: "Traces", href: "/traces", icon: <ListIcon /> },
  {
    label: "Studio",
    href: "/studio",
    icon: <WindowIcon />,
    children: [
      { label: "Agents", href: "/studio/agents" },
      { label: "Teams", href: "/studio/teams" },
      { label: "Workflows", href: "/studio/workflows" },
      { label: "Registry", href: "/studio/registry" },
    ],
  },
  { label: "Memory", href: "/memory", icon: <BrainIcon /> },
  { label: "Knowledge", href: "/knowledge", icon: <DatabaseIcon /> },
  { label: "Metrics", href: "/metrics", icon: <ChartIcon /> },
  { label: "Evaluation", href: "/evaluation", icon: <FlaskIcon /> },
  { label: "Approvals", href: "/approvals", icon: <ShieldIcon /> },
  { label: "Scheduler", href: "/scheduler", icon: <ClockIcon /> },
  {
    label: "Settings",
    href: "/settings",
    icon: <SettingsIcon />,
    children: [
      { label: "Profile", href: "/settings/profile" },
      { label: "Organization", href: "/settings/organization" },
      { label: "OS & Security", href: "/settings/os-security" },
      { label: "Roles", href: "/settings/roles" },
      { label: "Billing", href: "/settings/billing" },
    ],
  },
];

const NavItem = memo(function NavItem({
  item,
  pathname,
  expandedSections,
  onToggle,
}: {
  item: NavItem;
  pathname: string;
  expandedSections: Set<string>;
  onToggle: (label: string) => void;
}) {
  const active = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
  const hasChildren = item.children && item.children.length > 0;
  const isExpanded = expandedSections.has(item.label);

  if (hasChildren) {
    return (
      <div>
        <button
          onClick={() => onToggle(item.label)}
          className={`flex w-full items-center gap-2 rounded-md px-3 py-1.5 text-xs transition-colors hover:bg-white/5 ${
            active ? "text-[#FF4017]" : "text-[#a1a1aa]"
          }`}
        >
          {item.icon}
          <span className="flex-1 text-left">{item.label}</span>
          <ChevronRight className={`size-3 shrink-0 transition-transform ${isExpanded ? "rotate-90" : ""}`} />
        </button>
        {isExpanded && (
          <div className="ml-3 mt-0.5 flex flex-col gap-0.5 border-l border-white/10 pl-3">
            {item.children!.map((child) => (
              <Link
                key={child.href}
                href={child.href}
                className={`flex items-center gap-2 rounded-md px-2 py-1 text-xs transition-colors hover:bg-white/5 ${
                  pathname.startsWith(child.href) ? "text-[#FF4017]" : "text-[#a1a1aa]"
                }`}
              >
                <span className="truncate">{child.label}</span>
              </Link>
            ))}
          </div>
        )}
      </div>
    );
  }

  return (
    <Link
      href={item.href}
      className={`flex items-center gap-2 rounded-md px-3 py-1.5 text-xs transition-colors hover:bg-white/5 ${
        active ? "text-[#FF4017]" : "text-[#a1a1aa]"
      }`}
    >
      {item.icon}
      <span className="truncate">{item.label}</span>
    </Link>
  );
});

export default function Sidebar() {
  const pathname = usePathname();
  const [expandedSections, setExpandedSections] = useState<Set<string>>(new Set(["Studio", "Settings"]));

  const toggleSection = (label: string) => {
    setExpandedSections((prev) => {
      const next = new Set(prev);
      if (next.has(label)) {
        next.delete(label);
      } else {
        next.add(label);
      }
      return next;
    });
  };

  return (
    <aside className="relative flex h-full w-[195px] shrink-0 flex-col overflow-hidden border-r border-white/10 bg-[#0a0a0a]">
      {/* Workspace */}
      <div className="flex items-center gap-2">
        <div className="flex-1 items-center overflow-hidden">
          <button
            className="flex w-full items-center justify-start gap-2 py-4 pl-3 pr-1 text-xs text-[#FF4017] transition-all hover:bg-none focus-visible:ring-0"
            type="button"
          >
            <span className="relative flex size-6 shrink-0 items-center justify-center overflow-hidden rounded-sm border border-white/10 bg-transparent text-xs text-[#FF4017]">
              W
            </span>
            <p className="flex-1 truncate text-left text-xs">whm-coder</p>
            <p className="text-[0.75rem] text-[#a1a1aa]">Free</p>
            <ChevronsUpDown className="size-4 text-[#FF4017]" />
          </button>
        </div>
        <button className="relative inline-flex h-6 w-6 shrink-0 cursor-pointer items-center justify-center rounded-sm text-[#FF4017] select-none hover:bg-[#FF4017]/5">
          <PanelRightOpen className="size-4" />
        </button>
      </div>

      {/* Navigation */}
      <nav className="flex min-h-0 flex-1 flex-col overflow-y-auto px-2 pb-4">
        <div className="flex flex-col gap-0.5">
          {navItems.map((item) => (
            <NavItem
              key={item.label}
              item={item}
              pathname={pathname}
              expandedSections={expandedSections}
              onToggle={toggleSection}
            />
          ))}
        </div>
      </nav>

      {/* Footer */}
      <div className="flex items-center gap-2 border-t border-white/10 px-3 py-3">
        <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-sm border border-white/10 text-xs text-[#FF4017]">W</span>
        <p className="flex-1 truncate text-left text-xs">whm-coder</p>
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="size-4 text-[#a1a1aa]">
          <circle cx="12" cy="12" r="1" /><circle cx="19" cy="12" r="1" /><circle cx="5" cy="12" r="1" />
        </svg>
      </div>
    </aside>
  );
}
