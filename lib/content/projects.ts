export type Project = {
  slug: string;
  title: string;
  type: string;
  /** Slug of the matching service in services.ts. */
  service: string;
  summary: string;
  /** Both photos share the same 4:3 framing, so the slider lines up. */
  before: string;
  beforeAlt: string;
  after: string;
  afterAlt: string;
  facts: string[];
  challenge: string;
  solution: string;
  result: string;
};

/**
 * Sample projects for a fictional brand. The photos come from a free stock library and each pair shows two
 * different buildings with a similar view. Replace them with real photos of the same job, taken from the same spot.
 */
export const PROJECTS: Project[] = [
  {
    slug: "casa-da-baia",
    title: "Casa da Baía",
    type: "Casa por medida",
    service: "construcao-residencial",
    summary: "Da estrutura em betão a uma casa branca, aberta para a piscina.",
    before: "/assets/obras/casa-antes.webp",
    beforeAlt: "Moradia de dois pisos em betão à vista, com um monte de areia à frente",
    after: "/assets/obras/casa-depois.webp",
    afterAlt: "Moradia branca de dois pisos com sala aberta para uma piscina",
    facts: ["420 m²", "4 quartos", "14 meses", "Pelo preço assinado"],
    challenge: "Dar sombra e ventilação a uma casa com muito vidro, num terreno exposto ao sol durante todo o dia.",
    solution: "Avançámos a laje do piso superior sobre a sala, para fazer sombra, e abrimos a casa dos dois lados para o ar circular.",
    result: "A sala prolonga-se até à piscina e mantém-se fresca nas horas de mais calor.",
  },
  {
    slug: "casa-do-carvalho",
    title: "Casa do Carvalho",
    type: "Remodelação",
    service: "remodelacao-e-ampliacao",
    summary: "Uma divisão degradada transformada na sala preferida da família.",
    before: "/assets/obras/sala-antes.webp",
    beforeAlt: "Divisão antiga com paredes degradadas e duas janelas de madeira",
    after: "/assets/obras/sala-depois.webp",
    afterAlt: "Sala clara com duas janelas grandes, sofá cinzento e tapete cor de tijolo",
    facts: ["180 m²", "Interior completo", "7 meses"],
    challenge: "Paredes com humidade, janelas que já não fechavam e uma instalação eléctrica sem condições.",
    solution: "Tratámos a causa da humidade, alargámos os vãos das janelas e refizemos todas as redes antes dos acabamentos.",
    result: "Uma sala seca e luminosa, com vista para o jardim.",
  },
  {
    slug: "edificio-do-miradouro",
    title: "Edifício do Miradouro",
    type: "Edifício residencial",
    service: "empreitada-geral",
    summary: "Da estrutura nua à fachada terminada, com uma só equipa a coordenar.",
    before: "/assets/obras/edificio-antes.webp",
    beforeAlt: "Esquina de um edifício em betão, ainda sem janelas",
    after: "/assets/obras/edificio-depois.webp",
    afterAlt: "Esquina de um edifício residencial terminado, com varandas e toldos",
    facts: ["4 pisos", "12 apartamentos", "20 meses"],
    challenge: "Terminar um edifício com a estrutura feita, mas sem fachada, janelas nem instalações.",
    solution: "Verificámos a estrutura piso a piso e organizámos as equipas de cima para baixo, para ninguém estragar trabalho já feito.",
    result: "Doze apartamentos entregues no mesmo dia, prontos a habitar.",
  },
  {
    slug: "escritorios-da-pedreira",
    title: "Escritórios da Pedreira",
    type: "Espaço comercial",
    service: "construcao-comercial",
    summary: "Um piso vazio convertido num espaço de trabalho cheio de luz.",
    before: "/assets/obras/escritorio-antes.webp",
    beforeAlt: "Piso vazio com paredes por acabar e janelas tapadas",
    after: "/assets/obras/escritorio-depois.webp",
    afterAlt: "Sala de reuniões com paredes de vidro, tecto em betão e cadeiras vermelhas",
    facts: ["650 m²", "2 fases", "9 meses"],
    challenge: "Uma empresa em funcionamento, que não podia fechar portas durante a obra.",
    solution: "Dividimos o trabalho em duas fases e deixámos as tarefas ruidosas para fora do horário de expediente.",
    result: "Escritórios renovados com a equipa sempre a trabalhar no edifício.",
  },
];

export const getProject = (slug: string) => PROJECTS.find((p) => p.slug === slug);
