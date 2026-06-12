"use client";

import { useState, useMemo } from "react";
import Modal from "@/components/ui/Modal";
import ConfirmDialog from "@/components/ui/ConfirmDialog";
import Tabs from "@/components/ui/Tabs";
import { useToast } from "@/components/ui/Toast";

interface Memory {
  id: string;
  content: string;
  topics: string[];
  updatedAt: string;
  agent: string;
}

const agents = ["Research Agent", "Support Agent", "Coding Agent", "General Agent"];

const initialMemories: Memory[] = [
  { id: "1", content: "User prefers receiving notifications via email rather than SMS, especially for project updates and team communications", topics: ["preferences", "notifications"], updatedAt: "15 Jan 2025, 14:16", agent: "Research Agent" },
  { id: "2", content: "Completed machine learning certification from Stanford Online. Expertise in Python, TensorFlow, and deep learning algorithms", topics: ["education", "machine learning"], updatedAt: "14 Jan 2025, 10:30", agent: "Coding Agent" },
  { id: "3", content: "Weekly team standup meetings are scheduled every Monday at 9 AM PST. Key topics include sprint progress and blockers", topics: ["meetings", "standup"], updatedAt: "13 Jan 2025, 16:45", agent: "Support Agent" },
  { id: "4", content: "Currently working on the new authentication system using OAuth 2.0 and JWT tokens. Priority deadline is end of January", topics: ["project", "authentication"], updatedAt: "12 Jan 2025, 09:20", agent: "Coding Agent" },
  { id: "5", content: "Lives in San Francisco, CA. Timezone is Pacific Standard Time (PST). Prefers meetings between 10 AM - 4 PM local time", topics: ["location", "timezone"], updatedAt: "11 Jan 2025, 13:15", agent: "General Agent" },
  { id: "6", content: "Emergency contact is Sarah Johnson (spouse) at +1-555-0123. Also has backup contact: David Chen (brother) at +1-555-0456", topics: ["emergency", "contact"], updatedAt: "10 Jan 2025, 11:30", agent: "Support Agent" },
  { id: "7", content: "Allergic to shellfish and nuts. Dietary preference is vegetarian. Enjoys Mediterranean and Asian cuisine", topics: ["health", "allergies"], updatedAt: "9 Jan 2025, 15:42", agent: "General Agent" },
  { id: "8", content: "Goal for 2025: Lead a cross-functional team project and mentor 2 junior developers. Also planning to speak at 3 tech conferences", topics: ["goals", "2025"], updatedAt: "8 Jan 2025, 08:25", agent: "Research Agent" },
  { id: "9", content: "Prefers dark mode for all applications. Uses VS Code with Dracula theme. Keyboard shortcuts enthusiast", topics: ["preferences", "dark mode"], updatedAt: "7 Jan 2025, 17:18", agent: "Coding Agent" },
  { id: "10", content: "Recently migrated the user database from MySQL to PostgreSQL. Improved query performance by 40% and reduced downtime", topics: ["database", "migration"], updatedAt: "6 Jan 2025, 12:55", agent: "Coding Agent" },
  { id: "11", content: "Coffee enthusiast - drinks 3 cups per day, prefers light roast Ethiopian beans. Local favorite is Blue Bottle Coffee", topics: ["coffee", "preferences"], updatedAt: "5 Jan 2025, 14:22", agent: "General Agent" },
  { id: "12", content: "Fluent in English and Spanish. Learning Japanese through Duolingo. Plans to take JLPT N3 exam in December 2025", topics: ["language", "learning"], updatedAt: "4 Jan 2025, 10:33", agent: "Research Agent" },
  { id: "13", content: "Enjoys hiking and photography during weekends. Favorite trails are in Marin Headlands and Point Reyes", topics: ["hobbies", "photography"], updatedAt: "3 Jan 2025, 16:47", agent: "Support Agent" },
  { id: "14", content: "Birthday is March 15th. Prefers small gatherings over large parties. Favorite cake flavor is chocolate with raspberry filling", topics: ["personal", "birthday"], updatedAt: "2 Jan 2025, 09:11", agent: "General Agent" },
  { id: "15", content: "Drives a Tesla Model 3. Commutes to office 3 days per week. Prefers remote work on Tuesdays and Thursdays", topics: ["commute", "preferences"], updatedAt: "1 Jan 2025, 18:29", agent: "Research Agent" },
];

