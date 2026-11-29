import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Check } from "@phosphor-icons/react/dist/ssr";
import { Como } from "@/components/como";
import { Cabecalho, CartaoLink, Chamada, DadosEstruturados, Pagina, Perguntas, Pilulas, Secao } from "@/components/pagina";
import { bairros, caminhoDoBairro, cidades, noBairro, servicoDe, servicos } from "@/config/site";
import { textos } from "@/lib/blog";
import { dadosServico, metadados } from "@/lib/seo";

// Uma página por serviço: /servicos/<slug>. Só existem os serviços de src/config/site.ts.
export const dynamicParams = false;
export const generateStaticParams = () => servicos.map((s) => ({ servico: s.slug }));

export async function generateMetadata({ params }: PageProps<"/servicos/[servico]">): Promise<Metadata> {
  const servico = servicoDe((await params).servico);
  if (!servico) return {};
  return metadados({ titulo: servico.titulo, descricao: servico.descricao, caminho: `/servicos/${servico.slug}` });
}

export default async function PaginaDeServico({ params }: PageProps<"/servicos/[servico]">) {
  const servico = servicoDe((await params).servico);
  if (!servico) notFound();
  const caminho = `/servicos/${servico.slug}`;
  const outros = servicos.filter((s) => s.slug !== servico.slug);
  const doBlog = textos().filter((t) => t.servico === servico.slug);
  const mensagem = `Olá! Vim pelo site e quero um orçamento de ${servico.nome.toLowerCase()}.`;

  return (
    <Pagina>
      <DadosEstruturados dados={dadosServico({ nome: servico.titulo, descricao: servico.descricao, caminho })} />
      <Cabecalho
        migalhas={[
          { nome: "Serviços", caminho: "/servicos" },
          { nome: servico.nome, caminho },
        ]}
        rotulo="Serviço"
        titulo={servico.titulo}
        resumo={servico.resumo}
        mensagem={mensagem}
      />

      <Secao id="entregas" rotulo="O que entra" titulo="Tudo o que está no serviço.">
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {servico.entregas.map((e) => (
            <li key={e.titulo} className="vidro rounded-card p-6 lg:p-8" data-revelar>
              <Check size={26} weight="bold" aria-hidden="true" className="text-fogo" />
              <h3 className="titulo mt-5 text-2xl">{e.titulo}</h3>
              <p className="mt-3 text-osso/70">{e.texto}</p>
            </li>
          ))}
        </ul>
      </Secao>

      <Como />

      {servico.perguntas.length > 0 && (
        <Secao id="perguntas" rotulo="Perguntas frequentes" titulo={`Dúvidas sobre ${servico.nome.toLowerCase()}.`}>
          <Perguntas perguntas={servico.perguntas} />
          <div className="mt-12 max-w-[60rem]">
            <Chamada titulo="Peça um orçamento." texto="Conte o que você precisa e receba o valor antes de qualquer coisa começar." mensagem={mensagem} />
          </div>
        </Secao>
      )}

      {doBlog.length > 0 && (
        <Secao id="blog" rotulo="Do blog" titulo="Para entender melhor antes de decidir.">
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {doBlog.map((t) => (
              <CartaoLink key={t.slug} href={`/blog/${t.slug}`} rotulo={`${t.leitura} min de leitura`} titulo={t.titulo} texto={t.descricao} imagem={t.capa ? { src: t.capa, alt: t.capaAlt } : null} acao="Ler o texto" />
            ))}
          </div>
        </Secao>
      )}

      <Secao id="lugares" rotulo="Onde atendemos" titulo={`${servico.nome} perto de você.`}>
        <Pilulas itens={[...cidades.map((c) => ({ href: `/${c.slug}`, nome: c.nome })), ...bairros.map((b) => ({ href: caminhoDoBairro(b), nome: `${servico.nome} ${noBairro(b)}` }))]} />
      </Secao>

      {outros.length > 0 && (
        <Secao id="outros" rotulo="Outros serviços" titulo="Aproveite a visita.">
          <div className="grid gap-5 sm:grid-cols-2">
            {outros.map((o) => (
              <CartaoLink key={o.slug} href={`/servicos/${o.slug}`} titulo={o.nome} texto={o.descricao} />
            ))}
          </div>
        </Secao>
      )}
    </Pagina>
  );
}
