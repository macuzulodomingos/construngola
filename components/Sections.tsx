import Image from "next/image";
import { Brand, NAV_LINKS, Survey } from "./Brand";

const kick = "mono mb-[18px] block text-accent";
const twoColStack = "max-[860px]:grid-cols-1";

/* ---------------- promise ---------------- */
const PILLARS = [
  { n: "01", t: "Preço fixo", p: "Um único valor, assinado antes da primeira pedra. Se mudar, é porque pediu uma alteração." },
  { n: "02", t: "Uma pessoa, do início ao fim", p: "O seu gestor de projecto atende o telefone. A mesma voz, da primeira visita às chaves." },
  { n: "03", t: "Notícias à sexta-feira", p: "Fotografias, progresso e o plano da semana seguinte, todas as sextas-feiras. Nunca terá de andar atrás de nós." },
];

export function PromiseSection() {
  return (
    <section id="promise" className="live-scope relative pt-[clamp(100px,14vh,160px)] pb-[clamp(80px,12vh,140px)]">
      <div className="wrap">
        <div className={`rv mb-14 grid grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)] items-end gap-10 ${twoColStack}`}>
          <h2 className="display h2 part max-w-[14ch]">Tranquilidade, da primeira pedra às chaves.</h2>
          <div className="part">
            <Survey label="12,40 m" />
          </div>
        </div>
        <div className="rv grid grid-cols-3 border-t border-line max-[860px]:grid-cols-1">
          {PILLARS.map((x, i) => (
            <div
              key={x.n}
              className={`pillar part relative pt-9 pr-9 pb-2 max-[860px]:border-b max-[860px]:border-line max-[860px]:px-0 max-[860px]:py-[30px] ${
                i > 0 ? "border-l border-line pl-9 max-[860px]:border-l-0" : ""
              }`}
            >
              <span className={`tick ${i > 0 ? "-left-[5px] max-[860px]:left-0" : "left-0"}`} aria-hidden="true" />
              <span className="font-mono text-[0.72rem] tracking-[0.14em] text-accent">{x.n}</span>
              <h3 className="wide mt-3.5 mb-3 text-[1.3rem] font-semibold tracking-[-0.01em]">{x.t}</h3>
              <p className="max-w-[34ch] text-muted">{x.p}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- the ridge house ---------------- */
export function Homes() {
  const full = "max-[900px]:col-span-full max-[900px]:row-auto";
  return (
    <section id="homes" className="live-scope relative py-[clamp(60px,10vh,120px)]">
      <div className="wrap">
        <div className="rv grid grid-cols-12 items-center gap-6">
          <figure className={`part relative col-[1/9] row-1 aspect-[16/10] overflow-hidden rounded-md ${full}`}>
            <Image
              className="kb h-full w-full object-cover"
              src="/assets/hero-ending.jpg"
              alt="A Casa da Serra à hora azul: uma casa comprida em calcário e vidro, com janelas de luz quente sobre uma piscina serena"
              width={1920}
              height={1080}
              sizes="(max-width: 900px) 100vw, 66vw"
            />
          </figure>
          <div
            className={`part relative z-[2] col-[8/13] row-1 rounded-md border border-line bg-panel/90 p-[clamp(28px,3vw,48px)] backdrop-blur-[10px] ${full} max-[900px]:mx-4 max-[900px]:-mt-[60px]`}
          >
            <span className={kick}>Casa em destaque</span>
            <h2 className="display mb-[18px] text-[clamp(1.9rem,3vw,2.8rem)]">Casa da Serra</h2>
            <p className="max-w-[42ch] text-muted">
              Calcário, carvalho e doze metros de vidro virados para o vale. Catorze meses, do primeiro esboço à noite em que os donos se
              mudaram, pelo preço que assinaram.
            </p>
            <div className="mono mt-[26px] flex flex-wrap gap-x-[22px] gap-y-2 border-t border-line pt-5 text-ink">
              <span>420 m²</span>
              <span>4 quartos</span>
              <span>14 meses</span>
              <span>Pelo preço assinado</span>
            </div>
          </div>
          <div className={`part col-[1/9] row-2 self-start pt-[18px] ${full}`}>
            <Survey label="N 14° E" />
            <p className="mt-2.5 text-[0.9rem] text-muted">
              A sala abre-se por completo para o terraço, e o vale passa a ser a quarta parede.
            </p>
          </div>
          <figure className={`part col-[9/13] row-2 -mt-[12%] aspect-[4/3] overflow-hidden rounded-md ${full} max-[900px]:mt-0`}>
            <Image
              className="h-full w-full object-cover"
              src="/assets/interior.jpg"
              alt="Interior da Casa da Serra: sala em calcário e carvalho com uma parede de vidro ao anoitecer"
              width={1920}
              height={1440}
              sizes="(max-width: 900px) 100vw, 33vw"
            />
          </figure>
        </div>
      </div>
    </section>
  );
}

/* ---------------- materials ---------------- */
export function Materials() {
  return (
    <section id="materials" className="live-scope relative py-[clamp(80px,12vh,140px)]">
      <div className={`wrap rv grid grid-cols-[minmax(0,.9fr)_minmax(0,1.1fr)] items-center gap-[clamp(32px,5vw,80px)] ${twoColStack}`}>
        <div>
          <span className={`${kick} part`}>Materiais</span>
          <h2 className="display h2 part mb-[22px] max-w-[14ch]">Pedra extraída para as suas paredes.</h2>
          <p className="part max-w-[46ch] text-muted">
            Escolhemos cada material consigo, pessoalmente. Calcário local, carvalho que secou durante dois anos, vidro que deixa o calor lá
            fora. Nada é trocado mais tarde por algo mais barato.
          </p>
          <Survey label="Parede de 0,60 m" className="part mt-[34px]" />
        </div>
        <figure className="part sheen relative aspect-[5/4] overflow-hidden rounded-md max-[860px]:-order-1">
          <Image
            className="h-full w-full object-cover"
            src="/assets/stone.jpg"
            alt="Pormenor de calcário assente à mão junto a uma viga de carvalho oleado, sob a luz suave do fim da tarde"
            width={1920}
            height={1536}
            sizes="(max-width: 860px) 100vw, 55vw"
          />
        </figure>
      </div>
    </section>
  );
}

/* ---------------- owners ---------------- */
const QUOTES = [
  { q: "Nunca tivemos de andar atrás deles. O e-mail de sexta-feira era a melhor parte da minha semana.", by: "Cliente, Casa da Serra" },
  { q: "O preço que assinámos foi o preço que pagámos. Não sabia que isso era possível.", by: "Cliente, Casa do Carvalho" },
];

export function Owners() {
  return (
    <section id="owners" className="live-scope relative py-[clamp(80px,12vh,140px)]" aria-label="O que dizem os nossos clientes">
      <div className="wrap">
        <span className={kick}>O que dizem os nossos clientes</span>
        <div className="rv grid grid-cols-12 gap-6">
          {QUOTES.map((x, i) => (
            <figure
              key={x.by}
              className={`part relative pt-10 max-[860px]:col-span-full max-[860px]:mt-0 ${i === 0 ? "col-[1/8]" : "col-[6/13] mt-[70px]"}`}
            >
              <span className="qmark display absolute top-0 left-0 text-[3.5rem] leading-none text-accent opacity-55" aria-hidden="true">
                “
              </span>
              <blockquote className="display text-[clamp(1.4rem,2.3vw,2.1rem)] leading-[1.25]">{x.q}</blockquote>
              <figcaption className="mt-5 text-muted">{x.by}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- footer ---------------- */
export function Footer() {
  return (
    <footer className="border-t border-line pt-14 pb-10 text-[0.92rem] text-muted">
      <div className="wrap">
        <div className="flex flex-wrap items-baseline justify-between gap-7">
          <Brand />
          <nav aria-label="Rodapé">
            <ul className="flex list-none flex-wrap gap-6">
              {[...NAV_LINKS, { href: "#visit", label: "Visita ao terreno" }].map((l) => (
                <li key={l.href}>
                  <a className="no-underline hover:text-ink" href={l.href}>
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <p className="mt-7 max-w-[70ch] text-[0.85rem]">
          A Constungola é uma marca fictícia criada para um projecto de design. Imagens geradas por IA. © 2026 Constungola
        </p>
      </div>
    </footer>
  );
}
