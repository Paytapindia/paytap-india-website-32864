const INDUSTRIES = [
  {
    name: "Transport & Logistics",
    problem: "Cash advances and scattered pump receipts hide true route costs.",
    outcome: "Vehicle-linked NFC payments and consolidated trip-level expense visibility.",
  },
  {
    name: "Last-Mile Delivery",
    problem: "High-frequency urban refuels are hard to reconcile across drivers.",
    outcome: "Configurable daily limits and instant per-vehicle transaction records.",
  },
  {
    name: "Distribution",
    problem: "Multi-stop routes blur fuel, toll and driver expenditure across territories.",
    outcome: "One command centre connecting vehicles, FASTag and route spend.",
  },
  {
    name: "Warehousing",
    problem: "Shuttle and hub-transfer vehicles lack clear operating-cost accountability.",
    outcome: "Dedicated payment identity and monthly financial summary per vehicle.",
  },
  {
    name: "Commercial Vehicle Fleets",
    problem: "Owners chase phone updates to know which vehicles need attention.",
    outcome: "Ask Paytap AI Fleet Manager for daily summaries and flagged exceptions.",
  },
  {
    name: "Enterprise Fleet Operations",
    problem: "Multiple locations and teams require strict spending governance.",
    outcome: "Role-based permissions, approval workflows and structured audit records.",
  },
];

const BuiltFor = () => (
  <section className="py-20 md:py-28 bg-background text-foreground">
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div className="max-w-2xl">
        <p className="text-xs font-semibold tracking-[0.2em] uppercase text-paytap-light">
          WHO PAYTAP IS BUILT FOR
        </p>
        <h2 className="mt-3 text-3xl sm:text-5xl font-semibold tracking-tight leading-tight">
          Built for businesses that keep the world moving.
        </h2>
      </div>

      <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {INDUSTRIES.map((ind) => (
          <div key={ind.name} className="rounded-2xl border border-border bg-surface-cool/40 p-6 flex flex-col justify-between">
            <h3 className="text-lg font-semibold tracking-tight">{ind.name}</h3>
            <div className="mt-4 space-y-3 text-sm">
              <div>
                <p className="text-[11px] uppercase tracking-wider text-muted-foreground">Challenge</p>
                <p className="mt-0.5 text-muted-foreground">{ind.problem}</p>
              </div>
              <div>
                <p className="text-[11px] uppercase tracking-wider text-paytap-light">With Paytap</p>
                <p className="mt-0.5 text-foreground font-medium">{ind.outcome}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default BuiltFor;