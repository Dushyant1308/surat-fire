import { AboutSection } from "@/components/home/AboutSection";
import { CtaSection } from "@/components/home/CtaSection";
import { HeroSlider } from "@/components/home/HeroSlider";
import { IndustriesSection } from "@/components/home/IndustriesSection";
import { ProjectsSection } from "@/components/home/ProjectsSection";
import { ServicesSection } from "@/components/home/ServicesSection";
import { StatsSection } from "@/components/home/StatsSection";
import { TeamSection } from "@/components/home/TeamSection";
import { TestimonialsSection } from "@/components/home/TestimonialsSection";

export default function HomePage() {
  return (
    <>
      <HeroSlider />
      <ServicesSection />
      <AboutSection />
      <IndustriesSection />
      {/* <ProjectsSection /> */}
      {/* <StatsSection /> */}
      {/* <TeamSection /> */}
      {/* <TestimonialsSection /> */}
      <CtaSection />
    </>
  );
}
