"use client";

import { useState, useMemo } from "react";
import { Modal, ConfirmDialog, Badge, Toggle } from "@/components/ui";
import { useToast } from "@/components/ui/Toast";

interface Schedule {
  id: string;
  name: string;
  cron: string;
  endpoint: string;
  method: string;
  status: "active" | "paused" | "error";
  lastRun: string;
  nextRun: string;
}

const initialSchedules: Schedule[] = [
  { id: "1", name: "Daily Summary Report", cron: "0 9 * * *", endpoint: "/v1/agents/summary/runs", method: "POST", status: "active", lastRun: "15 Jun 2025, 09:00 UTC", nextRun: "16 Jun 2025, 09:00 UTC" },
  { id: "2", name: "Hourly Health Check", cron: "0 * * * *", endpoint: "/v1/agents/health/runs", method: "GET", status: "active", lastRun: "15 Jun 2025, 14:00 UTC", nextRun: "15 Jun 2025, 15:00 UTC" },
  { id: "3", name: "Weekly Data Sync", cron: "0 2 * * 1", endpoint: "/v1/agents/sync/runs", method: "POST", status: "paused", lastRun: "9 Jun 2025, 02:00 UTC", nextRun: "-" },
  { id: "4", name: "Nightly Cleanup", cron: "0 3 * * *", endpoint: "/v1/agents/cleanup/runs", method: "DELETE", status: "active", lastRun: "15 Jun 2025, 03:00 UTC", nextRun: "16 Jun 2025, 03:00 UTC" },
  { id: "5", name: "Monthly Analytics", cron: "0 0 1 * *", endpoint: "/v1/agents/analytics/runs", method: "POST", status: "error", lastRun: "1 Jun 2025, 00:00 UTC", nextRun: "1 Jul 2025, 00:00 UTC" },
  { id: "6", name: "Bi-hourly Index Refresh", cron: "0 */2 * * *", endpoint: "/v1/agents/index/runs", method: "POST", status: "active", lastRun: "15 Jun 2025, 14:00 UTC", nextRun: "15 Jun 2025, 16:00 UTC" },
  { id: "7", name: "Daily Model Evaluation", cron: "30 22 * * *", endpoint: "/v1/agents/eval/runs", method: "POST", status: "active", lastRun: "14 Jun 2025, 22:30 UTC", nextRun: "15 Jun 2025, 22:30 UTC" },
  { id: "8", name: "Weekly Backup", cron: "0 4 * * 0", endpoint: "/v1/agents/backup/runs", method: "POST", status: "active", lastRun: "8 Jun 2025, 04:00 UTC", nextRun: "15 Jun 2025, 04:00 UTC" },
];

const statusVariant: Record<Schedule["status"], "success" | "warning" | "error"> = {
  active: "success",
  paused: "warning",
  error: "error",
};

const methodOptions = [
  { label: "POST", value: "POST" },
  { label: "GET", value: "GET" },
  { label: "PUT", value: "PUT" },
  { label: "DELETE", value: "DELETE" },
];

