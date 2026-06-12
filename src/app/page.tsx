"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Collapsible, Modal, ConfirmDialog, PromptDialog, Select, useToast } from "@/components/ui";

interface Team {
  name: string;
  icon: string;
}

interface OS {
  name: string;
  teams: number;
  active: boolean;
}

const initialTeams: Team[] = [
  { name: "System Assistant Team", icon: "🤖" },
  { name: "Shiqiao Expert Team", icon: "🧠" },
];

const initialOses: OS[] = [
  { name: "new", teams: 2, active: true },
];

export default function Home() {
  const router = useRouter();
  const { toast } = useToast();
  const [teams, setTeams] = useState<Team[]>(initialTeams);
  const [oses, setOses] = useState<OS[]>(initialOses);
  const [selectedOS, setSelectedOS] = useState("new");

  const [configModal, setConfigModal] = useState<{ open: boolean; team: Team | null }>({ open: false, team: null });
  const [configName, setConfigName] = useState("");
  const [configDesc, setConfigDesc] = useState("");

  const [editOSModal, setEditOSModal] = useState<{ open: boolean; os: OS | null }>({ open: false, os: null });
  const [editOSName, setEditOSName] = useState("");

  const [deleteConfirm, setDeleteConfirm] = useState<{ open: boolean; os: OS | null }>({ open: false, os: null });
  const [newTeamDialog, setNewTeamDialog] = useState(false);

  const handleChat = (teamName: string) => {
    router.push(`/chat?team=${encodeURIComponent(teamName)}`);
  };

  const handleOpenConfig = (team: Team) => {
    setConfigName(team.name);
    setConfigDesc("");
    setConfigModal({ open: true, team });
  };

  const handleSaveConfig = () => {
    toast("Configuration saved successfully", "success");
    setConfigModal({ open: false, team: null });
  };

  const handleEditOS = (os: OS) => {
    setEditOSName(os.name);
    setEditOSModal({ open: true, os });
  };

  const handleSaveOS = () => {
    if (editOSModal.os && editOSName.trim()) {
      setOses((prev) =>
        prev.map((o) => (o.name === editOSModal.os!.name ? { ...o, name: editOSName.trim() } : o))
      );
      toast("OS updated successfully", "success");
    }
    setEditOSModal({ open: false, os: null });
  };

  const handleDeleteOS = (os: OS) => {
    setDeleteConfirm({ open: true, os });
  };

  const confirmDeleteOS = () => {
    if (deleteConfirm.os) {
      setOses((prev) => prev.filter((o) => o.name !== deleteConfirm.os!.name));
      toast("OS deleted successfully", "success");
    }
    setDeleteConfirm({ open: false, os: null });
  };

  const handleCreateTeam = (name: string) => {
    setTeams((prev) => [...prev, { name, icon: "🆕" }]);
    toast("Team created successfully", "success");
  };

  const osOptions = oses.map((os) => ({ label: os.name, value: os.name }));

  return (
    <div className="flex flex-1 flex-col overflow-hidden">
      {/* Top bar */}
      <header className="flex items-center justify-between border-b border-border px-6 py-3">
        <div className="flex items-center gap-3">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="size-5 text-muted">
            <rect width="18" height="18" x="3" y="3" rx="2" />
            <path d="M3 9h18" /><path d="M9 21V9" />
          </svg>
          <Select
            options={osOptions}
            value={selectedOS}
            onChange={setSelectedOS}
            className="w-32"
          />
          <span className="h-2 w-2 rounded-full bg-green-500" />
        </div>
        <div className="flex items-center gap-3">
          <button className="flex items-center gap-2 rounded-md border border-border px-3 py-1.5 text-xs text-muted transition-colors hover:bg-white/5">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="size-3.5">
              <rect width="20" height="16" x="2" y="4" rx="2" />
              <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
            </svg>
            GET SUPPORT
          </button>
          <button className="flex items-center gap-2 rounded-md border border-border px-3 py-1.5 text-xs text-muted transition-colors hover:bg-white/5">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="size-3.5">
              <path d="M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8" />
              <path d="M21 3v5h-5" />
            </svg>
            REFRESH
          </button>
        </div>
      </header>

      {/* Main content */}
      <main className="flex-1 overflow-y-auto p-6">
        {/* Teams Section */}
        <section className="mb-8">
          <Collapsible
            title="TEAMS"
            count={teams.length}
            actions={
              <button
                onClick={() => setNewTeamDialog(true)}
                className="rounded-md bg-[#FF4017] px-2 py-1 text-xs text-white hover:bg-[#FF4017]/90 transition-colors"
              >
                + NEW
              </button>
            }
          >
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {teams.map((team) => (
                <div key={team.name} className="rounded-lg border border-border bg-[#0a0a0a] p-4">
                  <div className="mb-4 flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-brand/10 text-xl">
                      {team.icon}
                    </div>
                    <h3 className="text-sm font-medium">{team.name}</h3>
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => handleChat(team.name)}
                      className="rounded-md border border-border px-3 py-1 text-xs text-muted transition-colors hover:bg-white/5"
                    >
                      CHAT
                    </button>
                    <button
                      onClick={() => handleOpenConfig(team)}
                      className="rounded-md border border-border px-3 py-1 text-xs text-muted transition-colors hover:bg-white/5"
                    >
                      CONFIG
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </Collapsible>
        </section>

        {/* All OSes Section */}
        <section>
          <Collapsible title="ALL OSES" count={oses.length}>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {oses.map((os) => (
                <div key={os.name} className="rounded-lg border border-border bg-[#0a0a0a] p-4">
                  <div className="mb-3 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="size-5 text-muted">
                        <rect width="18" height="18" x="3" y="3" rx="2" />
                        <path d="M3 9h18" /><path d="M9 21V9" />
                      </svg>
                      <span className="text-sm font-medium">{os.name}</span>
                    </div>
                    {os.active && <span className="h-2 w-2 rounded-full bg-green-500" />}
                  </div>
                  <div className="mb-4 flex items-center gap-2 text-xs text-muted">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="size-3">
                      <circle cx="12" cy="12" r="10" />
                      <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" />
                      <path d="M2 12h20" />
                    </svg>
                    {os.teams} TEAMS
                  </div>
                  <div className="flex items-center justify-between border-t border-border pt-3">
                    <div className="flex gap-2">
                      <button
                        onClick={() => handleEditOS(os)}
                        className="rounded-md border border-border px-3 py-1 text-xs text-muted transition-colors hover:bg-white/5"
                      >
                        EDIT
                      </button>
                      <button
                        onClick={() => handleDeleteOS(os)}
                        className="rounded-md border border-border px-3 py-1 text-xs text-muted transition-colors hover:bg-white/5"
                      >
                        DELETE
                      </button>
                    </div>
                    {os.active && <span className="text-xs font-medium uppercase text-muted">CURRENT OS</span>}
                  </div>
                </div>
              ))}
            </div>
          </Collapsible>
        </section>
      </main>

      {/* Config Modal */}
      <Modal
        open={configModal.open}
        onClose={() => setConfigModal({ open: false, team: null })}
        title={`Configure ${configModal.team?.name || ""}`}
        size="sm"
      >
        <div className="space-y-4">
          <div>
            <label className="mb-1.5 block text-xs font-medium text-[#a1a1aa]">Team Name</label>
            <input
              type="text"
              value={configName}
              onChange={(e) => setConfigName(e.target.value)}
              className="w-full rounded-md border border-white/10 bg-[#111] px-3 py-2 text-sm text-white focus:outline-none focus:border-[#FF4017]/50"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-medium text-[#a1a1aa]">Description</label>
            <textarea
              value={configDesc}
              onChange={(e) => setConfigDesc(e.target.value)}
              rows={3}
              className="w-full resize-none rounded-md border border-white/10 bg-[#111] px-3 py-2 text-sm text-white focus:outline-none focus:border-[#FF4017]/50"
              placeholder="Enter team description..."
            />
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <button
              onClick={() => setConfigModal({ open: false, team: null })}
              className="rounded-md border border-white/10 px-3 py-1.5 text-xs text-[#a1a1aa] hover:bg-white/5 transition-colors"
            >
              Cancel
            </button>
            <button
              onClick={handleSaveConfig}
              className="rounded-md bg-[#FF4017] px-3 py-1.5 text-xs font-medium text-white hover:bg-[#FF4017]/90 transition-colors"
            >
              Save
            </button>
          </div>
        </div>
      </Modal>

      {/* Edit OS Modal */}
      <Modal
        open={editOSModal.open}
        onClose={() => setEditOSModal({ open: false, os: null })}
        title="Edit OS Name"
        size="sm"
      >
        <div className="space-y-4">
          <div>
            <label className="mb-1.5 block text-xs font-medium text-[#a1a1aa]">OS Name</label>
            <input
              type="text"
              value={editOSName}
              onChange={(e) => setEditOSName(e.target.value)}
              className="w-full rounded-md border border-white/10 bg-[#111] px-3 py-2 text-sm text-white focus:outline-none focus:border-[#FF4017]/50"
              autoFocus
            />
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <button
              onClick={() => setEditOSModal({ open: false, os: null })}
              className="rounded-md border border-white/10 px-3 py-1.5 text-xs text-[#a1a1aa] hover:bg-white/5 transition-colors"
            >
              Cancel
            </button>
            <button
              onClick={handleSaveOS}
              className="rounded-md bg-[#FF4017] px-3 py-1.5 text-xs font-medium text-white hover:bg-[#FF4017]/90 transition-colors"
            >
              Save
            </button>
          </div>
        </div>
      </Modal>

      {/* Delete OS Confirm */}
      <ConfirmDialog
        open={deleteConfirm.open}
        onClose={() => setDeleteConfirm({ open: false, os: null })}
        onConfirm={confirmDeleteOS}
        title="Delete OS"
        message={`Are you sure you want to delete "${deleteConfirm.os?.name}"? This action cannot be undone.`}
        confirmLabel="Delete"
        danger
      />

      {/* New Team Prompt */}
      <PromptDialog
        open={newTeamDialog}
        onClose={() => setNewTeamDialog(false)}
        onConfirm={handleCreateTeam}
        title="Create New Team"
        placeholder="Enter team name..."
        confirmLabel="Create"
      />
    </div>
  );
}
