import { ShieldCheck, CreditCard, Lock, Users, FileCheck } from "lucide-react";

const PILLARS = [
  {
    icon: ShieldCheck,
    title: "RBI-Authorised PPI Issuing Partner",
    desc: "Prepaid payment instruments are issued by RBI-authorised PPI issuing partners in compliance with applicable regulatory frameworks. Paytap operates the technology and fleet management platform.",
  },
  {
    icon: CreditCard,
    title: "RuPay Network Payment Instruments",
    desc: "Vehicle-linked contactless NFC tags and instruments built to work across supported RuPay POS terminals.",
  },
  {
    icon: Lock,
    title: "Configurable Payment Controls",
    desc: "Set per-vehicle limits, balance controls and spending rules before transactions are authorised.",
  },
  {
    icon: Users,
    title: "Role-Based Access & Approvals",
    desc: "Separate owner, manager and operator permissions so sensitive actions require appropriate sign-off.",
  },
  {
    icon: FileCheck,
    title: "Recorded Activity & Auditability",
    desc: "Maintain structured operational and payment records for internal review and financial reconciliation.",
  },
];

const TrustInfrastructure = () => (
  <section className="py-20 md:py-28 bg-background text-foreground border-t border-border/60">
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div className="max-w-2xl">
        <p className="text-xs font-semibold tracking-[0.2em] uppercase text-paytap-light">
          TRUST & INFRASTRUCTURE
        </p>
        <h2 className="mt-3 text-3xl sm:text-5xl font-semibold tracking-tight leading-tight">
          Technology built for control, visibility and accountability.
        </h2>
      </div>

      <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {PILLARS.map(({ icon: Icon, title, desc }) => (
          <div key={title} className="rounded-2xl border border-border bg-surface-cool/40 p-6">
            <Icon className="h-5 w-5 text-paytap-light" />
            <h3 className="mt-4 text-base font-semibold tracking-tight">{title}</h3>
            <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{desc}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default TrustInfrastructure;