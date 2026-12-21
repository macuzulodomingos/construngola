"use client";

import Image from "next/image";
import { useRef, useState } from "react";

type Props = {
  before: string;
  beforeAlt: string;
  after: string;
  afterAlt: string;
  sizes: string;
  className?: string;
  preload?: boolean;
};

const tag = "pointer-events-none absolute top-4 rounded-md bg-[#15161a] px-3 py-1.5 text-[0.75rem] font-semibold text-white";

/** Two photos of the same view. Drag anywhere, or use the arrow keys on the handle, to reveal one or the other. */
export default function BeforeAfter({ before, beforeAlt, after, afterAlt, sizes, className = "", preload = false }: Props) {
  const box = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState(50);

  const move = (clientX: number) => {
    const r = box.current!.getBoundingClientRect();
    setPos(Math.round(Math.min(100, Math.max(0, ((clientX - r.left) / r.width) * 100)) * 10) / 10);
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    const step = { ArrowLeft: -5, ArrowDown: -5, ArrowRight: 5, ArrowUp: 5, PageDown: -20, PageUp: 20, Home: -100, End: 100 }[e.key];
    if (step === undefined) return;
    e.preventDefault();
    setPos((p) => Math.min(100, Math.max(0, p + step)));
  };

  return (
    <div
      ref={box}
      // pan-y keeps vertical page scrolling on touch screens
      className={`relative touch-pan-y cursor-ew-resize overflow-hidden rounded-xl select-none ${className}`}
      onPointerDown={(e) => {
        if (e.button !== 0) return;
        e.currentTarget.setPointerCapture(e.pointerId);
        move(e.clientX);
      }}
      onPointerMove={(e) => {
        if (e.currentTarget.hasPointerCapture(e.pointerId)) move(e.clientX);
      }}
    >
      <Image className="object-cover" src={after} alt={afterAlt} fill sizes={sizes} draggable={false} preload={preload} />
      <Image
        className="object-cover"
        style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}
        src={before}
        alt={beforeAlt}
        fill
        sizes={sizes}
        draggable={false}
        preload={preload}
      />
      <span className={`${tag} left-4 transition-opacity duration-300 ${pos < 18 ? "opacity-0" : ""}`}>Antes</span>
      <span className={`${tag} right-4 transition-opacity duration-300 ${pos > 82 ? "opacity-0" : ""}`}>Depois</span>

      <div className="pointer-events-none absolute inset-y-0 w-1 -translate-x-1/2 bg-white shadow-[0_0_12px_rgba(0,0,0,.35)]" style={{ left: `${pos}%` }}>
        <div
          role="slider"
          tabIndex={0}
          aria-label="Comparar antes e depois"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round(pos)}
          aria-valuetext={`${Math.round(pos)}% antes`}
          onKeyDown={onKeyDown}
          className="pointer-events-auto absolute top-1/2 left-1/2 grid h-12 w-12 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-[#fc8d3d] text-[#0d274c] focus-visible:rounded-full focus-visible:outline-white"
        >
          <svg className="h-5 w-5" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M7 5l-5 5 5 5M13 5l5 5-5 5" />
          </svg>
        </div>
      </div>
    </div>
  );
}
