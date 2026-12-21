import type { Metadata } from "next";
import { CardGrid, ProjectRow, ServiceCard } from "@/components/Cards";
import { PageHeader, SectionHead, kick } from "@/components/Headings";
import { PROJECTS } from "@/lib/content/projects";
import { notFound } from "next/navigation";
import { CtaSection } from "@/components/Sections";
import PageEffects from "@/components/PageEffects";
import { SERVICES, getService } from "@/lib/content/services";
import { pageMeta } from "@/lib/content/site";

// All slugs are prerendered; blocking on unknown ones keeps a real 404 status.
export const instant = false;

export function generateStaticParams() {
  return SERVICES.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/servicos/[slug]">): Promise<Metadata> {
  const service = getService((await params).slug);
  return service ? pageMeta(service.title, service.summary, `/servicos/${service.slug}`) : {};
}

export default async function ServicePage({ params }: PageProps<"/servicos/[slug]">) {
  const service = getService((await params).slug);
  if (!service) notFound();

  const projects = PROJECTS.filter((p) => p.service === service.slug);
  const others = SERVICES.filter((s) => s !== service).slice(0, 3);

  return (
    <>
      <PageHeader kicker="Serviços" title={service.title} text={service.intro} label="Preço fixo" image={service.image} />

      <section className="tone-paper py-[clamp(60px,9vh,110px)]">
        <div className="wrap">
          <h2 className={kick}>O que inclui</h2>
          <ul className="rv grid list-none grid-cols-2 gap-x-12 border-t border-line max-[700px]:grid-cols-1">
            {service.includes.map((x) => (
              <li key={x.title} className="part border-b border-line py-7">
                <h3 className="wide text-[1.2rem] font-semibold tracking-[-0.01em]">{x.title}</h3>
                <p className="mt-2 max-w-[44ch] text-muted">{x.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="tone-orange py-[clamp(56px,9vh,100px)]">
        <div className="wrap grid grid-cols-2 gap-x-12 gap-y-5 max-[860px]:grid-cols-1">
          <h2 className="display text-[clamp(1.6rem,2.6vw,2.4rem)]">{service.watch.title}</h2>
          <p className="text-[1.1rem]">{service.watch.text}</p>
        </div>
      </section>

      {projects.length > 0 && (
        <section className="tone-coal py-[clamp(70px,11vh,130px)]">
          <div className="wrap">
            <SectionHead kicker="Projectos" title="Este serviço em obra." />
            <div className="grid gap-6">
              {projects.map((p) => (
                <ProjectRow key={p.slug} project={p} />
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="tone-white py-[clamp(70px,11vh,130px)]">
        <div className="wrap">
          <SectionHead kicker="Outros serviços" title="Também fazemos." />
          <CardGrid>
            {others.map((s) => (
              <ServiceCard key={s.slug} service={s} />
            ))}
          </CardGrid>
        </div>
      </section>
      <CtaSection />
      <PageEffects />
    </>
  );
}
