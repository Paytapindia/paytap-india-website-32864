import { useState } from "react";
import { Sparkles, ChevronRight, AlertTriangle } from "lucide-react";

const ANOMALIES = [
  {
    id: "KA-01-MJ-2219",
    amount: "₹9,400",
    reason: "Two refuels within six hours.",
    detail: "First refuel ₹4,600 at 08:15 (Hosur Rd), second ₹4,800 at 13:40 (Tumkur Rd). Recommended: verify odometer log with driver before approving next top-up.",
  },
  {
    id: "MH-12-TR-8841",
    amount: "₹7,850",
    reason: "Above its recent route baseline.",
    detail: "Pune–Nashik corridor average is ₹5,900. Current entry is 33% above baseline. Recommended: check route deviation and idle time.",
  },
  {
    id: "TN-09-CL-1054",
    amount: "₹6,200",
    reason: "Receipt not matched.",
    detail: "POS transaction settled at Sriperumbudur pump, but no receipt upload is linked yet. Recommended: send automated receipt reminder.",
  },
];

const COMMANDS = [
  {
    id: "status",
    prompt: "Show me my fleet status today.",
    reply: "Here is your fleet activity summary.",
    metrics: [
      { label: "Total vehicles", value: "48" },
      { label: "Active today", value: "41" },
      { label: "Pending attention", value: "3" },
      { label: "Payments processed", value: "₹1,18,450" },
    ],
    note: "3 expenses require owner review before period close.",
  },
  {
    id: "fuel",
    prompt: "Identify unusual fuel expenses.",
    reply: "I found three fuel entries that need your attention.",
    hasAnomalies: true,
    note: "Click any vehicle card below to inspect supporting details.",
  },
  {
    id: "activity",
    prompt: "Show vehicle and driver activity.",
    reply: "Here is today's connected vehicle and driver activity.",
    rows: [
      { left: "MH12 AB 4521 · Rajesh K.", right: "Pune → Bhiwandi · 152 km · Active" },
      { left: "KA01 MJ 2219 · Suresh M.", right: "Bengaluru → Hosur · 2 fuel taps" },
      { left: "GJ05 BX 7730 · Imran S.", right: "Surat → Vadodara · Completed" },
    ],
  },
  {
    id: "payments",
    prompt: "Review today's payment transactions.",
    reply: "18 vehicle-linked transactions recorded today across RuPay NFC tags and FASTag.",
    rows: [
      { left: "MH12 AB 4521 · HP Pump, Pune", right: "₹2,450 · Approved" },
      { left: "DL01 GC 4412 · IndianOil, Gurugram", right: "₹3,800 · Approved" },
      { left: "KA05 HR 9012 · Nelamangala Toll", right: "₹410 · FASTag" },
    ],
  },
  {
    id: "geofence",
    prompt: "Show vehicles with geofence alerts.",
    reply: "2 vehicles triggered configured geofence notifications today.",
    rows: [
      { left: "MH14 DK 3309", right: "Entered Chakan Industrial Zone · 11:20" },
      { left: "HR55 AN 8820", right: "Extended stop outside Manesar hub · 48 min" },
    ],
  },
  {
    id: "summary",
    prompt: "Prepare a fleet expense summary.",
    reply: "Here is the recorded monthly expense breakdown across your fleet.",
    metrics: [
      { label: "Fuel", value: "₹14.8L" },
      { label: "FASTag & Tolls", value: "₹3.1L" },
      { label: "Driver & Ops", value: "₹6.4L" },
      { label: "Maintenance", value: "₹2.2L" },
    ],
    note: "Exportable summary ready for review. No automated payout is triggered without approval.",
  },
];

