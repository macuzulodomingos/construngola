"use client";

import { useEffect, useRef, useState } from "react";

const STEPS = [
  { t: "Percorrer o terreno", p: "Visitamos o terreno consigo, ouvimos e dizemos-lhe com honestidade o que ali se pode construir." },
  { t: "Desenhar e fixar o preço", p: "Os nossos arquitectos desenham a casa consigo. Depois, um preço fixo, linha a linha, antes de se construir seja o que for." },
  { t: "Construir, às claras", p: "Um encarregado de obra a tempo inteiro, notícias à sexta-feira e uma obra que pode visitar sempre que quiser." },
  { t: "A noite em que chega a casa", p: "Uma visita guiada, as chaves e uma garantia estrutural de dez anos, por escrito." },
];

type Line = { d: string; delay: number; speed: number; variant?: "thin" | "acc" };
const PLAN_LINES: Line[] = [
  { d: "M40 60H440V220H300V260H40Z", delay: 0, speed: 2.2 },
  { d: "M180 60V150M180 185V260", delay: 0.2, speed: 3 },
  { d: "M300 60V120M300 160V220", delay: 0.3, speed: 3 },
  { d: "M180 150A35 35 0 0 1 215 185M300 120A40 40 0 0 0 340 160", delay: 0.38, speed: 3.4, variant: "thin" },
  { d: "M40 150H120M120 150V260", delay: 0.45, speed: 3 },
  { d: "M60 60H160M200 60H420", delay: 0.55, speed: 3, variant: "acc" },
];
const PLAN_LABELS: [number, number, string][] = [
  [222, 28, "32,00 m"],
  [200, 110, "SALA"],
  [68, 110, "COZINHA"],
  [47, 210, "ESCRITÓRIO"],
  [320, 96, "SUITE"],
  [322, 195, "QUARTOS"],
  [350, 257, "PISCINA"],
];

const HOLD_MS = 2400; // time to fill while held

