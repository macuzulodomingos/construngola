"use client";

import { useEffect, useRef } from "react";
import type { Hero3D } from "@/lib/hero3d";
import { HERO_GATES, clamp, easeOut, heroProgress, smoothstep } from "@/lib/hero-gates";
import { BlurText, SplitWords } from "./SplitText";

type Band = {
  className: string;
  a: number; // progress where the caption arrives
  b: number; // progress where it leaves
  ramp?: number; // how fast its words assemble
  sa: number; // strength of the shadow behind the text
  children: React.ReactNode;
};

const BANDS: Band[] = [
  {
    className: "e-blur",
    a: 0,
    b: 0.26,
    sa: 0.62,
    children: (
      <>
        <p className="kicker mono">Constungola · Casas por medida</p>
        <h1 className="display">
          <BlurText text="Construída para a noite em que chega a casa." />
        </h1>
      </>
    ),
  },
  {
    className: "e-drift",
    a: 0.3,
    b: 0.54,
    ramp: 0.04,
    sa: 0.66,
    children: (
      <>
        <h2 className="display">
          <SplitWords text="Um só preço, fixo." em={["fixo"]} seed={1077} />
        </h2>
        <p className="sub">Assinado antes de a obra começar. Sem surpresas no custo.</p>
      </>
    ),
  },
  {
    className: "e-approach",
    a: 0.58,
    b: 0.8,
    ramp: 0.04,
    sa: 0.66,
    children: (
      <>
        <h2 className="display">
          <span className="line">
            Um construtor <b>a&nbsp;quem pode ligar.</b>
          </span>
        </h2>
        <p className="sub">Todas as sextas-feiras, notícias da obra sem ter de as pedir.</p>
      </>
    ),
  },
  {
    className: "e-rise",
    a: 0.84,
    b: 1,
    ramp: 0.07,
    sa: 0.7,
    children: (
      <>
        <h2 className="display">
          <SplitWords text="A sua casa, exactamente como a imaginou." em={["exactamente"]} seed={1154} />
        </h2>
        <p className="sub">Casas particulares em pedra, vidro e madeira. Construídas por uma pequena equipa.</p>
        <div className="cta-row">
          <a className="btn btn-primary" href="#visit">
            Agendar visita ao terreno <span className="arr" aria-hidden="true">→</span>
          </a>
          <a className="btn btn-ghost" href="#how">
            Ver como construímos
          </a>
        </div>
      </>
    ),
  },
];

