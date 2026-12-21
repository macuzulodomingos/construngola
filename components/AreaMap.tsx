"use client";

import { useState } from "react";
import { AREAS } from "@/lib/content/areas";
import { CITY_XY, LAT_Y, LON_X, MAP_H, MAP_W, PROVINCES, PX_PER_KM } from "@/lib/content/angola-map";

const SERVED = new Set(AREAS.map((a) => a.name));
const SCALE_KM = 200;

/**
 * The provinces we build in, on a map of Angola, beside a list of them.
 * Pointing at a province or at its line in the list lights up both.
 */
export default function AreaMap({ as: H = "h3" }: { as?: "h2" | "h3" }) {
  const [active, setActive] = useState<string | null>(null);

  return (
    <div className="rv grid grid-cols-[minmax(0,5fr)_minmax(0,7fr)] items-center gap-[clamp(32px,5vw,80px)] max-[900px]:grid-cols-1">
      <ol className="list-none border-t border-line" onMouseLeave={() => setActive(null)}>
        {AREAS.map((a, i) => {
          const on = active === a.name;
          return (
            <li
              key={a.name}
              className="part relative grid cursor-default grid-cols-[auto_1fr] gap-x-6 border-b border-line py-6"
              onMouseEnter={() => setActive(a.name)}
            >
              <span
                className={`absolute top-[-1px] left-0 h-[2px] bg-accent transition-[width] duration-500 ease-soft ${on ? "w-full" : "w-0"}`}
                aria-hidden="true"
              />
              <span className={`mono pt-2 transition-colors duration-300 ${on ? "text-accent" : "text-muted"}`}>
                {String(i + 1).padStart(2, "0")}
              </span>
              <div>
                <H className="display text-[clamp(1.4rem,2.2vw,2rem)]">{a.name}</H>
                <p className="mono mt-1.5 text-accent">Base em {a.city}</p>
                <p className="mt-2 max-w-[44ch] text-muted">{a.text}</p>
              </div>
            </li>
          );
        })}
      </ol>

      <figure className="part relative rounded-2xl border border-line bg-panel p-[clamp(14px,2vw,28px)] max-[900px]:-order-1">
        <div className="mono mb-3 flex justify-between text-muted">
          <span>Angola</span>
          <span>{AREAS.length} províncias</span>
        </div>
        <svg
          className="block h-auto max-h-[70svh] w-full"
          viewBox={`0 0 ${MAP_W} ${MAP_H}`}
          role="img"
          aria-label={`Mapa de Angola com as províncias onde construímos: ${AREAS.map((a) => a.name).join(", ")}.`}
          onMouseLeave={() => setActive(null)}
        >
          {/* graticule */}
          <g className="stroke-line" strokeWidth="1" strokeDasharray="2 6" fill="none" aria-hidden="true">
            {LON_X.map(([, x]) => (
              <line key={`x${x}`} x1={x} x2={x} y1={0} y2={MAP_H} />
            ))}
            {LAT_Y.map(([, y]) => (
              <line key={`y${y}`} x1={0} x2={MAP_W} y1={y} y2={y} />
            ))}
          </g>
          <g className="fill-muted font-mono text-[24px] tracking-[0.08em] opacity-70" aria-hidden="true">
            {LON_X.slice(0, -1).map(([deg, x]) => (
              <text key={deg} x={x + 6} y={MAP_H - 10}>
                {deg}°E
              </text>
            ))}
            {LAT_Y.slice(0, -1).map(([deg, y]) => (
              <text key={deg} x={MAP_W - 8} y={y - 8} textAnchor="end">
                {-deg}°S
              </text>
            ))}
          </g>

          {/* provinces */}
          <g strokeLinejoin="round">
            {PROVINCES.map((p) => {
              const served = SERVED.has(p.name);
              const on = active === p.name;
              const fill = !served
                ? "fill-ink/[0.06]"
                : on
                  ? "fill-accent"
                  : active
                    ? "fill-accent/35"
                    : "fill-accent/70";
              return (
                <path
                  key={p.name}
                  d={p.d}
                  className={`${fill} stroke-canvas transition-[fill] duration-300 ${served ? "cursor-pointer" : ""}`}
                  strokeWidth={served ? 2 : 1.4}
                  onMouseEnter={served ? () => setActive(p.name) : undefined}
                >
                  <title>{p.name}</title>
                </path>
              );
            })}
          </g>

          {/* cities */}
          {AREAS.map((a) => {
            const [x, y] = CITY_XY[a.city];
            const on = active === a.name;
            return (
              <g key={a.city} className="pointer-events-none" aria-hidden="true">
                <circle className="map-ping fill-none stroke-ink" cx={x} cy={y} r={20} strokeWidth={2.5} />
                <circle className="fill-ink stroke-panel" cx={x} cy={y} r={on ? 13 : 9} strokeWidth={3} style={{ transition: "r .3s" }} />
                <text
                  x={x + 24}
                  y={y + 10}
                  className={`font-mono text-[30px] tracking-[0.1em] uppercase transition-[fill] duration-300 ${on ? "fill-ink" : "fill-ink/75"}`}
                  paintOrder="stroke"
                  stroke="var(--color-panel)"
                  strokeWidth={9}
                >
                  {a.city}
                </text>
              </g>
            );
          })}

          {/* ocean, north arrow and scale */}
          <text
            className="fill-muted font-mono text-[26px] tracking-[0.5em] opacity-60"
            transform={`translate(52 ${MAP_H * 0.72}) rotate(-90)`}
            aria-hidden="true"
          >
            OCEANO ATLÂNTICO
          </text>
          <g className="fill-ink" transform={`translate(${MAP_W - 70} 60)`} aria-hidden="true">
            <path d="M0 -34 L13 16 L0 6 L-13 16 Z" />
            <text className="font-mono text-[26px]" y={48} textAnchor="middle">
              N
            </text>
          </g>
          <g transform={`translate(${MAP_W - 60 - SCALE_KM * PX_PER_KM} ${MAP_H - 60})`} aria-hidden="true">
            <rect className="fill-ink" width={(SCALE_KM * PX_PER_KM) / 2} height={8} />
            <rect className="fill-none stroke-ink" x={(SCALE_KM * PX_PER_KM) / 2} width={(SCALE_KM * PX_PER_KM) / 2} height={8} />
            <text className="fill-muted font-mono text-[22px]" y={-12}>
              0
            </text>
            <text className="fill-muted font-mono text-[22px]" x={SCALE_KM * PX_PER_KM} y={-12} textAnchor="end">
              {SCALE_KM} km
            </text>
          </g>
        </svg>
        <figcaption className="mt-3 flex items-center gap-2.5 text-[0.85rem] text-muted">
          <span className="inline-block h-3 w-3 rounded-[3px] bg-accent/70" aria-hidden="true" />
          Províncias onde construímos
        </figcaption>
      </figure>
    </div>
  );
}
