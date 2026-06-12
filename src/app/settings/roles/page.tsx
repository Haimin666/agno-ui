"use client";

import { useState } from "react";
import { Toggle } from "@/components/ui";
import { useToast } from "@/components/ui/Toast";
import ConfirmDialog from "@/components/ui/ConfirmDialog";
import PromptDialog from "@/components/ui/PromptDialog";

const allPermissions = ["Read", "Write", "Delete", "Manage members"];

const initialRoles = [
  { id: "admin", name: "Admin", description: "Full access to all resources", permissions: ["Read", "Write", "Delete", "Manage members"] },
  { id: "editor", name: "Editor", description: "Can edit and create resources", permissions: ["Read", "Write"] },
  { id: "viewer", name: "Viewer", description: "Read-only access", permissions: ["Read"] },
];

export default function SettingsRolesPage() {
  const { toast } = useToast();
  const [roles, setRoles] = useState(initialRoles);
  const [selectedRole, setSelectedRole] = useState("admin");
  const [createModalOpen, setCreateModalOpen] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<string | null>(null);

  const currentRole = roles.find((r) => r.id === selectedRole);

  const togglePermission = (perm: string) => {
    setRoles((prev) =>
      prev.map((r) => {
        if (r.id !== selectedRole) return r;
        const has = r.permissions.includes(perm);
        return {
          ...r,
          permissions: has
            ? r.permissions.filter((p) => p !== perm)
            : [...r.permissions, perm],
        };
      })
    );
  };

  const handleCreateRole = (name: string) => {
    const id = name.toLowerCase().replace(/\s+/g, "-");
    setRoles((prev) => [
      ...prev,
      { id, name, description: "", permissions: [] },
    ]);
    setSelectedRole(id);
    toast("Role created", "success");
  };

  const handleDeleteRole = () => {
    if (!deleteTarget) return;
    setRoles((prev) => prev.filter((r) => r.id !== deleteTarget));
    if (selectedRole === deleteTarget) {
      const remaining = roles.filter((r) => r.id !== deleteTarget);
      setSelectedRole(remaining[0]?.id ?? "");
    }
    toast("Role deleted", "success");
    setDeleteTarget(null);
  };

  const handleSavePermissions = () => {
    toast("Permissions updated", "success");
  };

  return (
    <div>
      <h2 className="mb-1 text-xl font-semibold">Roles</h2>
      <p className="mb-8 text-sm text-[#a1a1aa]">
        Manage roles and their permissions.
      </p>

      <div className="flex gap-8">
        <div className="w-48 shrink-0">
          <div className="flex flex-col gap-1">
            {roles.map((role) => (
              <button
                key={role.id}
                type="button"
                onClick={() => setSelectedRole(role.id)}
                className={`rounded-lg px-3 py-2 text-left text-sm transition-colors ${
                  selectedRole === role.id
                    ? "bg-white/10 text-white font-medium"
                    : "text-[#a1a1aa] hover:bg-white/5 hover:text-white"
                }`}
              >
                {role.name}
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={() => setCreateModalOpen(true)}
            className="mt-3 w-full rounded-lg border border-dashed border-white/10 px-3 py-2 text-xs text-[#a1a1aa] transition-colors hover:border-white/20 hover:text-white"
          >
            + Add role
          </button>
        </div>

        {currentRole && (
          <div className="flex-1 space-y-6">
            <div>
              <label className="mb-1.5 block text-sm font-medium text-[#a1a1aa]">
                Role name
              </label>
              <input
                type="text"
                value={currentRole.name}
                readOnly
                className="w-full rounded-md border border-white/10 bg-[#111] px-3 py-2 text-sm text-white outline-none"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-sm font-medium text-[#a1a1aa]">
                Description
              </label>
              <input
                type="text"
                value={currentRole.description}
                readOnly
                className="w-full rounded-md border border-white/10 bg-[#111] px-3 py-2 text-sm text-white outline-none"
              />
            </div>

            <div>
              <label className="mb-3 block text-sm font-medium text-[#a1a1aa]">
                Permissions
              </label>
              <div className="space-y-2">
                {allPermissions.map((perm) => (
                  <div
                    key={perm}
                    className="flex items-center justify-between rounded-lg border border-white/10 px-4 py-3 transition-colors hover:bg-white/5"
                  >
                    <span className="text-sm text-white">{perm}</span>
                    <Toggle
                      checked={currentRole.permissions.includes(perm)}
                      onChange={() => togglePermission(perm)}
                    />
                  </div>
                ))}
              </div>
            </div>

            <div className="flex items-center gap-3 pt-2">
              <button
                type="button"
                onClick={handleSavePermissions}
                className="rounded-lg bg-[#FF4017] px-5 py-2.5 text-sm font-medium text-white transition-opacity hover:opacity-90"
              >
                Save Permissions
              </button>
              <button
                type="button"
                onClick={() => setDeleteTarget(selectedRole)}
                className="rounded-lg border border-red-500/30 px-5 py-2.5 text-sm font-medium text-red-400 transition-colors hover:bg-red-500/10"
              >
                Delete Role
              </button>
            </div>
          </div>
        )}
      </div>

      <PromptDialog
        open={createModalOpen}
        onClose={() => setCreateModalOpen(false)}
        onConfirm={handleCreateRole}
        title="Create Role"
        placeholder="Enter role name..."
        confirmLabel="Create"
      />

      <ConfirmDialog
        open={!!deleteTarget}
        onClose={() => setDeleteTarget(null)}
        onConfirm={handleDeleteRole}
        title="Delete Role"
        message={`Are you sure you want to delete "${roles.find((r) => r.id === deleteTarget)?.name}"? This action cannot be undone.`}
        confirmLabel="Delete"
        danger
      />
    </div>
  );
}
