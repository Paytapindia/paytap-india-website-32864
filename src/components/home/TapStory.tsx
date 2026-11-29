import { useEffect, useRef, useState } from "react";
import { Wifi, CheckCircle2, ArrowRight, Truck, Fuel, CreditCard, MapPin, FileText, Users, Route, Receipt } from "lucide-react";
import paytapTagImg from "@/assets/paytap-tag-sticker-v2.png";
import vehicleTagImg from "@/assets/install-tag-car.png";

const STEPS = [
  {
    id: "vehicle",
    num: "01",
    label: "YOUR VEHICLE. YOUR PAYMENT IDENTITY.",
    title: "The Vehicle",
    body: "A vehicle-linked Paytap payment instrument connects supported payment activity to the assigned vehicle and its configured controls.",
  },
  {
    id: "tap",
    num: "02",
    label: "TAP & PAY.",
    title: "The Contactless Tap",
    body: "At a supported fuel station, the driver presents the Paytap NFC tag at the POS terminal — no cash advances, no shared company cards.",
  },
  {
    id: "auth",
    num: "03",
    label: "CONTROLLED AUTHORISATION.",
    title: "Payment Authorisation",
    body: "Every transaction is subject to the applicable payment instrument, available balance, configured spending rules and issuer authorisation controls.",
  },
  {
    id: "record",
    num: "04",
    label: "AUTOMATIC VISIBILITY.",
    title: "Automatic Recording",
    body: "The approved transaction becomes part of the vehicle's financial history inside Paytap — with receipt linking available where supported.",
  },
  {
    id: "connected",
    num: "05",
    label: "CONNECTED INTELLIGENCE.",
    title: "A single tap is only the beginning.",
    body: "Every connected transaction becomes part of a bigger picture. Paytap brings operational and financial information together through one intelligent platform.",
  },
];

const CONNECTED_NODES = [
  { label: "Vehicles", icon: Truck },
  { label: "Drivers", icon: Users },
  { label: "Transactions", icon: CreditCard },
  { label: "Fuel", icon: Fuel },
  { label: "FASTag", icon: Wifi },
  { label: "Expenses", icon: Receipt },
  { label: "Trips", icon: Route },
  { label: "GPS", icon: MapPin },
];

