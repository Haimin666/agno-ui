"use client";

import { useState, useMemo } from "react";
import Modal from "@/components/ui/Modal";
import ConfirmDialog from "@/components/ui/ConfirmDialog";
import Badge from "@/components/ui/Badge";
import Tabs from "@/components/ui/Tabs";
import { useToast } from "@/components/ui/Toast";

interface EvalRun {
  id: string;
  runId: string;
  name: string;
  model: string;
  score: number;
  status: "passed" | "failed" | "running";
  duration: string;
  updatedAt: string;
  type: "Performance" | "Reliability" | "Accuracy";
  details: {
    totalTests: number;
    passedTests: number;
    avgLatency: string;
    p95Latency: string;
    errorRate: string;
    tokensUsed: number;
  };
}

const initialEvals: EvalRun[] = [
  { id: "1", runId: "run-e9f55a1", name: "test", model: "gpt-4.1", score: 92, status: "passed", duration: "12s", updatedAt: "5 Aug 2025, 14:09", type: "Performance", details: { totalTests: 50, passedTests: 46, avgLatency: "230ms", p95Latency: "450ms", errorRate: "8%", tokensUsed: 12400 } },
  { id: "2", runId: "run-b0214c", name: "test", model: "gpt-4o", score: 78, status: "passed", duration: "18s", updatedAt: "5 Aug 2025, 14:08", type: "Reliability", details: { totalTests: 30, passedTests: 23, avgLatency: "310ms", p95Latency: "620ms", errorRate: "23%", tokensUsed: 8900 } },
  { id: "3", runId: "run-c8268f", name: "ff", model: "gpt-4.1", score: 45, status: "failed", duration: "8s", updatedAt: "3 Aug 2025, 17:51", type: "Accuracy", details: { totalTests: 40, passedTests: 18, avgLatency: "190ms", p95Latency: "380ms", errorRate: "55%", tokensUsed: 6200 } },
  { id: "4", runId: "run-d3017b", name: "Team Reliability Evaluation", model: "gpt-4o", score: 88, status: "passed", duration: "25s", updatedAt: "5 Aug 2025, 14:08", type: "Reliability", details: { totalTests: 60, passedTests: 53, avgLatency: "280ms", p95Latency: "550ms", errorRate: "12%", tokensUsed: 15600 } },
  { id: "5", runId: "run-e82268", name: "Instantiation Evaluation", model: "gpt-4o", score: 95, status: "passed", duration: "10s", updatedAt: "5 Aug 2025, 14:08", type: "Performance", details: { totalTests: 20, passedTests: 19, avgLatency: "150ms", p95Latency: "290ms", errorRate: "5%", tokensUsed: 3400 } },
  { id: "6", runId: "run-f3017b", name: "Team Reliability Evaluation", model: "claude-3-5-sonnet-20240620", score: 82, status: "passed", duration: "22s", updatedAt: "5 Aug 2025, 14:08", type: "Reliability", details: { totalTests: 55, passedTests: 45, avgLatency: "350ms", p95Latency: "700ms", errorRate: "18%", tokensUsed: 14200 } },
  { id: "7", runId: "run-g3017b", name: "Agent Reliability Evaluation", model: "claude-3-5-sonnet-20240620", score: 55, status: "failed", duration: "30s", updatedAt: "5 Aug 2025, 14:08", type: "Reliability", details: { totalTests: 45, passedTests: 25, avgLatency: "420ms", p95Latency: "850ms", errorRate: "45%", tokensUsed: 11800 } },
  { id: "8", runId: "run-h3017b", name: "Instantiation Evaluation", model: "gemini-2.0-flash-001", score: 87, status: "passed", duration: "9s", updatedAt: "5 Aug 2025, 14:08", type: "Performance", details: { totalTests: 25, passedTests: 22, avgLatency: "180ms", p95Latency: "340ms", errorRate: "12%", tokensUsed: 5100 } },
  { id: "9", runId: "run-i3017b", name: "Agent Reliability Evaluation", model: "gemini-2.0-flash-001", score: 71, status: "passed", duration: "15s", updatedAt: "5 Aug 2025, 14:08", type: "Accuracy", details: { totalTests: 35, passedTests: 25, avgLatency: "260ms", p95Latency: "510ms", errorRate: "29%", tokensUsed: 7800 } },
  { id: "10", runId: "run-j3017b", name: "Agent Reliability Evaluation", model: "gpt-4o", score: 91, status: "passed", duration: "20s", updatedAt: "5 Aug 2025, 14:08", type: "Reliability", details: { totalTests: 40, passedTests: 36, avgLatency: "240ms", p95Latency: "480ms", errorRate: "10%", tokensUsed: 10200 } },
  { id: "11", runId: "run-k3017b", name: "Team Reliability Evaluation", model: "gpt-4o", score: 63, status: "passed", duration: "28s", updatedAt: "5 Aug 2025, 14:08", type: "Accuracy", details: { totalTests: 50, passedTests: 32, avgLatency: "380ms", p95Latency: "760ms", errorRate: "37%", tokensUsed: 13400 } },
  { id: "12", runId: "run-l3017b", name: "Instantiation Evaluation", model: "claude-3-5-sonnet-20240620", score: 38, status: "failed", duration: "35s", updatedAt: "5 Aug 2025, 14:08", type: "Performance", details: { totalTests: 30, passedTests: 11, avgLatency: "520ms", p95Latency: "1100ms", errorRate: "62%", tokensUsed: 9100 } },
];

