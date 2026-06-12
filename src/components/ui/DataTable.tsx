"use client";

import { useState, ReactNode } from "react";

interface Column<T> {
  key: string;
  header: string;
  render?: (item: T) => ReactNode;
  sortable?: boolean;
  width?: string;
}

interface BatchAction {
  label: string;
  onClick: (selectedKeys: string[]) => void;
  variant?: "default" | "danger";
  icon?: ReactNode;
}

interface DataTableProps<T> {
  columns: Column<T>[];
  data: T[];
  selectable?: boolean;
  onRowClick?: (item: T) => void;
  emptyMessage?: string;
  keyExtractor: (item: T) => string;
  batchActions?: BatchAction[];
  selectedKeys?: string[];
  onSelectionChange?: (keys: string[]) => void;
}

export default function DataTable<T extends Record<string, unknown>>({
  columns,
  data,
  selectable = false,
  onRowClick,
  emptyMessage = "No data available",
  keyExtractor,
  batchActions,
  selectedKeys: controlledSelected,
  onSelectionChange,
}: DataTableProps<T>) {
  const [internalSelected, setInternalSelected] = useState<string[]>([]);
  const selected = controlledSelected ?? internalSelected;
  const [sortKey, setSortKey] = useState<string | null>(null);
  const [sortDir, setSortDir] = useState<"asc" | "desc">("asc");

  const setSelected = (keys: string[] | ((prev: string[]) => string[])) => {
    const newKeys = typeof keys === "function" ? keys(selected) : keys;
    if (onSelectionChange) {
      onSelectionChange(newKeys);
    } else {
      setInternalSelected(newKeys);
    }
  };

  const toggleAll = () => {
    if (selected.length === data.length) {
      setSelected([]);
    } else {
      setSelected(data.map(keyExtractor));
    }
  };

  const toggleRow = (key: string) => {
    setSelected((prev) =>
      prev.includes(key) ? prev.filter((k) => k !== key) : [...prev, key]
    );
  };

  const handleSort = (key: string) => {
    if (sortKey === key) {
      setSortDir((prev) => (prev === "asc" ? "desc" : "asc"));
    } else {
      setSortKey(key);
      setSortDir("asc");
    }
  };

  const sortedData = [...data].sort((a, b) => {
    if (!sortKey) return 0;
    const aVal = String(a[sortKey] ?? "");
    const bVal = String(b[sortKey] ?? "");
    return sortDir === "asc" ? aVal.localeCompare(bVal) : bVal.localeCompare(aVal);
  });

  return (
    <div className="overflow-auto">
      <table className="w-full">
        <thead>
          <tr className="border-b border-white/10">
            {selectable && (
              <th className="w-12 px-4 py-3">
                <input
                  type="checkbox"
                  checked={selected.length === data.length && data.length > 0}
                  onChange={toggleAll}
                  className="rounded border-white/20"
                />
              </th>
            )}
            {columns.map((col) => (
              <th
                key={col.key}
                className={`px-4 py-3 text-left text-xs font-medium text-[#a1a1aa] ${
                  col.sortable ? "cursor-pointer select-none hover:text-white" : ""
                }`}
                style={col.width ? { width: col.width } : undefined}
                onClick={() => col.sortable && handleSort(col.key)}
              >
                <span className="flex items-center gap-1">
                  {col.header}
                  {col.sortable && sortKey === col.key && (
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className={`size-3 ${sortDir === "desc" ? "rotate-180" : ""}`}
                    >
                      <path d="m18 15-6-6-6 6" />
                    </svg>
                  )}
                </span>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {sortedData.map((item) => {
            const key = keyExtractor(item);
            return (
              <tr
                key={key}
                onClick={() => onRowClick?.(item)}
                className={`border-b border-white/5 transition-colors hover:bg-white/5 ${
                  onRowClick ? "cursor-pointer" : ""
                } ${selected.includes(key) ? "bg-white/5" : ""}`}
              >
                {selectable && (
                  <td className="px-4 py-3">
                    <input
                      type="checkbox"
                      checked={selected.includes(key)}
                      onChange={() => toggleRow(key)}
                      onClick={(e) => e.stopPropagation()}
                      className="rounded border-white/20"
                    />
                  </td>
                )}
                {columns.map((col) => (
                  <td key={col.key} className="px-4 py-3 text-xs">
                    {col.render ? col.render(item) : String(item[col.key] ?? "")}
                  </td>
                ))}
              </tr>
            );
          })}
          {data.length === 0 && (
            <tr>
              <td colSpan={columns.length + (selectable ? 1 : 0)} className="px-4 py-20 text-center text-sm text-[#a1a1aa]">
                {emptyMessage}
              </td>
            </tr>
          )}
        </tbody>
      </table>
      {selected.length > 0 && (
        <div className="sticky bottom-0 flex items-center justify-between border-t border-white/10 bg-[#0a0a0a] px-4 py-3">
          <span className="text-xs text-[#a1a1aa]">{selected.length} selected</span>
          <div className="flex gap-2">
            {batchActions ? (
              batchActions.map((action, i) => (
                <button
                  key={i}
                  onClick={() => action.onClick(selected)}
                  className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
                    action.variant === "danger"
                      ? "bg-red-500/20 text-red-400 hover:bg-red-500/30"
                      : "border border-white/10 text-[#a1a1aa] hover:bg-white/5"
                  }`}
                >
                  {action.icon && <span className="mr-1">{action.icon}</span>}
                  {action.label}
                </button>
              ))
            ) : (
              <>
                <button className="rounded-md border border-white/10 px-3 py-1.5 text-xs text-[#a1a1aa] hover:bg-white/5">
                  Export
                </button>
                <button className="rounded-md bg-red-500/20 px-3 py-1.5 text-xs text-red-400 hover:bg-red-500/30">
                  Delete
                </button>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
