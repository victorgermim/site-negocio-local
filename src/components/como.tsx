"use client";

import { useRef } from "react";
import { Titulo } from "@/components/revelar";
import { passos } from "@/config/site";
import { gsap, MOVIMENTO, useGSAP } from "@/lib/gsap";

/** "Como funciona": os passos de src/config/site.ts, com uma linha que acompanha a rolagem. */
export function Como() {
  const raiz = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOVIMENTO, () => {
        gsap.fromTo(".cm-linha", { scaleX: 0 }, { scaleX: 1, ease: "none", scrollTrigger: { trigger: ".cm-passos", start: "top 80%", end: "top 30%", scrub: 0.6 } });
      });
    },
    { scope: raiz },
  );

  return (
    <section ref={raiz} id="como" aria-labelledby="como-titulo" className="border-t border-osso/10 bg-ink py-20 lg:py-32">
      <div className="mx-auto max-w-[1440px] px-4 md:px-8">
        <p className="rotulo text-fogo" data-revelar>
          Como funciona
        </p>
        <Titulo id="como-titulo" className="mt-5 text-[clamp(2.5rem,7vw,5.5rem)]" linhas={["Simples do começo", "ao fim."]} />

        <div className="cm-passos relative mt-14 lg:mt-20">
          <span aria-hidden="true" className="absolute inset-x-0 top-0 hidden h-px bg-osso/15 lg:block" />
          <span aria-hidden="true" className="cm-linha absolute inset-x-0 top-0 hidden h-0.5 origin-left bg-fogo lg:block" />
          <ol className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
            {passos.map((p, i) => (
              <li key={p.titulo} className="border-t border-osso/15 pt-6 lg:border-0 lg:pt-10" data-revelar>
                <span className="titulo block text-[5rem] leading-none text-fogo lg:text-[6.5rem]">{i + 1}</span>
                <h3 className="titulo mt-5 text-2xl lg:text-[1.75rem]">{p.titulo}</h3>
                <p className="mt-3 max-w-[32ch] text-lg text-osso/70">{p.texto}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
