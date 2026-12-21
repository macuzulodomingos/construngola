export type Service = {
  slug: string;
  title: string;
  /** One line, for cards and lists. */
  summary: string;
  /** Opening paragraph of the service page. */
  intro: string;
  includes: { title: string; text: string }[];
  /** The point where this kind of job usually goes wrong, and how it is avoided. */
  watch: { title: string; text: string };
  image: string;
  /** Path of a 24×24 line icon. */
  icon: string;
};

export const SERVICES: Service[] = [
  {
    slug: "empreitada-geral",
    title: "Empreitada geral",
    summary: "Uma só equipa a responder por toda a obra, do projecto às chaves.",
    intro:
      "Coordenamos projecto, licenças, equipas e fornecedores. Assina um contrato e fala com uma pessoa, seja qual for o número de especialidades na obra.",
    includes: [
      { title: "Planeamento", text: "Calendário com datas, sequência de trabalhos e encomendas feitas a tempo." },
      { title: "Coordenação de equipas", text: "Estrutura, instalações e acabamentos sob o mesmo encarregado." },
      { title: "Controlo de custos", text: "Orçamento linha a linha, com cada alteração aprovada por escrito." },
      { title: "Entrega", text: "Vistoria conjunta, correcções feitas e documentação organizada." },
    ],
    watch: {
      title: "Onde as obras costumam derrapar",
      text: "Quase sempre entre duas equipas, quando ninguém assume a passagem de uma para a outra. Por isso o encarregado confirma cada fase antes de a seguinte começar.",
    },
    image: "/assets/fotos/obra.webp",
    icon: "M4 20V9l8-5 8 5v11M4 20h16M9 20v-6h6v6M9 10h6",
  },
  {
    slug: "construcao-residencial",
    title: "Construção residencial",
    summary: "Casas por medida em pedra, vidro e madeira, pelo preço que assinou.",
    intro:
      "Desenhamos e construímos casas à medida do terreno e de quem lá vai viver. O preço fica fechado antes da primeira pedra, e as notícias chegam todas as sextas-feiras.",
    includes: [
      { title: "Visita ao terreno", text: "Orientação solar, acessos, declive e aquilo que se pode realmente construir." },
      { title: "Projecto consigo", text: "Plantas discutidas divisão a divisão com os nossos arquitectos." },
      { title: "Materiais escolhidos por si", text: "Vê e toca em cada material antes de ser encomendado." },
      { title: "Garantia por escrito", text: "Dez anos na estrutura e dois anos em tudo o resto." },
    ],
    watch: {
      title: "Onde uma casa costuma encarecer",
      text: "Nas decisões adiadas. Escolher acabamentos a meio da obra obriga a parar e a refazer. Fechamos essas escolhas antes de fixar o preço.",
    },
    image: "/assets/fotos/moradia.webp",
    icon: "M3 11l9-7 9 7M5 10v10h14V10M10 20v-5h4v5",
  },
  {
    slug: "construcao-comercial",
    title: "Construção comercial",
    summary: "Escritórios, lojas e armazéns planeados em função da data de abertura.",
    intro:
      "Num espaço comercial, cada semana de atraso tem um custo. Começamos pela data em que precisa de abrir portas e planeamos a obra de trás para a frente.",
    includes: [
      { title: "Construção nova", text: "Edifícios de escritórios, lojas e armazéns, da fundação à fachada." },
      { title: "Adaptação de interiores", text: "Divisórias, tectos, pavimentos e iluminação prontos a usar." },
      { title: "Instalações técnicas", text: "Electricidade, água, climatização e rede coordenadas num só plano." },
      { title: "Obra por fases", text: "Trabalhos divididos por zonas quando o negócio não pode parar." },
    ],
    watch: {
      title: "Onde a abertura costuma atrasar",
      text: "Nos equipamentos com prazos de entrega longos. Identificamo-los na primeira semana e encomendamo-los antes de serem precisos.",
    },
    image: "/assets/fotos/corredor.webp",
    icon: "M4 21V5l9-2v18M13 8h7v13M2 21h20M7 8h3M7 12h3M7 16h3M16 12h1M16 16h1",
  },
  {
    slug: "remodelacao-e-ampliacao",
    title: "Remodelação e ampliação",
    summary: "Mais espaço e mais luz no edifício que já tem, sem surpresas atrás das paredes.",
    intro:
      "Abrimos divisões, acrescentamos pisos e renovamos interiores. Antes de dar um preço, verificamos a estrutura e as instalações que vão ficar.",
    includes: [
      { title: "Levantamento do existente", text: "Estrutura, canalização e electricidade avaliadas antes do orçamento." },
      { title: "Ampliações", text: "Novas divisões ou pisos ligados com segurança ao que já existe." },
      { title: "Cozinhas e casas de banho", text: "Redes, impermeabilização e acabamentos feitos pela mesma equipa." },
      { title: "Protecção da casa", text: "Zonas isoladas, pó controlado e limpeza no fim de cada dia." },
    ],
    watch: {
      title: "Onde surgem as surpresas",
      text: "Dentro das paredes. Fazemos pequenas aberturas de inspecção antes de fechar o preço, para encontrar os problemas enquanto ainda são baratos.",
    },
    image: "/assets/fotos/remodelacao.webp",
    icon: "M4 20V8h9v12M13 20h7V13h-7M4 20h16M17 3v6M14 6h6M7 12h3M7 16h3",
  },
  {
    slug: "betao-e-fundacoes",
    title: "Betão e fundações",
    summary: "Escavação, fundações e estrutura calculadas para o solo que lá está.",
    intro: "A parte da obra que ninguém vê é a que segura todas as outras. Estudamos o solo primeiro e só depois decidimos a fundação.",
    includes: [
      { title: "Estudo do solo", text: "Capacidade do terreno e nível da água conhecidos antes do cálculo." },
      { title: "Escavação e drenagem", text: "Terreno preparado e água encaminhada para longe do edifício." },
      { title: "Estrutura", text: "Sapatas, lajes, pilares e muros em betão armado." },
      { title: "Registo fotográfico", text: "As armaduras são fotografadas antes de cada betonagem." },
    ],
    watch: {
      title: "Onde uma fundação costuma falhar",
      text: "Na água. Um solo que muda entre a época seca e a das chuvas move a estrutura, por isso a drenagem é desenhada com a fundação, e não depois.",
    },
    image: "/assets/fotos/armadura.webp",
    icon: "M3 8h18M6 8v7M12 8v7M18 8v7M3 15h18v5H3zM8 4h8v4H8z",
  },
  {
    slug: "coberturas-e-fachadas",
    title: "Coberturas e fachadas",
    summary: "Telhados, impermeabilização e revestimentos que aguentam sol e chuva.",
    intro:
      "Construímos e recuperamos coberturas e fachadas. Protegem o edifício da água e do calor, e decidem boa parte do conforto lá dentro.",
    includes: [
      { title: "Coberturas", text: "Planas ou inclinadas, novas ou substituídas, com isolamento térmico." },
      { title: "Impermeabilização", text: "Terraços, caleiras e remates testados com água antes da entrega." },
      { title: "Revestimentos", text: "Pedra, madeira e reboco aplicados sobre uma base bem preparada." },
      { title: "Caixilharia", text: "Vidro e caixilhos escolhidos em função da exposição solar." },
    ],
    watch: {
      title: "Onde a água costuma entrar",
      text: "Nos remates: cantos, caleiras e encontros com paredes. É aí que concentramos a inspecção e o ensaio com água.",
    },
    image: "/assets/fotos/telhado.webp",
    icon: "M2 12l10-7 10 7M5 10v10h14V10M8 13h8M8 16.5h8",
  },
];

export const getService = (slug: string) => SERVICES.find((s) => s.slug === slug);
