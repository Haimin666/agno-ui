"use client";

import { useState } from "react";
import { Modal, Select, Badge, Dropdown } from "@/components/ui";
import { useToast } from "@/components/ui/Toast";
import ConfirmDialog from "@/components/ui/ConfirmDialog";

const initialMembers = [
  { name: "Alice Chen", email: "alice@example.com", role: "Admin", initials: "AC", joined: "Jan 15, 2026" },
  { name: "Bob Kumar", email: "bob@example.com", role: "Member", initials: "BK", joined: "Mar 3, 2026" },
  { name: "Carol Liu", email: "carol@example.com", role: "Member", initials: "CL", joined: "May 22, 2026" },
];

const roleOptions = [
  { label: "Admin", value: "Admin" },
  { label: "Member", value: "Member" },
  { label: "Viewer", value: "Viewer" },
];

interface Member {
  name: string;
  email: string;
  role: string;
  initials: string;
  joined: string;
}

export default function SettingsOrganizationPage() {
  const { toast } = useToast();
  const [orgName, setOrgName] = useState("Acme Corp");
  const [description, setDescription] = useState("AI-powered agent platform");
  const [members, setMembers] = useState<Member[]>(initialMembers);
  const [inviteModalOpen, setInviteModalOpen] = useState(false);
  const [inviteEmail, setInviteEmail] = useState("");
  const [inviteRole, setInviteRole] = useState("Member");
  const [removeTarget, setRemoveTarget] = useState<Member | null>(null);

  const handleInvite = () => {
    if (!inviteEmail.trim()) return;
    const initials = inviteEmail
      .split("@")[0]
      .split(/[._]/)
      .map((s) => s.charAt(0).toUpperCase())
      .slice(0, 2)
      .join("");
    setMembers((prev) => [
      ...prev,
      {
        name: inviteEmail.split("@")[0],
        email: inviteEmail.trim(),
        role: inviteRole,
        initials,
        joined: "Just now",
      },
    ]);
    toast("Member invited", "success");
    setInviteEmail("");
    setInviteRole("Member");
    setInviteModalOpen(false);
  };

  const handleChangeRole = (email: string, newRole: string) => {
    setMembers((prev) =>
      prev.map((m) => (m.email === email ? { ...m, role: newRole } : m))
    );
    toast("Role updated", "success");
  };

  const handleRemove = () => {
    if (!removeTarget) return;
    setMembers((prev) => prev.filter((m) => m.email !== removeTarget.email));
    toast(`${removeTarget.name} removed`, "success");
    setRemoveTarget(null);
  };

  const handleSave = () => {
    toast("Organization saved", "success");
  };

  return (
    <div>
      <h2 className="mb-1 text-xl font-semibold">Organization</h2>
      <p className="mb-8 text-sm text-[#a1a1aa]">
        Manage your organization settings and members.
      </p>

      <div className="space-y-6">
        <div>
          <label
            htmlFor="org-name"
            className="mb-1.5 block text-sm font-medium text-[#a1a1aa]"
          >
            Organization name
          </label>
          <input
            id="org-name"
            type="text"
            value={orgName}
            onChange={(e) => setOrgName(e.target.value)}
            className="w-full rounded-md border border-white/10 bg-[#111] px-3 py-2 text-sm text-white outline-none transition-colors placeholder:text-[#a1a1aa]/50 focus:border-[#FF4017]/50"
          />
        </div>

        <div>
          <label
            htmlFor="org-desc"
            className="mb-1.5 block text-sm font-medium text-[#a1a1aa]"
          >
            Description
          </label>
          <textarea
            id="org-desc"
            rows={3}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="w-full resize-none rounded-md border border-white/10 bg-[#111] px-3 py-2 text-sm text-white outline-none transition-colors placeholder:text-[#a1a1aa]/50 focus:border-[#FF4017]/50"
          />
        </div>

        <div className="pt-4">
          <div className="mb-4 flex items-center justify-between">
            <h3 className="text-sm font-medium text-white">Members</h3>
            <button
              type="button"
              onClick={() => setInviteModalOpen(true)}
              className="rounded-lg bg-[#FF4017] px-4 py-2 text-xs font-medium text-white transition-opacity hover:opacity-90"
            >
              Invite member
            </button>
          </div>

          <div className="overflow-hidden rounded-lg border border-white/10">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-white/10 bg-white/5">
                  <th className="px-4 py-3 font-medium text-[#a1a1aa]">User</th>
                  <th className="px-4 py-3 font-medium text-[#a1a1aa]">Role</th>
                  <th className="px-4 py-3 font-medium text-[#a1a1aa]">Joined</th>
                  <th className="px-4 py-3 font-medium text-[#a1a1aa]">Actions</th>
                </tr>
              </thead>
              <tbody>
                {members.map((m) => (
                  <tr
                    key={m.email}
                    className="border-b border-white/5 last:border-0"
                  >
                    <td className="flex items-center gap-3 px-4 py-3">
                      <div className="flex h-8 w-8 items-center justify-center rounded-full bg-white/10 text-xs font-medium text-white">
                        {m.initials}
                      </div>
                      <div>
                        <div className="text-white">{m.name}</div>
                        <div className="text-xs text-[#a1a1aa]">{m.email}</div>
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <Badge
                        variant={m.role === "Admin" ? "info" : "default"}
                      >
                        {m.role}
                      </Badge>
                    </td>
                    <td className="px-4 py-3 text-xs text-[#a1a1aa]">
                      {m.joined}
                    </td>
                    <td className="px-4 py-3">
                      <Dropdown
                        trigger={
                          <button
                            type="button"
                            className="rounded-md border border-white/10 px-2 py-1 text-xs text-[#a1a1aa] transition-colors hover:border-white/20 hover:text-white"
                          >
                            Actions
                          </button>
                        }
                        items={[
                          ...roleOptions
                            .filter((r) => r.value !== m.role)
                            .map((r) => ({
                              label: `Change to ${r.label}`,
                              value: `role:${r.value}`,
                            })),
                          { label: "Remove", value: "remove", danger: true },
                        ]}
                        onSelect={(val) => {
                          if (val.startsWith("role:")) {
                            handleChangeRole(m.email, val.replace("role:", ""));
                          } else if (val === "remove") {
                            setRemoveTarget(m);
                          }
                        }}
                      />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="flex items-center gap-3 pt-2">
          <button
            type="button"
            onClick={handleSave}
            className="rounded-lg bg-[#FF4017] px-5 py-2.5 text-sm font-medium text-white transition-opacity hover:opacity-90"
          >
            Save changes
          </button>
        </div>
      </div>

      <Modal
        open={inviteModalOpen}
        onClose={() => setInviteModalOpen(false)}
        title="Invite Member"
      >
        <div className="space-y-4">
          <div>
            <label className="mb-1.5 block text-xs text-[#a1a1aa]">
              Email address
            </label>
            <input
              type="email"
              value={inviteEmail}
              onChange={(e) => setInviteEmail(e.target.value)}
              placeholder="member@example.com"
              className="w-full rounded-md border border-white/10 bg-[#111] px-3 py-2 text-sm text-white placeholder-[#a1a1aa]/50 focus:outline-none focus:border-[#FF4017]/50"
              autoFocus
              onKeyDown={(e) => {
                if (e.key === "Enter") handleInvite();
              }}
            />
          </div>
          <div>
            <label className="mb-1.5 block text-xs text-[#a1a1aa]">Role</label>
            <Select
              options={roleOptions}
              value={inviteRole}
              onChange={setInviteRole}
            />
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={() => setInviteModalOpen(false)}
              className="rounded-md border border-white/10 px-3 py-1.5 text-xs text-[#a1a1aa] hover:bg-white/5 transition-colors"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={handleInvite}
              className="rounded-md bg-[#FF4017] px-3 py-1.5 text-xs font-medium text-white hover:bg-[#FF4017]/90 transition-colors"
            >
              Send Invite
            </button>
          </div>
        </div>
      </Modal>

      <ConfirmDialog
        open={!!removeTarget}
        onClose={() => setRemoveTarget(null)}
        onConfirm={handleRemove}
        title="Remove Member"
        message={`Are you sure you want to remove ${removeTarget?.name}? This action cannot be undone.`}
        confirmLabel="Remove"
        danger
      />
    </div>
  );
}
