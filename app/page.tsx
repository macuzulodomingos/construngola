import Faq from "@/components/Faq";
import Hero from "@/components/Hero";
import HowWeBuild from "@/components/HowWeBuild";
import { AboutTeaser, AreasSection, BlogSection, Owners, ProjectsSection, ServicesSection, WhySection } from "@/components/Sections";
import Visit from "@/components/Visit";
import PageEffects from "@/components/PageEffects";

export default function Home() {
  return (
    <>
      <Hero />
      <ServicesSection />
      <AboutTeaser />
      <WhySection />
      <HowWeBuild />
      <ProjectsSection />
      <Owners />
      <AreasSection />
      <BlogSection />
      <Faq />
      <Visit />
      <PageEffects />
    </>
  );
}
