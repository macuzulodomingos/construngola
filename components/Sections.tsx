import Image from "next/image";
import Link from "next/link";
import { Survey } from "./Brand";
import { CardGrid, PostCard, ProjectRow, ServiceCard } from "./Cards";
import { SectionHead, kick } from "./Headings";
import AreaMap from "./AreaMap";
import BackgroundVideo from "./BackgroundVideo";
import Testimonials from "./Testimonials";
import CountUp from "./CountUp";
import { POSTS } from "@/lib/content/posts";
import { PROJECTS } from "@/lib/content/projects";
import { SERVICES } from "@/lib/content/services";

const section = "live-scope relative py-[clamp(70px,11vh,130px)]";

function ArrowLink({
  href,
  kind,
  className = "",
  children,
}: {
  href: string;
  kind: "primary" | "ghost";
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <Link className={`btn btn-${kind} ${className}`} href={href}>
      {children}{" "}
      <span className="arr" aria-hidden="true">
        →
      </span>
    </Link>
  );
}

/* ---------------- services ---------------- */
export function ServicesSection() {
  return (
    <section id="services" className={`${section} tone-paper`}>
      <div className="wrap">
        <SectionHead
          kicker="Serviços"
          title="Da fundação à cobertura."
          text="Construímos de raiz, ampliamos e recuperamos, para famílias e para empresas."
          action={
            <ArrowLink kind="ghost" href="/servicos">
              Todos os serviços
            </ArrowLink>
          }
        />
        <CardGrid>
          {SERVICES.map((s) => (
            <ServiceCard key={s.slug} service={s} />
          ))}
        </CardGrid>
      </div>
    </section>
  );
}

/* ---------------- about, short version ---------------- */
export function AboutTeaser() {
  return (
    <section id="about" className={`${section} tone-white`}>
      <div className="wrap rv grid grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)] gap-6 max-[900px]:grid-cols-1">
        <div className="part flex flex-col rounded-lg border border-line bg-panel p-[clamp(28px,3vw,44px)]">
          <span className={kick}>Sobre nós</span>
          <h2 className="display text-[clamp(1.8rem,2.8vw,2.6rem)]">Uma equipa pequena, do princípio ao fim.</h2>
          <p className="mt-auto pt-10 text-muted">
            Quem visita o terreno é quem acompanha a obra. Trabalhamos com poucos projectos de cada vez, para que cada um tenha um
            encarregado a tempo inteiro.
          </p>
          <ArrowLink kind="primary" href="/sobre" className="mt-7 self-start">
            Conhecer a Constungola
          </ArrowLink>
        </div>
        <figure className="part relative min-h-[420px] overflow-hidden rounded-lg bg-panel max-[900px]:aspect-[4/3] max-[900px]:min-h-0">
          <BackgroundVideo src={encodeURI("/Modern_living_room_construction_…_0965af9a.mp4")} />
        </figure>
      </div>
    </section>
  );
}

/* ---------------- why us ---------------- */
const PILLARS = [
  { n: "01", t: "Preço fixo", p: "Um único valor, assinado antes da primeira pedra. Se mudar, é porque pediu uma alteração." },
  {
    n: "02",
    t: "Uma pessoa, do início ao fim",
    p: "O seu gestor de projecto atende o telefone. A mesma voz, da primeira visita às chaves.",
  },
  {
    n: "03",
    t: "Notícias à sexta-feira",
    p: "Fotografias, progresso e o plano da semana seguinte, todas as sextas-feiras. Nunca terá de andar atrás de nós.",
  },
];

