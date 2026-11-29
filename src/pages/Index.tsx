import { lazy, Suspense, memo } from "react";
import { Helmet } from "react-helmet-async";
import Navbar from "@/components/Navbar";
import HeroV2 from "@/components/home/HeroV2";
import TapStory from "@/components/home/TapStory";
import ContactFormModal from "@/components/ContactFormModal";
import StickyMobileCTA from "@/components/StickyMobileCTA";
import { useModal } from "@/contexts/ModalContext";

// Lazy load below-fold sections for better mobile performance
const VehicleProfile = lazy(() => import("@/components/home/VehicleProfile"));
const AIFleetManager = lazy(() => import("@/components/home/AIFleetManager"));
const CommandCentreHub = lazy(() => import("@/components/home/CommandCentreHub"));
const IntelligencePillars = lazy(() => import("@/components/home/IntelligencePillars"));
const VehicleFinancials = lazy(() => import("@/components/home/VehicleFinancials"));
const ControlTrust = lazy(() => import("@/components/home/ControlTrust"));
const BuiltFor = lazy(() => import("@/components/home/BuiltFor"));
const ScaleSection = lazy(() => import("@/components/home/ScaleSection"));
const CompanyVideoGallery = lazy(() => import("@/components/home/CompanyVideoGallery"));
const TrustInfrastructure = lazy(() => import("@/components/home/TrustInfrastructure"));
const FinalCTA = lazy(() => import("@/components/home/FinalCTA"));
const FooterSection = lazy(() => import("@/components/FooterSection"));

// Skeleton loader for lazy-loaded sections
const SectionSkeleton = memo(() => (
  <div className="py-16 md:py-24 px-6 animate-pulse">
    <div className="max-w-4xl mx-auto">
      <div className="h-8 bg-muted rounded w-1/3 mx-auto mb-4" />
      <div className="h-4 bg-muted rounded w-2/3 mx-auto mb-8" />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="h-48 bg-muted rounded-xl" />
        <div className="h-48 bg-muted rounded-xl" />
      </div>
    </div>
  </div>
));

SectionSkeleton.displayName = 'SectionSkeleton';

const Index = () => {
  const { isContactFormOpen, setContactFormOpen } = useModal();
  return (
    <>
      <Helmet>
        <link rel="canonical" href="https://paytap.co.in/" />
      </Helmet>
      <div className="min-h-screen bg-background">
      <Navbar />
      <HeroV2 />
      <TapStory />
      <Suspense fallback={<SectionSkeleton />}>
        <VehicleProfile />
      </Suspense>
      <Suspense fallback={<SectionSkeleton />}>
        <AIFleetManager />
      </Suspense>
      <Suspense fallback={<SectionSkeleton />}>
        <CommandCentreHub />
      </Suspense>
      <Suspense fallback={<SectionSkeleton />}>
        <IntelligencePillars />
      </Suspense>
      <Suspense fallback={<SectionSkeleton />}>
        <VehicleFinancials />
      </Suspense>
      <Suspense fallback={<SectionSkeleton />}>
        <ControlTrust />
      </Suspense>
      <Suspense fallback={<SectionSkeleton />}>
        <BuiltFor />
      </Suspense>
      <Suspense fallback={<SectionSkeleton />}>
        <ScaleSection />
      </Suspense>
      <Suspense fallback={<SectionSkeleton />}>
        <CompanyVideoGallery />
      </Suspense>
      <Suspense fallback={<SectionSkeleton />}>
        <TrustInfrastructure />
      </Suspense>
      <Suspense fallback={<SectionSkeleton />}>
        <FinalCTA />
      </Suspense>
      <Suspense fallback={<SectionSkeleton />}>
        <FooterSection />
      </Suspense>
      
      <StickyMobileCTA />
      <ContactFormModal 
        open={isContactFormOpen} 
        onOpenChange={setContactFormOpen}
      />
    </div>
    </>
  );
};

export default Index;