const AIFleetManager = () => {
  const [selectedId, setSelectedId] = useState("fuel");
  const [expandedAnomaly, setExpandedAnomaly] = useState<string | null>(ANOMALIES[0].id);

  const current = COMMANDS.find((c) => c.id === selectedId) ?? COMMANDS[0];

  return (
    <section id="ai-fleet-manager" className="bg-paytap-navy text-primary-foreground py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-[0.2em] uppercase text-paytap-light">
            PAYTAP AI FLEET MANAGER
          </p>
          <h2 className="mt-3 text-3xl sm:text-5xl font-semibold tracking-tight leading-tight">
            Don&apos;t chase updates. Ask your fleet.
          </h2>
          <p className="mt-4 text-base sm:text-lg text-primary-foreground/75">
            Your fleet operations, understood through one intelligent AI manager.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left: 6 Suggested Commands */}
          <div className="lg:col-span-5 space-y-2.5">
            <p className="text-xs uppercase tracking-wider text-primary-foreground/55 mb-3">
              Select a command to preview
            </p>
            {COMMANDS.map((cmd) => {
              const active = cmd.id === selectedId;
              return (
                <button
                  key={cmd.id}
                  type="button"
                  onClick={() => setSelectedId(cmd.id)}
                  className={`w-full text-left rounded-xl px-4 py-3.5 border transition-colors flex items-center justify-between gap-3 ${
                    active
                      ? "bg-primary-foreground/10 border-paytap-light text-primary-foreground"
                      : "bg-primary-foreground/[0.03] border-primary-foreground/10 text-primary-foreground/75 hover:border-primary-foreground/25 hover:text-primary-foreground"
                  }`}
                >
                  <span className="text-sm font-medium">{cmd.prompt}</span>
                  <ChevronRight className={`h-4 w-4 shrink-0 ${active ? "text-paytap-light" : "text-primary-foreground/40"}`} />
                </button>
              );
            })}
          </div>

          {/* Right: Conversational AI Response */}
          <div className="lg:col-span-7 rounded-2xl border border-primary-foreground/15 bg-primary-foreground/[0.04] p-6 sm:p-8 min-h-[420px] flex flex-col justify-between">
            <div className="space-y-5">
              <div className="flex items-center justify-between border-b border-primary-foreground/10 pb-4">
                <div className="flex items-center gap-2">
                  <Sparkles className="h-4 w-4 text-paytap-light" />
                  <span className="text-sm font-semibold">Paytap AI Response</span>
                </div>
                <span className="text-[11px] text-primary-foreground/55">Illustrative sample demo</span>
              </div>

              <div className="rounded-xl bg-primary-foreground/[0.06] px-4 py-3 text-sm">
                <span className="text-[11px] uppercase tracking-wider text-primary-foreground/50 block">Owner</span>
                <span className="font-medium">“{current.prompt}”</span>
              </div>

              <div className="space-y-4">
                <p className="text-sm sm:text-base text-primary-foreground/95 font-medium">{current.reply}</p>

                {current.metrics && (
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    {current.metrics.map((m) => (
                      <div key={m.label} className="rounded-xl bg-paytap-navy/80 border border-primary-foreground/10 p-3.5">
                        <p className="text-[11px] text-primary-foreground/60">{m.label}</p>
                        <p className="mt-1 text-lg font-semibold">{m.value}</p>
                      </div>
                    ))}
                  </div>
                )}

                {current.hasAnomalies && (
                  <div className="space-y-2.5">
                    {ANOMALIES.map((a) => {
                      const isOpen = expandedAnomaly === a.id;
                      return (
                        <button
                          key={a.id}
                          type="button"
                          onClick={() => setExpandedAnomaly(isOpen ? null : a.id)}
                          className={`w-full text-left rounded-xl p-4 border transition-colors ${
                            isOpen
                              ? "bg-primary-foreground/10 border-paytap-light/60"
                              : "bg-paytap-navy/70 border-primary-foreground/10 hover:border-primary-foreground/25"
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="inline-flex items-center gap-2 text-sm font-semibold">
                              <AlertTriangle className="h-4 w-4 text-paytap-light" />
                              {a.id}
                            </span>
                            <span className="text-sm font-semibold text-paytap-light">{a.amount}</span>
                          </div>
                          <p className="mt-1 text-xs text-primary-foreground/75">{a.reason}</p>
                          {isOpen && (
                            <p className="mt-3 pt-3 border-t border-primary-foreground/10 text-xs text-primary-foreground/85 leading-relaxed">
                              {a.detail}
                            </p>
                          )}
                        </button>
                      );
                    })}
                  </div>
                )}

                {current.rows && (
                  <div className="divide-y divide-primary-foreground/10 rounded-xl border border-primary-foreground/10 bg-paytap-navy/60 px-4">
                    {current.rows.map((r) => (
                      <div key={r.left} className="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-1 text-sm">
                        <span className="font-medium">{r.left}</span>
                        <span className="text-xs text-primary-foreground/70">{r.right}</span>
                      </div>
                    ))}
                  </div>
                )}

                {current.note && <p className="text-xs text-primary-foreground/65">{current.note}</p>}
              </div>
            </div>

            <p className="mt-6 pt-4 border-t border-primary-foreground/10 text-[11px] text-primary-foreground/50">
              Illustrative sample records shown for demonstration. Not live customer transactions. AI Business Manager is in development.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AIFleetManager;