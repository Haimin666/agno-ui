"use client";

import { useState, useMemo } from "react";
import Modal from "@/components/ui/Modal";
import ConfirmDialog from "@/components/ui/ConfirmDialog";
import Badge from "@/components/ui/Badge";
import Select from "@/components/ui/Select";
import { useToast } from "@/components/ui/Toast";

interface KnowledgeItem {
  id: string;
  name: string;
  contentType: "document" | "url" | "text";
  description: string;
  content: string;
  status: "completed" | "processing" | "failed";
  updatedAt: string;
}

const contentTypeBadge: Record<string, "info" | "success" | "default"> = {
  document: "info",
  url: "success",
  text: "default",
};

const initialItems: KnowledgeItem[] = [
  { id: "1", name: "Model Metrics", contentType: "document", description: "Performance metrics for all models", content: "Model metrics data including latency, throughput, and error rates across all deployed models.", status: "completed", updatedAt: "29 Jul 2025, 05:50" },
  { id: "2", name: "Token Metrics", contentType: "document", description: "Token usage statistics", content: "Detailed token usage breakdown by model, session, and user.", status: "completed", updatedAt: "29 Jul 2025, 05:50" },
  { id: "3", name: "http://localhost:7777", contentType: "url", description: "Local development docs", content: "Internal documentation for local development setup and configuration.", status: "processing", updatedAt: "29 Jul 2025, 12:50" },
  { id: "4", name: "https://docs.agno.com/models/introduction", contentType: "url", description: "Model introduction docs", content: "Official documentation for model introduction, including API reference and usage examples.", status: "completed", updatedAt: "29 Jul 2025, 05:50" },
  { id: "5", name: "Product Roadmap", contentType: "text", description: "Q1 2025 roadmap notes", content: "Product roadmap notes for Q1 2025 including feature prioritization and timeline estimates.", status: "completed", updatedAt: "28 Jul 2025, 09:30" },
  { id: "6", name: "API Reference", contentType: "document", description: "REST API documentation", content: "Complete API reference for all endpoints including authentication, rate limiting, and response formats.", status: "completed", updatedAt: "27 Jul 2025, 14:20" },
  { id: "7", name: "Onboarding Guide", contentType: "text", description: "New team member guide", content: "Step-by-step onboarding guide for new team members covering tools, processes, and contact points.", status: "completed", updatedAt: "26 Jul 2025, 11:15" },
  { id: "8", name: "Deploy Procedures", contentType: "document", description: "Deployment runbook", content: "Standard operating procedures for deploying to staging and production environments.", status: "completed", updatedAt: "25 Jul 2025, 16:45" },
];

const typeOptions = [
  { label: "All Types", value: "all" },
  { label: "Document", value: "document" },
  { label: "URL", value: "url" },
  { label: "Text", value: "text" },
];

