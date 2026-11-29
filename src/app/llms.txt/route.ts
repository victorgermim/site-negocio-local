import { bairros, caminhoDoBairro, cidadeDe, cidades, contato, marca, perguntasGerais, servicos } from "@/config/site";
import { textos } from "@/lib/blog";
import { url } from "@/lib/seo";

// /llms.txt: um resumo do site em texto puro, no formato que os assistentes de IA procuram
// (llmstxt.org). Sai das mesmas listas que geram as páginas, então nunca fica desatualizado.
export const dynamic = "force-static";

export function GET() {
  const { endereco } = contato;
  const redes: string[] = [contato.instagram, contato.facebook].filter(Boolean);
  const linhas = [
    `# ${marca.nome}`,
    "",
    `> ${marca.descricao}`,
    "",
    "## Fatos",
    "",
    `- Cidade: ${endereco.cidade}, ${endereco.uf}.${endereco.rua ? ` Endereço: ${endereco.rua}, ${endereco.bairro}.` : ""}`,
    `- Horário: ${contato.horario}`,
    `- Contato: WhatsApp ${contato.whatsappExibicao} (https://wa.me/${contato.whatsapp}) ou ${contato.email}.`,
    ...redes.map((rede) => `- Rede social: ${rede}`),
    "",
    "## Perguntas frequentes",
    "",
    ...perguntasGerais.flatMap((p) => [`### ${p.pergunta}`, "", p.resposta, ""]),
    "## Serviços",
    "",
    ...servicos.map((s) => `- [${s.titulo}](${url(`/servicos/${s.slug}`)}): ${s.descricao}`),
    "",
    "## Onde atende",
    "",
    ...cidades.map((c) => `- [${c.nome}](${url(`/${c.slug}`)})`),
    ...bairros.map((b) => `- [${b.nome}, ${cidadeDe(b.cidade)?.nome ?? ""}](${url(caminhoDoBairro(b))})`),
    "",
    "## Blog",
    "",
    ...textos().map((t) => `- [${t.titulo}](${url(`/blog/${t.slug}`)}): ${t.descricao}`),
    "",
  ];
  return new Response(linhas.join("\n"), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
