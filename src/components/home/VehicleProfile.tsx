import { useState } from "react";
import { CreditCard, Fuel, User, Route, Receipt, Truck } from "lucide-react";

type TabKey = "payments" | "fuel" | "driver" | "trips" | "expenses";

const TABS: { key: TabKey; label: string; icon: typeof CreditCard }[] = [
  { key: "payments", label: "Payments", icon: CreditCard },
  { key: "fuel", label: "Fuel", icon: Fuel },
  { key: "driver", label: "Driver", icon: User },
  { key: "trips", label: "Trips", icon: Route },
  { key: "expenses", label: "Expenses", icon: Receipt },
];

const VehicleProfile = () => {
  const [tab, setTab] = useState<TabKey>("payments");

  return (
    <section className="py-20 md:py-28 bg-background text-foreground">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-[0.2em] uppercase text-paytap-light">
            UNIFIED VEHICLE PROFILE
          </p>
          <h2 className="mt-3 text-3xl sm:text-5xl font-semibold tracking-tight leading-tight">
            Every vehicle has a story. Paytap connects it.
          </h2>
          <p className="mt-4 text-base text-muted-foreground">
            Payments, fuel, driver assignment, trips, FASTag and receipts live inside one vehicle record — no more scattered spreadsheets.
          </p>
        </div>

        <div className="mt-12 rounded-2xl border border-border bg-surface-cool/50 p-5 sm:p-8">
          {/* Vehicle header */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-border">
            <div className="flex items-center gap-3.5">
              <div className="h-11 w-11 rounded-xl bg-paytap-navy text-primary-foreground flex items-center justify-center">
                <Truck className="h-5 w-5" />
              </div>
              <div>
                <h3 className="text-lg sm:text-xl font-semibold tracking-tight">MH12 AB 4521</h3>
                <p className="text-xs text-muted-foreground">Commercial Carrier · Pune – Mumbai Corridor · Illustrative Profile</p>
              </div>
            </div>
            <div className="flex flex-wrap gap-2 text-xs">
              <span className="rounded-full bg-background border border-border px-3 py-1 font-medium">NFC Tag Linked</span>
              <span className="rounded-full bg-background border border-border px-3 py-1 font-medium">FASTag Connected</span>
              <span className="rounded-full bg-background border border-border px-3 py-1 font-medium">GPS Available</span>
            </div>
          </div>

          {/* Tabs */}
          <div className="mt-6 flex gap-2 overflow-x-auto no-scrollbar pb-1" role="tablist" aria-label="Vehicle data categories">
            {TABS.map(({ key, label, icon: Icon }) => (
              <button
                key={key}
                type="button"
                role="tab"
                aria-selected={tab === key}
                onClick={() => setTab(key)}
                className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium shrink-0 transition-colors ${
                  tab === key
                    ? "bg-paytap-navy text-primary-foreground"
                    : "bg-background text-muted-foreground border border-border hover:text-foreground"
                }`}
              >
                <Icon className="h-4 w-4" />
                {label}
              </button>
            ))}
          </div>

          {/* Tab content */}
          <div className="mt-6 rounded-xl bg-background border border-border p-5 sm:p-6">
            {tab === "payments" && (
              <div className="space-y-3">
                {[
                  { title: "HP Pump, Pune", meta: "NFC Tap · RuPay", amount: "₹2,450", status: "Approved" },
                  { title: "Khalapur Toll Plaza", meta: "FASTag", amount: "₹320", status: "Settled" },
                  { title: "IndianOil, Lonavala", meta: "NFC Tap · RuPay", amount: "₹3,100", status: "Approved" },
                ].map((row) => (
                  <div key={row.title} className="flex items-center justify-between py-2.5 border-b border-border/60 last:border-0">
                    <div>
                      <p className="text-sm font-semibold">{row.title}</p>
                      <p className="text-xs text-muted-foreground">{row.meta}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-semibold">{row.amount}</p>
                      <p className="text-xs text-paytap-light">{row.status}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {tab === "fuel" && (
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="rounded-lg bg-surface-cool/60 p-4">
                  <p className="text-xs text-muted-foreground">Monthly Fuel Spend</p>
                  <p className="mt-1 text-2xl font-semibold">₹42,000</p>
                  <p className="mt-1 text-xs text-paytap-light">+12% vs prior period</p>
                </div>
                <div className="rounded-lg bg-surface-cool/60 p-4">
                  <p className="text-xs text-muted-foreground">Recorded Refuels</p>
                  <p className="mt-1 text-2xl font-semibold">14</p>
                  <p className="mt-1 text-xs text-muted-foreground">All via vehicle-linked tag</p>
                </div>
                <div className="rounded-lg bg-surface-cool/60 p-4">
                  <p className="text-xs text-muted-foreground">Receipts Matched</p>
                  <p className="mt-1 text-2xl font-semibold">13 / 14</p>
                  <p className="mt-1 text-xs text-muted-foreground">1 pending review</p>
                </div>
              </div>
            )}

            {tab === "driver" && (
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm">
                <div><p className="text-xs text-muted-foreground">Assigned Driver</p><p className="font-semibold mt-1">Rajesh Kumar (Sample)</p></div>
                <div><p className="text-xs text-muted-foreground">Daily Fuel Rule</p><p className="font-semibold mt-1">₹5,000 / day limit</p></div>
                <div><p className="text-xs text-muted-foreground">Status</p><p className="font-semibold mt-1 text-paytap-light">Active on route</p></div>
              </div>
            )}

            {tab === "trips" && (
              <div className="space-y-3 text-sm">
                {[
                  { route: "Pune Hub → Bhiwandi Warehouse", info: "152 km · Completed · GPS logged" },
                  { route: "Bhiwandi → Navi Mumbai Port", info: "48 km · Completed · 2 tolls recorded" },
                  { route: "Navi Mumbai → Pune Hub", info: "149 km · In progress" },
                ].map((t) => (
                  <div key={t.route} className="flex flex-col sm:flex-row sm:items-center justify-between py-2.5 border-b border-border/60 last:border-0">
                    <p className="font-semibold">{t.route}</p>
                    <p className="text-xs text-muted-foreground">{t.info}</p>
                  </div>
                ))}
              </div>
            )}

            {tab === "expenses" && (
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-sm">
                <div><p className="text-xs text-muted-foreground">Fuel</p><p className="font-semibold mt-1">₹42,000</p></div>
                <div><p className="text-xs text-muted-foreground">Tolls</p><p className="font-semibold mt-1">₹8,500</p></div>
                <div><p className="text-xs text-muted-foreground">Maintenance</p><p className="font-semibold mt-1">₹6,500</p></div>
                <div><p className="text-xs text-muted-foreground">Other</p><p className="font-semibold mt-1">₹4,000</p></div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default VehicleProfile;