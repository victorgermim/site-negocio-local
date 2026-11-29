"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { registrarLenis } from "@/lib/rolagem";

/** Rolagem com inércia (Lenis) sincronizada com o ScrollTrigger. Desligada para movimento reduzido. */
export function RolagemSuave() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const lenis = new Lenis({ autoRaf: false, lerp: 0.12, wheelMultiplier: 1 });
    registrarLenis(lenis);
    lenis.on("scroll", ScrollTrigger.update);

    const tique = (tempo: number) => lenis.raf(tempo * 1000);
    gsap.ticker.add(tique);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tique);
      lenis.destroy();
      registrarLenis(null);
    };
  }, []);

  return null;
}
