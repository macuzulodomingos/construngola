import Environment from "@/components/Environment";
import Faq from "@/components/Faq";
import Hero from "@/components/Hero";
import HowWeBuild from "@/components/HowWeBuild";
import Nav from "@/components/Nav";
import PageEffects from "@/components/PageEffects";
import { Footer, Homes, Materials, Owners, PromiseSection } from "@/components/Sections";
import Visit from "@/components/Visit";

export default function Home() {
  return (
    <>
      <a
        className="fixed top-[-60px] left-4 z-[100] rounded-lg bg-accent px-4 py-2.5 text-accent-ink no-underline transition-[top] duration-300 focus:top-4"
        href="#main"
      >
        Saltar para o conteúdo
      </a>
      <Environment />
      <Nav />
      <Hero />
      <main id="main" tabIndex={-1}>
        <PromiseSection />
        <Homes />
        <HowWeBuild />
        <Materials />
        <Owners />
        <Faq />
        <Visit />
      </main>
      <Footer />
      <PageEffects />
    </>
  );
}