export default function MemoryPage() {
  const { toast } = useToast();
  const [searchQuery, setSearchQuery] = useState("");
  const [activeTab, setActiveTab] = useState("all");
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
  const [detailMemory, setDetailMemory] = useState<Memory | null>(null);
  const [editMemory, setEditMemory] = useState<Memory | null>(null);
  const [editContent, setEditContent] = useState("");
  const [deleteMemory, setDeleteMemory] = useState<Memory | null>(null);
  const [bulkDeleteOpen, setBulkDeleteOpen] = useState(false);

  const filteredMemories = useMemo(() => {
    const q = searchQuery.toLowerCase();
    return initialMemories.filter(
      (m) =>
        m.content.toLowerCase().includes(q) ||
        m.topics.some((t) => t.toLowerCase().includes(q))
    );
  }, [searchQuery]);

  const agentGroups = useMemo(() => {
    const groups: Record<string, Memory[]> = {};
    filteredMemories.forEach((m) => {
      if (!groups[m.agent]) groups[m.agent] = [];
      groups[m.agent].push(m);
    });
    return groups;
  }, [filteredMemories]);

  const displayMemories = activeTab === "all" ? filteredMemories : agentGroups[activeTab] || [];

  const toggleSelect = (id: string) => {
    setSelectedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const toggleSelectAll = () => {
    if (selectedIds.size === displayMemories.length) {
      setSelectedIds(new Set());
    } else {
      setSelectedIds(new Set(displayMemories.map((m) => m.id)));
    }
  };

  const openEdit = (m: Memory) => {
    setEditMemory(m);
    setEditContent(m.content);
  };

  const saveEdit = () => {
    if (!editMemory) return;
    const idx = initialMemories.findIndex((m) => m.id === editMemory.id);
    if (idx !== -1) initialMemories[idx].content = editContent;
    setEditMemory(null);
    toast("Memory updated successfully", "success");
  };

  const confirmDelete = () => {
    if (!deleteMemory) return;
    const idx = initialMemories.findIndex((m) => m.id === deleteMemory.id);
    if (idx !== -1) initialMemories.splice(idx, 1);
    setDeleteMemory(null);
    toast("Memory deleted", "success");
  };

  const handleBulkExport = () => {
    const selected = displayMemories.filter((m) => selectedIds.has(m.id));
    const data = JSON.stringify(selected, null, 2);
    const blob = new Blob([data], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "memories-export.json";
    a.click();
    URL.revokeObjectURL(url);
    toast(`Exported ${selected.length} memories`, "success");
  };

  const handleBulkDelete = () => {
    selectedIds.forEach((id) => {
      const idx = initialMemories.findIndex((m) => m.id === id);
      if (idx !== -1) initialMemories.splice(idx, 1);
    });
    setSelectedIds(new Set());
    setBulkDeleteOpen(false);
    toast("Deleted selected memories", "success");
  };

  const tabs = [
    { id: "all", label: "All", count: filteredMemories.length },
    ...agents.filter((a) => agentGroups[a]?.length).map((a) => ({
      id: a,
      label: a,
      count: agentGroups[a]?.length || 0,
    })),
  ];

  return (
    <div className="min-h-screen bg-black text-white">
      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-semibold">Memory</h1>
            <p className="text-muted mt-1 text-sm">Create and view agent memories.</p>
          </div>
          <button className="bg-brand text-white px-4 py-2 rounded-lg text-sm font-medium hover:opacity-90 transition-opacity">
            Create memory
          </button>
        </div>

        <div className="mb-4">
          <input
            type="text"
            placeholder="Search memories..."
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
                    checked={displayMemories.length > 0 && selectedIds.size === displayMemories.length}
                    onChange={toggleSelectAll}
                    className="rounded border-border"
                  />
                </th>
                <th className="px-4 py-3 font-medium">Topics</th>
                <th className="px-4 py-3 font-medium">Content</th>
                <th className="px-4 py-3 font-medium">Created At</th>
                <th className="px-4 py-3 font-medium">Agent</th>
                <th className="px-4 py-3 font-medium">Actions</th>
              </tr>
            </thead>
            <tbody>
              {displayMemories.map((memory) => (
                <tr
                  key={memory.id}
                  onClick={() => setDetailMemory(memory)}
                  className="border-b border-border last:border-b-0 hover:bg-white/5 transition-colors cursor-pointer"
                >
                  <td className="px-4 py-3" onClick={(e) => e.stopPropagation()}>
                    <input
                      type="checkbox"
                      checked={selectedIds.has(memory.id)}
                      onChange={() => toggleSelect(memory.id)}
                      className="rounded border-border"
                    />
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-1.5 flex-wrap">
                      {memory.topics.map((topic) => (
                        <span key={topic} className="bg-accent text-muted text-xs px-2 py-0.5 rounded">
                          {topic}
                        </span>
                      ))}
                    </div>
                  </td>
                  <td className="px-4 py-3 text-sm max-w-md truncate">{memory.content}</td>
                  <td className="px-4 py-3 text-sm text-muted whitespace-nowrap">{memory.updatedAt}</td>
                  <td className="px-4 py-3 text-sm text-muted">{memory.agent}</td>
                  <td className="px-4 py-3" onClick={(e) => e.stopPropagation()}>
                    <div className="flex items-center gap-2">
                      <button onClick={() => openEdit(memory)} className="text-muted hover:text-white text-xs transition-colors">Edit</button>
                      <button onClick={() => setDeleteMemory(memory)} className="text-muted hover:text-red-400 text-xs transition-colors">Delete</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {displayMemories.length === 0 && (
          <div className="text-center py-12 text-muted">No memories found</div>
        )}

        {selectedIds.size > 0 && (
          <div className="fixed bottom-6 left-1/2 -translate-x-1/2 bg-accent border border-border rounded-lg px-4 py-3 flex items-center gap-4 shadow-xl z-40">
            <span className="text-sm text-muted">{selectedIds.size} selected</span>
            <button onClick={handleBulkExport} className="text-sm text-white hover:text-brand transition-colors">Export</button>
            <button onClick={() => setBulkDeleteOpen(true)} className="text-sm text-red-400 hover:text-red-300 transition-colors">Delete</button>
          </div>
        )}
      </div>

      {/* Detail Modal */}
      <Modal open={!!detailMemory} onClose={() => setDetailMemory(null)} title="Memory Detail" size="lg">
        {detailMemory && (
          <div className="space-y-4">
            <div>
              <label className="text-xs text-muted block mb-1">Topics</label>
              <div className="flex items-center gap-1.5 flex-wrap">
                {detailMemory.topics.map((t) => (
                  <span key={t} className="bg-accent text-muted text-xs px-2 py-0.5 rounded">{t}</span>
                ))}
              </div>
            </div>
            <div>
              <label className="text-xs text-muted block mb-1">Content</label>
              <p className="text-sm whitespace-pre-wrap">{detailMemory.content}</p>
            </div>
            <div className="flex justify-between text-xs text-muted">
              <span>Agent: {detailMemory.agent}</span>
              <span>{detailMemory.updatedAt}</span>
            </div>
          </div>
        )}
      </Modal>

      {/* Edit Modal */}
      <Modal open={!!editMemory} onClose={() => setEditMemory(null)} title="Edit Memory" size="lg">
        {editMemory && (
          <div className="space-y-4">
            <div>
              <label className="text-xs text-muted block mb-1">Content</label>
              <textarea
                value={editContent}
                onChange={(e) => setEditContent(e.target.value)}
                rows={6}
                className="w-full bg-accent border border-border rounded-lg px-3 py-2 text-sm text-white placeholder-muted focus:outline-none focus:border-brand transition-colors resize-none"
              />
            </div>
            <div className="flex justify-end gap-2">
              <button onClick={() => setEditMemory(null)} className="px-4 py-2 text-sm text-muted hover:text-white transition-colors">Cancel</button>
              <button onClick={saveEdit} className="px-4 py-2 text-sm bg-brand text-white rounded-lg hover:opacity-90 transition-opacity">Save</button>
            </div>
          </div>
        )}
      </Modal>

      {/* Delete Confirm */}
      <ConfirmDialog
        open={!!deleteMemory}
        onClose={() => setDeleteMemory(null)}
        onConfirm={confirmDelete}
        title="Delete Memory"
        message="This memory will be permanently removed. This action cannot be undone."
        danger
      />

      {/* Bulk Delete Confirm */}
      <ConfirmDialog
        open={bulkDeleteOpen}
        onClose={() => setBulkDeleteOpen(false)}
        onConfirm={handleBulkDelete}
        title="Delete Selected Memories"
        message={`This will permanently delete ${selectedIds.size} memory entries. This action cannot be undone.`}
        danger
      />
    </div>
  );
}