export default function KnowledgePage() {
  const { toast } = useToast();
  const [searchQuery, setSearchQuery] = useState("");
  const [typeFilter, setTypeFilter] = useState("all");
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
  const [detailItem, setDetailItem] = useState<KnowledgeItem | null>(null);
  const [createOpen, setCreateOpen] = useState(false);
  const [editItem, setEditItem] = useState<KnowledgeItem | null>(null);
  const [deleteItem, setDeleteItem] = useState<KnowledgeItem | null>(null);
  const [bulkDeleteOpen, setBulkDeleteOpen] = useState(false);

  const [formName, setFormName] = useState("");
  const [formType, setFormType] = useState<string>("document");
  const [formDesc, setFormDesc] = useState("");
  const [formContent, setFormContent] = useState("");

  const items = useMemo(() => {
    const q = searchQuery.toLowerCase();
    return initialItems.filter(
      (item) =>
        (item.name.toLowerCase().includes(q) || item.description.toLowerCase().includes(q)) &&
        (typeFilter === "all" || item.contentType === typeFilter)
    );
  }, [searchQuery, typeFilter]);

  const toggleSelect = (id: string) => {
    setSelectedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const toggleSelectAll = () => {
    if (selectedIds.size === items.length) setSelectedIds(new Set());
    else setSelectedIds(new Set(items.map((i) => i.id)));
  };

  const resetForm = () => {
    setFormName("");
    setFormType("document");
    setFormDesc("");
    setFormContent("");
  };

  const openCreate = () => {
    resetForm();
    setCreateOpen(true);
  };

  const handleCreate = () => {
    if (!formName.trim()) { toast("Name is required", "error"); return; }
    initialItems.unshift({
      id: String(Date.now()),
      name: formName,
      contentType: formType as KnowledgeItem["contentType"],
      description: formDesc,
      content: formContent,
      status: "completed",
      updatedAt: new Date().toLocaleDateString("en-US", { day: "2-digit", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" }),
    });
    setCreateOpen(false);
    resetForm();
    toast("Knowledge entry created", "success");
  };

  const openEdit = (item: KnowledgeItem) => {
    setEditItem(item);
    setFormName(item.name);
    setFormType(item.contentType);
    setFormDesc(item.description);
    setFormContent(item.content);
  };

  const handleEdit = () => {
    if (!editItem) return;
    const idx = initialItems.findIndex((i) => i.id === editItem.id);
    if (idx !== -1) {
      initialItems[idx] = { ...initialItems[idx], name: formName, contentType: formType as KnowledgeItem["contentType"], description: formDesc, content: formContent };
    }
    setEditItem(null);
    resetForm();
    toast("Knowledge entry updated", "success");
  };

  const confirmDelete = () => {
    if (!deleteItem) return;
    const idx = initialItems.findIndex((i) => i.id === deleteItem.id);
    if (idx !== -1) initialItems.splice(idx, 1);
    setDeleteItem(null);
    toast("Knowledge entry deleted", "success");
  };

  const handleBulkDelete = () => {
    selectedIds.forEach((id) => {
      const idx = initialItems.findIndex((i) => i.id === id);
      if (idx !== -1) initialItems.splice(idx, 1);
    });
    setSelectedIds(new Set());
    setBulkDeleteOpen(false);
    toast("Deleted selected entries", "success");
  };

  const statusVariant = (s: string) => s === "completed" ? "success" as const : s === "processing" ? "warning" as const : "error" as const;

  return (
    <div className="min-h-screen bg-black text-white">
      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-semibold">Knowledge</h1>
            <p className="text-muted mt-1 text-sm">Manage knowledge entries for your agents.</p>
          </div>
          <div className="flex items-center gap-3">
            <button onClick={openCreate} className="bg-brand text-white px-4 py-2 rounded-lg text-sm font-medium hover:opacity-90 transition-opacity">
              New Knowledge
            </button>
          </div>
        </div>

        <div className="flex items-center gap-3 mb-4">
          <input
            type="text"
            placeholder="Search knowledge..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="flex-1 bg-accent border border-border rounded-lg px-4 py-2.5 text-sm text-white placeholder-muted focus:outline-none focus:border-brand transition-colors"
          />
          <div className="w-40">
            <Select options={typeOptions} value={typeFilter} onChange={setTypeFilter} />
          </div>
        </div>

        <div className="border border-border rounded-lg overflow-hidden">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border text-left text-xs text-muted uppercase tracking-wider">
                <th className="px-4 py-3 w-10">
                  <input
                    type="checkbox"
                    checked={items.length > 0 && selectedIds.size === items.length}
                    onChange={toggleSelectAll}
                    className="rounded border-border"
                  />
                </th>
                <th className="px-4 py-3 font-medium">Name</th>
                <th className="px-4 py-3 font-medium">Content Type</th>
                <th className="px-4 py-3 font-medium">Description</th>
                <th className="px-4 py-3 font-medium">Last Updated</th>
                <th className="px-4 py-3 font-medium">Status</th>
                <th className="px-4 py-3 font-medium">Actions</th>
              </tr>
            </thead>
            <tbody>
              {items.map((item) => (
                <tr
                  key={item.id}
                  onClick={() => setDetailItem(item)}
                  className="border-b border-border last:border-b-0 hover:bg-white/5 transition-colors cursor-pointer"
                >
                  <td className="px-4 py-3" onClick={(e) => e.stopPropagation()}>
                    <input
                      type="checkbox"
                      checked={selectedIds.has(item.id)}
                      onChange={() => toggleSelect(item.id)}
                      className="rounded border-border"
                    />
                  </td>
                  <td className="px-4 py-3 text-sm text-brand truncate max-w-xs">{item.name}</td>
                  <td className="px-4 py-3">
                    <Badge variant={contentTypeBadge[item.contentType]}>{item.contentType}</Badge>
                  </td>
                  <td className="px-4 py-3 text-sm text-muted truncate max-w-xs">{item.description}</td>
                  <td className="px-4 py-3 text-sm text-muted whitespace-nowrap">{item.updatedAt}</td>
                  <td className="px-4 py-3">
                    <Badge variant={statusVariant(item.status)} dot>{item.status}</Badge>
                  </td>
                  <td className="px-4 py-3" onClick={(e) => e.stopPropagation()}>
                    <div className="flex items-center gap-2">
                      <button onClick={() => openEdit(item)} className="text-muted hover:text-white text-xs transition-colors">Edit</button>
                      <button onClick={() => setDeleteItem(item)} className="text-muted hover:text-red-400 text-xs transition-colors">Delete</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {items.length === 0 && <div className="text-center py-12 text-muted">No knowledge entries found</div>}

        {selectedIds.size > 0 && (
          <div className="fixed bottom-6 left-1/2 -translate-x-1/2 bg-accent border border-border rounded-lg px-4 py-3 flex items-center gap-4 shadow-xl z-40">
            <span className="text-sm text-muted">{selectedIds.size} selected</span>
            <button onClick={() => setBulkDeleteOpen(true)} className="text-sm text-red-400 hover:text-red-300 transition-colors">Delete</button>
          </div>
        )}
      </div>

      {/* Detail Modal */}
      <Modal open={!!detailItem} onClose={() => setDetailItem(null)} title="Knowledge Detail" size="lg">
        {detailItem && (
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <span className="text-sm font-medium">{detailItem.name}</span>
              <Badge variant={contentTypeBadge[detailItem.contentType]}>{detailItem.contentType}</Badge>
              <Badge variant={statusVariant(detailItem.status)} dot>{detailItem.status}</Badge>
            </div>
            <div>
              <label className="text-xs text-muted block mb-1">Description</label>
              <p className="text-sm">{detailItem.description || "—"}</p>
            </div>
            <div>
              <label className="text-xs text-muted block mb-1">Content</label>
              <p className="text-sm whitespace-pre-wrap bg-accent rounded-lg p-3">{detailItem.content}</p>
            </div>
            <div className="text-xs text-muted">Last updated: {detailItem.updatedAt}</div>
          </div>
        )}
      </Modal>

      {/* Create / Edit Modal */}
      <Modal open={createOpen || !!editItem} onClose={() => { setCreateOpen(false); setEditItem(null); resetForm(); }} title={editItem ? "Edit Knowledge" : "Create Knowledge"} size="lg">
        <div className="space-y-4">
          <div>
            <label className="text-xs text-muted block mb-1">Name</label>
            <input
              value={formName}
              onChange={(e) => setFormName(e.target.value)}
              className="w-full bg-accent border border-border rounded-lg px-3 py-2 text-sm text-white placeholder-muted focus:outline-none focus:border-brand transition-colors"
              placeholder="Knowledge entry name"
            />
          </div>
          <div>
            <label className="text-xs text-muted block mb-1">Content Type</label>
            <Select
              options={[
                { label: "Document", value: "document" },
                { label: "URL", value: "url" },
                { label: "Text", value: "text" },
              ]}
              value={formType}
              onChange={setFormType}
            />
          </div>
          <div>
            <label className="text-xs text-muted block mb-1">Description</label>
            <input
              value={formDesc}
              onChange={(e) => setFormDesc(e.target.value)}
              className="w-full bg-accent border border-border rounded-lg px-3 py-2 text-sm text-white placeholder-muted focus:outline-none focus:border-brand transition-colors"
              placeholder="Brief description"
            />
          </div>
          <div>
            <label className="text-xs text-muted block mb-1">Content</label>
            <textarea
              value={formContent}
              onChange={(e) => setFormContent(e.target.value)}
              rows={5}
              className="w-full bg-accent border border-border rounded-lg px-3 py-2 text-sm text-white placeholder-muted focus:outline-none focus:border-brand transition-colors resize-none"
              placeholder="Enter content..."
            />
          </div>
          <div className="flex justify-end gap-2">
            <button onClick={() => { setCreateOpen(false); setEditItem(null); resetForm(); }} className="px-4 py-2 text-sm text-muted hover:text-white transition-colors">Cancel</button>
            <button onClick={editItem ? handleEdit : handleCreate} className="px-4 py-2 text-sm bg-brand text-white rounded-lg hover:opacity-90 transition-opacity">
              {editItem ? "Save" : "Create"}
            </button>
          </div>
        </div>
      </Modal>

      <ConfirmDialog open={!!deleteItem} onClose={() => setDeleteItem(null)} onConfirm={confirmDelete} title="Delete Knowledge" message="This entry will be permanently removed." danger />
      <ConfirmDialog open={bulkDeleteOpen} onClose={() => setBulkDeleteOpen(false)} onConfirm={handleBulkDelete} title="Delete Selected" message={`Permanently delete ${selectedIds.size} entries.`} danger />
    </div>
  );
}
