import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PaginaLocal } from "@/components/pagina-local";
import { bairroDe, bairros, bairrosDe, caminhoDoBairro, cidadeDe, cidades, marca, noBairro, listaDeServicos } from "@/config/site";
import { metadados } from "@/lib/seo";

// A página de um bairro: /<cidade>/<bairro>. Só existem os bairros de src/config/site.ts.
export const dynamicParams = false;
export const generateStaticParams = () => bairros.map((b) => ({ cidade: b.cidade, bairro: b.slug }));

function achar(cidadeSlug: string, bairroSlug: string) {
  const cidade = cidadeDe(cidadeSlug);
  const bairro = bairroDe(cidadeSlug, bairroSlug);
  if (!cidade || !bairro) return null;
  const onde = noBairro(bairro);
  return {
    cidade,
    bairro,
    onde,
    descricao: `${listaDeServicos()} ${onde}, em ${cidade.nome}. ${marca.nome}: orçamento sem custo, hora marcada e garantia do serviço.`,
  };
}

export async function generateMetadata({ params }: PageProps<"/[cidade]/[bairro]">): Promise<Metadata> {
  const { cidade, bairro } = await params;
  const dados = achar(cidade, bairro);
  if (!dados) return {};
  return metadados({ titulo: `${listaDeServicos()} ${dados.onde}, em ${dados.cidade.nome}`, descricao: dados.descricao, caminho: caminhoDoBairro(dados.bairro) });
}

export default async function PaginaDoBairro({ params }: PageProps<"/[cidade]/[bairro]">) {
  const parametros = await params;
  const dados = achar(parametros.cidade, parametros.bairro);
  if (!dados) notFound();
  const { cidade, bairro, onde, descricao } = dados;
  const caminho = caminhoDoBairro(bairro);
  const irmaos = bairrosDe(cidade.slug).filter((b) => b.slug !== bairro.slug);
  const daRegiao = irmaos.filter((b) => b.regiao === bairro.regiao);
  const doResto = irmaos.filter((b) => b.regiao !== bairro.regiao);
  const emLinks = (lista: typeof irmaos) => lista.map((b) => ({ href: caminhoDoBairro(b), nome: b.nome }));

  return (
    <PaginaLocal
      onde={onde}
      ondeCompleto={`${onde}, em ${cidade.nome}`}
      lugar={`${bairro.nome}, ${cidade.nome}, ${cidade.uf}`}
      rotulo={`${cidade.nome} · ${bairro.regiao}`}
      caminho={caminho}
      migalhas={[
        { nome: cidade.nome, caminho: `/${cidade.slug}` },
        { nome: bairro.nome, caminho },
      ]}
      descricao={descricao}
      texto={bairro.texto}
      destaques={bairro.destaques}
      vizinhos={[
        { titulo: `Mais bairros da ${bairro.regiao}`, itens: emLinks(daRegiao) },
        { titulo: `Outros bairros de ${cidade.nome}`, itens: emLinks(doResto) },
        { titulo: "Cidades", itens: cidades.map((c) => ({ href: `/${c.slug}`, nome: c.nome })) },
      ]}
    />
  );
}
