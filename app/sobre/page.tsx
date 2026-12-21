import HowWeBuild from "@/components/HowWeBuild";
import { PageHeader } from "@/components/Headings";
import { CtaSection, Materials, WhySection } from "@/components/Sections";
import PageEffects from "@/components/PageEffects";
import { pageMeta } from "@/lib/content/site";

export const metadata = pageMeta(
  "Sobre",
  "Como trabalha a Constungola: preço fixo, uma pessoa responsável e materiais escolhidos consigo.",
  "/sobre",
);

export default function AboutPage() {
  return (
    <>
      <PageHeader
        kicker="Sobre nós"
        title="Uma equipa pequena, do princípio ao fim."
        text="Quem visita o terreno é quem acompanha a obra. Trabalhamos com poucos projectos de cada vez, para que cada um tenha um encarregado a tempo inteiro."
        label="Da visita às chaves"
        image="/assets/fotos/armadura.webp"
      />
      <WhySection />
      <Materials />
      <HowWeBuild />
      <CtaSection />
      <PageEffects />
    </>
  );
}
