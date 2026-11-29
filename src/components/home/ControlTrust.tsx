import { ArrowRight, ShieldCheck } from "lucide-react";

const FLOW = [
  "Owner Command",
  "AI Analysis",
  "Business Rules",
  "Approval",
  "Authorised Action",
  "Activity Record",
];

const GUARANTEES = [
  "Users operate with defined role-based permissions.",
  "Spending rules and limits are configured by the business.",
  "Sensitive actions require explicit human authorisation.",
  "AI recommendations are always distinct from executed actions.",
  "Relevant operational and payment activity is recorded.",
];

const ControlTrust = () => (
  <section className="py-20 md:py-28 bg-paytap-navy text-primary-foreground">
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div className="max-w-2xl">
        <p className="text-xs font-semibold tracking-[0.2em] uppercase text-paytap-light">
          CONTROL AND TRUST
        </p>
        <h2 className="mt-3 text-3xl sm:text-5xl font-semibold tracking-tight leading-tight">
          AI can recommend. You remain in control.
        </h2>
        <p className="mt-4 text-base text-primary-foreground/75">
          Because Paytap connects to payment infrastructure and fleet operations, governance is built into every workflow.
        </p>
      </div>

      <div className="mt-12 flex flex-wrap items-center gap-2.5">
        {FLOW.map((step, idx) => (
          <div key={step} className="flex items-center gap-2.5">
            <span
              className={`rounded-full px-4 py-2 text-xs sm:text-sm font-medium border ${
                step === "Approval"
                  ? "bg-paytap-light text-accent-foreground border-paytap-light"
                  : "bg-primary-foreground/[0.06] text-primary-foreground border-primary-foreground/15"
              }`}
            >
              {step}
            </span>
            {idx < FLOW.length - 1 && <ArrowRight className="h-4 w-4 text-primary-foreground/40" />}
          </div>
        ))}
      </div>

      <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {GUARANTEES.map((g) => (
          <div key={g} className="rounded-xl bg-primary-foreground/[0.04] border border-primary-foreground/10 p-5 flex items-start gap-3">
            <ShieldCheck className="h-4 w-4 text-paytap-light shrink-0 mt-0.5" />
            <p className="text-sm text-primary-foreground/85 leading-relaxed">{g}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default ControlTrust;