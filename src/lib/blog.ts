import fs from "node:fs";
import path from "node:path";
import { Marked } from "marked";
import { inicio, linkWhatsApp, type Pergunta } from "@/config/site";
import { asset } from "./asset";

// O blog: cada texto é um arquivo .md em conteudo/blog. O nome do arquivo vira o endereço
// (/blog/<nome>) e o cabeçalho entre `---` traz título, descrição e data.
// Para publicar um texto novo, basta criar o arquivo: a lista, o mapa do site e os links saem daqui.
// A capa é public/blog/<nome>.webp (1600×900), com public/blog/<nome>.jpg (1200×630) para o
// compartilhamento. Roda só no servidor, na hora do build.
//
// Dentro do texto:
//   - link que começa com http abre em outra aba;
//   - cada `## título` ganha uma âncora e entra no índice lateral;
//   - uma linha só com [[contato]] vira a chamada para pedir orçamento no WhatsApp.

const PASTA = path.join(process.cwd(), "conteudo", "blog");
const CAPAS = path.join(process.cwd(), "public", "blog");

export type Texto = {
  slug: string;
  titulo: string;
  descricao: string;
  /** AAAA-MM-DD. */
  data: string;
  atualizado?: string;
  /** Slug do serviço a que o texto se liga (ver `servicos` em src/config/site.ts). */
  servico?: string;
  /** Endereço da capa, ou null se o arquivo não existe. */
  capa: string | null;
  /** A mesma capa no formato de compartilhamento (og:image). */
  capaSocial: string | null;
  capaAlt: string;
  /** Minutos de leitura, a 200 palavras por minuto. */
  leitura: number;
  html: string;
  /** Os `## títulos` do texto, para o índice lateral. */
  secoes: { id: string; titulo: string }[];
  /** Tiradas da seção "Perguntas frequentes" do texto, para os dados estruturados. */
  perguntas: Pergunta[];
};

/** Separa o cabeçalho (linhas `chave: valor` entre `---`) do corpo do texto. */
function separar(bruto: string) {
  const achado = /^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/.exec(bruto);
  if (!achado) return { campos: {} as Record<string, string>, corpo: bruto };
  const campos: Record<string, string> = {};
  for (const linha of achado[1].split(/\r?\n/)) {
    const i = linha.indexOf(":");
    if (i > 0) campos[linha.slice(0, i).trim()] = linha.slice(i + 1).trim().replace(/^"(.*)"$/, "$1");
  }
  return { campos, corpo: achado[2] };
}

const semMarcacao = (md: string) =>
  md
    .replace(/\[\[contato\]\]/g, "")
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .replace(/[*_`>#]/g, "")
    .replace(/\s+/g, " ")
    .trim();

const ancora = (titulo: string) =>
  titulo
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

/** A chamada que entra no lugar de [[contato]]. É HTML puro porque vai no meio do texto convertido. */
const chamada = (mensagem: string) =>
  `<aside class="prosa-chamada"><p><strong>Prefere que a gente resolva?</strong> Conte o que você precisa e receba o orçamento sem custo.</p><a class="prosa-botao" href="${linkWhatsApp(mensagem)}" target="_blank" rel="noopener">${inicio.acao}</a></aside>`;

function converter(corpo: string, titulo: string) {
  const secoes: Texto["secoes"] = [];
  const md = new Marked({
    renderer: {
      heading({ tokens, depth, text }) {
        const html = this.parser.parseInline(tokens);
        if (depth !== 2) return `<h${depth}>${html}</h${depth}>\n`;
        const id = ancora(semMarcacao(text));
        secoes.push({ id, titulo: semMarcacao(text) });
        return `<h2 id="${id}">${html}</h2>\n`;
      },
      link({ href, tokens }) {
        const html = this.parser.parseInline(tokens);
        const deFora = /^https?:\/\//.test(href);
        return `<a href="${href}"${deFora ? ' target="_blank" rel="noopener noreferrer"' : ""}>${html}</a>`;
      },
    },
  });
  const html = md.parse(corpo, { async: false }).replace(/<p>\[\[contato\]\]<\/p>/g, chamada(`Olá! Li "${titulo}" no blog e quero um orçamento.`));
  return { html, secoes };
}

/** Cada `### pergunta` dentro de "## Perguntas frequentes", com o texto que vem embaixo como resposta. */
function perguntasDe(corpo: string): Pergunta[] {
  const secao = /^## Perguntas frequentes\s*$([\s\S]*?)(?=^## |(?![\s\S]))/m.exec(corpo)?.[1];
  if (!secao) return [];
  return secao
    .split(/^### /m)
    .slice(1)
    .map((bloco) => {
      const [pergunta, ...resto] = bloco.split(/\r?\n/);
      return { pergunta: pergunta.trim(), resposta: semMarcacao(resto.join(" ")) };
    })
    .filter((p) => p.pergunta && p.resposta);
}

function ler(arquivo: string): Texto {
  const { campos, corpo } = separar(fs.readFileSync(path.join(PASTA, arquivo), "utf8"));
  const slug = arquivo.replace(/\.md$/, "");
  const titulo = campos.titulo ?? arquivo;
  const tem = (ext: string) => (fs.existsSync(path.join(CAPAS, `${slug}.${ext}`)) ? asset(`/blog/${slug}.${ext}`) : null);
  return {
    slug,
    titulo,
    descricao: campos.descricao ?? "",
    data: campos.data ?? "",
    atualizado: campos.atualizado,
    servico: campos.servico,
    capa: tem("webp"),
    capaSocial: tem("jpg"),
    capaAlt: campos.capaAlt ?? "",
    leitura: Math.max(1, Math.round(semMarcacao(corpo).split(" ").length / 200)),
    ...converter(corpo, titulo),
    perguntas: perguntasDe(corpo),
  };
}

/** Todos os textos, do mais novo para o mais antigo. */
export function textos(): Texto[] {
  if (!fs.existsSync(PASTA)) return [];
  return fs
    .readdirSync(PASTA)
    .filter((a) => a.endsWith(".md"))
    .map(ler)
    .sort((a, b) => b.data.localeCompare(a.data) || a.titulo.localeCompare(b.titulo));
}

export const textoDe = (slug: string) => textos().find((t) => t.slug === slug);

/** "11 de outubro de 2026". */
export function dataPorExtenso(data: string) {
  const [ano, mes, dia] = data.split("-").map(Number);
  return new Intl.DateTimeFormat("pt-BR", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(new Date(Date.UTC(ano, mes - 1, dia)));
}
