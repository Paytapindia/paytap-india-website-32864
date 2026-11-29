import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useModal } from "@/contexts/ModalContext";

const FinalCTA = () => {
  const { openContactForm } = useModal();

  return (
    <section className="py-24 md:py-32 bg-paytap-navy text-primary-foreground">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
        <p className="text-xs font-semibold tracking-[0.22em] uppercase text-paytap-light">
          PAYTAP AI FLEET MANAGER
        </p>
        <h2 className="mt-4 text-3xl sm:text-5xl lg:text-6xl font-semibold tracking-tight leading-tight text-balance">
          Your fleet deserves more than another dashboard.
        </h2>
        <p className="mt-5 text-base sm:text-lg text-primary-foreground/75 max-w-2xl mx-auto">
          Understand every vehicle. Connect every operation. Manage your business with Paytap AI Fleet Manager.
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
            className="w-full sm:w-auto rounded-full h-12 px-7 text-sm border-primary-foreground/25 bg-transparent text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground"
          >
            <Link to="/platform">Explore Paytap</Link>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default FinalCTA;