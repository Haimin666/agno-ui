"use client";

import { useState, useMemo } from "react";
import { Modal, ConfirmDialog, Badge, Tabs } from "@/components/ui";
import { useToast } from "@/components/ui/Toast";

type ApprovalStatus = "pending" | "approved" | "denied";

interface ApprovalRequest {
  id: string;
  tool: string;
  agent: string;
  requester: string;
  date: string;
  details: string;
  description: string;
  status: ApprovalStatus;
}

const initialApprovals: ApprovalRequest[] = [
  { id: "1", tool: "web_search", agent: "Research Agent", requester: "Alice Chen", date: "24 Feb 2025", details: "query: latest AI research papers 2026", description: "Agent needs to search the web for the latest AI research papers to compile a weekly summary report.", status: "pending" },
  { id: "2", tool: "execute_sql", agent: "Data Pipeline Team", requester: "Bob Kumar", date: "24 Feb 2025", details: "query: DELETE FROM staging_table WHERE created_at < NOW() - INTERVAL 30 DAY", description: "Clean up staging table by removing records older than 30 days.", status: "pending" },
  { id: "3", tool: "send_email", agent: "Email Agent", requester: "Carol Liu", date: "24 Feb 2025", details: "to: team@example.com, subject: Weekly Report Summary", description: "Send weekly report summary to the team distribution list.", status: "approved" },
  { id: "4", tool: "deploy_service", agent: "Deployment Workflow", requester: "Dave Wilson", date: "23 Feb 2025", details: "service: api-gateway, environment: production", description: "Deploy the latest api-gateway version to production environment.", status: "denied" },
  { id: "5", tool: "process_payment", agent: "Finance Agent", requester: "Eva Martinez", date: "24 Feb 2025", details: "amount: 15000, currency: USD, vendor: Cloud Services", description: "Process quarterly payment for cloud services vendor.", status: "pending" },
  { id: "6", tool: "publish_article", agent: "Content Team", requester: "Frank Lee", date: "23 Feb 2025", details: "title: Q1 Product Update, channel: blog", description: "Publish Q1 product update article to the company blog.", status: "approved" },
  { id: "7", tool: "scale_cluster", agent: "Infrastructure Agent", requester: "Grace Kim", date: "24 Feb 2025", details: "cluster: prod-us-east, replicas: 10", description: "Scale the production cluster to handle increased traffic.", status: "pending" },
  { id: "8", tool: "revoke_access", agent: "Security Agent", requester: "Henry Park", date: "24 Feb 2025", details: "user: former.employee@company.com, scope: all", description: "Revoke all access for a former employee as part of offboarding.", status: "pending" },
];

const statusVariant: Record<ApprovalStatus, "warning" | "success" | "error"> = {
  pending: "warning",
  approved: "success",
  denied: "error",
};

const statusLabel: Record<ApprovalStatus, string> = {
  pending: "Pending",
  approved: "Approved",
  denied: "Denied",
};

