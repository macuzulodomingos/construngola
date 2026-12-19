export function BrandMark({ className = "h-[30px] w-[30px]" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 64 64" aria-hidden="true">
      <path d="M10 46 32 16l22 30" fill="none" stroke="#ede7dc" strokeWidth="3.5" strokeLinejoin="round" />
      <path d="M19 52h26" stroke="#fc8d3d" strokeWidth="3.5" strokeLinecap="round" />
    </svg>
  );
}

export function Brand({ href = "#top" }: { href?: string }) {
  return (
    <a className="flex items-center gap-3 no-underline max-[480px]:gap-2" href={href} aria-label="Constungola, voltar ao início">
      <BrandMark />
      <span className="wide text-base font-semibold uppercase tracking-[0.2em] max-[480px]:text-[0.72rem] max-[480px]:tracking-[0.1em]">Constungola</span>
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
  { href: "#promise", label: "A nossa promessa" },
  { href: "#homes", label: "Casas" },
  { href: "#how", label: "Como construímos" },
  { href: "#faq", label: "Perguntas" },
];
