"use client";

import { useState, useEffect, useRef } from "react";
import Select from "@/components/ui/Select";
import Dropdown from "@/components/ui/Dropdown";
import Popover from "@/components/ui/Popover";
import Spinner from "@/components/ui/Spinner";

const dateOptions = [
  { label: "Today", value: "today" },
  { label: "Last 7 Days", value: "7d" },
  { label: "Last 30 Days", value: "30d" },
  { label: "This Month", value: "month" },
];

const metricCards = [
  { label: "Total tokens", value: "195.5M", numValue: 195.5, suffix: "M", detail: "120M input tokens, 75.5M output tokens across all models" },
  { label: "Users", value: "7", numValue: 7, suffix: "", detail: "5 active today, 2 inactive for 7+ days" },
  { label: "Agent Runs", value: "23", numValue: 23, suffix: "", detail: "18 successful, 3 failed, 2 timeout" },
  { label: "Agent Sessions", value: "4", numValue: 4, suffix: "", detail: "Average session duration: 12 minutes" },
  { label: "Team Runs", value: "34", numValue: 34, suffix: "", detail: "28 successful, 4 failed, 2 in progress" },
  { label: "Team Sessions", value: "10", numValue: 10, suffix: "", detail: "Average session duration: 25 minutes" },
];

const modelRuns = [
  { name: "nex-agi...", percentage: 49, count: 28 },
  { name: "deepsee...", percentage: 21, count: 12 },
  { name: "agnes-2...", percentage: 14, count: 8 },
  { name: "ep-2026...", percentage: 9, count: 5 },
  { name: "deepsee...", percentage: 4, count: 2 },
  { name: "Others", percentage: 4, count: 2 },
];

const weekLabels = ["1", "8", "15", "22", "29"];

