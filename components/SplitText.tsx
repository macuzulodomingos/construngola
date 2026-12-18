import { rng } from "@/lib/hero-gates";

/** Heading text for the hero captions: real text for screen readers, animated pieces for the eye. */
export function BlurText({ text }: { text: string }) {
  return (
    <>
      <span className="sr-only">{text}</span>
      <span className="stack" aria-hidden="true">
        <span className="soft">{text}</span>
        <span className="sharp">{text}</span>
      </span>
    </>
  );
}

/** Splits into words, each with a seeded stagger (--th). Words starting with `em` are bold. */
export function SplitWords({ text, em = [], seed }: { text: string; em?: string[]; seed: number }) {
  const r = rng(seed);
  const words = text.split(" ");
  return (
    <>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {words.map((w, i) => {
          const Tag = em.some((e) => w.toLowerCase().startsWith(e)) ? "b" : "span";
          const th = (i / words.length) * 0.5 + r() * 0.04;
          return (
            <Tag key={i} className="w" style={{ "--th": th.toFixed(3) } as React.CSSProperties}>
              {w + (i < words.length - 1 ? " " : "")}
            </Tag>
          );
        })}
      </span>
    </>
  );
}
