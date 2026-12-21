"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { getProject } from "@/lib/content/projects";
import { TESTIMONIALS } from "@/lib/content/testimonials";

type Testimonial = (typeof TESTIMONIALS)[number];

const QUOTE_MARK =
  "M13 7C7.5 9 4 13.4 4 19.2 4 23 6.3 25 9.2 25c2.6 0 4.6-2 4.6-4.5 0-2.4-1.8-4.2-4.1-4.2-.5 0-1 .1-1.3.2.6-2.9 2.8-5.4 5.8-6.8L13 7Zm14 0c-5.5 2-9 6.4-9 12.2 0 3.8 2.3 5.8 5.2 5.8 2.6 0 4.6-2 4.6-4.5 0-2.4-1.8-4.2-4.1-4.2-.5 0-1 .1-1.3.2.6-2.9 2.8-5.4 5.8-6.8L27 7Z";

/**
 * A card in a moving row. The whole card is a button that opens the message; the project link stays
 * clickable above it. In the copy row (`copy`), nothing takes focus and nothing is read out.
 */
function Card({ t, copy, onOpen }: { t: Testimonial; copy: boolean; onOpen: (i: number) => void }) {
  const p = getProject(t.project);
  const skip = copy ? -1 : undefined;
  return (
    <figure className="group relative mr-6 flex h-full w-[min(440px,84vw)] shrink-0 flex-col rounded-2xl border border-line bg-panel p-[clamp(22px,2.4vw,32px)] shadow-[0_24px_48px_-28px_rgba(2,8,20,.7)] transition-[border-color,background-color] duration-300 hover:border-line-strong hover:bg-panel-2">
      <button
        type="button"
        className="absolute inset-0 z-[1] cursor-pointer rounded-2xl"
        onClick={() => onOpen(TESTIMONIALS.indexOf(t))}
        tabIndex={skip}
        aria-label={`Ler a mensagem sobre ${p?.title ?? "o projecto"}`}
      />
      <div className="flex items-start justify-between">
        <svg className="h-8 w-8 text-accent" viewBox="0 0 32 32" fill="currentColor" aria-hidden="true">
          <path d={QUOTE_MARK} />
        </svg>
        <span
          className="mono flex items-center gap-2 text-muted opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-within:opacity-100"
          aria-hidden="true"
        >
          Ler
          <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
            <path d="M14 4h6v6M10 20H4v-6M20 4l-7 7M4 20l7-7" />
          </svg>
        </span>
      </div>
      <blockquote className="mt-5 mb-8 line-clamp-4 text-[1.12rem] leading-[1.55] text-ink">{t.q}</blockquote>
      {p && (
        <figcaption className="mt-auto flex items-center gap-4 border-t border-line pt-5">
          <span className="relative h-12 w-12 shrink-0 overflow-hidden rounded-lg">
            <Image className="object-cover" src={p.after} alt="" fill sizes="48px" />
          </span>
          <span className="min-w-0">
            <Link
              className="relative z-[2] block font-semibold text-ink no-underline hover:text-accent"
              href={`/projectos/${p.slug}`}
              tabIndex={skip}
            >
              {p.title}
            </Link>
            <span className="block text-[0.9rem] text-muted">
              {t.by} · {p.type}
            </span>
          </span>
        </figcaption>
      )}
    </figure>
  );
}

/** One endless row: the list twice, slid by half its width. The copy only closes the loop, so it is hidden from screen readers. */
function Marquee({ items, reverse = false, duration, onOpen }: { items: Testimonial[]; reverse?: boolean; duration: number; onOpen: (i: number) => void }) {
  const row = (copy: boolean) => (
    <ul className="flex list-none" aria-hidden={copy || undefined}>
      {items.map((t) => (
        <li key={t.q}>
          <Card t={t} copy={copy} onOpen={onOpen} />
        </li>
      ))}
    </ul>
  );
  return (
    <div className="marquee">
      <div className={`marquee-track ${reverse ? "rev" : ""}`} style={{ "--dur": `${duration}s` } as React.CSSProperties}>
        {row(false)}
        {row(true)}
      </div>
    </div>
  );
}

function ArrowButton({ dir, onClick }: { dir: "prev" | "next"; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="grid h-12 w-12 cursor-pointer place-items-center rounded-full border border-line-strong text-ink transition-colors duration-300 hover:border-accent hover:bg-accent hover:text-accent-ink"
      aria-label={dir === "prev" ? "Mensagem anterior" : "Mensagem seguinte"}
    >
      <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d={dir === "prev" ? "M15 5l-7 7 7 7" : "M9 5l7 7-7 7"} />
      </svg>
    </button>
  );
}

