import { CardGrid, ServiceCard } from "@/components/Cards";
import { SERVICES } from "@/lib/content/services";
import { PageHeader } from "@/components/Headings";
import { CtaSection } from "@/components/Sections";
import PageEffects from "@/components/PageEffects";
import { pageMeta } from "@/lib/content/site";

export const metadata = pageMeta(
  "Serviços",
  "Empreitada geral, casas, espaços comerciais, remodelações, fundações e coberturas.",
  "/servicos",
);

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        kicker="Serviços"
        title="Tudo o que a sua obra precisa."
        text="Pode entregar-nos a obra inteira ou só uma parte. O preço é sempre fechado antes de começarmos."
        label="Preço fixo"
        image="/assets/fotos/obra.webp"
      />
      <div className="tone-paper py-[clamp(60px,9vh,110px)]">
        <div className="wrap">
          <CardGrid>
            {SERVICES.map((x) => (
              <ServiceCard key={x.slug} service={x} as="h2" />
            ))}
          </CardGrid>
        </div>
      </div>
      <CtaSection />
      <PageEffects />
    </>
  );
}
