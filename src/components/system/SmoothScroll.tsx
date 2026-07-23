"use client";

import { useEffect } from "react";
import Lenis from "lenis";

/**
 * SmoothScroll — momentum de scroll no estilo do site de referencia.
 * Motion e parte da marca: liga sempre, mesmo com "reduzir movimento" no sistema.
 * Expoe a instancia em window.__lenis para travar/soltar o scroll
 * quando o menu ou a abertura estao abertos.
 */
declare global {
  interface Window {
    __lenis?: Lenis;
  }
}

export function SmoothScroll({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    // Motion e parte da marca: ligamos o scroll suave sempre, mesmo com
    // "reduzir movimento" ativo no sistema.
    const lenis = new Lenis({
      lerp: 0.1,
      wheelMultiplier: 1,
      smoothWheel: true,
      touchMultiplier: 1.5,
    });

    window.__lenis = lenis;

    let raf = 0;
    function loop(time: number) {
      lenis.raf(time);
      raf = requestAnimationFrame(loop);
    }
    raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf);
      lenis.destroy();
      window.__lenis = undefined;
    };
  }, []);

  return <>{children}</>;
}

export function lockScroll() {
  if (typeof window === "undefined") return;
  window.__lenis?.stop();
  document.documentElement.style.overflow = "hidden";
}

export function unlockScroll() {
  if (typeof window === "undefined") return;
  window.__lenis?.start();
  document.documentElement.style.overflow = "";
}
