import Link from "next/link";
import { ArrowRight, CaretRight, WhatsappLogo } from "@phosphor-icons/react/dist/ssr";
import { RolagemSuave } from "@/components/providers/rolagem-suave";
import { Revelar, Titulo } from "@/components/revelar";
import { Rodape } from "@/components/rodape";
import { Topo } from "@/components/topo";
import { botao, cn } from "@/lib/cn";
import { dadosMigalhas, dadosPerguntas } from "@/lib/seo";
import { inicio, linkWhatsApp, type Pergunta } from "@/config/site";

// As peças das páginas internas (serviços, lugares, blog): a moldura com topo e rodapé, o
// cabeçalho com a trilha de navegação, as seções e as perguntas frequentes.
// Tudo é renderizado no servidor: o texto já vai pronto no HTML, que é o que o Google lê.

/** Dados estruturados (schema.org) da página, no formato que os buscadores leem. */
export function DadosEstruturados({ dados }: { dados: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(dados).replace(/</g, "\\u003c") }} />;
}

/** Moldura de toda página interna: mesmo topo e mesmo rodapé da página inicial. */
export function Pagina({ children }: { children: React.ReactNode }) {
  return (
    <>
      <RolagemSuave />
      <Topo />
      <main>{children}</main>
      <Rodape />
      <Revelar />
    </>
  );
}

export type Migalha = { nome: string; caminho: string };

type CabecalhoProps = {
  /** Do início até esta página (o início entra sozinho). */
  migalhas: readonly Migalha[];
  rotulo: string;
  titulo: string;
  resumo?: string;
  /** Linha pequena sob o título (data do texto, por exemplo). */
  detalhe?: React.ReactNode;
  /** Mensagem do botão do WhatsApp. Sem ela, o cabeçalho não tem botões. */
  mensagem?: string;
  /** Texto do botão do WhatsApp. */
  acao?: string;
  /** Segundo botão, de contorno. */
  segundo?: { rotulo: string; href: string };
};

/** Cabeçalho das páginas internas: trilha, rótulo, título (o h1) e a resposta curta. */
export function Cabecalho({ migalhas, rotulo, titulo, resumo, detalhe, mensagem, acao = inicio.acao, segundo }: CabecalhoProps) {
  const trilha = [{ nome: "Início", caminho: "/" }, ...migalhas];
  return (
    <section className="camada overflow-hidden bg-ink pb-14 pt-[calc(var(--altura-barra)+2.5rem)] lg:pb-24 lg:pt-[calc(var(--altura-barra)+4.5rem)]">
      <DadosEstruturados dados={dadosMigalhas(trilha)} />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(46%_70%_at_88%_0%,color-mix(in_srgb,var(--color-fogo)_24%,transparent)_0%,transparent_70%)]" />
      <div className="relative mx-auto max-w-[1440px] px-4 md:px-8">
        <nav aria-label="Você está em">
          <ol className="flex flex-wrap items-center gap-x-1.5 gap-y-1 text-sm text-osso/60">
            {trilha.map((m, i) => (
              <li key={m.caminho} className="flex items-center gap-1.5">
                {i > 0 && <CaretRight size={12} weight="bold" aria-hidden="true" className="text-osso/35" />}
                {i < trilha.length - 1 ? (
                  <Link href={m.caminho} className="rounded hover:text-osso">
                    {m.nome}
                  </Link>
                ) : (
                  <span aria-current="page" className="text-osso/85">
                    {m.nome}
                  </span>
                )}
              </li>
            ))}
          </ol>
        </nav>

        <p className="rotulo entrada-visivel mt-9 text-fogo lg:mt-12">{rotulo}</p>
        <h1 className="titulo entrada-visivel mt-4 max-w-[20ch] text-[clamp(2.3rem,6vw,5rem)]">{titulo}</h1>
        {detalhe && <p className="entrada-visivel mt-5 text-sm text-osso/60">{detalhe}</p>}
        {resumo && <p className="entrada-visivel mt-6 max-w-[64ch] text-lg leading-relaxed text-osso/80 lg:text-xl">{resumo}</p>}
        {mensagem && (
          <div className="entrada-visivel mt-9 flex flex-wrap gap-3">
            <a href={linkWhatsApp(mensagem)} target="_blank" rel="noopener" className={botao("fogo", "lg")}>
              <WhatsappLogo size={24} weight="fill" aria-hidden="true" />
              {acao}
            </a>
            {segundo && (
              <Link href={segundo.href} className={botao("contornoClaro", "lg")}>
                {segundo.rotulo}
                <ArrowRight size={20} weight="bold" aria-hidden="true" />
              </Link>
            )}
          </div>
        )}
      </div>
    </section>
  );
}