/** Press and hold: the floor plan draws itself and the four steps light up. Let go early and it drains back. */
export default function HowWeBuild() {
  const planRef = useRef<SVGSVGElement>(null);
  const btnRef = useRef<HTMLButtonElement>(null);
  const [lit, setLit] = useState(0);
  const [done, setDone] = useState(false);

  const s = useRef({ hp: 0, holding: false, raf: null as number | null, last: 0, done: false, lastHp: -1, lit: -1, pinned: false });

  useEffect(() => {
    const st = s.current;
    const plan = planRef.current!;
    const btn = btnRef.current!;

    const render = () => {
      if (Math.abs(st.hp - st.lastHp) > 0.003 || (st.hp === 1 && st.lastHp !== 1) || (st.hp === 0 && st.lastHp !== 0)) {
        st.lastHp = st.hp;
        plan.style.setProperty("--hp", st.hp.toFixed(3));
        btn.style.setProperty("--hp", st.hp.toFixed(3));
      }
      const l = st.done ? 4 : Math.floor(st.hp * 4 + 0.0001);
      if (l !== st.lit) {
        st.lit = l;
        setLit(l);
      }
    };
    const complete = () => {
      st.done = true;
      st.hp = 1;
      setDone(true);
      render();
    };
    const loop = (now: number) => {
      const dt = Math.min(100, now - (st.last || now));
      st.last = now;
      if (st.holding && !st.done) st.hp = Math.min(1, st.hp + dt / HOLD_MS);
      else if (!st.done) st.hp = Math.max(0, st.hp - st.hp * (1 - Math.pow(1 - 0.06, dt / 16.667)) - dt / 9000);
      if (st.hp >= 1 && !st.done) complete();
      render();
      if ((st.holding && !st.done) || (!st.holding && !st.done && st.hp > 0)) st.raf = requestAnimationFrame(loop);
      else {
        st.raf = null;
        st.last = 0;
      }
    };
    const startLoop = () => {
      if (st.raf === null) st.raf = requestAnimationFrame(loop);
    };
    const press = (e?: PointerEvent) => {
      if (st.done) return;
      if (e) {
        try {
          btn.setPointerCapture(e.pointerId);
        } catch {}
      }
      st.holding = true;
      startLoop();
    };
    const release = () => {
      if (!st.holding) return;
      st.holding = false;
      startLoop();
    };
    const onDown = (e: PointerEvent) => {
      e.preventDefault();
      press(e);
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.key === " " || e.key === "Enter") && !e.repeat) {
        e.preventDefault();
        press();
      }
    };
    const onKeyUp = (e: KeyboardEvent) => {
      if (e.key === " " || e.key === "Enter") release();
    };
    const noMenu = (e: Event) => e.preventDefault();

    btn.addEventListener("pointerdown", onDown);
    const ups = ["pointerup", "pointercancel", "lostpointercapture"] as const;
    ups.forEach((ev) => btn.addEventListener(ev, release));
    btn.addEventListener("keydown", onKeyDown);
    btn.addEventListener("keyup", onKeyUp);
    btn.addEventListener("contextmenu", noMenu);

    // reduced motion shows the finished plan; turning it off again resets the interaction
    const rm = window.matchMedia("(prefers-reduced-motion: reduce)");
    const pin = () => {
      if (!st.done) {
        st.pinned = true;
        complete();
      }
      if (st.raf !== null) cancelAnimationFrame(st.raf);
      st.raf = null;
      st.last = 0;
    };
    const unpin = () => {
      if (!st.pinned) return;
      Object.assign(st, { pinned: false, done: false, hp: 0, lastHp: -1, lit: -1 });
      setDone(false);
      render();
    };
    const onRm = (e: MediaQueryListEvent) => (e.matches ? pin() : unpin());
    rm.addEventListener("change", onRm);
    if (rm.matches) pin();
    render();

    return () => {
      btn.removeEventListener("pointerdown", onDown);
      ups.forEach((ev) => btn.removeEventListener(ev, release));
      btn.removeEventListener("keydown", onKeyDown);
      btn.removeEventListener("keyup", onKeyUp);
      btn.removeEventListener("contextmenu", noMenu);
      rm.removeEventListener("change", onRm);
      if (st.raf !== null) cancelAnimationFrame(st.raf);
      st.raf = null;
    };
  }, []);

  return (
    <section
      id="how"
      className="live-scope relative bg-[linear-gradient(180deg,transparent,rgba(19,51,98,.55)_18%,rgba(19,51,98,.55)_82%,transparent)] py-[clamp(100px,14vh,170px)]"
    >
      <div
        className={`wrap grid grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] items-center gap-[clamp(40px,6vw,96px)] max-[900px]:grid-cols-1 ${done ? "complete" : ""}`}
      >
        <div className="rv">
          <div className="part">
            <span className="mono mb-[18px] block text-accent">O método</span>
            <h2 className="display h2 mb-4">Como construímos</h2>
          </div>
          <div className="part relative rounded-md border border-line bg-canvas/60 p-[clamp(18px,3vw,36px)]">
            <svg
              ref={planRef}
              className="plan block h-auto w-full"
              viewBox="0 0 480 320"
              role="img"
              aria-label="Uma planta que se desenha sozinha enquanto mantém o botão premido"
            >
              <g className="plan-grid" aria-hidden="true">
                {[40, 120, 200, 280].map((y) => (
                  <line key={`h${y}`} x1="0" y1={y} x2="480" y2={y} />
                ))}
                {[80, 200, 320, 440].map((x) => (
                  <line key={`v${x}`} x1={x} y1="0" x2={x} y2="320" />
                ))}
              </g>
              {PLAN_LINES.map((l) => (
                <path
                  key={l.d}
                  className={`p ${l.variant ?? ""}`}
                  style={{ "--d": l.delay, "--s": l.speed } as React.CSSProperties}
                  pathLength={1}
                  d={l.d}
                />
              ))}
              <rect className="pool" x="310" y="236" width="130" height="34" rx="2" />
              <path className="p thin" style={{ "--d": 0.62, "--s": 3 } as React.CSSProperties} pathLength={1} d="M310 236H440V270H310Z" />
              <path
                className="p thin"
                style={{ "--d": 0.7, "--s": 3 } as React.CSSProperties}
                pathLength={1}
                d="M40 36H440M40 30V42M440 30V42M462 60V220M456 60H468M456 220H468"
              />
              {PLAN_LABELS.map(([x, y, t]) => (
                <text key={t} x={x} y={y}>
                  {t}
                </text>
              ))}
              <circle className="beacon" cx="440" cy="60" r="4" fill="#fc8d3d" />
            </svg>
            <div className="mt-[22px] flex flex-wrap items-center gap-[18px]">
              <button
                ref={btnRef}
                className={`hold relative inline-flex cursor-pointer items-center gap-3 rounded-full border border-accent py-3.5 pr-[22px] pl-4 text-ink hover:bg-accent/8 ${
                  done ? "bg-accent/12" : "bg-transparent"
                }`}
                type="button"
                aria-describedby="holdnote"
              >
                <svg className="h-[30px] w-[30px] -rotate-90" viewBox="0 0 36 36" aria-hidden="true">
                  <circle cx="18" cy="18" r="15" fill="none" strokeWidth="2.5" stroke="rgba(252,141,61,.25)" />
                  <circle className="hp-fill" cx="18" cy="18" r="15" fill="none" strokeWidth="2.5" strokeLinecap="round" stroke="#fc8d3d" pathLength={1} />
                </svg>
                <span>{done ? "Fundação concluída" : "Prima e mantenha para lançar a fundação"}</span>
              </button>
              <span className="text-[0.9rem] text-muted" id="holdnote">
                {done ? "Quatro passos, uma obra tranquila." : "Mantenha até a planta ficar desenhada."}
              </span>
            </div>
          </div>
        </div>
        <ol className="grid list-none gap-1">
          {STEPS.map((x, i) => (
            <li key={x.t} className={`step grid grid-cols-[48px_minmax(0,1fr)] gap-x-3.5 gap-y-2 border-b border-line py-5 ${i < lit ? "lit" : ""}`}>
              <span className="n pt-[5px] font-mono text-[0.78rem] text-muted">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="wide text-[1.15rem] font-semibold tracking-[-0.01em]">{x.t}</h3>
              <p className="col-start-2 max-w-[44ch] text-muted">{x.p}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
