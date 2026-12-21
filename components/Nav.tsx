"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Brand } from "./Brand";
import NavLink from "./NavLink";
import { NAV_LINKS } from "@/lib/content/site";
import { SERVICES } from "@/lib/content/services";
import { heroProgress, isStaticHero } from "@/lib/hero-gates";

const item = "whitespace-nowrap text-[0.9rem] text-muted no-underline transition-colors duration-300 hover:text-ink aria-[current]:text-ink";

export default function Nav() {
  const [solid, setSolid] = useState(false);
  const [menu, setMenu] = useState(false);
  const [sub, setSub] = useState(false);
  const menuBtn = useRef<HTMLButtonElement>(null);
  const subBtn = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const check = () => {
      // visited pages stay mounted but hidden, so a hero without height belongs to another page
      const hero = document.getElementById("hero");
      const overScene = hero !== null && hero.offsetHeight > 0 && !isStaticHero();
      // over the 3D scene the bar stays clear until the hero is done; elsewhere it turns solid quickly
      setSolid(
        overScene ? heroProgress(hero) > 0.98 || hero.getBoundingClientRect().bottom < window.innerHeight : window.scrollY > 40
      );
    };
    check();
    window.addEventListener("scroll", check, { passive: true });
    window.addEventListener("resize", check);
    return () => {
      window.removeEventListener("scroll", check);
      window.removeEventListener("resize", check);
    };
  }, []);

  useEffect(() => {
    if (!menu && !sub) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      (menu ? menuBtn : subBtn).current?.focus();
      setMenu(false);
      setSub(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [menu, sub]);

  const close = () => {
    setMenu(false);
    setSub(false);
  };

  return (
    <header
      className={`nav fixed inset-x-0 top-0 z-50 flex items-center justify-between gap-6 px-(--pad) py-[18px] max-[480px]:gap-3 ${solid || menu ? "solid tone-white" : ""}`}
    >
      <Brand onClick={close} />

      <nav aria-label="Principal" className="max-[1099px]:hidden">
        <ul className="flex list-none items-center gap-[26px]">
          {NAV_LINKS.map((l) =>
            l.href === "/servicos" ? (
              <li
                key={l.href}
                className="relative flex items-center gap-1"
                onMouseEnter={() => setSub(true)}
                onMouseLeave={() => setSub(false)}
                onBlur={(e) => {
                  if (!e.currentTarget.contains(e.relatedTarget)) setSub(false);
                }}
              >
                <NavLink className={item} href={l.href} onClick={close}>
                  {l.label}
                </NavLink>
                <button
                  ref={subBtn}
                  type="button"
                  className="grid h-7 w-6 cursor-pointer place-items-center text-muted hover:text-ink"
                  aria-label="Lista de serviços"
                  aria-expanded={sub}
                  aria-controls="nav-services"
                  // a mouse already opens the list by hovering; keyboard and touch toggle it
                  onClick={(e) => {
                    const byMouse = e.detail > 0 && window.matchMedia("(hover: hover)").matches;
                    setSub((v) => byMouse || !v);
                  }}
                >
                  <svg className={`h-3 w-3 transition-transform duration-300 ${sub ? "rotate-180" : ""}`} viewBox="0 0 12 12" aria-hidden="true">
                    <path d="M2 4l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.5" />
                  </svg>
                </button>
                <div id="nav-services" className={`absolute top-full -left-5 pt-3 ${sub ? "" : "hidden"}`}>
                  <ul className="grid w-[270px] list-none gap-0.5 rounded-lg border border-line bg-panel p-2 shadow-2xl">
                    {SERVICES.map((s) => (
                      <li key={s.slug}>
                        <NavLink
                          className="block rounded-md px-3 py-2.5 text-[0.9rem] text-muted no-underline hover:bg-panel-2 hover:text-ink aria-[current]:text-ink"
                          href={`/servicos/${s.slug}`}
                          onClick={close}
                        >
                          {s.title}
                        </NavLink>
                      </li>
                    ))}
                  </ul>
                </div>
              </li>
            ) : (
              <li key={l.href}>
                <NavLink className={item} href={l.href}>
                  {l.label}
                </NavLink>
              </li>
            )
          )}
        </ul>
      </nav>

      <div className="flex items-center gap-2">
        <Link className="btn btn-primary" href="/contacto" onClick={close}>
          <span className="whitespace-nowrap">
            Agendar<span className="max-[420px]:hidden"> visita</span>
          </span>
        </Link>
        <button
          ref={menuBtn}
          type="button"
          className="grid h-11 w-11 flex-none cursor-pointer place-items-center rounded-full border border-line-strong min-[1100px]:hidden"
          aria-label={menu ? "Fechar menu" : "Abrir menu"}
          aria-expanded={menu}
          aria-controls="nav-mobile"
          onClick={() => setMenu((v) => !v)}
        >
          <svg className="h-5 w-5" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true">
            <path d={menu ? "M4 4l12 12M16 4L4 16" : "M3 6h14M3 10h14M3 14h14"} />
          </svg>
        </button>
      </div>

      <nav
        id="nav-mobile"
        aria-label="Menu"
        className={`absolute inset-x-0 top-full max-h-[calc(100svh-80px)] overflow-y-auto overscroll-contain border-b border-line bg-canvas px-(--pad) pt-2 pb-8 min-[1100px]:hidden ${menu ? "" : "hidden"}`}
      >
        <ul className="list-none">
          {NAV_LINKS.map((l) => (
            <li key={l.href} className="border-b border-line">
              <NavLink className="wide block py-4 text-[1.15rem] font-semibold no-underline aria-[current]:text-accent" href={l.href} onClick={close}>
                {l.label}
              </NavLink>
              {l.href === "/servicos" && (
                <ul className="list-none pb-3">
                  {SERVICES.map((s) => (
                    <li key={s.slug}>
                      <NavLink
                        className="block py-2.5 pl-4 text-muted no-underline aria-[current]:text-accent"
                        href={`/servicos/${s.slug}`}
                        onClick={close}
                      >
                        {s.title}
                      </NavLink>
                    </li>
                  ))}
                </ul>
              )}
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