const TapStory = () => {
  const [active, setActive] = useState(0);
  const stepRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idx = Number(entry.target.getAttribute("data-step"));
            if (!Number.isNaN(idx)) setActive(idx);
          }
        });
      },
      { rootMargin: "-35% 0px -45% 0px", threshold: 0.1 }
    );

    stepRefs.current.forEach((el) => el && observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const renderVisual = (index: number) => {
    if (index === 0) {
      return (
        <div className="space-y-4">
          <div className="relative rounded-xl overflow-hidden border border-primary-foreground/15 aspect-[16/10]">
            <img src={vehicleTagImg} alt="Commercial vehicle carrying Paytap NFC tag" className="w-full h-full object-cover" />
            <div className="absolute bottom-3 left-3 rounded-lg bg-paytap-navy/90 backdrop-blur-sm border border-primary-foreground/15 px-3 py-2 flex items-center gap-2.5">
              <img src={paytapTagImg} alt="Paytap NFC Tag" className="h-9 w-9 object-contain" />
              <div>
                <p className="text-xs font-semibold">MH12 AB 4521</p>
                <p className="text-[11px] text-primary-foreground/65">Paytap NFC Tag · Active</p>
              </div>
            </div>
          </div>
          <p className="text-xs text-primary-foreground/65">Actual Paytap RuPay NFC vehicle tag — illustrative vehicle record.</p>
        </div>
      );
    }

    if (index === 1) {
      return (
        <div className="py-6 flex flex-col items-center justify-center text-center space-y-6">
          <div className="relative flex items-center justify-center gap-6 sm:gap-10">
            <div className="rounded-2xl bg-primary-foreground/10 border border-primary-foreground/15 p-4 w-32 sm:w-36">
              <img src={paytapTagImg} alt="Paytap NFC Tag" className="h-16 w-16 mx-auto object-contain" />
              <p className="mt-2 text-xs font-semibold">Paytap Tag</p>
            </div>
            <div className="relative flex items-center justify-center w-14 h-14">
              <span className="absolute inset-0 rounded-full border border-paytap-light/60 animate-nfc-ripple" />
              <Wifi className="h-7 w-7 text-paytap-light rotate-90 relative z-10" />
            </div>
            <div className="rounded-2xl bg-primary-foreground/10 border border-primary-foreground/15 p-4 w-32 sm:w-36">
              <CreditCard className="h-12 w-12 mx-auto text-primary-foreground/90 my-2" />
              <p className="mt-2 text-xs font-semibold">Supported POS</p>
            </div>
          </div>
          <p className="text-xs text-primary-foreground/70 max-w-sm">
            Contactless NFC presentation at a supported fuel station terminal.
          </p>
        </div>
      );
    }

    if (index === 2) {
      const chain = ["Paytap NFC Tag", "Supported POS", "RuPay Network", "Issuer Authorisation", "Approved"];
      return (
        <div className="space-y-5">
          <div className="flex flex-wrap items-center gap-2">
            {chain.map((node, i) => (
              <div key={node} className="flex items-center gap-2">
                <span
                  className={`rounded-full px-3 py-1 text-xs font-medium border ${
                    i === chain.length - 1
                      ? "bg-paytap-light text-accent-foreground border-paytap-light"
                      : "bg-primary-foreground/5 text-primary-foreground/85 border-primary-foreground/15"
                  }`}
                >
                  {node}
                </span>
                {i < chain.length - 1 && <ArrowRight className="h-3.5 w-3.5 text-primary-foreground/40" />}
              </div>
            ))}
          </div>

          <div className="rounded-xl bg-primary-foreground/[0.06] border border-primary-foreground/15 p-5 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs text-primary-foreground/65">Illustrative Transaction</span>
              <span className="inline-flex items-center gap-1 rounded-full bg-paytap-light/20 text-paytap-light px-2.5 py-0.5 text-xs font-semibold">
                <CheckCircle2 className="h-3.5 w-3.5" />
                APPROVED
              </span>
            </div>
            <div className="grid grid-cols-2 gap-3 text-sm pt-1">
              <div><p className="text-[11px] text-primary-foreground/55">Vehicle</p><p className="font-semibold">MH12 AB 4521</p></div>
              <div><p className="text-[11px] text-primary-foreground/55">Amount</p><p className="font-semibold">₹2,450</p></div>
              <div><p className="text-[11px] text-primary-foreground/55">Merchant</p><p className="font-semibold">HP Pump</p></div>
              <div><p className="text-[11px] text-primary-foreground/55">Location</p><p className="font-semibold">Pune</p></div>
            </div>
          </div>
        </div>
      );
    }

    if (index === 3) {
      return (
        <div className="rounded-xl bg-primary-foreground/[0.06] border border-primary-foreground/15 p-5 space-y-4">
          <div className="flex items-center justify-between border-b border-primary-foreground/10 pb-3">
            <div>
              <p className="text-xs text-primary-foreground/60">Vehicle Payment Ledger</p>
              <p className="text-base font-semibold">MH12 AB 4521</p>
            </div>
            <span className="text-xs text-paytap-light font-medium">Recorded</span>
          </div>
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div><p className="text-[11px] text-primary-foreground/55">Fuel expense</p><p className="font-semibold">₹2,450</p></div>
            <div><p className="text-[11px] text-primary-foreground/55">Payment status</p><p className="font-semibold">Successful</p></div>
            <div><p className="text-[11px] text-primary-foreground/55">Transaction time</p><p className="font-semibold">Illustrative</p></div>
            <div><p className="text-[11px] text-primary-foreground/55">Receipt</p><p className="font-semibold inline-flex items-center gap-1"><FileText className="h-3.5 w-3.5 text-paytap-light" /> Linked where supported</p></div>
          </div>
        </div>
      );
    }

    return (
      <div className="space-y-4">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
          {CONNECTED_NODES.map(({ label, icon: Icon }) => (
            <div key={label} className="rounded-xl bg-primary-foreground/[0.06] border border-primary-foreground/15 p-3.5 text-center">
              <Icon className="h-4 w-4 mx-auto text-paytap-light" />
              <p className="mt-2 text-xs font-medium">{label}</p>
            </div>
          ))}
        </div>
        <div className="rounded-xl bg-paytap-light/15 border border-paytap-light/30 px-4 py-3 text-center text-xs font-medium">
          All connected into Paytap AI Fleet Manager
        </div>
      </div>
    );
  };

  return (
    <section id="tap-story" className="bg-paytap-navy text-primary-foreground py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-[0.2em] uppercase text-paytap-light">
            THE SIGNATURE PAYTAP EXPERIENCE
          </p>
          <h2 className="mt-3 text-3xl sm:text-5xl font-semibold tracking-tight leading-tight">
            A simple tap. An intelligent fleet.
          </h2>
          <p className="mt-4 text-base sm:text-lg text-primary-foreground/75">
            One small tag connects a vehicle to a smarter way of managing business payments.
          </p>
        </div>

        {/* Desktop: sticky right stage + scrollable left narrative */}
        <div className="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5 space-y-6 lg:space-y-12">
            {STEPS.map((step, idx) => (
              <div
                key={step.id}
                ref={(el) => { stepRefs.current[idx] = el; }}
                data-step={idx}
                onClick={() => setActive(idx)}
                className={`cursor-pointer rounded-2xl p-6 border transition-colors ${
                  active === idx
                    ? "bg-primary-foreground/[0.07] border-paytap-light/50"
                    : "bg-transparent border-primary-foreground/10 hover:border-primary-foreground/25"
                }`}
              >
                <div className="flex items-center gap-2.5 text-xs font-semibold tracking-wider text-paytap-light">
                  <span>{step.num}</span>
                  <span>·</span>
                  <span>{step.label}</span>
                </div>
                <h3 className="mt-2 text-xl font-semibold">{step.title}</h3>
                <p className="mt-2 text-sm text-primary-foreground/75 leading-relaxed">{step.body}</p>

                {/* Mobile inline visual */}
                <div className="mt-5 lg:hidden">{renderVisual(idx)}</div>
              </div>
            ))}
          </div>

          <div className="hidden lg:block lg:col-span-7 lg:sticky lg:top-28">
            <div className="rounded-2xl border border-primary-foreground/15 bg-primary-foreground/[0.04] p-8 min-h-[420px] flex flex-col justify-between">
              <div className="flex items-center justify-between text-xs text-primary-foreground/60 pb-4 border-b border-primary-foreground/10">
                <span>Step {STEPS[active]?.num} of 05</span>
                <span>{STEPS[active]?.label}</span>
              </div>
              <div className="my-auto py-6">{renderVisual(active)}</div>
              <div className="flex items-center gap-2 pt-4 border-t border-primary-foreground/10">
                {STEPS.map((s, i) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => setActive(i)}
                    aria-label={`View step ${i + 1}: ${s.title}`}
                    className={`h-1.5 rounded-full transition-all ${
                      active === i ? "w-8 bg-paytap-light" : "w-2 bg-primary-foreground/25 hover:bg-primary-foreground/45"
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TapStory;