function useCountUp(target: number, duration = 1200, decimals = 0) {
  const [value, setValue] = useState(0);
  const started = useRef(false);

  useEffect(() => {
    if (started.current) return;
    started.current = true;
    const start = performance.now();
    const step = (now: number) => {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Number((eased * target).toFixed(decimals)));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [target, duration, decimals]);

  return value;
}

function MiniChart({ values, max }: { values: number[]; max: number }) {
  return (
    <div className="flex items-end gap-1 h-24 w-full">
      {values.map((v, i) => (
        <div
          key={i}
          className="flex-1 bg-brand/60 rounded-t transition-all duration-300"
          style={{ height: `${(v / max) * 100}%`, minHeight: v > 0 ? 2 : 0 }}
        />
      ))}
    </div>
  );
}

function CountUpCard({ label, numValue, suffix, detail }: { label: string; numValue: number; suffix: string; detail: string }) {
  const count = useCountUp(numValue, 1200, numValue % 1 !== 0 ? 1 : 0);
  const display = numValue % 1 !== 0 ? count.toFixed(1) : String(count);

  return (
    <Popover
      trigger={
        <div className="border border-border rounded-lg p-4 cursor-pointer hover:border-white/20 transition-colors">
          <div className="text-xs text-muted mb-1">{label}</div>
          <div className="text-2xl font-bold">{display}{suffix}</div>
        </div>
      }
      align="center"
    >
      <div className="text-xs text-muted max-w-[200px]">{detail}</div>
    </Popover>
  );
}

export default function MetricsPage() {
  const [dateRange, setDateRange] = useState("month");
  const [refreshing, setRefreshing] = useState(false);
  const [barHover, setBarHover] = useState<number | null>(null);

  const handleRefresh = () => {
    setRefreshing(true);
    setTimeout(() => setRefreshing(false), 1000);
  };

  const handleExport = (format: string) => {
    console.log(`Exporting as ${format}`);
  };

  return (
    <div className="flex flex-col">
      <div className="max-w-7xl mx-auto px-6 py-8 w-full">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-semibold">Metrics</h1>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-40">
              <Select options={dateOptions} value={dateRange} onChange={setDateRange} />
            </div>
            <button
              onClick={handleRefresh}
              disabled={refreshing}
              className="bg-accent text-white px-4 py-2 rounded-lg text-sm font-medium hover:opacity-90 transition-opacity border border-border flex items-center gap-2 disabled:opacity-60"
            >
              {refreshing ? <Spinner size="sm" /> : null}
              REFRESH
            </button>
            <Dropdown
              trigger={
                <button className="bg-accent text-white px-4 py-2 rounded-lg text-sm font-medium hover:opacity-90 transition-opacity border border-border">
                  EXPORT
                </button>
              }
              items={[
                { label: "CSV", value: "csv" },
                { label: "JSON", value: "json" },
                { label: "PDF", value: "pdf" },
              ]}
              onSelect={handleExport}
              align="right"
            />
          </div>
        </div>

        <div className="flex items-center gap-3 mb-4 text-xs text-muted">
          <span>Database</span>
          <code className="bg-accent px-2 py-0.5 rounded font-mono text-muted">21138089-9477-5cb5-98c0-fdc32ef6f1e0</code>
          <span>Table</span>
          <code className="bg-accent px-2 py-0.5 rounded font-mono text-muted">agno_metrics</code>
        </div>

        <div className="flex items-center gap-2 mb-6">
          <span className="text-sm font-medium">Jun 2026</span>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
          {metricCards.map((card) => (
            <CountUpCard key={card.label} {...card} />
          ))}
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
          {[
            { label: "Total tokens", value: "195.5M", values: [5, 40, 30, 25, 95], max: 100 },
            { label: "Users", value: "7", values: [1, 2, 3, 1, 5], max: 6 },
            { label: "Agent Runs", value: "23", values: [3, 8, 5, 4, 3], max: 10 },
            { label: "Agent Sessions", value: "4", values: [1, 0, 2, 1, 0], max: 4 },
            { label: "Team Runs", value: "34", values: [5, 12, 8, 6, 3], max: 14 },
            { label: "Team Sessions", value: "10", values: [2, 4, 1, 2, 1], max: 5 },
          ].map((chart) => (
            <div key={chart.label} className="border border-border rounded-lg p-4 hover:border-white/20 transition-colors">
              <div className="text-xs text-muted mb-2">{chart.label}</div>
              <div className="text-lg font-bold mb-3">{chart.value}</div>
              <MiniChart values={chart.values} max={chart.max} />
              <div className="flex justify-between text-[10px] text-muted mt-1">
                {weekLabels.map((w) => <span key={w}>{w}</span>)}
              </div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-2 gap-4 mb-8">
          <div className="border border-border rounded-lg p-4">
            <div className="text-xs text-muted mb-1">Workflow Runs</div>
            <div className="text-sm text-muted mt-4 text-center py-8">NO DATA AVAILABLE YET</div>
          </div>
          <div className="border border-border rounded-lg p-4">
            <div className="text-xs text-muted mb-1">Workflow Sessions</div>
            <div className="text-sm text-muted mt-4 text-center py-8">NO DATA AVAILABLE YET</div>
          </div>
        </div>

        <div className="border border-border rounded-lg p-6">
          <div className="text-xs text-muted mb-1">Model runs</div>
          <div className="text-3xl font-bold mb-6">57</div>
          <div className="space-y-3">
            {modelRuns.map((model, idx) => (
              <div
                key={model.name}
                className="flex items-center gap-3 group"
                onMouseEnter={() => setBarHover(idx)}
                onMouseLeave={() => setBarHover(null)}
              >
                <span className="text-sm text-muted w-20 truncate">{model.name}</span>
                <div className="flex-1 h-2 bg-accent rounded-full overflow-hidden">
                  <div
                    className="h-full bg-brand rounded-full transition-all duration-300"
                    style={{ width: `${model.percentage}%` }}
                  />
                </div>
                <span className="text-sm text-muted w-10 text-right">{model.percentage}%</span>
                {barHover === idx && (
                  <span className="text-xs text-muted ml-1 whitespace-nowrap">{model.count} runs</span>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