/** Uma seção da página: rótulo na cor de destaque, título em linhas e o conteúdo. */
export function Secao({ id, rotulo, titulo, texto, children, className }: { id: string; rotulo: string; titulo: string; texto?: string; children: React.ReactNode; className?: string }) {
  return (
    <section id={id} aria-labelledby={`${id}-titulo`} className={cn("camada border-t border-osso/10 bg-ink py-16 lg:py-24", className)}>
      <div className="mx-auto max-w-[1440px] px-4 md:px-8">
        <p className="rotulo text-fogo" data-revelar>
          {rotulo}
        </p>
        <Titulo id={`${id}-titulo`} className="mt-4 max-w-[22ch] text-[clamp(2rem,4.6vw,3.75rem)]" linhas={[titulo]} />
        {texto && (
          <p className="mt-5 max-w-[60ch] text-lg text-osso/70" data-revelar>
            {texto}
          </p>
        )}
        <div className="mt-10 lg:mt-14">{children}</div>
      </div>
    </section>
  );
}

/** Cartão que leva a outra página: o tijolo dos links internos. Com `imagem`, ela vai no alto (capa de texto do blog). */
export function CartaoLink({ href, rotulo, titulo, texto, imagem, acao = "Ver página" }: { href: string; rotulo?: string; titulo: string; texto?: string; imagem?: { src: string; alt: string } | null; acao?: string }) {
  return (
    <Link href={href} data-revelar className="vidro group flex h-full flex-col overflow-hidden rounded-card transition-transform duration-500 ease-[var(--ease-saida)] hover:-translate-y-1.5">
      {imagem && (
        <span className="block aspect-video overflow-hidden">
          {/* eslint-disable-next-line @next/next/no-img-element -- capa já no tamanho certo, sem otimizador */}
          <img src={imagem.src} alt={imagem.alt} width={1600} height={900} loading="lazy" decoding="async" className="size-full object-cover transition-transform duration-700 ease-[var(--ease-saida)] group-hover:scale-105" />
        </span>
      )}
      <span className="flex flex-1 flex-col p-6 lg:p-8">
        {rotulo && <span className="rotulo text-[11px] text-muted">{rotulo}</span>}
        <span className={cn("titulo text-2xl lg:text-[1.75rem]", rotulo && "mt-3")}>{titulo}</span>
        {texto && <span className="mt-3 flex-1 text-osso/70">{texto}</span>}
        <span className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-fogo">
          {acao}
          <ArrowRight size={16} weight="bold" aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1" />
        </span>
      </span>
    </Link>
  );
}

/** Fila de links em pílula (bairros, cidades). */
export function Pilulas({ itens }: { itens: readonly { href: string; nome: string }[] }) {
  return (
    <ul className="flex flex-wrap gap-2.5" data-revelar>
      {itens.map((item) => (
        <li key={item.href}>
          <Link href={item.href} className="inline-flex h-11 items-center rounded-full border border-osso/20 bg-osso/[0.04] px-5 text-[15px] font-semibold text-osso/85 transition-colors hover:border-fogo hover:text-fogo">
            {item.nome}
          </Link>
        </li>
      ))}
    </ul>
  );
}

/** Perguntas frequentes: abrem e fecham sem JavaScript e levam os dados estruturados junto. */
export function Perguntas({ perguntas }: { perguntas: readonly Pergunta[] }) {
  return (
    <>
      <DadosEstruturados dados={dadosPerguntas(perguntas)} />
      <div className="max-w-[60rem] border-b border-osso/15">
        {perguntas.map((p) => (
          <details key={p.pergunta} className="pergunta group border-t border-osso/15" data-revelar>
            <summary className="flex cursor-pointer list-none items-start justify-between gap-6 py-6 text-xl font-bold tracking-tight lg:text-2xl">
              <h3>{p.pergunta}</h3>
              <span aria-hidden="true" className="mt-1 grid size-7 shrink-0 place-items-center rounded-full border border-osso/30 text-fogo transition-transform duration-300 group-open:rotate-45">
                +
              </span>
            </summary>
            <p className="max-w-[64ch] pb-7 text-lg leading-relaxed text-osso/75">{p.resposta}</p>
          </details>
        ))}
      </div>
    </>
  );
}

/** Faixa de chamada no meio da página, para quem já se decidiu antes do rodapé. */
export function Chamada({ titulo, texto, mensagem, acao = inicio.acao }: { titulo: string; texto: string; mensagem?: string; acao?: string }) {
  return (
    <div className="vidro flex flex-col gap-6 rounded-card p-7 lg:flex-row lg:items-center lg:justify-between lg:p-10" data-revelar>
      <div>
        <p className="titulo text-2xl lg:text-3xl">{titulo}</p>
        <p className="mt-2 max-w-[52ch] text-lg text-osso/70">{texto}</p>
      </div>
      <a href={linkWhatsApp(mensagem)} target="_blank" rel="noopener" className={cn(botao("fogo", "lg"), "shrink-0")}>
        <WhatsappLogo size={24} weight="fill" aria-hidden="true" />
        {acao}
      </a>
    </div>
  );
}
