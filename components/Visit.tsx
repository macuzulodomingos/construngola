"use client";

import { useId, useRef, useState } from "react";
import { SERVICES } from "@/lib/content/services";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * Booking form. It only shows a thank-you state for now: nothing is sent anywhere.
 * To make it real, post the form data to a route handler (app/api/visit/route.ts) or a form service in onSubmit.
 */
export default function Visit({ as: H = "h2" }: { as?: "h1" | "h2" }) {
  const uid = useId();
  const [sent, setSent] = useState(false);
  const [invalid, setInvalid] = useState<"name" | "email" | null>(null);
  const nameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const okRef = useRef<HTMLDivElement>(null);

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const name = nameRef.current!;
    const email = emailRef.current!;
    if (!name.value.trim()) {
      setInvalid("name");
      name.focus();
      return;
    }
    if (!EMAIL_RE.test(email.value.trim())) {
      setInvalid("email");
      email.focus();
      return;
    }
    setInvalid(null);
    setSent(true);
    requestAnimationFrame(() => okRef.current?.focus());
  }

  const label = "text-[0.85rem] text-muted";

  return (
    <section id="visit" className="live-scope relative overflow-hidden py-[clamp(100px,16vh,180px)]">
      <div className="absolute inset-0 bg-[url('/assets/hero-ending.jpg')] bg-cover bg-center opacity-[.32]" aria-hidden="true">
        <div className="absolute inset-0 bg-[linear-gradient(180deg,var(--color-canvas)_0%,rgba(13,39,76,.55)_30%,rgba(13,39,76,.7)_70%,var(--color-canvas)_100%)]" />
      </div>
      <div className="wrap relative grid grid-cols-2 items-start gap-[clamp(32px,5vw,80px)] max-[860px]:grid-cols-1">
        <div className="rv">
          <span className="mono part mb-[18px] block text-accent">Visita ao local</span>
          <H className="display h2 part mb-5 max-w-[12ch] [text-shadow:var(--tshadow)]">Vamos ver o local juntos.</H>
          <p className="part max-w-[52ch] text-[1.1rem] text-ink/85">Aceitamos poucas obras de cada vez. Fale-nos um pouco da sua.</p>
        </div>

        <form
          onSubmit={onSubmit}
          noValidate
          className="grid grid-cols-2 gap-[18px] rounded-lg border border-line bg-panel/88 p-[clamp(24px,3vw,40px)] backdrop-blur-[12px] max-[860px]:grid-cols-1"
        >
          {!sent ? (
            <>
              <div className="grid gap-2">
                <label className={label} htmlFor={`${uid}fn`}>O seu nome</label>
                <input ref={nameRef} className="field" id={`${uid}fn`} name="name" autoComplete="name" placeholder="Nome completo" required aria-invalid={invalid === "name" || undefined} />
              </div>
              <div className="grid gap-2">
                <label className={label} htmlFor={`${uid}fe`}>E-mail</label>
                <input ref={emailRef} className="field" id={`${uid}fe`} name="email" type="email" autoComplete="email" placeholder="nome@exemplo.com" required aria-invalid={invalid === "email" || undefined} />
              </div>
              <div className="grid gap-2">
                <label className={label} htmlFor={`${uid}fl`}>Onde fica a obra?</label>
                <input className="field" id={`${uid}fl`} name="land" placeholder="Cidade ou província" />
              </div>
              <div className="grid gap-2">
                <label className={label} htmlFor={`${uid}ft`}>Tipo de obra</label>
                <select className="field" id={`${uid}ft`} name="service" defaultValue="Ainda não sei">
                  {SERVICES.map((s) => (
                    <option key={s.slug}>{s.title}</option>
                  ))}
                  <option>Ainda não sei</option>
                </select>
              </div>
              <div className="col-span-full grid gap-2">
                <label className={label} htmlFor={`${uid}fb`}>Orçamento aproximado</label>
                <select className="field" id={`${uid}fb`} name="budget" defaultValue="Ainda não sei">
                  <option>Menos de 1,5 M</option>
                  <option>De 1,5 M a 3 M</option>
                  <option>Mais de 3 M</option>
                  <option>Ainda não sei</option>
                </select>
              </div>
              <div className="col-span-full grid gap-2">
                <label className={label} htmlFor={`${uid}fm`}>Há algo que devamos saber?</label>
                <textarea className="field min-h-24 resize-y" id={`${uid}fm`} name="message" placeholder="O que quer construir, uma data que tem em mente..." />
              </div>
              <button className="btn btn-primary pulse relative col-span-full justify-self-start" type="submit">
                Agendar a minha visita <span className="arr" aria-hidden="true">→</span>
              </button>
            </>
          ) : (
            <div ref={okRef} className="col-span-full pt-7 pb-2 [animation:pagein_.8s_var(--ease-soft)_both]" role="status" aria-live="polite" tabIndex={-1}>
              <h3 className="wide mb-2 text-[1.4rem] font-semibold">Obrigado.</h3>
              <p className="text-muted">O seu gestor de projecto liga-lhe no prazo de dois dias úteis.</p>
            </div>
          )}
        </form>
      </div>
    </section>
  );
}
