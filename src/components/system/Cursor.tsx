"use client";

import { useEffect, useRef } from "react";

/**
 * Cursor — cursor customizado (ponto + anel) que segue o mouse.
 * So em ponteiro fino (desktop). O anel cresce sobre elementos interativos.
 * Desligado em reduced motion e em touch.
 */
export function Cursor() {
  const dot = useRef<HTMLDivElement>(null);
  const wrap = useRef<HTMLDivElement>(null);
  const pos = useRef({ x: 0, y: 0 });
  const ring = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine) return;

    document.documentElement.classList.add("has-custom-cursor");

    let raf = 0;
    const render = () => {
      ring.current.x += (pos.current.x - ring.current.x) * 0.18;
      ring.current.y += (pos.current.y - ring.current.y) * 0.18;
      if (dot.current) {
        dot.current.style.transform = `translate(${pos.current.x}px, ${pos.current.y}px)`;
      }
      if (wrap.current) {
        const x = reduced ? pos.current.x : ring.current.x;
        const y = reduced ? pos.current.y : ring.current.y;
        wrap.current.style.transform = `translate(${x}px, ${y}px)`;
      }
      raf = requestAnimationFrame(render);
    };
    raf = requestAnimationFrame(render);

    const move = (e: MouseEvent) => {
      pos.current.x = e.clientX;
      pos.current.y = e.clientY;
      const t = e.target as HTMLElement | null;
      const active = !!t?.closest("a, button, [data-cursor], input, textarea, label");
      wrap.current?.classList.toggle("is-active", active);
    };
    const leave = () => wrap.current?.style.setProperty("opacity", "0");
    const enter = () => wrap.current?.style.setProperty("opacity", "1");

    window.addEventListener("mousemove", move);
    document.addEventListener("mouseleave", leave);
    document.addEventListener("mouseenter", enter);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("mousemove", move);
      document.removeEventListener("mouseleave", leave);
      document.removeEventListener("mouseenter", enter);
      document.documentElement.classList.remove("has-custom-cursor");
    };
  }, []);

  return (
    <>
      <div ref={dot} className="surto-cursor" aria-hidden="true">
        <span className="surto-cursor__dot" />
      </div>
      <div ref={wrap} className="surto-cursor" aria-hidden="true">
        <span className="surto-cursor__ring" />
      </div>
    </>
  );
}
