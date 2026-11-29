import { useState } from "react";

const TIERS = [
  {
    id: "5",
    label: "5 Vehicles",
    title: "Start simple. Control every rupee.",
    desc: "Equip your initial vehicles with Paytap NFC tags, set daily fuel limits and see every payment in one place.",
    stats: [
      { k: "Locations", v: "1 hub" },
      { k: "Operators", v: "Owner-led" },
      { k: "Focus", v: "Leakage & fuel visibility" },
    ],
  },
  {
    id: "50",
    label: "50 Vehicles",
    title: "Connect drivers, routes and expenses.",
    desc: "Bring fleet managers and accountants onto role-based views with vehicle-level P&L summaries and anomaly flags.",
    stats: [
      { k: "Locations", v: "Multi-city routes" },
      { k: "Operators", v: "Role-based team" },
      { k: "Focus", v: "Vehicle profitability" },
    ],
  },
  {
    id: "500",
    label: "500+ Vehicles",
    title: "Enterprise governance across hubs.",
    desc: "Structured approval hierarchies, multi-location visibility and AI-assisted operational oversight as capabilities roll out.",
    stats: [
      { k: "Locations", v: "Pan-India operations" },
      { k: "Operators", v: "Tiered approvals" },
      { k: "Focus", v: "Governance & auditability" },
    ],
  },
];

const ScaleSection = () => {
  const [active, setActive] = useState(TIERS[0]);

  return (
    <section className="py-20 md:py-28 bg-surface-cool/60 text-foreground">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-[0.2em] uppercase text-paytap-light">
            YOUR FLEET. YOUR SCALE.
          </p>
          <h2 className="mt-3 text-3xl sm:text-5xl font-semibold tracking-tight leading-tight">
            Start with five vehicles. Grow with intelligence.
          </h2>
          <p className="mt-4 text-base text-muted-foreground">
            Whether you manage a small fleet or a multi-location operation, the same connected intelligence foundation grows with your business.
          </p>
        </div>

        <div className="mt-10 flex flex-wrap gap-2.5">
          {TIERS.map((tier) => (
            <button
              key={tier.id}
              type="button"
              onClick={() => setActive(tier)}
              className={`rounded-full px-5 py-2.5 text-sm font-semibold border transition-colors ${
                active.id === tier.id
                  ? "bg-paytap-navy text-primary-foreground border-paytap-navy"
                  : "bg-background text-foreground border-border hover:border-paytap-navy/40"
              }`}
            >
              {tier.label}
            </button>
          ))}
        </div>

        <div className="mt-6 rounded-2xl border border-border bg-background p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-7">
            <h3 className="text-2xl font-semibold tracking-tight">{active.title}</h3>
            <p className="mt-2.5 text-sm sm:text-base text-muted-foreground leading-relaxed">{active.desc}</p>
          </div>
          <div className="lg:col-span-5 grid grid-cols-3 gap-3">
            {active.stats.map((s) => (
              <div key={s.k} className="rounded-xl bg-surface-cool/70 p-3.5">
                <p className="text-[11px] text-muted-foreground">{s.k}</p>
                <p className="mt-1 text-xs sm:text-sm font-semibold">{s.v}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ScaleSection;