export function WhySection() {
  return (
    <section id="why" className={section}>
      <div className="wrap">
        <SectionHead kicker="Porquê nós" title="Tranquilidade, da primeira pedra às chaves." />
        <div className="rv grid grid-cols-3 gap-5 max-[1000px]:grid-cols-2 max-[640px]:grid-cols-1">
          <figure className="part group relative col-span-2 min-h-[380px] overflow-hidden rounded-xl max-[640px]:col-span-1 max-[640px]:min-h-[260px]">
            <Image
              className="object-cover object-[center_30%] transition-transform duration-[1.2s] ease-soft group-hover:scale-[1.07]"
              src="/assets/fotos/equipa.webp"
              alt="Dois trabalhadores da construção com capacetes amarelos"
              fill
              sizes="(max-width: 1000px) 100vw, 66vw"
            />
            <div
              className="absolute inset-0 bg-[linear-gradient(180deg,transparent_55%,rgba(8,22,44,.55))] opacity-60 transition-opacity duration-700 group-hover:opacity-100"
              aria-hidden="true"
            />
          </figure>
          {/* the hover effects sit on an inner card: the outer `part` already moves for the reveal */}
          {PILLARS.map((x) => (
            <div key={x.n} className="part">
              <div className="group relative flex h-full min-h-[250px] flex-col overflow-hidden rounded-xl border border-line bg-panel p-7 transition-[translate,border-color,box-shadow] duration-500 ease-soft hover:-translate-y-1.5 hover:border-line-strong hover:shadow-[0_22px_44px_-26px_rgba(16,35,63,.45)]">
                <span
                  className="absolute inset-x-0 top-0 h-[3px] origin-left scale-x-0 bg-accent transition-transform duration-700 ease-soft group-hover:scale-x-100"
                  aria-hidden="true"
                />
                <span className="font-mono text-[0.78rem] tracking-[0.14em] text-accent">{x.n}</span>
                <h3 className="wide mt-auto mb-3 pt-8 text-[1.3rem] font-semibold tracking-[-0.01em]">{x.t}</h3>
                <p className="text-muted">{x.p}</p>
              </div>
            </div>
          ))}
          <div className="part tone-orange flex min-h-[250px] flex-col rounded-xl p-7 max-[1000px]:min-h-0 min-[641px]:max-[1000px]:col-span-2">
            <p className="display text-[clamp(2.2rem,3.4vw,3.2rem)] text-amber-50">
              <b>
                <CountUp to={10} /> anos
              </b>
            </p>
            <p className="mt-auto pt-8">
              De garantia na estrutura, e dois anos em tudo o resto. Por escrito, com a mesma equipa a responder.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------- projects ---------------- */
export function ProjectsSection() {
  return (
    <section id="projects" className={`${section} tone-coal`}>
      <div className="wrap">
        <SectionHead
          kicker="Projectos"
          title="O antes e o depois."
          text="Arraste o cursor em cada fotografia para comparar."
          action={
            <ArrowLink kind="ghost" href="/projectos">
              Todos os projectos
            </ArrowLink>
          }
        />
        <div className="grid gap-6">
          {PROJECTS.map((p, i) => (
            <ProjectRow key={p.slug} project={p} stackIndex={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- materials ---------------- */
export function Materials() {
  return (
    <section id="materials" className={`${section} tone-white`}>
      <div className="wrap rv grid grid-cols-[minmax(0,.9fr)_minmax(0,1.1fr)] items-center gap-[clamp(32px,5vw,80px)] max-[860px]:grid-cols-1">
        <div>
          <span className={`${kick} part`}>Materiais</span>
          <h2 className="display h2 part mb-[22px] max-w-[14ch]">Pedra extraída para as suas paredes.</h2>
          <p className="part max-w-[46ch] text-muted">
            Escolhemos cada material consigo, pessoalmente. Calcário local, carvalho que secou durante dois anos, vidro que deixa o calor lá
            fora. Nada é trocado mais tarde por algo mais barato.
          </p>
          <Survey label="Parede de 0,60 m" className="part mt-[34px]" />
        </div>
        <figure className="part sheen relative aspect-[5/4] overflow-hidden rounded-lg max-[860px]:-order-1">
          <Image
            className="object-cover"
            src="/assets/stone.jpg"
            alt="Pormenor de calcário assente à mão junto a uma viga de carvalho oleado, sob a luz suave do fim da tarde"
            fill
            sizes="(max-width: 860px) 100vw, 55vw"
          />
        </figure>
      </div>
    </section>
  );
}

/* ---------------- owners ---------------- */
export function Owners() {
  return (
    <section id="owners" className={`${section} overflow-hidden`}>
      <div className="wrap">
        <SectionHead
          kicker="Clientes"
          title="Palavra de quem já construiu connosco."
          text="Casas, edifícios e escritórios entregues no prazo e no preço combinados. Quem lá vive e trabalha conta como foi."
          action={
            <ArrowLink kind="ghost" href="/projectos">
              Ver os projectos
            </ArrowLink>
          }
        />
      </div>
      <div className="rv">
        <Testimonials />
      </div>
    </section>
  );
}

/* ---------------- areas ---------------- */
export function AreasSection() {
  return (
    <section id="areas" className={`${section} tone-coal`}>
      <div className="wrap">
        <SectionHead
          kicker="Zonas"
          title="Onde construímos."
          action={
            <ArrowLink kind="ghost" href="/zonas">
              Ver as zonas
            </ArrowLink>
          }
        />
        <AreaMap />
      </div>
    </section>
  );
}

/* ---------------- blog ---------------- */
export function BlogSection() {
  return (
    <section id="blog" className={`${section} tone-white`}>
      <div className="wrap">
        <SectionHead
          kicker="Blog"
          title="Para decidir com calma."
          text="Conselhos práticos para ler antes de começar uma obra."
          action={
            <ArrowLink kind="ghost" href="/blog">
              Todos os artigos
            </ArrowLink>
          }
        />
        <CardGrid>
          {POSTS.map((p) => (
            <PostCard key={p.slug} post={p} />
          ))}
        </CardGrid>
      </div>
    </section>
  );
}

/** Closing call on every inner page except the contact page. */
export function CtaSection() {
  return (
    <section className={section}>
      <div className="wrap">
        <div className="rv relative overflow-hidden rounded-lg border border-line bg-panel px-[clamp(24px,5vw,72px)] py-[clamp(48px,9vh,96px)]">
          <Image className="object-cover opacity-25" src="/assets/hero-ending.jpg" alt="" fill sizes="100vw" />
          <div className="part relative">
            <h2 className="display h2 max-w-[16ch]">Vamos ver o local juntos.</h2>
            <p className="mt-5 max-w-[48ch] text-[1.1rem]">Conte-nos o que quer construir. Dizemos-lhe com honestidade o que é possível.</p>
            <ArrowLink kind="primary" href="/contacto" className="mt-8">
              Agendar visita
            </ArrowLink>
          </div>
        </div>
      </div>
    </section>
  );
}
