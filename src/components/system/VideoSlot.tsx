"use client";

import { useEffect, useRef, useState } from "react";

/**
 * VideoSlot — video em loop, mudo, autoplay, com fallback para o poster.
 *
 * Aceita webm e/ou mp4. So renderiza a fonte que existe, entao nao ha
 * requisicao 404 quebrando o player. Toca sozinho quando entra na viewport
 * e pausa quando sai, para poupar bateria. Se nenhum video carregar, mostra
 * o poster (imagem).
 */
export function VideoSlot({
  mp4,
  webm,
  poster,
  className = "",
  ratio = "16 / 9",
}: {
  mp4?: string;
  webm?: string;
  poster?: string;
  className?: string;
  ratio?: string;
}) {
  const ref = useRef<HTMLVideoElement>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.play().catch(() => {});
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) el.play().catch(() => {});
        else el.pause();
      },
      { threshold: 0.2 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  if (failed || (!webm && !mp4)) {
    return (
      <div className={`relative overflow-hidden bg-carbon ${className}`} style={{ aspectRatio: ratio }}>
        {poster && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={poster} alt="" className="absolute inset-0 h-full w-full object-cover" />
        )}
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-carbon ${className}`} style={{ aspectRatio: ratio }}>
      <video
        ref={ref}
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        poster={poster}
        onError={() => setFailed(true)}
        className="absolute inset-0 h-full w-full object-cover"
      >
        {webm && <source src={webm} type="video/webm" />}
        {mp4 && <source src={mp4} type="video/mp4" />}
      </video>
    </div>
  );
}
