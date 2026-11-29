"use client";

import type Lenis from "lenis";

// Instância única do Lenis (rolagem suave), criada em <RolagemSuave>.
let lenis: Lenis | null = null;

export function registrarLenis(instancia: Lenis | null) {
  lenis = instancia;
}

/** Altura atual do cabeçalho fixo, para a rolagem parar logo abaixo dele. */
function alturaCabecalho() {
  const valor = getComputedStyle(document.documentElement).getPropertyValue("--altura-topo");
  return Number.parseFloat(valor) || 0;
}

/** `offset`: por padrão desconta o cabeçalho fixo do site. */
export function rolarPara(id: string, offset = -alturaCabecalho() + 1) {
  const alvo = document.getElementById(id);
  if (!alvo) return;
  if (lenis) {
    lenis.scrollTo(alvo, { offset, duration: 1.1 });
  } else {
    const y = alvo.getBoundingClientRect().top + window.scrollY + offset;
    const reduzido = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: y, behavior: reduzido ? "auto" : "smooth" });
  }
}

/** Trava a rolagem da página (menu do celular aberto). */
export function travarRolagem(travar: boolean) {
  if (lenis) {
    if (travar) lenis.stop();
    else lenis.start();
  }
  document.documentElement.classList.toggle("rolagem-travada", travar);
}
