import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PaginaLocal } from "@/components/pagina-local";
import { bairrosDe, caminhoDoBairro, cidadeDe, cidades, marca, nomeComUf, listaDeServicos } from "@/config/site";
import { metadados } from "@/lib/seo";

// A página de uma cidade: /<cidade>. Só existem as cidades de src/config/site.ts.
export const dynamicParams = false;
export const generateStaticParams = () => cidades.map((c) => ({ cidade: c.slug }));

const descricaoDe = (nome: string) => `${listaDeServicos()} em ${nome}. ${marca.nome}: orçamento sem custo, hora marcada e garantia do serviço.`;

export async function generateMetadata({ params }: PageProps<"/[cidade]">): Promise<Metadata> {
  const cidade = cidadeDe((await params).cidade);
  if (!cidade) return {};
  return metadados({ titulo: `${listaDeServicos()} em ${cidade.nome}`, descricao: descricaoDe(cidade.nome), caminho: `/${cidade.slug}` });
}

export default async function PaginaDaCidade({ params }: PageProps<"/[cidade]">) {
  const cidade = cidadeDe((await params).cidade);
  if (!cidade) notFound();
  const daqui = bairrosDe(cidade.slug);
  const regioes = [...new Set(daqui.map((b) => b.regiao))];
  const outras = cidades.filter((c) => c.slug !== cidade.slug);

  return (
    <PaginaLocal
      onde={`em ${cidade.nome}`}
      ondeCompleto={`em ${cidade.nome}`}
      lugar={nomeComUf(cidade)}
      rotulo={`Onde atendemos · ${cidade.uf}`}
      caminho={`/${cidade.slug}`}
      migalhas={[{ nome: cidade.nome, caminho: `/${cidade.slug}` }]}
      descricao={descricaoDe(cidade.nome)}
      texto={cidade.texto}
      vizinhos={[
        ...regioes.map((regiao) => ({
          titulo: `${cidade.nome}: ${regiao}`,
          itens: daqui.filter((b) => b.regiao === regiao).map((b) => ({ href: caminhoDoBairro(b), nome: b.nome })),
        })),
        { titulo: "Outras cidades", itens: outras.map((c) => ({ href: `/${c.slug}`, nome: c.nome })) },
      ]}
    />
  );
}
