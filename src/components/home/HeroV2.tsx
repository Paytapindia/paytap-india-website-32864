import { ArrowRight, Sparkles, Wifi, CheckCircle2, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useModal } from "@/contexts/ModalContext";
import paytapTagImg from "@/assets/paytap-tag-sticker-v2.png";
import vehicleTagImg from "@/assets/install-tag-car.png";

const HeroV2 = () => {
  const { openContactForm } = useModal();

  return (
    <section className="relative pt-28 pb-20 md:pt-36 md:pb-28 bg-background text-foreground overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center">
          <p className="text-xs font-semibold tracking-[0.22em] uppercase text-paytap-light">
            PAYTAP AI FLEET MANAGER
          </p>
          <h1 className="mt-5 text-4xl sm:text-6xl lg:text-[4.25rem] font-semibold tracking-tight leading-[1.06] text-foreground text-balance">
            Your entire fleet.
            <br />
            One intelligent command centre.
          </h1>
          <p className="mt-6 text-lg sm:text-xl text-muted-foreground leading-relaxed max-w-2xl mx-auto">
            Vehicles, drivers, payments, fuel, GPS and expenses — connected and understood by AI.
          </p>
          <p className="mt-3 text-sm sm:text-base text-muted-foreground/85 max-w-2xl mx-auto">
            Ask questions, uncover operational insights and take control of your entire business through one intelligent platform.
          </p>

          <div className="mt-9 flex flex-col sm:flex-row items-center justify-center gap-3.5">
            <Button
              size="lg"
              onClick={openContactForm}
              className="w-full sm:w-auto bg-paytap-light hover:bg-paytap-light/90 text-accent-foreground font-semibold rounded-full h-12 px-7 text-sm"
            >
              Book a Personalised Demo
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              asChild
              className="w-full sm:w-auto rounded-full h-12 px-7 text-sm border-border text-foreground hover:bg-surface-cool"
            >
              <a href="#tap-story">Explore How It Works</a>
            </Button>
          </div>
        </div>

        {/* Layered Product Composition: Vehicle + Real Paytap NFC Tag + AI Command Centre */}
        <div className="mt-14 md:mt-20 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Left: Vehicle + Paytap NFC Tag */}
          <div className="lg:col-span-5 rounded-2xl border border-border bg-surface-cool/60 p-6 flex flex-col justify-between">
            <div className="flex items-center justify-between text-xs text-muted-foreground">
              <span className="font-medium text-foreground">MH12 AB 4521 · Connected Vehicle</span>
              <span className="inline-flex items-center gap-1 text-paytap-light font-medium">
                <Wifi className="h-3.5 w-3.5 rotate-90" />
                NFC Linked
              </span>
            </div>

            <div className="my-5 relative rounded-xl overflow-hidden bg-background border border-border/70 aspect-[16/10] flex items-center justify-center">
              <img
                src={vehicleTagImg}
                alt="Commercial vehicle equipped with Paytap NFC payment tag"
                className="w-full h-full object-cover"
                loading="eager"
              />
              <div className="absolute bottom-3 right-3 rounded-xl bg-background/95 backdrop-blur-sm border border-border p-2 shadow-sm flex items-center gap-2.5">
                <img
                  src={paytapTagImg}
                  alt="Paytap RuPay NFC Tag"
                  className="h-10 w-10 object-contain rounded"
                />
                <div className="pr-1">
                  <p className="text-[11px] font-semibold text-foreground leading-tight">Paytap NFC Tag</p>
                  <p className="text-[10px] text-muted-foreground">RuPay Contactless</p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-3 pt-2 border-t border-border/70 text-left">
              <div>
                <p className="text-[11px] text-muted-foreground">Last Tap</p>
                <p className="text-sm font-semibold text-foreground">₹2,450</p>
              </div>
              <div>
                <p className="text-[11px] text-muted-foreground">Merchant</p>
                <p className="text-sm font-semibold text-foreground">HP Pump</p>
              </div>
              <div>
                <p className="text-[11px] text-muted-foreground">Control</p>
                <p className="text-sm font-semibold text-foreground">Rule Checked</p>
              </div>
            </div>
          </div>

          {/* Right: Paytap AI Fleet Manager Command Centre */}
          <div className="lg:col-span-7 rounded-2xl bg-paytap-navy text-primary-foreground p-6 sm:p-7 flex flex-col justify-between border border-primary/20">
            <div className="flex items-center justify-between gap-2 pb-4 border-b border-primary-foreground/10">
              <div className="flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-paytap-light" />
                <span className="text-sm font-semibold tracking-tight">Paytap AI Fleet Manager</span>
              </div>
              <span className="text-[11px] text-primary-foreground/60">Illustrative preview</span>
            </div>

            <div className="my-5 space-y-4">
              <div className="rounded-xl bg-primary-foreground/5 border border-primary-foreground/10 p-4">
                <p className="text-[11px] uppercase tracking-wider text-primary-foreground/55">Owner asks</p>
                <p className="mt-1 text-sm sm:text-base font-medium text-primary-foreground">
                  “Which vehicles need my attention today?”
                </p>
              </div>

              <div className="rounded-xl bg-primary-foreground/[0.08] border border-primary-foreground/10 p-4 space-y-3">
                <div className="flex items-center justify-between">
                  <p className="text-xs font-semibold text-paytap-light">AI Summary</p>
                  <span className="text-[11px] text-primary-foreground/60">Connected across 24 vehicles</span>
                </div>
                <p className="text-sm text-primary-foreground/90 leading-relaxed">
                  3 items flagged for review: 2 unusual fuel entries above route baseline and 1 unmatched receipt. All vehicle-linked tap payments passed configured spending rules.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-1">
                  <div className="rounded-lg bg-paytap-navy/80 border border-primary-foreground/10 p-3">
                    <p className="text-[11px] text-primary-foreground/60">KA-01-MJ-2219</p>
                    <p className="text-sm font-semibold mt-0.5">₹9,400</p>
                    <p className="text-[11px] text-primary-foreground/70 mt-0.5">2 refuels in 6 hrs</p>
                  </div>
                  <div className="rounded-lg bg-paytap-navy/80 border border-primary-foreground/10 p-3">
                    <p className="text-[11px] text-primary-foreground/60">MH-12-TR-8841</p>
                    <p className="text-sm font-semibold mt-0.5">₹7,850</p>
                    <p className="text-[11px] text-primary-foreground/70 mt-0.5">Above route baseline</p>
                  </div>
                  <div className="rounded-lg bg-paytap-navy/80 border border-primary-foreground/10 p-3">
                    <p className="text-[11px] text-primary-foreground/60">TN-09-CL-1054</p>
                    <p className="text-sm font-semibold mt-0.5">₹6,200</p>
                    <p className="text-[11px] text-primary-foreground/70 mt-0.5">Receipt unmatched</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-primary-foreground/10 text-xs text-primary-foreground/70">
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-3.5 w-3.5 text-paytap-light" />
                Recommendations separated from executed actions
              </span>
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="h-3.5 w-3.5 text-paytap-light" />
                Owner approval required
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroV2;