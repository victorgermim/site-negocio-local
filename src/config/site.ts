// ============================================================================
//  CONFIGURAÇÃO DO SITE: o único arquivo que você precisa trocar.
// ============================================================================
// Marca, cores, contato, serviços, cidades, bairros e perguntas frequentes saem daqui.
// As páginas, o mapa do site (/sitemap.xml), o /llms.txt, os metadados e os dados
// estruturados (JSON-LD) são gerados a partir destas listas.
//
// Todos os dados abaixo são FICTÍCIOS. Troque pelos do seu negócio antes de publicar.
// O logo fica em public/logo.svg e o ícone da aba em src/app/icon.svg.

// ---------------------------------------------------------------------------
//  Marca e contato
// ---------------------------------------------------------------------------

export const marca = {
  nome: "Empresa Exemplo",
  /** Frase curta que acompanha o nome (título da página inicial). */
  slogan: "Serviços para casa com hora marcada e preço combinado antes",
  /** Uma ou duas frases sobre o negócio: entra na descrição do Google e nos dados estruturados. */
  descricao:
    "A Empresa Exemplo faz manutenção elétrica, reparos hidráulicos e pintura para casas e apartamentos da Cidade Exemplo. Orçamento sem custo, visita com hora marcada e garantia do serviço.",
  /** Domínio sem https:// e sem barra no fim. */
  dominio: "www.exemplo.com",
  /** Arquivo do logo em public/. */
  logo: "/logo.svg",
  /**
   * Tipo do negócio para os dados estruturados (schema.org). Exemplos: "LocalBusiness",
   * "HomeAndConstructionBusiness", "Restaurant", "Dentist", "BeautySalon", "AutoRepair".
   */
  tipoSchema: "HomeAndConstructionBusiness",
  /** Faixa de preço que aparece nos dados estruturados. Deixe "" para omitir. */
  faixaDePreco: "$$",
} as const;

