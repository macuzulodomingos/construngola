import Link from "next/link";
import { Brand } from "./Brand";
import { NAV_LINKS } from "@/lib/content/site";
import { SERVICES } from "@/lib/content/services";

const link = "inline-block py-1 no-underline hover:text-ink";

export default function Footer() {
  return (
    <footer className="tone-coal pt-16 pb-10 text-[0.92rem]">
      <div className="wrap text-muted">
        <div className="grid grid-cols-[1.4fr_1fr_1fr] gap-10 max-[860px]:grid-cols-2 max-[480px]:grid-cols-1">
          <div className="max-[860px]:col-span-full">
            <div className="text-ink">
              <Brand />
            </div>
            <p className="mt-5 max-w-[34ch]">Casas, espaços comerciais e remodelações. Um preço fixo e um construtor a quem pode ligar.</p>
          </div>
          <nav aria-label="Páginas">
            <p className="mono mb-3 text-ink">Páginas</p>
            <ul className="list-none">
              {NAV_LINKS.map((l) => (
                <li key={l.href}>
                  <Link className={link} href={l.href}>
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <nav aria-label="Serviços">
            <p className="mono mb-3 text-ink">Serviços</p>
            <ul className="list-none">
              {SERVICES.map((s) => (
                <li key={s.slug}>
                  <Link className={link} href={`/servicos/${s.slug}`}>
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <p className="mt-10 max-w-[70ch] border-t border-line pt-7 text-[0.85rem]">
          A Constungola é uma marca fictícia criada para um projecto de design. Os projectos e testemunhos são ilustrativos. As
          fotografias são do Unsplash ou geradas por IA. © 2026 Constungola
        </p>
      </div>
    </footer>
  );
}
