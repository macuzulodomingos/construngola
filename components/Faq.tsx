"use client";

import { useId, useState } from "react";

const FAQ = [
  {
    q: "O preço é mesmo fixo?",
    a: "Sim. Assina um único valor antes de a obra começar. Só muda se pedir uma alteração, e fica a saber quanto custa antes de a aprovar.",
  },
  {
    q: "E se eu mudar de ideias durante a obra?",
    a: "Acontece, e não há problema. Cada alteração chega-lhe por escrito, com o preço e o impacto no prazo. Nada avança sem o seu sim.",
  },
  { q: "Com que frequência vou ter notícias?", a: "Todas as sextas-feiras, com fotografias e o plano da semana seguinte. E o seu gestor de projecto atende o telefone em qualquer dia da semana." },
  {
    q: "Quanto tempo demora uma obra?",
    a: "Uma casa nova demora normalmente entre doze e dezoito meses, do primeiro esboço às chaves. Uma remodelação depende do estado do edifício. Em todos os casos, entregamos-lhe um calendário com datas, juntamente com o preço fixo.",
  },
  {
    q: "Também fazem obras comerciais e remodelações?",
    a: "Sim. Construímos escritórios, lojas e armazéns, e ampliamos ou recuperamos edifícios existentes. O método e o preço fixo são os mesmos.",
  },
  { q: "Que garantia tenho?", a: "Dez anos na estrutura e dois anos em tudo o resto, por escrito, com a mesma equipa a responder." },
];

export default function Faq() {
  const uid = useId();
  const [open, setOpen] = useState<Set<number>>(new Set());
  const toggle = (i: number) =>
    setOpen((prev) => {
      const next = new Set(prev);
      if (next.has(i)) next.delete(i);
      else next.add(i);
      return next;
    });

  return (
    <section id="faq" className="live-scope tone-paper relative py-[clamp(80px,12vh,140px)]">
      <div className="wrap grid grid-cols-[minmax(0,.8fr)_minmax(0,1.2fr)] gap-[clamp(32px,5vw,80px)] max-[860px]:grid-cols-1">
        <div className="rv">
          <span className="mono part mb-[18px] block text-accent">Perguntas</span>
          <h2 className="display h2 part max-w-[10ch]">Antes de nos ligar.</h2>
        </div>
        <div className="border-t border-line">
          {FAQ.map((x, i) => {
            const isOpen = open.has(i);
            return (
              <div key={x.q} className={`qa border-b border-line ${isOpen ? "open" : ""}`}>
                <button
                  type="button"
                  id={`${uid}q${i}`}
                  aria-expanded={isOpen}
                  aria-controls={`${uid}a${i}`}
                  onClick={() => toggle(i)}
                  className="wide flex w-full cursor-pointer items-baseline justify-between gap-5 border-0 bg-transparent py-6 text-left text-[1.08rem] font-semibold tracking-[-0.01em] transition-colors duration-300 hover:text-accent-hover"
                >
                  {x.q}
                  <span className="pm relative h-3.5 w-3.5 flex-none" aria-hidden="true" />
                </button>
                <div className="qa-a" id={`${uid}a${i}`} role="region" aria-labelledby={`${uid}q${i}`}>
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