const typeBadge: Record<string, "info" | "success" | "warning"> = {
  Performance: "info",
  Reliability: "success",
  Accuracy: "warning",
};

const statusBadge: Record<string, "success" | "error" | "warning"> = {
  passed: "success",
  failed: "error",
  running: "warning",
};

export default function EvaluationPage() {
  const { toast } = useToast();
  const [activeTab, setActiveTab] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
  const [detailEval, setDetailEval] = useState<EvalRun | null>(null);
  const [deleteEval, setDeleteEval] = useState<EvalRun | null>(null);
  const [bulkDeleteOpen, setBulkDeleteOpen] = useState(false);

  const filtered = useMemo(() => {
    const q = searchQuery.toLowerCase();
    return initialEvals.filter(
      (e) =>
        (activeTab === "all" || e.type === activeTab) &&
        (e.name.toLowerCase().includes(q) || e.model.toLowerCase().includes(q) || e.runId.toLowerCase().includes(q))
    );
  }, [activeTab, searchQuery]);

  const toggleSelect = (id: string) => {
    setSelectedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const toggleSelectAll = () => {
    if (selectedIds.size === filtered.length) setSelectedIds(new Set());
    else setSelectedIds(new Set(filtered.map((e) => e.id)));
  };

  const confirmDelete = () => {
    if (!deleteEval) return;
    const idx = initialEvals.findIndex((e) => e.id === deleteEval.id);
    if (idx !== -1) initialEvals.splice(idx, 1);
    setDeleteEval(null);
    toast("Evaluation deleted", "success");
  };

  const handleBulkDelete = () => {
    selectedIds.forEach((id) => {
      const idx = initialEvals.findIndex((e) => e.id === id);
      if (idx !== -1) initialEvals.splice(idx, 1);
    });
    setSelectedIds(new Set());
    setBulkDeleteOpen(false);
    toast("Deleted selected evaluations", "success");
  };

  const scoreColor = (score: number) =>
    score >= 80 ? "bg-green-500" : score >= 60 ? "bg-yellow-500" : "bg-red-500";

  const scoreTextColor = (score: number) =>
    score >= 80 ? "text-green-400" : score >= 60 ? "text-yellow-400" : "text-red-400";

  const tabs = [
    { id: "all", label: "All", count: initialEvals.filter((e) => searchQuery ? (e.name.toLowerCase().includes(searchQuery.toLowerCase()) || e.model.toLowerCase().includes(searchQuery.toLowerCase())) : true).length },
    { id: "Performance", label: "Performance", count: initialEvals.filter((e) => e.type === "Performance").length },
    { id: "Reliability", label: "Reliability", count: initialEvals.filter((e) => e.type === "Reliability").length },
    { id: "Accuracy", label: "Accuracy", count: initialEvals.filter((e) => e.type === "Accuracy").length },
  ];

  return (
    <div className="min-h-screen bg-black text-white">
      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-semibold">Evaluation</h1>
          </div>
          <button className="bg-brand text-white px-4 py-2 rounded-lg text-sm font-medium hover:opacity-90 transition-opacity">
            Run Evaluation
          </button>
        </div>

        <div className="flex items-center gap-3 mb-4 text-xs text-muted">
          <span>Database</span>
          <code className="bg-accent px-2 py-0.5 rounded font-mono text-muted">21138089-9477-5cb5-98c0-fdc32ef6f1e0</code>
          <span>Table</span>
          <code className="bg-accent px-2 py-0.5 rounded font-mono text-muted">agno_eval_runs</code>
        </div>

        <div className="mb-4">
          <input
            type="text"
            placeholder="Search evaluations..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-accent border border-border rounded-lg px-4 py-2.5 text-sm text-white placeholder-muted focus:outline-none focus:border-brand transition-colors"
          />
        </div>

        <Tabs tabs={tabs} activeTab={activeTab} onChange={setActiveTab} />

        <div className="border border-border rounded-lg overflow-hidden mt-0">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border text-left text-xs text-muted uppercase tracking-wider">
                <th className="px-4 py-3 w-10">
                  <input
                    type="checkbox"
                    checked={filtered.length > 0 && selectedIds.size === filtered.length}
                    onChange={toggleSelectAll}
                    className="rounded border-border"
                  />
                </th>
                <th className="px-4 py-3 font-medium">Run ID</th>
                <th className="px-4 py-3 font-medium">Model</th>
                <th className="px-4 py-3 font-medium">Score</th>
                <th className="px-4 py-3 font-medium">Status</th>
                <th className="px-4 py-3 font-medium">Duration</th>
                <th className="px-4 py-3 font-medium">Date</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((eval_) => (
                <tr
                  key={eval_.id}
                  onClick={() => setDetailEval(eval_)}
                  className="border-b border-border last:border-b-0 hover:bg-white/5 transition-colors cursor-pointer"
                >
                  <td className="px-4 py-3" onClick={(e) => e.stopPropagation()}>
                    <input
                      type="checkbox"
                      checked={selectedIds.has(eval_.id)}
                      onChange={() => toggleSelect(eval_.id)}
                      className="rounded border-border"
                    />
                  </td>
                  <td className="px-4 py-3 text-sm font-mono text-muted">{eval_.runId}</td>
                  <td className="px-4 py-3 text-sm">{eval_.model}</td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <div className="w-24 h-1.5 bg-accent rounded-full overflow-hidden">
                        <div className={`h-full rounded-full ${scoreColor(eval_.score)}`} style={{ width: `${eval_.score}%` }} />
                      </div>
                      <span className={`text-xs font-medium ${scoreTextColor(eval_.score)}`}>{eval_.score}%</span>
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <Badge variant={statusBadge[eval_.status]} dot>{eval_.status}</Badge>
                  </td>
                  <td className="px-4 py-3 text-sm text-muted">{eval_.duration}</td>
                  <td className="px-4 py-3 text-sm text-muted whitespace-nowrap">{eval_.updatedAt}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {filtered.length === 0 && <div className="text-center py-12 text-muted">No evaluations found</div>}

        {selectedIds.size > 0 && (
          <div className="fixed bottom-6 left-1/2 -translate-x-1/2 bg-accent border border-border rounded-lg px-4 py-3 flex items-center gap-4 shadow-xl z-40">
            <span className="text-sm text-muted">{selectedIds.size} selected</span>
            <button onClick={() => setBulkDeleteOpen(true)} className="text-sm text-red-400 hover:text-red-300 transition-colors">Delete</button>
          </div>
        )}
      </div>

      {/* Detail Modal */}
      <Modal open={!!detailEval} onClose={() => setDetailEval(null)} title="Evaluation Details" size="lg">
        {detailEval && (
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <span className="text-sm font-medium">{detailEval.name}</span>
              <Badge variant={typeBadge[detailEval.type]}>{detailEval.type}</Badge>
              <Badge variant={statusBadge[detailEval.status]} dot>{detailEval.status}</Badge>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-accent rounded-lg p-3">
                <div className="text-xs text-muted mb-1">Run ID</div>
                <div className="text-sm font-mono">{detailEval.runId}</div>
              </div>
              <div className="bg-accent rounded-lg p-3">
                <div className="text-xs text-muted mb-1">Model</div>
                <div className="text-sm">{detailEval.model}</div>
              </div>
              <div className="bg-accent rounded-lg p-3">
                <div className="text-xs text-muted mb-1">Score</div>
                <div className="flex items-center gap-2">
                  <div className="w-32 h-2 bg-black/40 rounded-full overflow-hidden">
                    <div className={`h-full rounded-full ${scoreColor(detailEval.score)}`} style={{ width: `${detailEval.score}%` }} />
                  </div>
                  <span className={`text-sm font-bold ${scoreTextColor(detailEval.score)}`}>{detailEval.score}%</span>
                </div>
              </div>
              <div className="bg-accent rounded-lg p-3">
                <div className="text-xs text-muted mb-1">Duration</div>
                <div className="text-sm">{detailEval.duration}</div>
              </div>
            </div>
            <div className="border-t border-border pt-4">
              <div className="text-xs text-muted uppercase tracking-wider mb-3">Detailed Metrics</div>
              <div className="grid grid-cols-3 gap-3">
                <div className="bg-accent rounded-lg p-3">
                  <div className="text-xs text-muted mb-1">Total Tests</div>
                  <div className="text-sm font-bold">{detailEval.details.totalTests}</div>
                </div>
                <div className="bg-accent rounded-lg p-3">
                  <div className="text-xs text-muted mb-1">Passed Tests</div>
                  <div className="text-sm font-bold text-green-400">{detailEval.details.passedTests}</div>
                </div>
                <div className="bg-accent rounded-lg p-3">
                  <div className="text-xs text-muted mb-1">Error Rate</div>
                  <div className="text-sm font-bold text-red-400">{detailEval.details.errorRate}</div>
                </div>
                <div className="bg-accent rounded-lg p-3">
                  <div className="text-xs text-muted mb-1">Avg Latency</div>
                  <div className="text-sm font-bold">{detailEval.details.avgLatency}</div>
                </div>
                <div className="bg-accent rounded-lg p-3">
                  <div className="text-xs text-muted mb-1">P95 Latency</div>
                  <div className="text-sm font-bold">{detailEval.details.p95Latency}</div>
                </div>
                <div className="bg-accent rounded-lg p-3">
                  <div className="text-xs text-muted mb-1">Tokens Used</div>
                  <div className="text-sm font-bold">{detailEval.details.tokensUsed.toLocaleString()}</div>
                </div>
              </div>
            </div>
            <div className="text-xs text-muted">Date: {detailEval.updatedAt}</div>
          </div>
        )}
      </Modal>

      <ConfirmDialog open={!!deleteEval} onClose={() => setDeleteEval(null)} onConfirm={confirmDelete} title="Delete Evaluation" message="This evaluation will be permanently removed." danger />
      <ConfirmDialog open={bulkDeleteOpen} onClose={() => setBulkDeleteOpen(false)} onConfirm={handleBulkDelete} title="Delete Selected" message={`Permanently delete ${selectedIds.size} evaluations.`} danger />
    </div>
  );
}
