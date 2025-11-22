import Hero from "@/components/home/Hero";
import ExpertiseSection from "@/components/home/ExpertiseSection";
import WhySmartLab from "@/components/home/WhySmartLab";
import Realizations from "@/components/home/Realizations";
import ServicesPreview from "@/components/home/ServicesPreview";
import ProcessSection from "@/components/home/ProcessSection";
import ClientsSection from "@/components/home/ClientsSection";
import FinalCTA from "@/components/home/FinalCTA";

export default function Home() {
  return (
    <div className="flex flex-col">
      <Hero />
      <ExpertiseSection />
      <WhySmartLab />
      <Realizations />
      <ServicesPreview />
      <ProcessSection />
      <ClientsSection />
      <FinalCTA />
    </div>
  );
}

