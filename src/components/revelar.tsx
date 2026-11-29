"use client";

import { gsap, MOVIMENTO, ScrollTrigger, useGSAP } from "@/lib/gsap";

/**
 * Animações de entrada da página inteira, ligadas por atributo:
 *   data-revelar        o bloco sobe e aparece quando entra na tela
 *   .linha[data-linha]  linha de título que sobe de dentro da máscara
 * Sem JavaScript ou com "menos movimento", tudo já nasce visível.
 */
export function Revelar() {
  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add(MOVIMENTO, () => {
      const blocos = gsap.utils.toArray<HTMLElement>("[data-revelar]");
      gsap.set(blocos, { autoAlpha: 0, y: 48 });
      ScrollTrigger.batch(blocos, {
        start: "top 90%",
        once: true,
        onEnter: (lote) => gsap.to(lote, { autoAlpha: 1, y: 0, duration: 0.9, stagger: 0.08, ease: "power3.out", overwrite: true }),
      });

      const linhas = gsap.utils.toArray<HTMLElement>(".linha[data-linha] > span");
      gsap.set(linhas, { yPercent: 115 });
      ScrollTrigger.batch(linhas, {
        start: "top 92%",
        once: true,
        onEnter: (lote) => gsap.to(lote, { yPercent: 0, duration: 1.1, stagger: 0.09, ease: "expo.out", overwrite: true }),
      });
    });
  });

  return null;
}

/** Título de seção em linhas que sobem uma depois da outra. */
export function Titulo({ id, linhas, className }: { id?: string; linhas: React.ReactNode[]; className?: string }) {
  return (
    <h2 id={id} className={`titulo ${className ?? ""}`}>
      {linhas.map((l, i) => (
        <span key={i} className="linha" data-linha>
          <span>{l}</span>
        </span>
      ))}
    </h2>
  );
}
