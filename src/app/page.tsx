import { Hero } from "@/components/hero/Hero";
import { DomainMarquee } from "@/components/sections/DomainMarquee";
import { SelectedWork } from "@/components/sections/SelectedWork";
import { ServicesPreview } from "@/components/sections/ServicesPreview";
import { AboutSection } from "@/components/sections/AboutSection";
import { Process } from "@/components/sections/Process";
import { ContactCTA } from "@/components/sections/ContactCTA";

export default function HomePage() {
  return (
    <>
      <Hero />
      <DomainMarquee />
      <SelectedWork />
      <ServicesPreview />
      <AboutSection />
      <Process />
      <ContactCTA />
    </>
  );
}
