export function BrandMark({ className = "h-[30px] w-[30px]" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 64 64" aria-hidden="true">
      <path d="M10 46 32 16l22 30" fill="none" stroke="#ede7dc" strokeWidth="3.5" strokeLinejoin="round" />
      <path d="M19 52h26" stroke="#8fc2b0" strokeWidth="3.5" strokeLinecap="round" />
    </svg>
  );
}

export function Brand() {
  return (
    <a className="flex items-center gap-3 no-underline" href="#top" aria-label="Aldervale, back to top">
      <BrandMark />
      <span className="wide text-base font-semibold uppercase tracking-[0.2em]">Aldervale</span>
    </a>
  );
}

/** The survey line: a dimension line that draws itself when it scrolls into view. */
export function Survey({ label, className = "" }: { label: string; className?: string }) {
  return (
    <div className={`survey ${className}`} aria-hidden="true">
      <svg viewBox="0 0 400 14" preserveAspectRatio="none">
        <path pathLength={1} d="M0 7H400M0 1V13M400 1V13" />
      </svg>
      <span className="lbl">{label}</span>
    </div>
  );
}

export const NAV_LINKS = [
  { href: "#promise", label: "Our promise" },
  { href: "#homes", label: "Homes" },
  { href: "#how", label: "How we build" },
  { href: "#faq", label: "Questions" },
];