export const contato = {
  /** Só números, com o código do país (55) e o DDD. */
  whatsapp: "5511900000000",
  whatsappExibicao: "(11) 90000-0000",
  email: "contato@exemplo.com",
  /** Endereço aberto ao público. Deixe `rua: ""` se o atendimento for só a domicílio. */
  endereco: {
    rua: "Rua Exemplo, 123",
    bairro: "Centro Exemplo",
    cidade: "Cidade Exemplo",
    uf: "SP",
    cep: "00000-000",
  },
  horario: "Segunda a sexta, das 8h às 18h. Sábado, das 8h às 12h.",
  /** Horário no formato do schema.org: dias "Mo,Tu,We,Th,Fr,Sa,Su" e horas "08:00". */
  horarioSchema: [
    { dias: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"], abre: "08:00", fecha: "18:00" },
    { dias: ["Saturday"], abre: "08:00", fecha: "12:00" },
  ],
  /** Redes sociais. Deixe "" no que você não usa: o ícone some do rodapé. */
  instagram: "https://www.instagram.com/exemplo",
  facebook: "https://www.facebook.com/exemplo",
  /** Mensagem que já vai escrita quando a pessoa clica num botão do WhatsApp. */
  mensagemPadrao: "Olá! Vim pelo site e quero um orçamento.",
} as const;

/** Integrações opcionais. Deixe "" para desligar. */
export const integracoes = {
  /** ID do Google Analytics 4 (G-XXXXXXXXXX). Vazio: nenhum script de medição é carregado. */
  googleAnalytics: "",
  /** Código de verificação do Google Search Console (só o valor do content). */
  googleSearchConsole: "",
  /** Código de verificação do Bing Webmaster Tools (msvalidate.01). */
  bing: "",
} as const;

// ---------------------------------------------------------------------------
//  Cores e fontes
// ---------------------------------------------------------------------------
// Viram variáveis CSS no <html> (ver src/app/layout.tsx) e substituem as do tema em
// src/app/globals.css. Use cores em hexadecimal. As fontes são trocadas no layout.

export const cores = {
  /** Fundo do site. */
  fundo: "#0f1115",
  /** Fundo de superfícies um pouco mais claras. */
  superficie: "#1a1d23",
  /** Cor do texto. */
  texto: "#f4f4f2",
  /** Cor de destaque: botões, rótulos, links. */
  destaque: "#2f80ed",
  /** Variante mais escura do destaque, para texto sobre fundo claro. */
  destaqueEscuro: "#1c5fbf",
  /** Texto secundário. */
  apagado: "#9aa0a8",
  apagadoEscuro: "#5c626b",
} as const;

// ---------------------------------------------------------------------------
//  Textos da página inicial
// ---------------------------------------------------------------------------

export const inicio = {
  rotulo: "Cidade Exemplo e região",
  titulo: "Manutenção da sua casa, sem dor de cabeça.",
  resumo:
    "Eletricista, encanador e pintor com hora marcada, orçamento por escrito antes de começar e garantia do serviço. Atendemos a Cidade Exemplo inteira.",
  acao: "Pedir orçamento",
} as const;

/** Passos de "Como funciona", na página inicial e nas páginas de serviço e de lugar. */
export const passos = [
  { titulo: "Você chama", texto: "Manda uma mensagem contando o que precisa, com uma foto se puder." },
  { titulo: "A gente orça", texto: "Você recebe o orçamento por escrito, com prazo e valor fechado." },
  { titulo: "Fazemos o serviço", texto: "No dia e horário combinados, com material e limpeza no fim." },
  { titulo: "Garantia", texto: "Se algo der errado no prazo de garantia, a gente volta sem custo." },
] as const;

/** Diferenciais, na página inicial. */
export const diferenciais = [
  { titulo: "Orçamento sem custo", texto: "Você sabe quanto vai pagar antes de qualquer coisa começar." },
  { titulo: "Hora marcada", texto: "Chegamos no horário combinado. Se houver atraso, você é avisado." },
  { titulo: "Garantia por escrito", texto: "Todo serviço sai com garantia, descrita no orçamento." },
] as const;

// ---------------------------------------------------------------------------
//  Serviços: cada um ganha a página /servicos/<slug>
// ---------------------------------------------------------------------------

export type Pergunta = { pergunta: string; resposta: string };

export type Servico = {
  /** Endereço: /servicos/<slug>. */
  slug: string;
  /** Nome curto, para menus e cartões. */
  nome: string;
  /** O h1 e o título da aba. Diga o serviço e a cidade, como alguém pesquisaria. */
  titulo: string;
  /** Descrição para o Google (até uns 160 caracteres). */
  descricao: string;
  /** A resposta em duas ou três frases: o que é, para quem, como funciona. */
  resumo: string;
  /** O que entra no serviço, item por item. */
  entregas: readonly { titulo: string; texto: string }[];
  perguntas: readonly Pergunta[];
};

export const servicos: readonly Servico[] = [
  {
    slug: "manutencao-eletrica",
    nome: "Manutenção elétrica",
    titulo: "Eletricista na Cidade Exemplo",
    descricao: "Eletricista para casas e apartamentos na Cidade Exemplo: troca de tomadas, disjuntores, chuveiros e iluminação, com orçamento sem custo e garantia.",
    resumo:
      "Troca de tomadas, interruptores, disjuntores e chuveiros, instalação de luminárias e revisão do quadro elétrico. Você recebe o orçamento antes e o serviço sai com garantia.",
    entregas: [
      { titulo: "Tomadas e interruptores", texto: "Troca, instalação de pontos novos e adequação ao padrão atual." },
      { titulo: "Quadro de disjuntores", texto: "Revisão, troca de disjuntores e identificação dos circuitos." },
      { titulo: "Chuveiros e iluminação", texto: "Instalação de chuveiro, luminárias, plafons e fitas de LED." },
    ],
    perguntas: [
      { pergunta: "Vocês cobram a visita?", resposta: "Não. A visita para o orçamento é sem custo. Você só paga se aprovar o serviço." },
      { pergunta: "O serviço tem garantia?", resposta: "Sim. O prazo de garantia vem escrito no orçamento e vale para a mão de obra." },
    ],
  },
  {
    slug: "reparos-hidraulicos",
    nome: "Reparos hidráulicos",
    titulo: "Encanador na Cidade Exemplo",
    descricao: "Encanador na Cidade Exemplo: vazamentos, torneiras, descargas, registros e desentupimento, com hora marcada e orçamento por escrito.",
    resumo: "Conserto de vazamentos, troca de torneiras, registros e descargas, e desentupimento de pias e ralos. Atendimento com hora marcada e orçamento por escrito.",
    entregas: [
      { titulo: "Vazamentos", texto: "Localização e conserto, com o mínimo de quebra possível." },
      { titulo: "Torneiras, registros e descargas", texto: "Troca e regulagem das peças do dia a dia." },
      { titulo: "Desentupimento", texto: "Pias, ralos e vasos sanitários, sem produto que danifique o cano." },
    ],
    perguntas: [
      { pergunta: "Atendem no mesmo dia?", resposta: "Quando há horário livre, sim. Mande uma mensagem e a gente confirma na hora." },
      { pergunta: "Precisa quebrar a parede para achar o vazamento?", resposta: "Nem sempre. Primeiro testamos os pontos mais prováveis; só abrimos onde for necessário." },
    ],
  },
  {
    slug: "pintura-residencial",
    nome: "Pintura residencial",
    titulo: "Pintura residencial na Cidade Exemplo",
    descricao: "Pintura de casas e apartamentos na Cidade Exemplo: paredes, tetos, portas e fachadas, com proteção dos móveis e limpeza no fim.",
    resumo: "Pintura interna e externa, correção de pequenas trincas e textura. A gente protege móveis e piso e entrega o ambiente limpo.",
    entregas: [
      { titulo: "Pintura interna", texto: "Paredes e tetos, com preparação, massa e duas demãos." },
      { titulo: "Pintura externa", texto: "Fachadas, muros e grades, com tinta própria para área externa." },
      { titulo: "Pequenos reparos", texto: "Trincas, furos e manchas corrigidos antes da tinta." },
    ],
    perguntas: [
      { pergunta: "Quem compra a tinta?", resposta: "Como você preferir. Podemos incluir o material no orçamento ou usar o que você já comprou." },
      { pergunta: "Quanto tempo leva para pintar um apartamento?", resposta: "Depende do tamanho e do estado das paredes. O prazo vem escrito no orçamento." },
    ],
  },
];

// ---------------------------------------------------------------------------
//  Onde atende: cada cidade ganha /<cidade> e cada bairro /<cidade>/<bairro>
// ---------------------------------------------------------------------------
// Para o Google não tratar essas páginas como cópias umas das outras, escreva um `texto`
// próprio para cada lugar, falando daquele lugar de verdade.

export type Cidade = {
  /** Endereço: /<slug>. Não use "servicos" nem "blog", que já são páginas do site. */
  slug: string;
  nome: string;
  uf: string;
  /** Parágrafos próprios da cidade. */
  texto: readonly string[];
};

export type Bairro = {
  /** Endereço: /<cidade>/<slug>. */
  slug: string;
  /** `slug` da cidade a que o bairro pertence. */
  cidade: string;
  nome: string;
  /** Preposição antes do nome: "no Centro", "na Vila Exemplo", "em Jardim Exemplo". */
  preposicao: "no" | "na" | "em";
  /** "zona norte", "região central"... Agrupa os bairros na página da cidade. */
  regiao: string;
  /** Parágrafos próprios do bairro. */
  texto: readonly string[];
  /** Pontos de referência ou tipos de imóvel comuns ali (opcional). */
  destaques?: readonly string[];
};

export const cidades: readonly Cidade[] = [
  {
    slug: "cidade-exemplo",
    nome: "Cidade Exemplo",
    uf: "SP",
    texto: [
      "A Empresa Exemplo atende a Cidade Exemplo inteira, do Centro aos bairros residenciais. São casas, apartamentos e pequenos comércios que precisam de um serviço bem feito, no horário combinado.",
      "Escreva aqui um ou dois parágrafos sobre a cidade: como ela é, quais regiões você cobre e o que muda no atendimento de um lugar para outro.",
    ],
  },
];

export const bairros: readonly Bairro[] = [
  {
    slug: "centro-exemplo",
    cidade: "cidade-exemplo",
    nome: "Centro Exemplo",
    preposicao: "no",
    regiao: "região central",
    texto: [
      "O Centro Exemplo mistura prédios antigos, apartamentos e lojas. Instalação elétrica e encanamento com muitos anos de uso pedem revisão com mais frequência.",
      "Substitua este texto por algo que só valha para este bairro: o tipo de imóvel, as ruas principais, o que os moradores mais pedem.",
    ],
    destaques: ["Apartamentos", "Pequenos comércios", "Casas antigas"],
  },
  {
    slug: "jardim-exemplo",
    cidade: "cidade-exemplo",
    nome: "Jardim Exemplo",
    preposicao: "no",
    regiao: "zona sul",
    texto: [
      "O Jardim Exemplo é um bairro residencial, com casas térreas e sobrados. Os pedidos mais comuns são pintura externa, troca de chuveiro e conserto de vazamento.",
      "Troque por um texto próprio deste bairro.",
    ],
    destaques: ["Casas térreas", "Sobrados"],
  },
  {
    slug: "vila-exemplo",
    cidade: "cidade-exemplo",
    nome: "Vila Exemplo",
    preposicao: "na",
    regiao: "zona norte",
    texto: [
      "A Vila Exemplo tem condomínios novos e ruas comerciais. Muita gente chama para instalar luminárias e ajustar a parte elétrica depois da mudança.",
      "Troque por um texto próprio deste bairro.",
    ],
    destaques: ["Condomínios", "Apartamentos novos"],
  },
  {
    slug: "parque-exemplo",
    cidade: "cidade-exemplo",
    nome: "Parque Exemplo",
    preposicao: "no",
    regiao: "zona leste",
    texto: [
      "O Parque Exemplo cresceu nos últimos anos, com casas em reforma e ampliação. Pintura e revisão elétrica costumam vir juntas.",
      "Troque por um texto próprio deste bairro.",
    ],
  },
];

// ---------------------------------------------------------------------------
//  Perguntas frequentes da página inicial
// ---------------------------------------------------------------------------

export const perguntasGerais: readonly Pergunta[] = [
  { pergunta: "Quais regiões vocês atendem?", resposta: "A Cidade Exemplo inteira. Os bairros com página própria estão no fim desta página, mas atendemos também os outros." },
  { pergunta: "Como peço um orçamento?", resposta: "Mande uma mensagem pelo WhatsApp contando o que precisa, com uma foto se puder. A gente responde com o orçamento ou marca uma visita." },
  { pergunta: "Quais formas de pagamento vocês aceitam?", resposta: "Pix, cartão de débito e de crédito. Em serviços maiores, dá para combinar o pagamento em etapas." },
  { pergunta: "O serviço tem garantia?", resposta: "Sim. Todo serviço tem garantia da mão de obra, com o prazo escrito no orçamento." },
];

// ---------------------------------------------------------------------------
//  Utilitários (não precisa mexer)
// ---------------------------------------------------------------------------

export const URL_BASE = `https://${marca.dominio}`;

export function linkWhatsApp(texto: string = contato.mensagemPadrao) {
  const base = `https://wa.me/${contato.whatsapp}`;
  return texto ? `${base}?text=${encodeURIComponent(texto)}` : base;
}

export const servicoDe = (slug: string) => servicos.find((s) => s.slug === slug);
export const cidadeDe = (slug: string) => cidades.find((c) => c.slug === slug);
export const bairrosDe = (cidade: string) => bairros.filter((b) => b.cidade === cidade);
export const bairroDe = (cidade: string, slug: string) => bairros.find((b) => b.cidade === cidade && b.slug === slug);
export const caminhoDoBairro = (b: Bairro) => `/${b.cidade}/${b.slug}`;
/** "no Centro Exemplo", "na Vila Exemplo". */
export const noBairro = (b: Bairro) => `${b.preposicao} ${b.nome}`;
/** "Manutenção elétrica, reparos hidráulicos e pintura residencial": os serviços numa frase. */
export function listaDeServicos() {
  const nomes = servicos.map((s, i) => (i === 0 ? s.nome : s.nome.charAt(0).toLowerCase() + s.nome.slice(1)));
  return nomes.length > 1 ? `${nomes.slice(0, -1).join(", ")} e ${nomes[nomes.length - 1]}` : (nomes[0] ?? "");
}
/** "Cidade Exemplo, SP". */
export const nomeComUf = (c: Cidade) => `${c.nome}, ${c.uf}`;
