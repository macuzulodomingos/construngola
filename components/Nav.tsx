"use client";

import { useEffect, useState } from "react";
import { Brand, NAV_LINKS } from "./Brand";
import { heroProgress, isStaticHero } from "@/lib/hero-gates";

export default function Nav() {
  const [solid, setSolid] = useState(false);

  useEffect(() => {
    const check = () => {
      const hero = document.getElementById("hero");
      if (!hero) return;
      // over the 3D scene the bar stays clear until the hero is done; elsewhere it turns solid quickly
      const s = isStaticHero()
        ? window.scrollY > 40
        : heroProgress(hero) > 0.98 || hero.getBoundingClientRect().bottom < window.innerHeight;
      setSolid(s);
    };
    check();
    window.addEventListener("scroll", check, { passive: true });
    window.addEventListener("resize", check);
    return () => {
      window.removeEventListener("scroll", check);
      window.removeEventListener("resize", check);
    };
  }, []);

  return (
    <header className={`nav fixed inset-x-0 top-0 z-50 flex items-center justify-between gap-6 max-[480px]:gap-3 px-(--pad) py-[18px] ${solid ? "solid" : ""}`}>
      <Brand />
      <nav aria-label="Principal">
        <ul className="hidden list-none items-baseline gap-[30px] min-[1001px]:flex">
          {NAV_LINKS.map((l) => (
            <li key={l.href}>
              <a className="whitespace-nowrap text-[0.9rem] text-muted no-underline transition-colors duration-300 hover:text-ink" href={l.href}>
                {l.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
      <a className="btn btn-primary" href="#visit">
        <span className="whitespace-nowrap">
          Agendar<span className="max-[420px]:hidden"> visita</span>
          <span className="max-[1199px]:hidden"> ao terreno</span>
        </span>
      </a>
    </header>
  );
}
