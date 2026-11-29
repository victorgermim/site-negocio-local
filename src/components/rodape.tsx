"use client";

import { useRef } from "react";
import Link from "next/link";
import { FacebookLogo, InstagramLogo, WhatsappLogo } from "@phosphor-icons/react";
import { gsap, MOVIMENTO, useGSAP } from "@/lib/gsap";
import { botao } from "@/lib/cn";
import { bairros, caminhoDoBairro, cidades, contato, inicio, linkWhatsApp, marca, servicos } from "@/config/site";
import { Logo } from "./topo";

/** Chamada final e rodapé, com o nome do negócio gigante subindo de dentro do corte. */
export function Rodape() {
  const raiz = useRef<HTMLElement>(null);
  const ano = new Date().getFullYear();
  const { endereco } = contato;

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOVIMENTO, () => {
        gsap.from(".r-nome > span", { yPercent: 100, ease: "none", scrollTrigger: { trigger: ".r-nome", start: "top bottom", end: "bottom bottom", scrub: 0.5 } });
      });
    },
    { scope: raiz },
  );

  return (
    <footer ref={raiz} className="overflow-hidden bg-ink">
      <section aria-labelledby="chamada-titulo" className="camada relative overflow-hidden border-t border-osso/10">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(40%_60%_at_80%_50%,color-mix(in_srgb,var(--color-fogo)_26%,transparent)_0%,transparent_70%)]" />
        <div className="relative mx-auto max-w-[1440px] px-4 py-16 md:px-8 lg:py-24">
          <p className="rotulo text-fogo" data-revelar>
            Fale com a {marca.nome}
          </p>
          <h2 id="chamada-titulo" className="titulo mt-5 max-w-[16ch] text-[clamp(2.5rem,6vw,5rem)]">
            Conte o que você precisa.
          </h2>
          <p className="mt-6 max-w-[44ch] text-xl text-osso/75">Mande uma mensagem com o serviço e o bairro. A gente responde com o orçamento.</p>
          <div className="mt-10 flex flex-wrap gap-3">
            <a href={linkWhatsApp()} target="_blank" rel="noopener" className={botao("fogo", "lg")}>
              <WhatsappLogo size={24} weight="fill" aria-hidden="true" />
              {inicio.acao}
            </a>
            <a href={`mailto:${contato.email}`} className={botao("contornoClaro", "lg")}>
              {contato.email}
            </a>
          </div>
        </div>
      </section>

      {/* Os links daqui aparecem em todas as páginas: é o que liga o site inteiro por dentro. */}
      <div className="mx-auto grid max-w-[1440px] gap-x-8 gap-y-12 px-4 py-14 sm:grid-cols-2 md:px-8 lg:grid-cols-12 lg:py-20">
        <div className="sm:col-span-2 lg:col-span-3">
          <Logo className="h-10 w-auto" />
          <p className="mt-5 max-w-[30ch] text-lg text-osso/65">{marca.slogan}.</p>
        </div>
        <nav aria-labelledby="r-servicos" className="lg:col-span-2">
          <h3 id="r-servicos" className="rotulo text-muted">
            Serviços
          </h3>
          <ul className="mt-4 space-y-2 text-osso/85">
            {servicos.map((s) => (
              <li key={s.slug}>
                <Link href={`/servicos/${s.slug}`} className="hover:text-fogo">
                  {s.nome}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/blog" className="hover:text-fogo">
                Blog
              </Link>
            </li>
          </ul>
        </nav>
        <nav aria-labelledby="r-lugares" className="sm:col-span-2 lg:col-span-4">
          <h3 id="r-lugares" className="rotulo text-muted">
            Onde atendemos
          </h3>
          <ul className="mt-4 columns-2 gap-x-8 space-y-2 text-osso/85">
            {cidades.map((c) => (
              <li key={c.slug} className="break-inside-avoid">
                <Link href={`/${c.slug}`} className="font-semibold hover:text-fogo">
                  {c.nome}
                </Link>
              </li>
            ))}
            {bairros.map((b) => (
              <li key={`${b.cidade}/${b.slug}`} className="break-inside-avoid">
                <Link href={caminhoDoBairro(b)} className="hover:text-fogo">
                  {b.nome}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="lg:col-span-3">
          <h3 className="rotulo text-muted">Contato</h3>
          <ul className="mt-4 space-y-2 text-osso/85">
            <li>
              <a href={linkWhatsApp()} target="_blank" rel="noopener" className="hover:text-fogo">
                {contato.whatsappExibicao}
              </a>
            </li>
            <li>
              <a href={`mailto:${contato.email}`} className="hover:text-fogo">
                {contato.email}
              </a>
            </li>
            <li>
              {endereco.rua && `${endereco.rua}, ${endereco.bairro}, `}
              {endereco.cidade}, {endereco.uf}
            </li>
            <li className="text-osso/60">{contato.horario}</li>
          </ul>
          <ul className="mt-6 flex gap-2.5">
            {contato.instagram && (
              <li>
                <a href={contato.instagram} target="_blank" rel="noopener me" aria-label={`Instagram da ${marca.nome}`} className="grid size-11 place-items-center rounded-full border border-osso/20 text-osso/85 transition-colors hover:border-fogo hover:text-fogo">
                  <InstagramLogo size={22} weight="bold" aria-hidden="true" />
                </a>
              </li>
            )}
            {contato.facebook && (
              <li>
                <a href={contato.facebook} target="_blank" rel="noopener me" aria-label={`Facebook da ${marca.nome}`} className="grid size-11 place-items-center rounded-full border border-osso/20 text-osso/85 transition-colors hover:border-fogo hover:text-fogo">
                  <FacebookLogo size={22} weight="bold" aria-hidden="true" />
                </a>
              </li>
            )}
          </ul>
        </div>
      </div>

      <p aria-hidden="true" className="r-nome titulo select-none overflow-hidden whitespace-nowrap text-center text-[14vw] leading-[0.8] text-osso/[0.07]">
        <span className="block">{marca.nome.toLowerCase()}</span>
      </p>

      <div className="mx-auto flex max-w-[1440px] flex-col gap-2 px-4 pb-[max(1.5rem,env(safe-area-inset-bottom))] pt-6 text-sm text-osso/55 md:flex-row md:justify-between md:px-8">
        <p>
          © {ano} {marca.nome}.
        </p>
        <p>{marca.dominio}</p>
      </div>
    </footer>
  );
}
