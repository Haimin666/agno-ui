"use client";

import { useState } from "react";
import { Toggle, Select } from "@/components/ui";
import { useToast } from "@/components/ui/Toast";

const timeoutOptions = [
  { label: "15 minutes", value: "15" },
  { label: "30 minutes", value: "30" },
  { label: "1 hour", value: "60" },
  { label: "4 hours", value: "240" },
];

const apiPermissionsList = [
  { key: "agent-execution", label: "Allow agent execution", desc: "Permit API keys to execute agents remotely." },
  { key: "model-fine-tuning", label: "Allow model fine-tuning", desc: "Permit API keys to trigger model fine-tuning jobs." },
  { key: "data-export", label: "Allow data export", desc: "Permit API keys to export workspace data." },
];

export default function SettingsOsSecurityPage() {
  const { toast } = useToast();
  const [mfaEnabled, setMfaEnabled] = useState(true);
  const [sessionTimeout, setSessionTimeout] = useState("30");
  const [ipWhitelist, setIpWhitelist] = useState("");
  const [apiPerms, setApiPerms] = useState<Record<string, boolean>>({
    "agent-execution": true,
    "model-fine-tuning": false,
    "data-export": false,
  });

  const toggleApiPerm = (key: string) => {
    setApiPerms((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const handleSave = () => {
    toast("Security settings saved", "success");
  };

  return (
    <div>
      <h2 className="mb-1 text-xl font-semibold">OS & Security</h2>
      <p className="mb-8 text-sm text-[#a1a1aa]">
        Configure security settings for your AgentOS workspace.
      </p>

      <div className="space-y-8">
        <section>
          <h3 className="mb-4 text-sm font-medium text-white">
            Multi-Factor Authentication
          </h3>
          <div className="rounded-lg border border-white/10 p-5">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-sm text-white">
                  Enable MFA for all members
                </div>
                <p className="mt-1 text-xs text-[#a1a1aa]">
                  Require two-factor authentication for all workspace members.
                </p>
              </div>
              <Toggle checked={mfaEnabled} onChange={setMfaEnabled} />
            </div>
          </div>
        </section>

        <section>
          <h3 className="mb-4 text-sm font-medium text-white">Session Settings</h3>
          <div className="rounded-lg border border-white/10 p-5">
            <label
              htmlFor="session-timeout"
              className="mb-1.5 block text-sm text-[#a1a1aa]"
            >
              Session timeout
            </label>
            <div className="max-w-xs">
              <Select
                options={timeoutOptions}
                value={sessionTimeout}
                onChange={setSessionTimeout}
                placeholder="Select timeout..."
              />
            </div>
            <p className="mt-2 text-xs text-[#a1a1aa]">
              Members will be logged out after this period of inactivity.
            </p>
          </div>
        </section>

        <section>
          <h3 className="mb-4 text-sm font-medium text-white">IP Whitelist</h3>
          <div className="rounded-lg border border-white/10 p-5">
            <label
              htmlFor="ip-whitelist"
              className="mb-1.5 block text-sm text-[#a1a1aa]"
            >
              Allowed IP addresses
            </label>
            <textarea
              id="ip-whitelist"
              rows={4}
              value={ipWhitelist}
              onChange={(e) => setIpWhitelist(e.target.value)}
              placeholder={"192.168.1.0/24\n10.0.0.0/8"}
              className="w-full resize-none rounded-md border border-white/10 bg-[#111] px-3 py-2 text-sm text-white outline-none transition-colors placeholder:text-[#a1a1aa]/50 focus:border-[#FF4017]/50"
            />
            <p className="mt-2 text-xs text-[#a1a1aa]">
              One IP address or CIDR range per line. Leave empty to allow all.
            </p>
          </div>
        </section>

        <section>
          <h3 className="mb-4 text-sm font-medium text-white">
            API Key Permissions
          </h3>
          <div className="rounded-lg border border-white/10 p-5 space-y-3">
            {apiPermissionsList.map((item) => (
              <div
                key={item.key}
                className="flex items-center justify-between rounded-lg border border-white/10 px-4 py-3 transition-colors hover:bg-white/5"
              >
                <div>
                  <div className="text-sm text-white">{item.label}</div>
                  <div className="text-xs text-[#a1a1aa]">{item.desc}</div>
                </div>
                <Toggle
                  checked={apiPerms[item.key]}
                  onChange={() => toggleApiPerm(item.key)}
                />
              </div>
            ))}
          </div>
        </section>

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
    </div>
  );
}
