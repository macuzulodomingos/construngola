import type { Metadata } from "next";
import Link from "next/link";
import BeforeAfter from "@/components/BeforeAfter";
import { PageHeader } from "@/components/Headings";
import { getService } from "@/lib/content/services";
import { notFound } from "next/navigation";
import { CtaSection } from "@/components/Sections";
import PageEffects from "@/components/PageEffects";
import { PROJECTS, getProject } from "@/lib/content/projects";
import { pageMeta } from "@/lib/content/site";

// All slugs are prerendered; blocking on unknown ones keeps a real 404 status.
export const instant = false;

export function generateStaticParams() {
  return PROJECTS.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/projectos/[slug]">): Promise<Metadata> {
  const project = getProject((await params).slug);
  return project ? pageMeta(project.title, project.summary, `/projectos/${project.slug}`, project.after) : {};
}

export default async function ProjectPage({ params }: PageProps<"/projectos/[slug]">) {
  const project = getProject((await params).slug);
  if (!project) notFound();

  const service = getService(project.service);
  const next = PROJECTS[(PROJECTS.indexOf(project) + 1) % PROJECTS.length];
  const story = [
    { title: "O desafio", text: project.challenge },
    { title: "O que fizemos", text: project.solution },
    { title: "O resultado", text: project.result },
  ];

  return (
    <>
      <PageHeader kicker={project.type} title={project.title} text={project.summary} label={project.facts[0]} />
      <article className="tone-white py-[clamp(48px,7vh,88px)]">
        <div className="wrap">
          <BeforeAfter
            className="aspect-[3/2]"
            before={project.before}
            beforeAlt={project.beforeAlt}
            after={project.after}
            afterAlt={project.afterAlt}
            sizes="(max-width: 1440px) 100vw, 1300px"
            preload
          />
          <ul className="mono mt-6 flex list-none flex-wrap gap-x-8 gap-y-2 border-b border-line pb-6">
            {project.facts.map((f) => (
              <li key={f}>{f}</li>
            ))}
          </ul>
          <div className="rv mt-14 grid grid-cols-3 gap-10 max-[860px]:grid-cols-1">
            {story.map((x) => (
              <section key={x.title} className="part">
                <h2 className="wide mb-3 text-[1.3rem] font-semibold tracking-[-0.01em]">{x.title}</h2>
                <p className="text-muted">{x.text}</p>
              </section>
            ))}
          </div>
          <div className="mt-14 flex flex-wrap gap-3">
            {service && (
              <Link className="btn btn-ghost" href={`/servicos/${service.slug}`}>
                {service.title}
              </Link>
            )}
            <Link className="btn btn-ghost" href={`/projectos/${next.slug}`}>
              Ver {next.title}{" "}
              <span className="arr" aria-hidden="true">
                →
              </span>
            </Link>
          </div>
        </div>
      </article>
      <CtaSection />
      <PageEffects />
    </>
  );
}
