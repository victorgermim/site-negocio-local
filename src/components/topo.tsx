"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { List, WhatsappLogo, X } from "@phosphor-icons/react";
import { ScrollTrigger, useGSAP } from "@/lib/gsap";
import { asset } from "@/lib/asset";
import { botao } from "@/lib/cn";
import { rolarPara, travarRolagem } from "@/lib/rolagem";
import { inicio, linkWhatsApp, marca } from "@/config/site";

// Os que começam com "/#" são seções da página inicial: nela, rolam suave; fora dela, levam até lá.
const LINKS = [
  { href: "/servicos", rotulo: "Serviços" },
  { href: "/#como", rotulo: "Como funciona" },
  { href: "/#lugares", rotulo: "Onde atendemos" },
  { href: "/#perguntas", rotulo: "Dúvidas" },
  { href: "/blog", rotulo: "Blog" },
];

export function Logo({ className }: { className?: string }) {
  // eslint-disable-next-line @next/next/no-img-element -- SVG do logo, sem otimizador
  return <img src={asset(marca.logo)} alt={marca.nome} className={className} />;
}

export function Topo() {
  const [menuAberto, setMenuAberto] = useState(false);
  const naInicial = usePathname() === "/";
  const botaoMenu = useRef<HTMLButtonElement>(null);
  const primeiroLink = useRef<HTMLAnchorElement>(null);

  // Transparente sobre o topo; ganha fundo ao rolar, some descendo e volta subindo.
  useGSAP(() => {
    const raiz = document.documentElement;
    const st = ScrollTrigger.create({
      start: 0,
      end: "max",
      onUpdate: (self) => {
        raiz.classList.toggle("topo-solido", self.scroll() > 24);
        raiz.classList.toggle("topo-oculto", self.direction === 1 && self.scroll() > 320);
      },
    });
    return () => {
      st.kill();
      raiz.classList.remove("topo-oculto", "topo-solido");
    };
  });

  useEffect(() => {
    if (!menuAberto) return;
    document.documentElement.classList.remove("topo-oculto");
    travarRolagem(true);
    primeiroLink.current?.focus();
    const aoTeclar = (e: KeyboardEvent) => e.key === "Escape" && setMenuAberto(false);
    window.addEventListener("keydown", aoTeclar);
    const botao = botaoMenu.current;
    return () => {
      travarRolagem(false);
      window.removeEventListener("keydown", aoTeclar);
      botao?.focus();
    };
  }, [menuAberto]);

  const aoClicar = (e: React.MouseEvent, href: string) => {
    setMenuAberto(false);
    // Na página inicial, link de seção rola até ela em vez de recarregar.
    if (naInicial && (href === "/" || href.startsWith("/#"))) {
      e.preventDefault();
      rolarPara(href === "/" ? "inicio" : href.slice(2), 0);
    }
  };
  /** Link de seção vai como <a> comum (o navegador cuida da âncora); o resto usa o <Link> do Next. */
  const Elo = ({ href, ...resto }: React.ComponentProps<"a"> & { href: string }) => (href.includes("#") ? <a href={href} {...resto} /> : <Link href={href} {...resto} />);

  return (
    <>
      <header className="topo fixed inset-x-0 top-0 z-40">
        <div className="mx-auto flex h-[var(--altura-barra)] max-w-[1440px] items-center gap-3 px-4 md:px-8">
          <Link href="/" onClick={(e) => aoClicar(e, "/")} className="rounded-md" aria-label={`${marca.nome}, voltar ao início`}>
            <Logo className="h-8 w-auto lg:h-9" />
          </Link>

          <nav aria-label="Principal" className="ml-6 hidden lg:block xl:ml-10">
            <ul className="flex items-center gap-1">
              {LINKS.map((l) => (
                <li key={l.href}>
                  <Elo href={l.href} onClick={(e) => aoClicar(e, l.href)} className="rounded-full px-3 py-2 text-[15px] font-semibold text-osso/75 transition-colors hover:bg-osso/10 hover:text-osso xl:px-4">
                    {l.rotulo}
                  </Elo>
                </li>
              ))}
            </ul>
          </nav>

          <div className="ml-auto flex items-center gap-2 lg:gap-5">
            <span className="hidden sm:block">
              <a href={linkWhatsApp()} target="_blank" rel="noopener" className={botao("claro")}>
                <WhatsappLogo size={20} weight="fill" aria-hidden="true" />
                {inicio.acao}
              </a>
            </span>
            <a href={linkWhatsApp()} target="_blank" rel="noopener" aria-label="Falar no WhatsApp" className="grid size-11 place-items-center rounded-full text-fogo hover:bg-osso/10 sm:hidden">
              <WhatsappLogo size={26} weight="fill" aria-hidden="true" />
            </a>
            <button
              ref={botaoMenu}
              type="button"
              onClick={() => setMenuAberto(true)}
              aria-label="Abrir menu"
              aria-expanded={menuAberto}
              aria-controls="menu-celular"
              className="-mr-2 grid size-11 place-items-center rounded-full hover:bg-osso/10 lg:hidden"
            >
              <List size={26} weight="bold" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      {menuAberto && (
        <div id="menu-celular" role="dialog" aria-modal="true" aria-label="Menu" className="fixed inset-0 z-50 flex flex-col bg-ink lg:hidden">
          <div className="flex h-[var(--altura-barra)] items-center justify-between px-4">
            <Logo className="h-8 w-auto" />
            <button type="button" onClick={() => setMenuAberto(false)} aria-label="Fechar menu" className="-mr-2 grid size-11 place-items-center rounded-full hover:bg-osso/10">
              <X size={26} weight="bold" aria-hidden="true" />
            </button>
          </div>
          <nav aria-label="Principal" className="flex-1 overflow-y-auto px-5 pt-6">
            <ul>
              {LINKS.map((l, i) => (
                <li key={l.href} className="entrada border-b border-osso/15" style={{ ["--i" as string]: i }}>
                  <Elo ref={i === 0 ? primeiroLink : undefined} href={l.href} onClick={(e) => aoClicar(e, l.href)} className="titulo block py-3.5 text-[2rem]">
                    {l.rotulo}
                  </Elo>
                </li>
              ))}
            </ul>
          </nav>
          <div className="grid gap-3 p-5 pb-[max(1.25rem,env(safe-area-inset-bottom))]">
            <a href={linkWhatsApp()} target="_blank" rel="noopener" className={botao("fogo", "lg")}>
              <WhatsappLogo size={24} weight="fill" aria-hidden="true" />
              {inicio.acao}
            </a>
          </div>
        </div>
      )}
    </>
  );
}
