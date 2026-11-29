import { Sparkles } from "lucide-react";

const COSTS = [
  { label: "Fuel", amount: "₹42,000", share: 53 },
  { label: "Driver", amount: "₹18,000", share: 23 },
  { label: "Toll", amount: "₹8,500", share: 11 },
  { label: "Maintenance", amount: "₹6,500", share: 8 },
  { label: "Other expenses", amount: "₹4,000", share: 5 },
];

const VehicleFinancials = () => (
  <section className="py-20 md:py-28 bg-surface-cool/60 text-foreground">
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div className="max-w-2xl">
        <p className="text-xs font-semibold tracking-[0.2em] uppercase text-paytap-light">
          VEHICLE-LEVEL FINANCIAL PICTURE
        </p>
        <h2 className="mt-3 text-3xl sm:text-5xl font-semibold tracking-tight leading-tight">
          Understand what every vehicle costs your business.
        </h2>
        <p className="mt-4 text-base text-muted-foreground">
          Move beyond basic tracking towards vehicle-level financial clarity. All figures below are illustrative.
        </p>
      </div>

      <div className="mt-12 rounded-2xl border border-border bg-background p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-7 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-border">
            <div>
              <h3 className="text-xl font-semibold">MH12 AB 4521</h3>
              <p className="text-xs text-muted-foreground">Monthly operating summary — illustrative data</p>
            </div>
            <div className="text-right">
              <p className="text-xs text-muted-foreground">Recorded Revenue</p>
              <p className="text-xl font-semibold">₹1,45,000</p>
            </div>
          </div>

          <div className="space-y-3.5">
            {COSTS.map((c) => (
              <div key={c.label}>
                <div className="flex items-center justify-between text-sm mb-1">
                  <span className="text-muted-foreground">{c.label}</span>
                  <span className="font-semibold">{c.amount}</span>
                </div>
                <div className="h-2 rounded-full bg-surface-cool overflow-hidden">
                  <div
                    className="h-full rounded-full bg-paytap-navy"
                    style={{ width: `${c.share}%` }}
                  />
                </div>
              </div>
            ))}
          </div>

          <div className="pt-4 border-t border-border grid grid-cols-2 sm:grid-cols-3 gap-4 text-sm">
            <div>
              <p className="text-xs text-muted-foreground">Total Recorded Cost</p>
              <p className="font-semibold mt-0.5">₹79,000</p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Indicative Contribution</p>
              <p className="font-semibold mt-0.5">₹66,000</p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Cost / km</p>
              <p className="font-semibold mt-0.5">Shown where distance logged</p>
            </div>
          </div>
        </div>

        <div className="lg:col-span-5 rounded-xl bg-paytap-navy text-primary-foreground p-6 flex flex-col justify-between">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-paytap-light">
              <Sparkles className="h-4 w-4" />
              Sample AI Interpretation
            </div>
            <p className="mt-4 text-lg font-medium leading-relaxed">
              “Fuel expenditure is 12% higher than the previous period. This vehicle may need a fuel consumption review.”
            </p>
          </div>
          <p className="mt-6 pt-4 border-t border-primary-foreground/10 text-xs text-primary-foreground/65">
            Illustrative example. Cost-per-kilometre and vehicle contribution are calculated only where reliable distance, revenue and cost records exist.
          </p>
        </div>
      </div>
    </div>
  </section>
);

export default VehicleFinancials;