/**
 * The two moving rows of testimonials. Clicking a card opens its message in a dialog, where the
 * arrows (or the arrow keys) go through the others. The rows stop while it is open.
 */
export default function Testimonials() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState<number | null>(null);
  // keyboard focus on a card stops the rows; the focus a mouse click leaves behind does not
  const [keyboard, setKeyboard] = useState(false);

  const half = Math.ceil(TESTIMONIALS.length / 2);
  // both rows show every testimonial; the second starts halfway, so the same card never sits in both rows at once
  const second = [...TESTIMONIALS.slice(half), ...TESTIMONIALS.slice(0, half)];

  const n = TESTIMONIALS.length;
  const step = (by: number) => setOpen((i) => (i === null ? i : (i + by + n) % n));

  useEffect(() => {
    const d = dialog.current;
    if (!d) return;
    if (open !== null && !d.open) {
      d.showModal();
      document.documentElement.style.overflow = "hidden";
    } else if (open === null && d.open) {
      d.close();
    }
  }, [open]);

  const t = open === null ? null : TESTIMONIALS[open];
  const p = t ? getProject(t.project) : undefined;

  return (
    <>
      <div
        className={`part grid gap-6 ${open !== null || keyboard ? "marquee-hold" : ""}`}
        onFocus={(e) => setKeyboard(e.target.matches(":focus-visible"))}
        onBlur={() => setKeyboard(false)}
      >
        <Marquee items={TESTIMONIALS} duration={70} onOpen={setOpen} />
        <Marquee items={second} reverse duration={80} onOpen={setOpen} />
      </div>

      <dialog
        ref={dialog}
        className="tm-dialog m-auto w-[min(1040px,calc(100vw-32px))] max-w-none overflow-hidden rounded-2xl border border-line bg-panel p-0 text-ink backdrop:bg-[rgba(4,12,26,.78)] backdrop:backdrop-blur-[3px]"
        aria-label="Mensagem de cliente"
        onClose={() => {
          setOpen(null);
          document.documentElement.style.overflow = "";
        }}
        onClick={(e) => e.target === e.currentTarget && setOpen(null)}
        onKeyDown={(e) => {
          if (e.key === "ArrowLeft") step(-1);
          if (e.key === "ArrowRight") step(1);
        }}
      >
        {t && (
          <div className="grid max-h-[calc(100svh-32px)] grid-cols-[minmax(0,5fr)_minmax(0,7fr)] overflow-y-auto max-[760px]:grid-cols-1">
            <div className="relative min-h-[420px] max-[760px]:aspect-[16/10] max-[760px]:min-h-0">
              {p && <Image key={p.after} className="tm-fade object-cover" src={p.after} alt={p.afterAlt} fill sizes="(max-width: 760px) 100vw, 420px" />}
            </div>
            <div className="flex flex-col p-[clamp(24px,4vw,52px)]">
              <div className="flex items-center justify-between">
                <span className="mono text-muted">
                  <span className="text-accent">{String(open! + 1).padStart(2, "0")}</span> / {String(n).padStart(2, "0")}
                </span>
                <button
                  type="button"
                  onClick={() => setOpen(null)}
                  className="grid h-10 w-10 cursor-pointer place-items-center rounded-full text-muted transition-colors hover:bg-panel-2 hover:text-ink"
                  aria-label="Fechar"
                  autoFocus
                >
                  <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
                    <path d="M6 6l12 12M18 6L6 18" />
                  </svg>
                </button>
              </div>
              <div key={open} className="tm-fade mt-8 flex flex-1 flex-col">
                <svg className="h-10 w-10 text-accent" viewBox="0 0 32 32" fill="currentColor" aria-hidden="true">
                  <path d={QUOTE_MARK} />
                </svg>
                <blockquote className="display mt-6 text-[clamp(1.5rem,2.5vw,2.2rem)] leading-[1.25]">{t.q}</blockquote>
                {p && (
                  <p className="mt-8">
                    <span className="block font-semibold">{t.by}</span>
                    <span className="block text-muted">
                      {p.title} · {p.type}
                    </span>
                  </p>
                )}
              </div>
              <div className="mt-10 flex flex-wrap items-center justify-between gap-5 border-t border-line pt-6">
                {p ? (
                  <Link className="btn btn-ghost" href={`/projectos/${p.slug}`}>
                    Ver o projecto{" "}
                    <span className="arr" aria-hidden="true">
                      →
                    </span>
                  </Link>
                ) : (
                  <span />
                )}
                <div className="flex gap-3">
                  <ArrowButton dir="prev" onClick={() => step(-1)} />
                  <ArrowButton dir="next" onClick={() => step(1)} />
                </div>
              </div>
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}
