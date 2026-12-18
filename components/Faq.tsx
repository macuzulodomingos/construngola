"use client";

import { useState } from "react";

const FAQ = [
  {
    q: "Is the price really fixed?",
    a: "Yes. You sign one number before we break ground. It only changes if you ask for a change, and you see the cost of that change before you approve it.",
  },
  {
    q: "What if I change my mind during the build?",
    a: "That happens, and it is fine. Every change comes to you in writing with its price and its effect on the timeline. Nothing goes ahead until you say yes.",
  },
  { q: "How often will I hear from you?", a: "Every Friday, with photos and next week's plan. And your project lead picks up the phone any day of the week." },
  {
    q: "How long does a home take?",
    a: "Most of our homes take twelve to eighteen months from first sketch to keys. We give you a dated schedule with the fixed price.",
  },
  {
    q: "Do you only build on land I already own?",
    a: "No. If you are still looking, we can walk plots with you and tell you what each one would really cost to build on.",
  },
  { q: "What warranty do I get?", a: "Ten years on the structure, two years on everything else, in writing, with the same team answering." },
];

export default function Faq() {
  const [open, setOpen] = useState<Set<number>>(new Set());
  const toggle = (i: number) =>
    setOpen((prev) => {
      const next = new Set(prev);
      if (next.has(i)) next.delete(i);
      else next.add(i);
      return next;
    });

  return (
    <section id="faq" className="live-scope relative py-[clamp(80px,12vh,140px)]">
      <div className="wrap grid grid-cols-[minmax(0,.8fr)_minmax(0,1.2fr)] gap-[clamp(32px,5vw,80px)] max-[860px]:grid-cols-1">
        <div className="rv">
          <span className="mono part mb-[18px] block text-accent">Questions</span>
          <h2 className="display h2 part max-w-[10ch]">Before you call us.</h2>
        </div>
        <div className="border-t border-line">
          {FAQ.map((x, i) => {
            const isOpen = open.has(i);
            return (
              <div key={x.q} className={`qa border-b border-line ${isOpen ? "open" : ""}`}>
                <button
                  type="button"
                  id={`q${i}`}
                  aria-expanded={isOpen}
                  aria-controls={`a${i}`}
                  onClick={() => toggle(i)}
                  className="wide flex w-full cursor-pointer items-baseline justify-between gap-5 border-0 bg-transparent py-6 text-left text-[1.08rem] font-semibold tracking-[-0.01em] transition-colors duration-300 hover:text-accent-hover"
                >
                  {x.q}
                  <span className="pm relative h-3.5 w-3.5 flex-none" aria-hidden="true" />
                </button>
                <div className="qa-a" id={`a${i}`} role="region" aria-labelledby={`q${i}`}>
                  <div>
                    <p className="max-w-[58ch] pb-6 text-muted">{x.a}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
