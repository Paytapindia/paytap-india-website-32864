import { useState } from "react";
import { Sparkles } from "lucide-react";

const AREAS = [
  { name: "Fleet management", summary: "Centralised vehicle registry, documents, status and lifecycle visibility in one place." },
  { name: "Driver management", summary: "Assign drivers to vehicles, configure spending rules and track operational accountability." },
  { name: "Payments", summary: "Vehicle-linked RuPay NFC tags and wallets with configurable limits and issuer controls." },
  { name: "FASTag", summary: "Consolidated toll expenditure linked directly to each vehicle's financial ledger." },
  { name: "Fuel monitoring", summary: "Track refuel frequency, merchant patterns and baseline variances across routes." },
  { name: "GPS and geofencing", summary: "Location visibility and configured zone alerts connected to trip and spend context." },
  { name: "Trips", summary: "Organise routes, stops and trip-level operational records alongside vehicle costs." },
  { name: "Expenses", summary: "Capture fuel, toll, maintenance and on-road expenses without manual spreadsheets." },
  { name: "Bills and receipts", summary: "Link supporting bills and receipts to recorded transactions where supported." },
  { name: "Business reporting", summary: "Vehicle-level and fleet-wide financial summaries ready for management review." },
  { name: "AI Fleet Manager", summary: "Ask natural questions across connected fleet data and receive structured recommendations." },
];

const CommandCentreHub = () => {
  const [selected, setSelected] = useState(AREAS[0]);

  return (
    <section className="py-20 md:py-28 bg-surface-cool/60 text-foreground">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-[0.2em] uppercase text-paytap-light">
            ONE COMMAND CENTRE
          </p>
          <h2 className="mt-3 text-3xl sm:text-5xl font-semibold tracking-tight leading-tight">
            Everything connected. Nothing scattered.
          </h2>
          <p className="mt-4 text-base text-muted-foreground">
            Bring every important part of your fleet operation into one connected environment.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6 flex flex-wrap gap-2.5">
            {AREAS.map((area) => {
              const active = area.name === selected.name;
              return (
                <button
                  key={area.name}
                  type="button"
                  onClick={() => setSelected(area)}
                  className={`rounded-full px-4 py-2 text-sm font-medium border transition-colors ${
                    active
                      ? "bg-paytap-navy text-primary-foreground border-paytap-navy"
                      : "bg-background text-foreground border-border hover:border-paytap-navy/40"
                  }`}
                >
                  {area.name}
                </button>
              );
            })}
          </div>

          <div className="lg:col-span-6 rounded-2xl bg-paytap-navy text-primary-foreground p-7 sm:p-9 border border-primary/20">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-paytap-light">
              <Sparkles className="h-4 w-4" />
              Connected to Paytap Command Centre
            </div>
            <h3 className="mt-4 text-2xl sm:text-3xl font-semibold tracking-tight">{selected.name}</h3>
            <p className="mt-3 text-sm sm:text-base text-primary-foreground/80 leading-relaxed">
              {selected.summary}
            </p>
            <div className="mt-6 pt-5 border-t border-primary-foreground/10 flex items-center justify-between text-xs text-primary-foreground/65">
              <span>Flows into Vehicle Profile</span>
              <span>Understood by AI Fleet Manager</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CommandCentreHub;