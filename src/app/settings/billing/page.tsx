"use client";

import { useState } from "react";
import { Modal, Badge } from "@/components/ui";
import { useToast } from "@/components/ui/Toast";

const plans = [
  { name: "Starter", price: "$19/mo", features: ["3 agents", "5 members", "10K API calls"], highlighted: false },
  { name: "Pro", price: "$49/mo", features: ["25 agents", "10 members", "50K API calls"], highlighted: true },
  { name: "Enterprise", price: "$149/mo", features: ["Unlimited agents", "Unlimited members", "500K API calls"], highlighted: false },
];

const invoices = [
  { id: "INV-2026-005", date: "Jun 1, 2026", amount: "$49.00", status: "Paid" },
  { id: "INV-2026-004", date: "May 1, 2026", amount: "$49.00", status: "Paid" },
  { id: "INV-2026-003", date: "Apr 1, 2026", amount: "$49.00", status: "Paid" },
  { id: "INV-2026-002", date: "Mar 1, 2026", amount: "$49.00", status: "Paid" },
  { id: "INV-2026-001", date: "Feb 1, 2026", amount: "$49.00", status: "Paid" },
];

export default function SettingsBillingPage() {
  const { toast } = useToast();
  const [upgradeModalOpen, setUpgradeModalOpen] = useState(false);
  const [paymentModalOpen, setPaymentModalOpen] = useState(false);
  const [cardNumber, setCardNumber] = useState("4242424242424242");
  const [cardExpiry, setCardExpiry] = useState("12/2028");

  const handlePaymentUpdate = () => {
    setPaymentModalOpen(false);
    toast("Payment method updated", "success");
  };

  return (
    <div>
      <h2 className="mb-1 text-xl font-semibold">Billing</h2>
      <p className="mb-8 text-sm text-[#a1a1aa]">
        Manage your subscription and billing details.
      </p>

      <div className="space-y-8">
        <section>
          <h3 className="mb-4 text-sm font-medium text-white">Current Plan</h3>
          <div className="rounded-lg border border-white/10 p-5">
            <div className="flex items-start justify-between">
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-lg font-semibold text-white">Pro</span>
                  <Badge variant="success" dot>Active</Badge>
                </div>
                <p className="mt-1 text-sm text-[#a1a1aa]">
                  $49/month &middot; Up to 10 team members
                </p>
              </div>
              <button
                type="button"
                onClick={() => setUpgradeModalOpen(true)}
                className="rounded-lg border border-white/10 px-4 py-2 text-sm text-[#a1a1aa] transition-colors hover:border-white/20 hover:text-white"
              >
                Upgrade Plan
              </button>
            </div>

            <div className="mt-5 grid grid-cols-3 gap-4 border-t border-white/10 pt-5">
              <div>
                <div className="text-xs text-[#a1a1aa]">Agents</div>
                <div className="mt-1 text-sm font-medium text-white">5 / 25</div>
              </div>
              <div>
                <div className="text-xs text-[#a1a1aa]">Members</div>
                <div className="mt-1 text-sm font-medium text-white">3 / 10</div>
              </div>
              <div>
                <div className="text-xs text-[#a1a1aa]">API Calls</div>
                <div className="mt-1 text-sm font-medium text-white">12,400 / 50,000</div>
              </div>
            </div>
          </div>
        </section>

        <section>
          <h3 className="mb-4 text-sm font-medium text-white">Payment Method</h3>
          <div className="rounded-lg border border-white/10 p-5">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="flex h-10 w-14 items-center justify-center rounded-md bg-white/10 text-xs font-bold text-white">
                  VISA
                </div>
                <div>
                  <div className="text-sm text-white">
                    &bull;&bull;&bull;&bull; &bull;&bull;&bull;&bull; &bull;&bull;&bull;&bull; {cardNumber.slice(-4)}
                  </div>
                  <div className="text-xs text-[#a1a1aa]">Expires {cardExpiry}</div>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setPaymentModalOpen(true)}
                className="rounded-lg border border-white/10 px-4 py-2 text-sm text-[#a1a1aa] transition-colors hover:border-white/20 hover:text-white"
              >
                Update
              </button>
            </div>
          </div>
        </section>

        <section>
          <h3 className="mb-4 text-sm font-medium text-white">Invoice History</h3>
          <div className="overflow-hidden rounded-lg border border-white/10">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-white/10 bg-white/5">
                  <th className="px-4 py-3 font-medium text-[#a1a1aa]">Invoice</th>
                  <th className="px-4 py-3 font-medium text-[#a1a1aa]">Date</th>
                  <th className="px-4 py-3 font-medium text-[#a1a1aa]">Amount</th>
                  <th className="px-4 py-3 font-medium text-[#a1a1aa]">Status</th>
                  <th className="px-4 py-3 font-medium text-[#a1a1aa]"></th>
                </tr>
              </thead>
              <tbody>
                {invoices.map((inv) => (
                  <tr
                    key={inv.id}
                    className="border-b border-white/5 last:border-0"
                  >
                    <td className="px-4 py-3 font-medium text-white">{inv.id}</td>
                    <td className="px-4 py-3 text-[#a1a1aa]">{inv.date}</td>
                    <td className="px-4 py-3 text-white">{inv.amount}</td>
                    <td className="px-4 py-3">
                      <Badge
                        variant={inv.status === "Paid" ? "success" : "warning"}
                        dot
                      >
                        {inv.status}
                      </Badge>
                    </td>
                    <td className="px-4 py-3 text-right">
                      <button
                        type="button"
                        className="text-xs text-[#a1a1aa] transition-colors hover:text-white"
                      >
                        Download
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>

      <Modal
        open={upgradeModalOpen}
        onClose={() => setUpgradeModalOpen(false)}
        title="Upgrade Plan"
        size="lg"
      >
        <div className="grid grid-cols-3 gap-4">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`rounded-lg border p-5 transition-colors ${
                plan.highlighted
                  ? "border-[#FF4017]/50 bg-[#FF4017]/5"
                  : "border-white/10 hover:border-white/20"
              }`}
            >
              <div className="mb-3 text-sm font-medium text-white">
                {plan.name}
              </div>
              <div className="mb-4 text-lg font-semibold text-white">
                {plan.price}
              </div>
              <ul className="mb-4 space-y-2">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-center gap-2 text-xs text-[#a1a1aa]">
                    <svg className="size-3 shrink-0 text-emerald-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                    {f}
                  </li>
                ))}
              </ul>
              <button
                type="button"
                onClick={() => {
                  setUpgradeModalOpen(false);
                  toast("Plan upgraded", "success");
                }}
                className={`w-full rounded-lg px-4 py-2 text-xs font-medium transition-colors ${
                  plan.highlighted
                    ? "bg-[#FF4017] text-white hover:bg-[#FF4017]/90"
                    : "border border-white/10 text-[#a1a1aa] hover:border-white/20 hover:text-white"
                }`}
              >
                {plan.highlighted ? "Current Plan" : "Select Plan"}
              </button>
            </div>
          ))}
        </div>
      </Modal>

      <Modal
        open={paymentModalOpen}
        onClose={() => setPaymentModalOpen(false)}
        title="Update Payment Method"
      >
        <div className="space-y-4">
          <div>
            <label className="mb-1.5 block text-xs text-[#a1a1aa]">
              Card number
            </label>
            <input
              type="text"
              value={cardNumber}
              onChange={(e) => setCardNumber(e.target.value)}
              className="w-full rounded-md border border-white/10 bg-[#111] px-3 py-2 text-sm text-white focus:outline-none focus:border-[#FF4017]/50"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-xs text-[#a1a1aa]">
              Expiry date
            </label>
            <input
              type="text"
              value={cardExpiry}
              onChange={(e) => setCardExpiry(e.target.value)}
              placeholder="MM/YY"
              className="w-full rounded-md border border-white/10 bg-[#111] px-3 py-2 text-sm text-white focus:outline-none focus:border-[#FF4017]/50"
            />
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={() => setPaymentModalOpen(false)}
              className="rounded-md border border-white/10 px-3 py-1.5 text-xs text-[#a1a1aa] hover:bg-white/5 transition-colors"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={handlePaymentUpdate}
              className="rounded-md bg-[#FF4017] px-3 py-1.5 text-xs font-medium text-white hover:bg-[#FF4017]/90 transition-colors"
            >
              Save
            </button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
