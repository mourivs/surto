"use client";

import { useState } from "react";
import { Grain } from "@/components/brand/Grain";

/**
 * MediaSlot — imagem com marcador de reserva limpo.
 *
 * Enquanto o arquivo em `src` nao existe em /public, mostra um marcador
 * minimo: cantos tecnicos e um selo pequeno. O caminho do arquivo fica no
 * atributo title (aparece ao passar o mouse), nunca desenhado na tela.
 * Quando a imagem carrega, cobre tudo. `hoverSrc` ativa troca no hover.
 */
export function MediaSlot({
  src,
  hoverSrc,
  alt = "",
  ratio = "3 / 4",
  label,
  priority = false,
  className = "",
  imgClassName = "object-cover",
  grain = true,
}: {
  src: string;
  hoverSrc?: string;
  alt?: string;
  ratio?: string;
  label?: string;
  priority?: boolean;
  className?: string;
  imgClassName?: string;
  grain?: boolean;
}) {
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);
  const [hoverLoaded, setHoverLoaded] = useState(false);

  return (
    <div
      className={`group/media relative overflow-hidden bg-carbon ${className}`}
      style={{ aspectRatio: ratio }}
      title={loaded ? undefined : src}
    >
      {/* Marcador (fica atras da foto real) */}
      <div aria-hidden="true" className="absolute inset-0 border border-line">
        <span className="absolute left-3 top-3 h-3 w-3 border-l border-t border-grey-dim/60" />
        <span className="absolute right-3 top-3 h-3 w-3 border-r border-t border-grey-dim/60" />
        <span className="absolute bottom-3 left-3 h-3 w-3 border-b border-l border-grey-dim/60" />
        <span className="absolute bottom-3 right-3 h-3 w-3 border-b border-r border-grey-dim/60" />
        <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 whitespace-nowrap bg-blackout/80 px-3 py-1 text-[9px] uppercase tracking-[1px] text-grey-dim">
          {label ?? "imagem"}
        </span>
        {grain && <Grain opacity={0.04} />}
      </div>

      {/* Foto real (base) */}
      {!failed && (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={src}
          alt={alt}
          loading={priority ? "eager" : "lazy"}
          decoding="async"
          ref={(node) => {
            // imagens em cache ja vem "complete": marca carregado na hora,
            // senao o onLoad nao dispara e a foto fica invisivel.
            if (node && node.complete && node.naturalWidth > 0) setLoaded(true);
          }}
          onLoad={() => setLoaded(true)}
          onError={() => setFailed(true)}
          className={`absolute inset-0 h-full w-full transition-opacity duration-(--dur) ${imgClassName} ${
            loaded ? "opacity-100" : "opacity-0"
          } ${hoverSrc ? "group-hover/media:opacity-0" : ""}`}
        />
      )}

      {/* Foto de hover (arquivo de estados) */}
      {hoverSrc && (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={hoverSrc}
          alt=""
          aria-hidden="true"
          loading="lazy"
          decoding="async"
          ref={(node) => {
            if (node && node.complete && node.naturalWidth > 0) setHoverLoaded(true);
          }}
          onLoad={() => setHoverLoaded(true)}
          className={`absolute inset-0 h-full w-full object-cover opacity-0 transition-opacity duration-(--dur) ${
            hoverLoaded ? "group-hover/media:opacity-100" : ""
          }`}
        />
      )}
    </div>
  );
}
