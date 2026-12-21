export type Post = {
  slug: string;
  title: string;
  topic: string;
  summary: string;
  image: string;
  alt: string;
  sections: { title: string; text: string[] }[];
};

/** Sample articles. Have a technician review them before publishing a real site. */
export const POSTS: Post[] = [
  {
    slug: "remodelar-ou-construir-de-novo",
    title: "Remodelar ou construir de novo?",
    topic: "Decisões",
    summary: "Três perguntas que ajudam a decidir antes de gastar dinheiro em projectos.",
    image: "/assets/fotos/remodelacao.webp",
    alt: "Interior de uma casa em remodelação, com ferramentas e paredes por acabar",
    sections: [
      {
        title: "A estrutura está saudável?",
        text: [
          "É a primeira pergunta, porque muda todas as outras. Se as fundações, os pilares e as lajes estão em bom estado, remodelar aproveita aquilo que já pagou.",
          "Se a estrutura precisa de reforços em muitos pontos, a diferença de custo para uma construção nova encolhe depressa. Só uma avaliação técnica no local responde com segurança.",
        ],
      },
      {
        title: "A planta serve a sua vida?",
        text: [
          "Deitar abaixo uma divisória é simples. Mudar escadas, casas de banho e a altura dos tectos já não é.",
          "Desenhe a planta de que precisa e compare-a com a que tem. Quanto mais paredes estruturais tiverem de mudar, mais sentido faz começar de novo.",
        ],
      },
      {
        title: "O que permite o terreno?",
        text: [
          "As regras de construção podem ter mudado desde que o edifício foi feito. Uma construção nova pode ser obrigada a ocupar menos área do que a actual.",
          "Confirme isso junto das autoridades locais antes de demolir seja o que for.",
        ],
      },
    ],
  },
  {
    slug: "como-ler-um-orcamento",
    title: "Como ler um orçamento de construção",
    topic: "Custos",
    summary: "O que deve estar escrito, o que costuma faltar e como comparar propostas.",
    image: "/assets/fotos/plantas.webp",
    alt: "Plantas de um edifício sobre uma mesa",
    sections: [
      {
        title: "Procure quantidades, não só totais",
        text: [
          "Uma linha que diz apenas “alvenarias” não se consegue comparar. Um bom orçamento indica a quantidade, o material e o preço de cada trabalho.",
          "Com quantidades, percebe se uma proposta é mais barata porque a empresa é eficiente ou porque se esqueceu de alguma coisa.",
        ],
      },
      {
        title: "Leia as exclusões",
        text: [
          "Licenças, ligações às redes, muros, arranjos exteriores e limpeza final ficam muitas vezes de fora. Pergunte por cada um deles.",
          "Peça que as exclusões fiquem por escrito, mesmo as que parecem óbvias.",
        ],
      },
      {
        title: "Combine as alterações antes de começar",
        text: [
          "Vai querer mudar alguma coisa durante a obra. O contrato deve dizer como se calcula o preço de uma alteração e quem a aprova.",
          "A regra mais segura é simples: nenhuma alteração avança sem preço, prazo e assinatura.",
        ],
      },
    ],
  },
  {
    slug: "sinais-de-alerta-no-edificio",
    title: "Sinais de alerta num edifício",
    topic: "Manutenção",
    summary: "Fissuras, manchas e portas presas: o que observar e quando chamar um técnico.",
    image: "/assets/fotos/fissura.webp",
    alt: "Fissura comprida numa parede cinzenta",
    sections: [
      {
        title: "Sinais na estrutura",
        text: [
          "Fissuras na diagonal, sobretudo junto a portas e janelas, ou fissuras que continuam a abrir. Marque as pontas a lápis, com a data, para ver se crescem.",
          "Portas e janelas que começam a prender podem indicar que o edifício se está a mover.",
        ],
      },
      {
        title: "Sinais de água",
        text: [
          "Manchas que regressam depois de pintar, reboco que se solta e cheiro a humidade. Pintar por cima esconde o problema sem o resolver.",
          "Num terraço, água que fica parada depois da chuva mostra que a pendente ou o escoamento falharam.",
        ],
      },
      {
        title: "Quando agir",
        text: [
          "Ferro à vista no betão, pavimentos que cedem ou fissuras que crescem de semana para semana pedem uma avaliação técnica imediata.",
          "Se suspeitar de perigo, afaste as pessoas da zona antes de mais nada.",
        ],
      },
    ],
  },
];

export const getPost = (slug: string) => POSTS.find((p) => p.slug === slug);
