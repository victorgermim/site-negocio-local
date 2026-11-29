import type { Metadata } from "next";
import { bairros, cidadeDe, cidades, contato, marca, nomeComUf, type Pergunta, servicos, URL_BASE } from "@/config/site";

// O que o Google e os assistentes de IA leem além do texto: título e descrição de cada página,
// endereço canônico e os dados estruturados (schema.org) que dizem quem é o negócio, o que ele
// faz e onde atende. Tudo sai de src/config/site.ts.

export { URL_BASE };
export const url = (caminho = "/") => `${URL_BASE}${caminho === "/" ? "" : caminho}`;

/** Imagem de compartilhamento gerada em src/app/opengraph-image.tsx (1200×630). */
export const IMAGEM_PADRAO = { url: "/opengraph-image", width: 1200, height: 630, alt: `${marca.nome}: ${marca.slogan}` };

/** Metadados de uma página interna. O " | <nome>" do título vem do layout. */
export function metadados({
  titulo,
  descricao,
  caminho,
  artigo,
  imagem,
}: {
  titulo: string;
  descricao: string;
  caminho: string;
  artigo?: { publicado: string; atualizado?: string };
  /** Imagem própria da página (a capa de um texto do blog), em 1200×630. */
  imagem?: { src: string; alt: string } | null;
}): Metadata {
  const figura = imagem ? { url: imagem.src, width: 1200, height: 630, alt: imagem.alt } : IMAGEM_PADRAO;
  return {
    title: titulo,
    description: descricao,
    alternates: { canonical: caminho },
    openGraph: {
      title: titulo,
      description: descricao,
      url: caminho,
      siteName: marca.nome,
      locale: "pt_BR",
      images: [figura],
      ...(artigo ? { type: "article", publishedTime: artigo.publicado, modifiedTime: artigo.atualizado ?? artigo.publicado } : { type: "website" }),
    },
    twitter: { card: "summary_large_image", title: titulo, description: descricao, images: [figura.url] },
  };
}

const ID_EMPRESA = `${URL_BASE}/#empresa`;

/** Onde o negócio atende, para o `areaServed`: as cidades e os bairros com página. */
const areaAtendida = [
  ...cidades.map((c) => ({ "@type": "City", name: nomeComUf(c) })),
  ...bairros.map((b) => ({ "@type": "Place", name: `${b.nome}, ${cidadeDe(b.cidade)?.nome ?? ""}` })),
];

const sociais = [contato.instagram, contato.facebook].filter(Boolean);
const { endereco } = contato;

/** O negócio. Entra na página inicial; as outras páginas apontam para ele pelo `@id`. */
export const dadosEmpresa = {
  "@context": "https://schema.org",
  "@type": marca.tipoSchema,
  "@id": ID_EMPRESA,
  name: marca.nome,
  url: URL_BASE,
  logo: url(marca.logo),
  image: url(IMAGEM_PADRAO.url),
  description: marca.descricao,
  telephone: `+${contato.whatsapp}`,
  email: contato.email,
  ...(sociais.length ? { sameAs: sociais } : {}),
  ...(marca.faixaDePreco ? { priceRange: marca.faixaDePreco } : {}),
  address: {
    "@type": "PostalAddress",
    ...(endereco.rua ? { streetAddress: endereco.rua, postalCode: endereco.cep } : {}),
    addressLocality: endereco.cidade,
    addressRegion: endereco.uf,
    addressCountry: "BR",
  },
  openingHoursSpecification: contato.horarioSchema.map((h) => ({ "@type": "OpeningHoursSpecification", dayOfWeek: h.dias, opens: h.abre, closes: h.fecha })),
  areaServed: areaAtendida,
  contactPoint: { "@type": "ContactPoint", contactType: "customer service", telephone: `+${contato.whatsapp}`, email: contato.email, availableLanguage: "pt-BR" },
  makesOffer: servicos.map((s) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: s.nome, description: s.resumo } })),
};

export const dadosSite = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${URL_BASE}/#site`,
  url: URL_BASE,
  name: marca.nome,
  inLanguage: "pt-BR",
  publisher: { "@id": ID_EMPRESA },
};

/** Trilha de navegação. O último item é a própria página. */
export function dadosMigalhas(itens: readonly { nome: string; caminho: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: itens.map((item, i) => ({ "@type": "ListItem", position: i + 1, name: item.nome, item: url(item.caminho) })),
  };
}

export function dadosPerguntas(perguntas: readonly Pergunta[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: perguntas.map((p) => ({ "@type": "Question", name: p.pergunta, acceptedAnswer: { "@type": "Answer", text: p.resposta } })),
  };
}

/** Um serviço prestado num lugar (a cidade principal, por padrão). */
export function dadosServico({ nome, descricao, caminho, lugar = `${endereco.cidade}, ${endereco.uf}` }: { nome: string; descricao: string; caminho: string; lugar?: string }) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: nome,
    serviceType: nome,
    description: descricao,
    url: url(caminho),
    provider: { "@id": ID_EMPRESA },
    areaServed: { "@type": "Place", name: lugar },
  };
}

export function dadosArtigo({ titulo, descricao, caminho, publicado, atualizado, imagem }: { titulo: string; descricao: string; caminho: string; publicado: string; atualizado?: string; imagem?: string | null }) {
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: titulo,
    description: descricao,
    url: url(caminho),
    mainEntityOfPage: url(caminho),
    datePublished: publicado,
    dateModified: atualizado ?? publicado,
    inLanguage: "pt-BR",
    image: url(imagem ?? IMAGEM_PADRAO.url),
    author: { "@id": ID_EMPRESA },
    publisher: { "@id": ID_EMPRESA },
  };
}
