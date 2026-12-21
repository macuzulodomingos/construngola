import Image from "next/image";
import Link from "next/link";
import BeforeAfter from "./BeforeAfter";
import type { Service } from "@/lib/content/services";
import type { Project } from "@/lib/content/projects";
import type { Post } from "@/lib/content/posts";

type Level = "h2" | "h3";
const title = "wide text-[1.25rem] font-semibold tracking-[-0.01em]";
const surface = "border border-line bg-panel transition-[border-color,box-shadow] duration-300 hover:border-line-strong hover:shadow-[0_18px_40px_-24px_rgba(4,12,26,.5)]";
const zoom = "object-cover transition-transform duration-700 ease-soft group-hover:scale-[1.04]";

export function ServiceCard({ service: s, as: H = "h3" }: { service: Service; as?: Level }) {
  return (
    <Link className={`group flex h-full flex-col overflow-hidden rounded-xl no-underline ${surface}`} href={`/servicos/${s.slug}`}>
      <div className="relative aspect-[3/2] overflow-hidden">
        <Image className={zoom} src={s.image} alt="" fill sizes="(max-width: 700px) 100vw, (max-width: 1000px) 50vw, 33vw" />
      </div>
      {/* the orange tile overlaps the photo edge */}
      <span className="relative z-[1] -mt-7 ml-6 grid h-14 w-14 place-items-center rounded-lg bg-[#fc8d3d] text-[#0d274c]">
        <svg
          className="h-7 w-7"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d={s.icon} />
        </svg>
      </span>
      <div className="p-6 pt-5">
        <H className={title}>{s.title}</H>
        <p className="mt-2 text-muted">{s.summary}</p>
      </div>
    </Link>
  );
}

/**
 * One project per row: the before and after slider on one side, the story on the other.
 * With `stackIndex`, the row has no reveal animation and sticks below the nav on large screens,
 * so each next row slides up over the one before it (a stack of cards).
 */
export function ProjectRow({ project: p, as: H = "h3", stackIndex }: { project: Project; as?: Level; stackIndex?: number }) {
  const stacked = stackIndex !== undefined;
  return (
    <article
      className={
        stacked
          ? "[@media(min-width:861px)_and_(min-height:640px)]:sticky [@media(min-width:861px)_and_(min-height:640px)]:top-[calc(96px+var(--i)*18px)]"
          : "rv"
      }
      style={stacked ? ({ "--i": stackIndex } as React.CSSProperties) : undefined}
    >
      <div
        className={`${stacked ? "shadow-[0_-18px_40px_-22px_rgba(0,0,0,.55)]" : "part"} grid grid-cols-2 gap-4 rounded-2xl border border-line bg-canvas p-4 max-[860px]:grid-cols-1 max-[480px]:p-2.5`}
      >
        <BeforeAfter
          className="aspect-[4/3]"
          before={p.before}
          beforeAlt={p.beforeAlt}
          after={p.after}
          afterAlt={p.afterAlt}
          sizes="(max-width: 860px) 100vw, 50vw"
        />
        <div className="flex flex-col rounded-xl bg-panel p-[clamp(22px,3vw,40px)]">
          <p className="mono text-accent">{p.type}</p>
          <H className="display mt-auto pt-10 text-[clamp(1.6rem,2.6vw,2.4rem)]">{p.title}</H>
          <p className="mt-3 max-w-[44ch] text-muted">{p.summary}</p>
          <p className="mt-6 flex flex-wrap gap-x-5 gap-y-1 text-[0.92rem]">
            {p.facts.slice(0, 3).map((f) => (
              <span key={f}>{f}</span>
            ))}
          </p>
          <Link className="btn btn-ghost mt-auto self-start max-[860px]:mt-7" href={`/projectos/${p.slug}`}>
            Ver o projecto<span className="sr-only"> {p.title}</span>{" "}
            <span className="arr" aria-hidden="true">
              →
            </span>
          </Link>
        </div>
      </div>
    </article>
  );
}

export function PostCard({ post: p, as: H = "h3" }: { post: Post; as?: Level }) {
  return (
    <Link className={`group flex h-full flex-col overflow-hidden rounded-xl no-underline ${surface}`} href={`/blog/${p.slug}`}>
      <div className="relative aspect-[16/10] overflow-hidden">
        <Image className={zoom} src={p.image} alt="" fill sizes="(max-width: 700px) 100vw, (max-width: 1000px) 50vw, 33vw" />
      </div>
      <div className="p-6">
        <p className="mono text-accent">{p.topic}</p>
        <H className={`${title} mt-2.5`}>{p.title}</H>
        <p className="mt-2 text-muted">{p.summary}</p>
      </div>
    </Link>
  );
}

/** A responsive three-column grid whose cells appear one after the other. */
export function CardGrid({ children }: { children: React.ReactNode[] }) {
  return (
    <ul className="rv grid list-none grid-cols-3 gap-6 max-[1000px]:grid-cols-2 max-[700px]:grid-cols-1">
      {children.map((c, i) => (
        <li key={i} className="part">
          {c}
        </li>
      ))}
    </ul>
  );
}