export default function Hero() {
  const heroRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const glRef = useRef<HTMLDivElement>(null);
  const loaderRef = useRef<HTMLDivElement>(null);
  const bandRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const hero = heroRef.current!;
    const stage = stageRef.current!;
    const glHost = glRef.current!;
    const loader = loaderRef.current!;

    const bands = BANDS.map((B, i) => ({
      el: bandRefs.current[i]!,
      a: B.a,
      b: B.b,
      ramp: B.ramp ?? 0,
      first: i === 0,
      last: i === BANDS.length - 1,
      op: -1,
      k: -1,
      on: null as boolean | null,
    }));

    let hero3d: Hero3D | null = null;
    let disposed = false;
    let target = 0;
    let shown = 0;
    let rafId: number | null = null;
    let lastTick = 0;
    let heroOnScreen = true;
    let scrubOn = false;
    let heroInit = false;
    let loadK = 0;
    let lastScrolled: boolean | null = null;
    const t0 = performance.now();
    let ringTimer: ReturnType<typeof setInterval> | undefined;
    let watchdog: ReturnType<typeof setTimeout> | undefined;

    // captions fade and assemble with progress; DOM writes only when values really change
    function updateCaptions(p: number) {
      for (const B of bands) {
        const f = Math.min(0.02, (B.b - B.a) / 3);
        const inE = B.first ? 1 : smoothstep(p, B.a, B.a + f);
        const outE = B.last ? 1 : 1 - smoothstep(p, B.b - f, B.b);
        const op = inE * outE;
        const ramp = B.ramp || Math.min(0.025, (B.b - B.a) * 0.35);
        let k = clamp((p - B.a) / ramp, 0, 1);
        if (B.first) k = Math.max(k, loadK);
        if (Math.abs(op - B.op) > 0.004 || (op === 0 && B.op !== 0) || (op === 1 && B.op !== 1)) {
          B.op = op;
          B.el.style.opacity = op.toFixed(3);
        }
        if (Math.abs(k - B.k) > 0.008 || (k === 1 && B.k !== 1) || (k === 0 && B.k !== 0)) {
          B.k = k;
          B.el.style.setProperty("--k", k.toFixed(3));
        }
        const on = op > 0.5;
        if (on !== B.on) {
          B.on = on;
          B.el.classList.toggle("on", on);
        }
      }
      const sc = p > 0.04;
      if (sc !== lastScrolled) {
        lastScrolled = sc;
        stage.classList.toggle("scrolled", sc);
      }
    }

    // eased follow of the scroll position; the loop rests once it has caught up
    function tick(now: number) {
      const dt = Math.min(100, now - (lastTick || now));
      lastTick = now;
      if (loadK < 1) loadK = easeOut(clamp((now - t0) / 1600, 0, 1));
      shown += (target - shown) * (1 - Math.pow(1 - 0.16, dt / 16.667));
      const converged = Math.abs(target - shown) < 0.0005;
      if (converged) shown = target;
      hero3d?.setProgress(shown);
      updateCaptions(shown);
      if (converged && loadK >= 1) {
        rafId = null;
        lastTick = 0;
      } else rafId = requestAnimationFrame(tick);
    }
    const kick = () => {
      if (rafId === null && heroOnScreen && scrubOn) rafId = requestAnimationFrame(tick);
    };
    const onScroll = () => {
      target = heroProgress(hero);
      kick();
    };
    const sync3d = () => hero3d?.setActive(scrubOn && heroOnScreen && !document.hidden);

    const io = new IntersectionObserver((es) => {
      heroOnScreen = es[0].isIntersecting;
      sync3d();
      if (heroOnScreen) kick();
    });
    io.observe(hero);
    document.addEventListener("visibilitychange", sync3d);

    // the 3D scene loads only on this path, so phones and reduced motion never download it
    let failed = false;
    let ready = false;
    const fail = () => {
      if (ready) return;
      failed = true;
      stage.classList.add("video-failed");
    };
    function initHeroOnce() {
      if (heroInit) return;
      heroInit = true;
      let fake = 0;
      ringTimer = setInterval(() => {
        fake += (0.92 - fake) * 0.08;
        loader.style.setProperty("--ld", String(Math.round(126 * (1 - fake))));
      }, 100);
      watchdog = setTimeout(fail, 15000);
      import("@/lib/hero3d")
        .then((m) => {
          if (failed || disposed) return;
          hero3d = m.start({
            host: glHost,
            onReady: () => {
              ready = true;
              clearTimeout(watchdog);
              clearInterval(ringTimer);
              loader.style.setProperty("--ld", "0");
              stage.classList.add("video-ready");
            },
          });
          hero3d.setProgress(shown);
          sync3d();
        })
        .catch(() => {
          clearInterval(ringTimer);
          fail();
        });
    }

    function enableScrub() {
      if (scrubOn) return;
      scrubOn = true;
      initHeroOnce();
      window.addEventListener("scroll", onScroll, { passive: true });
      bands.forEach((b) => {
        b.op = -1;
        b.k = -1;
        b.on = null;
      });
      lastScrolled = null;
      target = shown = heroProgress(hero);
      updateCaptions(shown);
      sync3d();
      onScroll();
    }
    function disableScrub() {
      if (!scrubOn) return;
      scrubOn = false;
      window.removeEventListener("scroll", onScroll);
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
        rafId = null;
        lastTick = 0;
      }
      sync3d();
    }
    const applyHeroMode = () => (HERO_GATES.some((q) => window.matchMedia(q).matches) ? disableScrub() : enableScrub());
    const mqls = HERO_GATES.map((q) => window.matchMedia(q));
    mqls.forEach((m) => m.addEventListener("change", applyHeroMode));
    applyHeroMode();

    return () => {
      disposed = true;
      disableScrub();
      io.disconnect();
      document.removeEventListener("visibilitychange", sync3d);
      mqls.forEach((m) => m.removeEventListener("change", applyHeroMode));
      clearInterval(ringTimer);
      clearTimeout(watchdog);
      hero3d?.dispose();
      hero3d = null;
      stage.classList.remove("video-ready", "video-failed");
    };
  }, []);

  return (
    <section ref={heroRef} id="hero" className="hero" aria-label="Introdução">
      <span id="top" />
      <div ref={stageRef} className="stage">
        <div className="static-bg" aria-hidden="true" />
        <div className="poster" aria-hidden="true" />
        <div ref={glRef} className="gl" aria-hidden="true" inert />
        <div className="scrim" aria-hidden="true" />

        <div className="bands">
          {BANDS.map((B, i) => (
            <div
              key={B.className}
              ref={(el) => {
                bandRefs.current[i] = el;
              }}
              className={`band ${B.className}`}
              style={{ "--sa": B.sa } as React.CSSProperties}
            >
              <div className="band-inner">{B.children}</div>
            </div>
          ))}
        </div>

        <div ref={loaderRef} className="loader" aria-hidden="true">
          <svg className="h-10 w-10 text-accent" viewBox="0 0 48 48">
            <circle cx="24" cy="24" r="20" fill="none" strokeWidth="2" stroke="rgba(237,231,220,.16)" />
            <circle
              className="ring"
              cx="24"
              cy="24"
              r="20"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeDasharray="126"
              transform="rotate(-90 24 24)"
              style={{ strokeDashoffset: "var(--ld,126)", transition: "stroke-dashoffset .2s linear" }}
            />
          </svg>
          <span className="mono">A construir a vista</span>
        </div>
        <div className="cue" aria-hidden="true">
          <span className="mono">Deslize para chegar</span>
          <svg viewBox="0 0 24 24">
            <path d="M6 9l6 6 6-6" fill="none" stroke="currentColor" strokeWidth="1.6" />
          </svg>
        </div>

        <div className="static-hero">
          <p className="mono mb-[18px] text-muted">Constungola · Casas por medida</p>
          <h1 className="display max-w-[12ch] text-[clamp(2.2rem,8vw,3.6rem)]">Construída para a noite em que chega a casa.</h1>
          <p className="mt-[18px] max-w-[34ch] text-[1.1rem]">
            Casas particulares em pedra, vidro e madeira. Um preço fixo, um construtor a quem pode ligar.
          </p>
          <a className="btn btn-primary mt-7" href="#visit">
            Agendar visita ao terreno <span className="arr" aria-hidden="true">→</span>
          </a>
        </div>
      </div>
    </section>
  );
}
