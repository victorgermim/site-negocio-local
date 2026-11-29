import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, WhatsappLogo } from "@phosphor-icons/react/dist/ssr";
import { Como } from "@/components/como";
import { CartaoLink, DadosEstruturados, Pagina, Perguntas, Pilulas, Secao } from "@/components/pagina";
import { bairros, caminhoDoBairro, cidades, diferenciais, inicio, linkWhatsApp, perguntasGerais, servicos } from "@/config/site";
import { textos } from "@/lib/blog";
import { botao } from "@/lib/cn";
import { dadosEmpresa, dadosSite } from "@/lib/seo";

export const metadata: Metadata = { alternates: { canonical: "/" } };

export default function Inicio() {
  const recentes = textos().slice(0, 3);
  return (
    <Pagina>
      <DadosEstruturados dados={dadosEmpresa} />
      <DadosEstruturados dados={dadosSite} />

      <section id="inicio" className="camada overflow-hidden bg-ink pb-20 pt-[calc(var(--altura-barra)+4rem)] lg:pb-32 lg:pt-[calc(var(--altura-barra)+7rem)]">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(50%_70%_at_85%_10%,color-mix(in_srgb,var(--color-fogo)_28%,transparent)_0%,transparent_70%)]" />
        <div className="relative mx-auto max-w-[1440px] px-4 md:px-8">
          <p className="rotulo entrada-visivel text-fogo">{inicio.rotulo}</p>
          <h1 className="titulo entrada-visivel mt-5 max-w-[16ch] text-[clamp(2.75rem,8vw,6.5rem)]">{inicio.titulo}</h1>
          <p className="entrada-visivel mt-7 max-w-[56ch] text-lg leading-relaxed text-osso/80 lg:text-xl">{inicio.resumo}</p>
          <div className="entrada-visivel mt-10 flex flex-wrap gap-3">
            <a href={linkWhatsApp()} target="_blank" rel="noopener" className={botao("fogo", "lg")}>
              <WhatsappLogo size={24} weight="fill" aria-hidden="true" />
              {inicio.acao}
            </a>
            <Link href="/servicos" className={botao("contornoClaro", "lg")}>
              Ver serviços
              <ArrowRight size={20} weight="bold" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <Secao id="servicos" rotulo="Serviços" titulo="O que a gente faz.">
        <div className="grid gap-5 lg:grid-cols-3">
          {servicos.map((s) => (
            <CartaoLink key={s.slug} href={`/servicos/${s.slug}`} titulo={s.nome} texto={s.resumo} />
          ))}
        </div>
      </Secao>

      <Secao id="diferenciais" rotulo="Por que nós" titulo="O combinado é cumprido.">
        <ul className="grid gap-5 lg:grid-cols-3">
          {diferenciais.map((d) => (
            <li key={d.titulo} className="vidro rounded-card p-6 lg:p-8" data-revelar>
              <h3 className="titulo text-2xl">{d.titulo}</h3>
              <p className="mt-3 text-lg text-osso/70">{d.texto}</p>
            </li>
          ))}
        </ul>
      </Secao>

      <Como />

      <Secao id="perguntas" rotulo="Perguntas frequentes" titulo="O que todo mundo pergunta antes.">
        <Perguntas perguntas={perguntasGerais} />
      </Secao>

      <Secao id="lugares" rotulo="Onde atendemos" titulo="Cidades e bairros atendidos.">
        <Pilulas itens={[...cidades.map((c) => ({ href: `/${c.slug}`, nome: c.nome })), ...bairros.map((b) => ({ href: caminhoDoBairro(b), nome: b.nome }))]} />
      </Secao>

      {recentes.length > 0 && (
        <Secao id="blog" rotulo="Blog" titulo="Dicas para cuidar da casa.">
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {recentes.map((t) => (
              <CartaoLink key={t.slug} href={`/blog/${t.slug}`} rotulo={`${t.leitura} min de leitura`} titulo={t.titulo} texto={t.descricao} imagem={t.capa ? { src: t.capa, alt: t.capaAlt } : null} acao="Ler o texto" />
            ))}
          </div>
          <Link href="/blog" className={`${botao("contornoClaro")} mt-10`} data-revelar>
            Ver todos os textos
            <ArrowRight size={18} weight="bold" aria-hidden="true" />
          </Link>
        </Secao>
      )}
    </Pagina>
  );
}
