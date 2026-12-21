import { ProjectRow } from "@/components/Cards";
import { PROJECTS } from "@/lib/content/projects";
import { PageHeader } from "@/components/Headings";
import { CtaSection } from "@/components/Sections";
import PageEffects from "@/components/PageEffects";
import { pageMeta } from "@/lib/content/site";

export const metadata = pageMeta("Projectos", "Casas, ampliações, remodelações e espaços comerciais da Constungola.", "/projectos");

export default function ProjectsPage() {
  return (
    <>
      <PageHeader
        kicker="Projectos"
        title="Cada obra começou por um problema."
        text="Arraste o cursor em cada fotografia para ver o antes e o depois."
        label="Do desafio às chaves"
        image="/assets/hero-ending.jpg"
      />
      <div className="tone-coal py-[clamp(60px,9vh,110px)]">
        <div className="wrap">
          <div className="grid gap-6">
            {PROJECTS.map((x) => (
              <ProjectRow key={x.slug} project={x} as="h2" />
            ))}
          </div>
        </div>
      </div>
      <CtaSection />
      <PageEffects />
    </>
  );
}
