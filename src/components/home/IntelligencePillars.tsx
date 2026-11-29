const PILLARS = [
  {
    tag: "01 · Fleet Intelligence",
    title: "Understand vehicles, driver assignments and performance.",
    body: "See which vehicles are active, who is assigned, and where operational bottlenecks are forming.",
    visual: [
      { k: "Active Fleet", v: "41 / 48 vehicles" },
      { k: "Driver Coverage", v: "100% assigned" },
      { k: "Attention Needed", v: "3 vehicles flagged" },
    ],
  },
  {
    tag: "02 · Financial Intelligence",
    title: "Understand vehicle-level expenses, fuel, tolls and payments.",
    body: "Connect every tap, toll and recorded bill back to the exact vehicle that incurred it.",
    visual: [
      { k: "Fuel Share", v: "54% of operating cost" },
      { k: "FASTag & Tolls", v: "Auto-linked per vehicle" },
      { k: "Variance Check", v: "+12% flagged on MH12" },
    ],
  },
  {
    tag: "03 · Operational Intelligence",
    title: "Understand trips, location data and geofence alerts.",
    body: "Combine route activity and configured alerts so exceptions surface before they become losses.",
    visual: [
      { k: "Corridor Status", v: "Pune – Mumbai · On time" },
      { k: "Geofence Alerts", v: "2 notifications today" },
      { k: "Unmatched Receipts", v: "1 pending upload" },
    ],
  },
  {
    tag: "04 · AI-Powered Workflows",
    title: "Get summaries, spot issues and manage approved follow-ups.",
    body: "Ask for daily briefs, anomaly reviews and structured reports — while keeping final approval with your team.",
    visual: [
      { k: "Daily Brief", v: "Generated on request" },
      { k: "Anomaly Review", v: "3 fuel entries surfaced" },
      { k: "Action Control", v: "Owner approval required" },
    ],
  },
];

const IntelligencePillars = () => (
  <section className="py-20 md:py-28 bg-background text-foreground">
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div className="max-w-2xl">
        <p className="text-xs font-semibold tracking-[0.2em] uppercase text-paytap-light">
          WHAT PAYTAP HELPS YOU UNDERSTAND
        </p>
        <h2 className="mt-3 text-3xl sm:text-5xl font-semibold tracking-tight leading-tight">
          Know more about your fleet. Make better decisions.
        </h2>
      </div>

      <div className="mt-14 divide-y divide-border">
        {PILLARS.map((item) => (
          <div key={item.tag} className="py-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-6">
              <p className="text-xs font-semibold uppercase tracking-wider text-paytap-light">{item.tag}</p>
              <h3 className="mt-2 text-2xl sm:text-3xl font-semibold tracking-tight">{item.title}</h3>
              <p className="mt-3 text-sm sm:text-base text-muted-foreground leading-relaxed">{item.body}</p>
            </div>
            <div className="lg:col-span-6 rounded-2xl border border-border bg-surface-cool/50 p-5 sm:p-6 space-y-3">
              {item.visual.map((row) => (
                <div key={row.k} className="flex items-center justify-between text-sm py-1.5 border-b border-border/60 last:border-0">
                  <span className="text-muted-foreground">{row.k}</span>
                  <span className="font-semibold text-foreground">{row.v}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default IntelligencePillars;