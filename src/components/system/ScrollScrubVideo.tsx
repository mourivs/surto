"use client";

import { useEffect, useRef } from "react";
import type { ReactNode } from "react";

/**
 * ScrollScrubVideo — o video avanca conforme voce rola (scrub), como no site
 * de referencia onde a peca se monta no rosto. A secao e alta e fixa por
 * dentro; o progresso do scroll vira o tempo do video, pra frente e pra tras.
 *
 * Para o scrub ficar liso, o mp4 deve ter todos os quadros como keyframe.
 * Enquanto o video nao carrega, o poster (imagem) aparece, nunca um vazio.
 */
export function ScrollScrubVideo({
  mp4,
  webm,
  poster,
  heightVh = 260,
  children,
}: {
  mp4?: string;
  webm?: string;
  poster?: string;
  heightVh?: number;
  children?: ReactNode;
}) {
  const wrap = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const dur = useRef(0);
  const target = useRef(0);
  const cur = useRef(0);

  useEffect(() => {
    const v = video.current;
    const w = wrap.current;
    if (!v || !w) return;

    v.pause();
    const onMeta = () => {
      dur.current = Number.isFinite(v.duration) ? v.duration : 5;
    };
    v.addEventListener("loadedmetadata", onMeta);
    if (v.readyState >= 1) onMeta();

    let raf = 0;
    const loop = () => {
      const rect = w.getBoundingClientRect();
      const span = rect.height - window.innerHeight || 1;
      const p = Math.min(1, Math.max(0, -rect.top / span));
      target.current = p * (dur.current - 0.05);
      // interpolacao suave rumo ao alvo
      cur.current += (target.current - cur.current) * 0.18;
      if (dur.current && Math.abs(cur.current - v.currentTime) > 0.015) {
        try {
          v.currentTime = cur.current;
        } catch {
          /* seek ainda nao disponivel */
        }
      }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      v.removeEventListener("loadedmetadata", onMeta);
    };
  }, []);

  return (
    <section ref={wrap} style={{ height: `${heightVh}vh` }} className="relative">
      <div className="sticky top-0 h-[100svh] overflow-hidden">
        <video
          ref={video}
          muted
          playsInline
          preload="auto"
          poster={poster}
          className="absolute inset-0 h-full w-full object-cover"
        >
          {mp4 && <source src={mp4} type="video/mp4" />}
          {webm && <source src={webm} type="video/webm" />}
        </video>
        {children}
      </div>
    </section>
  );
}