export default function SchedulerPage() {
  const [schedules, setSchedules] = useState(initialSchedules);
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const [detailSchedule, setDetailSchedule] = useState<Schedule | null>(null);
  const [createOpen, setCreateOpen] = useState(false);
  const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null);
  const [bulkDeleteConfirm, setBulkDeleteConfirm] = useState(false);
  const { toast } = useToast();

  const [newName, setNewName] = useState("");
  const [newCron, setNewCron] = useState("");
  const [newEndpoint, setNewEndpoint] = useState("");
  const [newMethod, setNewMethod] = useState("POST");

  const [editName, setEditName] = useState("");
  const [editCron, setEditCron] = useState("");
  const [editEndpoint, setEditEndpoint] = useState("");
  const [editMethod, setEditMethod] = useState("POST");

  const allSelected = selected.size === schedules.length && schedules.length > 0;

  const toggleSelectAll = () => {
    if (allSelected) setSelected(new Set());
    else setSelected(new Set(schedules.map((s) => s.id)));
  };

  const toggleSelect = (id: string) => {
    setSelected((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const toggleStatus = (id: string) => {
    setSchedules((prev) =>
      prev.map((s) => {
        if (s.id !== id) return s;
        const newStatus = s.status === "active" ? "paused" : "active";
        toast(newStatus === "active" ? "Task enabled" : "Task paused", "success");
        return { ...s, status: newStatus };
      })
    );
  };

  const openDetail = (schedule: Schedule) => {
    setDetailSchedule(schedule);
    setEditName(schedule.name);
    setEditCron(schedule.cron);
    setEditEndpoint(schedule.endpoint);
    setEditMethod(schedule.method);
  };

  const saveDetail = () => {
    if (!detailSchedule) return;
    setSchedules((prev) =>
      prev.map((s) =>
        s.id === detailSchedule.id
          ? { ...s, name: editName, cron: editCron, endpoint: editEndpoint, method: editMethod }
          : s
      )
    );
    toast("Task updated", "success");
    setDetailSchedule(null);
  };

  const createTask = () => {
    const newSchedule: Schedule = {
      id: Date.now().toString(),
      name: newName,
      cron: newCron,
      endpoint: newEndpoint,
      method: newMethod,
      status: "active",
      lastRun: "-",
      nextRun: "-",
    };
    setSchedules((prev) => [...prev, newSchedule]);
    toast("Task created", "success");
    setCreateOpen(false);
    setNewName("");
    setNewCron("");
    setNewEndpoint("");
    setNewMethod("POST");
  };

  const deleteTask = (id: string) => {
    setSchedules((prev) => prev.filter((s) => s.id !== id));
    toast("Task deleted", "success");
    setDeleteConfirm(null);
  };

  const deleteBulk = () => {
    setSchedules((prev) => prev.filter((s) => !selected.has(s.id)));
    toast(`${selected.size} task(s) deleted`, "success");
    setSelected(new Set());
    setBulkDeleteConfirm(false);
  };

  return (
    <div className="min-h-screen bg-black text-white">
      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-semibold">Scheduler</h1>
          <button
            onClick={() => setCreateOpen(true)}
            className="bg-[#FF4017] text-white px-4 py-2 rounded-lg text-sm font-medium hover:opacity-90 transition-opacity"
          >
            CREATE SCHEDULE
          </button>
        </div>

        <div className="border border-white/10 rounded-lg overflow-hidden">
          <table className="w-full">
            <thead>
              <tr className="border-b border-white/10 bg-white/5 text-left text-xs text-[#a1a1aa] uppercase tracking-wider">
                <th className="px-4 py-3 font-medium w-12">
                  <input
                    type="checkbox"
                    checked={allSelected}
                    onChange={toggleSelectAll}
                    className="h-4 w-4 rounded border-white/20 bg-white/5 accent-[#FF4017]"
                  />
                </th>
                <th className="px-4 py-3 font-medium">Task Name</th>
                <th className="px-4 py-3 font-medium">Schedule</th>
                <th className="px-4 py-3 font-medium">Endpoint</th>
                <th className="px-4 py-3 font-medium">Status</th>
                <th className="px-4 py-3 font-medium">Last Run</th>
                <th className="px-4 py-3 font-medium">Next Run</th>
                <th className="px-4 py-3 font-medium w-20">Enabled</th>
              </tr>
            </thead>
            <tbody>
              {schedules.map((s) => (
                <tr
                  key={s.id}
                  className="border-b border-white/5 last:border-b-0 hover:bg-white/5 transition-colors cursor-pointer"
                  onClick={() => openDetail(s)}
                >
                  <td className="px-4 py-3" onClick={(e) => e.stopPropagation()}>
                    <input
                      type="checkbox"
                      checked={selected.has(s.id)}
                      onChange={() => toggleSelect(s.id)}
                      className="h-4 w-4 rounded border-white/20 bg-white/5 accent-[#FF4017]"
                    />
                  </td>
                  <td className="px-4 py-3 text-sm text-white">{s.name}</td>
                  <td className="px-4 py-3">
                    <code className="text-xs bg-white/10 px-2 py-0.5 rounded font-mono text-[#a1a1aa]">
                      {s.cron}
                    </code>
                  </td>
                  <td className="px-4 py-3 text-xs text-[#a1a1aa] font-mono">{s.endpoint}</td>
                  <td className="px-4 py-3">
                    <Badge variant={statusVariant[s.status]} dot>
                      {s.status}
                    </Badge>
                  </td>
                  <td className="px-4 py-3 text-xs text-[#a1a1aa] whitespace-nowrap">{s.lastRun}</td>
                  <td className="px-4 py-3 text-xs text-[#a1a1aa] whitespace-nowrap">{s.nextRun}</td>
                  <td className="px-4 py-3" onClick={(e) => e.stopPropagation()}>
                    <Toggle
                      checked={s.status === "active"}
                      onChange={() => toggleStatus(s.id)}
                    />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {selected.size > 0 && (
          <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-40 flex items-center gap-3 rounded-lg border border-white/10 bg-[#0a0a0a] px-4 py-3 shadow-xl">
            <span className="text-xs text-[#a1a1aa]">{selected.size} selected</span>
            <button
              onClick={() => setBulkDeleteConfirm(true)}
              className="rounded-md bg-red-500/20 px-3 py-1.5 text-xs font-medium text-red-400 hover:bg-red-500/30 transition-colors"
            >
              Delete selected
            </button>
            <button
              onClick={() => setSelected(new Set())}
              className="rounded-md border border-white/10 px-3 py-1.5 text-xs text-[#a1a1aa] hover:bg-white/5 transition-colors"
            >
              Clear
            </button>
          </div>
        )}
      </div>

      {/* Detail / Edit Modal */}
      <Modal open={!!detailSchedule} onClose={() => setDetailSchedule(null)} title="Task Details" size="md">
        {detailSchedule && (
          <div className="space-y-4">
            <div>
              <label className="mb-1.5 block text-xs text-[#a1a1aa]">Task Name</label>
              <input
                type="text"
                value={editName}
                onChange={(e) => setEditName(e.target.value)}
                className="w-full rounded-md border border-white/10 bg-[#111] px-3 py-2 text-sm text-white outline-none focus:border-[#FF4017]/50"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-xs text-[#a1a1aa]">Cron Expression</label>
              <input
                type="text"
                value={editCron}
                onChange={(e) => setEditCron(e.target.value)}
                className="w-full rounded-md border border-white/10 bg-[#111] px-3 py-2 text-sm text-white font-mono outline-none focus:border-[#FF4017]/50"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-xs text-[#a1a1aa]">Endpoint</label>
              <input
                type="text"
                value={editEndpoint}
                onChange={(e) => setEditEndpoint(e.target.value)}
                className="w-full rounded-md border border-white/10 bg-[#111] px-3 py-2 text-sm text-white font-mono outline-none focus:border-[#FF4017]/50"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-xs text-[#a1a1aa]">Method</label>
              <select
                value={editMethod}
                onChange={(e) => setEditMethod(e.target.value)}
                className="w-full rounded-md border border-white/10 bg-[#111] px-3 py-2 text-sm text-white outline-none focus:border-[#FF4017]/50"
              >
                {methodOptions.map((m) => (
                  <option key={m.value} value={m.value}>{m.label}</option>
                ))}
              </select>
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <button
                onClick={() => {
                  setDeleteConfirm(detailSchedule.id);
                  setDetailSchedule(null);
                }}
                className="rounded-md bg-red-500/20 px-3 py-1.5 text-xs font-medium text-red-400 hover:bg-red-500/30 transition-colors"
              >
                Delete
              </button>
              <button
                onClick={saveDetail}
                className="rounded-md bg-[#FF4017] px-4 py-2 text-xs font-medium text-white hover:bg-[#FF4017]/90 transition-colors"
              >
                Save Changes
              </button>
            </div>
          </div>
        )}
      </Modal>

      {/* Create Modal */}
      <Modal open={createOpen} onClose={() => setCreateOpen(false)} title="Create Schedule" size="md">
        <div className="space-y-4">
          <div>
            <label className="mb-1.5 block text-xs text-[#a1a1aa]">Task Name</label>
            <input
              type="text"
              value={newName}
              onChange={(e) => setNewName(e.target.value)}
              placeholder="e.g. Daily Report"
              className="w-full rounded-md border border-white/10 bg-[#111] px-3 py-2 text-sm text-white outline-none focus:border-[#FF4017]/50 placeholder:text-[#a1a1aa]/50"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-xs text-[#a1a1aa]">Cron Expression</label>
            <input
              type="text"
              value={newCron}
              onChange={(e) => setNewCron(e.target.value)}
              placeholder="0 9 * * *"
              className="w-full rounded-md border border-white/10 bg-[#111] px-3 py-2 text-sm text-white font-mono outline-none focus:border-[#FF4017]/50 placeholder:text-[#a1a1aa]/50"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-xs text-[#a1a1aa]">Endpoint</label>
            <input
              type="text"
              value={newEndpoint}
              onChange={(e) => setNewEndpoint(e.target.value)}
              placeholder="/v1/agents/report/runs"
              className="w-full rounded-md border border-white/10 bg-[#111] px-3 py-2 text-sm text-white font-mono outline-none focus:border-[#FF4017]/50 placeholder:text-[#a1a1aa]/50"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-xs text-[#a1a1aa]">Request Method</label>
            <select
              value={newMethod}
              onChange={(e) => setNewMethod(e.target.value)}
              className="w-full rounded-md border border-white/10 bg-[#111] px-3 py-2 text-sm text-white outline-none focus:border-[#FF4017]/50"
            >
              {methodOptions.map((m) => (
                <option key={m.value} value={m.value}>{m.label}</option>
              ))}
            </select>
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <button
              onClick={() => setCreateOpen(false)}
              className="rounded-md border border-white/10 px-3 py-1.5 text-xs text-[#a1a1aa] hover:bg-white/5 transition-colors"
            >
              Cancel
            </button>
            <button
              onClick={createTask}
              className="rounded-md bg-[#FF4017] px-4 py-2 text-xs font-medium text-white hover:bg-[#FF4017]/90 transition-colors"
            >
              Create
            </button>
          </div>
        </div>
      </Modal>

      {/* Single delete confirm */}
      <ConfirmDialog
        open={!!deleteConfirm}
        onClose={() => setDeleteConfirm(null)}
        onConfirm={() => deleteConfirm && deleteTask(deleteConfirm)}
        title="Delete task?"
        message="This will permanently remove the scheduled task."
        danger
        confirmLabel="Delete"
      />

      {/* Bulk delete confirm */}
      <ConfirmDialog
        open={bulkDeleteConfirm}
        onClose={() => setBulkDeleteConfirm(false)}
        onConfirm={deleteBulk}
        title={`Delete ${selected.size} task(s)?`}
        message="This will permanently remove the selected tasks."
        danger
        confirmLabel="Delete"
      />
    </div>
  );
}