export default function ApprovalsPage() {
  const [approvals, setApprovals] = useState(initialApprovals);
  const [activeTab, setActiveTab] = useState("all");
  const [search, setSearch] = useState("");
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [confirmAction, setConfirmAction] = useState<{ id: string; action: "approve" | "deny" } | null>(null);
  const { toast } = useToast();

  const counts = useMemo(() => ({
    all: approvals.length,
    pending: approvals.filter((a) => a.status === "pending").length,
    approved: approvals.filter((a) => a.status === "approved").length,
    denied: approvals.filter((a) => a.status === "denied").length,
  }), [approvals]);

  const filtered = useMemo(() => {
    let list = approvals;
    if (activeTab !== "all") list = list.filter((a) => a.status === activeTab);
    if (search) {
      const q = search.toLowerCase();
      list = list.filter(
        (a) =>
          a.tool.toLowerCase().includes(q) ||
          a.agent.toLowerCase().includes(q) ||
          a.requester.toLowerCase().includes(q) ||
          a.details.toLowerCase().includes(q)
      );
    }
    return list;
  }, [approvals, activeTab, search]);

  const handleConfirm = () => {
    if (!confirmAction) return;
    setApprovals((prev) =>
      prev.map((a) =>
        a.id === confirmAction.id
          ? { ...a, status: confirmAction.action === "approve" ? "approved" : "denied" }
          : a
      )
    );
    toast(confirmAction.action === "approve" ? "Approved" : "Denied", confirmAction.action === "approve" ? "success" : "error");
    setConfirmAction(null);
  };

  return (
    <div className="min-h-screen bg-black text-white">
      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-semibold">Approvals</h1>
        </div>

        <Tabs
          tabs={[
            { id: "all", label: "All", count: counts.all },
            { id: "pending", label: "Pending", count: counts.pending },
            { id: "approved", label: "Approved", count: counts.approved },
            { id: "denied", label: "Denied", count: counts.denied },
          ]}
          activeTab={activeTab}
          onChange={setActiveTab}
          rightContent={
            <input
              type="text"
              placeholder="Search..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="rounded-md border border-white/10 bg-[#111] px-3 py-1.5 text-xs text-white outline-none focus:border-[#FF4017]/50 transition-colors w-48"
            />
          }
        />

        <div className="space-y-3 mt-4">
          {filtered.map((item) => (
            <div
              key={item.id}
              className="border border-white/10 rounded-lg p-4 hover:bg-white/5 transition-colors"
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-1">
                    <span className="text-sm font-medium text-white">{item.tool}</span>
                    <span className="text-sm text-[#a1a1aa]">{item.agent}</span>
                    <Badge variant={statusVariant[item.status]} dot>
                      {statusLabel[item.status]}
                    </Badge>
                  </div>
                  <p className="text-xs text-[#a1a1aa] mb-1">{item.description}</p>
                  <div className="flex items-center gap-3">
                    <span className="text-xs text-[#a1a1aa]">Requested by {item.requester}</span>
                    <span className="text-xs text-[#a1a1aa]">&middot;</span>
                    <span className="text-xs text-[#a1a1aa]">{item.date}</span>
                  </div>
                  <p className="text-xs text-[#a1a1aa] font-mono mt-2 bg-white/5 rounded px-2 py-1 inline-block">{item.details}</p>
                </div>
                <div className="ml-4">
                  {item.status === "pending" && (
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => {
                          setConfirmAction({ id: item.id, action: "deny" });
                          setConfirmOpen(true);
                        }}
                        className="px-3 py-1 text-xs font-medium text-[#a1a1aa] border border-white/10 rounded hover:bg-white/5 transition-colors"
                      >
                        DENY
                      </button>
                      <button
                        onClick={() => {
                          setConfirmAction({ id: item.id, action: "approve" });
                          setConfirmOpen(true);
                        }}
                        className="px-3 py-1 text-xs font-medium text-white bg-[#FF4017] rounded hover:bg-[#FF4017]/90 transition-colors"
                      >
                        APPROVE
                      </button>
                    </div>
                  )}
                  {item.status === "approved" && <Badge variant="success">Approved</Badge>}
                  {item.status === "denied" && <Badge variant="error">Denied</Badge>}
                </div>
              </div>
            </div>
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-12 text-[#a1a1aa]">
            No approval requests found.
          </div>
        )}
      </div>

      <ConfirmDialog
        open={confirmOpen}
        onClose={() => {
          setConfirmOpen(false);
          setConfirmAction(null);
        }}
        onConfirm={handleConfirm}
        title={confirmAction?.action === "approve" ? "Approve this request?" : "Deny this request?"}
        message={confirmAction?.action === "approve" ? "This will grant the requested access." : "This will deny the requested access."}
        danger={confirmAction?.action === "deny"}
        confirmLabel={confirmAction?.action === "approve" ? "Approve" : "Deny"}
      />
    </div>
  );
}
