"use client";

import { useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";

/**
 * Reveal — scroll reveal leve, entra E sai. Ao entrar na viewport o conteudo
 * aparece (fade + leve subida + foco), e ao sair ele desaparece de novo.
 * Efeito discreto. Passe `once` para fixar apos a primeira aparicao.
 */
export function Reveal({
  children,
  delay = 0,
  y = 16,
  className = "",
  once = false,
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
  once?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    // Fail-open: se nao houver IntersectionObserver, mostra direto.
    if (typeof IntersectionObserver === "undefined") {
      setShown(true);
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true);
          if (once) io.disconnect();
        } else if (!once) {
          setShown(false);
        }
      },
      { threshold: 0, rootMargin: "-8% 0px -8% 0px" },
    );
    io.observe(el);
    // Rede de seguranca so no modo once: revela mesmo que o observer falhe.
    const fallback = once ? window.setTimeout(() => setShown(true), 1600) : undefined;
    return () => {
      io.disconnect();
      if (fallback) window.clearTimeout(fallback);
    };
  }, [once]);

  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: shown ? 1 : 0,
        transform: shown ? "translateY(0)" : `translateY(${y}px)`,
        filter: shown ? "blur(0px)" : "blur(4px)",
        transition: `opacity var(--dur-slow) var(--ease) ${delay}ms, transform var(--dur-slow) var(--ease) ${delay}ms, filter var(--dur-slow) var(--ease) ${delay}ms`,
        willChange: "opacity, transform, filter",
      }}
    >
      {children}
    </div>
  );
}
