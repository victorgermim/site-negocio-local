"use client";

import Script from "next/script";
import { useEffect } from "react";
import { contato, integracoes, marca } from "@/config/site";

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

const ID: string = integracoes.googleAnalytics;
/** Domínio sem o "www.", para aceitar o endereço com e sem ele. */
const DOMINIO = marca.dominio.replace(/^www\./, "");

/**
 * Google Analytics do site inteiro (só carrega se houver um ID em src/config/site.ts), com
 * dois cuidados: fora do domínio do site (localhost, prévias) a medição fica desligada, para
 * o teste de quem desenvolve não entrar na conta; e dentro de um <iframe> a página não conta
 * como visita. Os cliques em botões de contato viram eventos.
 */
const INICIO = `
window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
if (location.hostname !== '${DOMINIO}' && !location.hostname.endsWith('.${DOMINIO}')) window['ga-disable-${ID}'] = true;
gtag('js', new Date());
gtag('config', '${ID}', { send_page_view: window.self === window.top });
`;

/** O canal de um link de contato, ou nada se o link for outro. */
function canalDe(href: string) {
  if (href.includes("wa.me/") || href.includes("api.whatsapp.com")) return "whatsapp";
  if (href.startsWith("mailto:")) return "email";
  if (contato.instagram && href.startsWith(contato.instagram)) return "instagram";
  if (contato.facebook && href.startsWith(contato.facebook)) return "facebook";
  return null;
}

/** Onde o botão está: o id da seção, ou topo, rodapé e afins quando ela não tem id. */
function secaoDe(elo: Element) {
  const bloco = elo.closest("section[id], header, footer, nav, aside");
  return bloco?.id || bloco?.tagName.toLowerCase() || "pagina";
}

export function Medicao() {
  // Um ouvinte só no documento cobre todos os botões de contato, dos que já existem aos
  // que vierem: clique no WhatsApp vira o evento "clique_whatsapp", os outros canais,
  // "clique_contato". Os dois levam o texto do botão e a seção em que ele está.
  useEffect(() => {
    const aoClicar = (e: MouseEvent) => {
      const elo = (e.target as Element | null)?.closest?.("a[href]");
      if (!elo) return;
      const canal = canalDe(elo.getAttribute("href") ?? "");
      if (!canal) return;
      window.gtag?.("event", canal === "whatsapp" ? "clique_whatsapp" : "clique_contato", {
        canal,
        botao: (elo.getAttribute("aria-label") ?? elo.textContent ?? "").trim().slice(0, 80),
        secao: secaoDe(elo),
      });
    };
    document.addEventListener("click", aoClicar, { capture: true });
    return () => document.removeEventListener("click", aoClicar, { capture: true });
  }, []);

  if (!ID) return null;
  return (
    <>
      <Script id="medicao-inicio">{INICIO}</Script>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${ID}`} />
    </>
  );
}
