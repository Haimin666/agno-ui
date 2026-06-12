"use client";

import { useState } from "react";
import { Modal } from "@/components/ui";
import { useToast } from "@/components/ui/Toast";
import Spinner from "@/components/ui/Spinner";

const avatarColors = [
  "#FF4017",
  "#3B82F6",
  "#10B981",
  "#F59E0B",
  "#8B5CF6",
  "#EC4899",
  "#06B6D4",
  "#F97316",
];

export default function SettingsProfilePage() {
  const { toast } = useToast();
  const [username, setUsername] = useState("john");
  const [email, setEmail] = useState("john@example.com");
  const [displayName, setDisplayName] = useState("John Doe");
  const [avatarColor, setAvatarColor] = useState("#FF4017");
  const [saving, setSaving] = useState(false);
  const [avatarModalOpen, setAvatarModalOpen] = useState(false);

  const handleSave = () => {
    setSaving(true);
    setTimeout(() => {
      setSaving(false);
      toast("Profile saved", "success");
    }, 1000);
  };

  return (
    <div>
      <h2 className="mb-1 text-xl font-semibold">Profile</h2>
      <p className="mb-8 text-sm text-[#a1a1aa]">
        Manage your personal profile settings.
      </p>

      <div className="space-y-6">
        <div>
          <label className="mb-1.5 block text-sm font-medium text-[#a1a1aa]">
            Avatar
          </label>
          <div className="flex items-center gap-4">
            <div
              className="flex h-16 w-16 items-center justify-center rounded-full text-xl font-bold text-white"
              style={{ backgroundColor: avatarColor }}
            >
              {username.charAt(0).toUpperCase()}
            </div>
            <button
              type="button"
              onClick={() => setAvatarModalOpen(true)}
              className="rounded-lg border border-white/10 px-4 py-2 text-sm text-[#a1a1aa] transition-colors hover:border-white/20 hover:text-white"
            >
              Change Avatar
            </button>
          </div>
        </div>

        <div>
          <label
            htmlFor="username"
            className="mb-1.5 block text-sm font-medium text-[#a1a1aa]"
          >
            Username
          </label>
          <input
            id="username"
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            className="w-full rounded-md border border-white/10 bg-[#111] px-3 py-2 text-sm text-white outline-none transition-colors placeholder:text-[#a1a1aa]/50 focus:border-[#FF4017]/50"
          />
        </div>

        <div>
          <label
            htmlFor="email"
            className="mb-1.5 block text-sm font-medium text-[#a1a1aa]"
          >
            Email
          </label>
          <input
            id="email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full rounded-md border border-white/10 bg-[#111] px-3 py-2 text-sm text-white outline-none transition-colors placeholder:text-[#a1a1aa]/50 focus:border-[#FF4017]/50"
          />
        </div>

        <div>
          <label
            htmlFor="display-name"
            className="mb-1.5 block text-sm font-medium text-[#a1a1aa]"
          >
            Display Name
          </label>
          <input
            id="display-name"
            type="text"
            value={displayName}
            onChange={(e) => setDisplayName(e.target.value)}
            className="w-full rounded-md border border-white/10 bg-[#111] px-3 py-2 text-sm text-white outline-none transition-colors placeholder:text-[#a1a1aa]/50 focus:border-[#FF4017]/50"
          />
        </div>

        <div className="flex items-center gap-3 pt-2">
          <button
            type="button"
            onClick={handleSave}
            disabled={saving}
            className="flex items-center gap-2 rounded-lg bg-[#FF4017] px-5 py-2.5 text-sm font-medium text-white transition-opacity hover:opacity-90 disabled:opacity-50"
          >
            {saving && <Spinner size="sm" />}
            Save changes
          </button>
        </div>
      </div>

      <Modal
        open={avatarModalOpen}
        onClose={() => setAvatarModalOpen(false)}
        title="Change Avatar"
      >
        <p className="mb-4 text-xs text-[#a1a1aa]">
          Select a color for your avatar.
        </p>
        <div className="grid grid-cols-4 gap-3">
          {avatarColors.map((color) => (
            <button
              key={color}
              type="button"
              onClick={() => {
                setAvatarColor(color);
                setAvatarModalOpen(false);
              }}
              className={`flex h-12 w-12 items-center justify-center rounded-lg text-lg font-bold text-white transition-transform hover:scale-105 ${
                avatarColor === color
                  ? "ring-2 ring-white ring-offset-2 ring-offset-[#0a0a0a]"
                  : ""
              }`}
              style={{ backgroundColor: color }}
            >
              {username.charAt(0).toUpperCase()}
            </button>
          ))}
        </div>
        <div className="mt-4 flex justify-end">
          <button
            type="button"
            onClick={() => setAvatarModalOpen(false)}
            className="rounded-md border border-white/10 px-3 py-1.5 text-xs text-[#a1a1aa] hover:bg-white/5 transition-colors"
          >
            Cancel
          </button>
        </div>
      </Modal>
    </div>
  );
}
