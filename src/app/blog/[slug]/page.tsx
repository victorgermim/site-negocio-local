import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, WhatsappLogo } from "@phosphor-icons/react/dist/ssr";
import { Cabecalho, CartaoLink, Chamada, DadosEstruturados, Pagina, Secao } from "@/components/pagina";
import { dataPorExtenso, textoDe, textos } from "@/lib/blog";
import { botao, cn } from "@/lib/cn";
import { dadosArtigo, dadosPerguntas, metadados } from "@/lib/seo";
import { inicio, linkWhatsApp, marca, servicoDe } from "@/config/site";

export const dynamicParams = false;
export const generateStaticParams = () => textos().map((t) => ({ slug: t.slug }));

export async function generateMetadata({ params }: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const texto = textoDe((await params).slug);
  if (!texto) return {};
  return metadados({
    titulo: texto.titulo,
    descricao: texto.descricao,
    caminho: `/blog/${texto.slug}`,
    artigo: { publicado: texto.data, atualizado: texto.atualizado },
    imagem: texto.capaSocial ? { src: texto.capaSocial, alt: texto.capaAlt } : null,
  });
}

export default async function PaginaDoTexto({ params }: PageProps<"/blog/[slug]">) {
  const texto = textoDe((await params).slug);
  if (!texto) notFound();
  const caminho = `/blog/${texto.slug}`;
  const servico = texto.servico ? servicoDe(texto.servico) : undefined;
  const outros = textos()
    .filter((t) => t.slug !== texto.slug)
    // Primeiro os do mesmo assunto.
    .sort((a, b) => Number(b.servico === texto.servico) - Number(a.servico === texto.servico));
  // A mensagem diz de qual texto a pessoa veio, para sabermos o que traz conversa.
  const mensagem = `Olá! Li "${texto.titulo}" no blog e quero um orçamento.`;

  return (
    <Pagina>
      <DadosEstruturados dados={dadosArtigo({ titulo: texto.titulo, descricao: texto.descricao, caminho, publicado: texto.data, atualizado: texto.atualizado, imagem: texto.capaSocial })} />
      {texto.perguntas.length > 0 && <DadosEstruturados dados={dadosPerguntas(texto.perguntas)} />}
      <Cabecalho
        migalhas={[
          { nome: "Blog", caminho: "/blog" },
          { nome: texto.titulo, caminho },
        ]}
        rotulo={servico ? servico.nome : "Blog"}
        titulo={texto.titulo}
        detalhe={
          <>
            Por {marca.nome} · <time dateTime={texto.data}>{dataPorExtenso(texto.data)}</time>
            {texto.atualizado && texto.atualizado !== texto.data && (
              <>
                {" "}
                · atualizado em <time dateTime={texto.atualizado}>{dataPorExtenso(texto.atualizado)}</time>
              </>
            )}{" "}
            · {texto.leitura} min de leitura
          </>
        }
      />

      <div className="border-t border-osso/10 bg-ink py-12 lg:py-20">
        <div className="mx-auto grid max-w-[1440px] gap-x-12 gap-y-14 px-4 md:px-8 lg:grid-cols-12">
          <article className="min-w-0 lg:col-span-7">
            {texto.capa && (
              // eslint-disable-next-line @next/next/no-img-element -- capa já no tamanho certo, sem otimizador
              <img src={texto.capa} alt={texto.capaAlt} width={1600} height={900} fetchPriority="high" decoding="async" className="mb-10 aspect-video w-full rounded-card border border-osso/10 object-cover lg:mb-12" />
            )}
            {/* O HTML vem dos nossos próprios arquivos em conteudo/blog, convertidos no build. */}
            <div className="prosa" dangerouslySetInnerHTML={{ __html: texto.html }} />
            <div className="mt-14">
              <Chamada
                titulo={servico ? `Precisa de ${servico.nome.toLowerCase()}?` : "Prefere que a gente resolva?"}
                texto="Conte o que você precisa e receba o orçamento sem custo."
                mensagem={mensagem}
              />
            </div>
          </article>

          {/* A coluna lateral acompanha a leitura: índice, pedido de orçamento e os próximos passos. */}
          <aside className="lg:col-span-4 lg:col-start-9">
            <div className="space-y-5 lg:sticky lg:top-[calc(var(--altura-barra)+1.5rem)]">
              {texto.secoes.length > 1 && (
                <nav aria-labelledby="indice-titulo" className="vidro rounded-card p-6 lg:p-7">
                  <h2 id="indice-titulo" className="rotulo text-muted">
                    Neste texto
                  </h2>
                  <ol className="mt-4 space-y-2.5">
                    {texto.secoes.map((s, i) => (
                      <li key={s.id} className="flex gap-3 leading-snug">
                        <span aria-hidden="true" className="w-5 shrink-0 font-mono text-sm text-fogo">
                          {String(i + 1).padStart(2, "0")}
                        </span>
                        <a href={`#${s.id}`} className="text-osso/80 hover:text-fogo">
                          {s.titulo}
                        </a>
                      </li>
                    ))}
                  </ol>
                </nav>
              )}

              <div className="rounded-card bg-fogo p-6 text-ink lg:p-7">
                <p className="titulo text-2xl">Peça um orçamento sem custo.</p>
                <p className="mt-3 font-medium">Conte o que você precisa e receba o valor antes de qualquer coisa começar.</p>
                <a href={linkWhatsApp(mensagem)} target="_blank" rel="noopener" className={cn(botao("escuro"), "mt-5 w-full")}>
                  <WhatsappLogo size={20} weight="fill" aria-hidden="true" />
                  {inicio.acao}
                </a>
              </div>

              <nav aria-labelledby="proximos-titulo" className="vidro rounded-card p-6 lg:p-7">
                <h2 id="proximos-titulo" className="rotulo text-muted">
                  Continue por aqui
                </h2>
                <ul className="mt-4 divide-y divide-osso/12">
                  {servico && (
                    <li>
                      <Link href={`/servicos/${servico.slug}`} className="group flex items-center justify-between gap-4 py-3 font-bold hover:text-fogo">
                        {servico.titulo}
                        <ArrowRight size={16} weight="bold" aria-hidden="true" className="shrink-0 text-fogo transition-transform group-hover:translate-x-1" />
                      </Link>
                    </li>
                  )}
                  <li>
                    <Link href="/servicos" className="group flex items-center justify-between gap-4 py-3 font-bold hover:text-fogo">
                      Todos os serviços
                      <ArrowRight size={16} weight="bold" aria-hidden="true" className="shrink-0 text-fogo transition-transform group-hover:translate-x-1" />
                    </Link>
                  </li>
                  {outros.slice(0, 2).map((t) => (
                    <li key={t.slug}>
                      <Link href={`/blog/${t.slug}`} className="group flex items-center justify-between gap-4 py-3 text-osso/80 hover:text-fogo">
                        {t.titulo}
                        <ArrowRight size={16} weight="bold" aria-hidden="true" className="shrink-0 text-fogo transition-transform group-hover:translate-x-1" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            </div>
          </aside>
        </div>
      </div>

      <Secao id="mais" rotulo="Continue lendo" titulo="Outros textos.">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {outros.slice(0, 3).map((t) => (
            <CartaoLink key={t.slug} href={`/blog/${t.slug}`} rotulo={`${t.leitura} min de leitura`} titulo={t.titulo} texto={t.descricao} imagem={t.capa ? { src: t.capa, alt: t.capaAlt } : null} acao="Ler o texto" />
          ))}
        </div>
      </Secao>
    </Pagina>
  );
}
