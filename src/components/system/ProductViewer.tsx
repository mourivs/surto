"use client";

import { createElement, useEffect, useState } from "react";

/**
 * ProductViewer — visualizador 3D do produto (model-viewer do Google).
 *
 * Rotacao sempre disponivel no arraste. O ZOOM so liga quando a pessoa clica
 * no modelo; enquanto nao clicou, a roda do mouse rola a pagina normalmente,
 * sem mexer no 3D. Ao tirar o cursor, o zoom desliga de novo.
 *
 * O arquivo fica em /public/models/surto.glb.
 */
export function ProductViewer({
  src = "/models/surto-carbon.glb",
  className = "",
}: {
  src?: string;
  className?: string;
}) {
  const [ready, setReady] = useState(false);
  const [active, setActive] = useState(false);

  useEffect(() => {
    const ID = "model-viewer-cdn";
    if (document.getElementById(ID)) {
      setReady(true);
      return;
    }
    const s = document.createElement("script");
    s.id = ID;
    s.type = "module";
    s.src = "https://cdn.jsdelivr.net/npm/@google/model-viewer@3.5.0/dist/model-viewer.min.js";
    s.onload = () => setReady(true);
    document.head.appendChild(s);
  }, []);

  const mvProps: Record<string, unknown> = {
    src,
    alt: "SURTO em 3D",
    "camera-controls": "",
    "disable-pan": "",
    "auto-rotate": "",
    "auto-rotate-delay": "0",
    "rotation-per-second": "18deg",
    "interaction-prompt": "none",
    "touch-action": "pan-y",
    "shadow-intensity": "0.9",
    "shadow-softness": "1",
    exposure: "1.15",
    "tone-mapping": "neutral",
    "environment-image": "neutral",
    "camera-orbit": "25deg 78deg 105%",
    "field-of-view": "30deg",
    style: {
      width: "100%",
      height: "100%",
      backgroundColor: "transparent",
    } as React.CSSProperties,
  };
  // zoom so quando ativo (depois do clique)
  if (!active) mvProps["disable-zoom"] = "";

  return (
    <div
      className={`relative overflow-hidden bg-blackout transition-shadow duration-300 ${
        active ? "shadow-[inset_0_0_0_1px_var(--gamma)]" : ""
      } ${className}`}
      onClick={() => setActive(true)}
      onMouseLeave={() => setActive(false)}
    >
      {/* glow verde de fundo */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(60% 55% at 42% 55%, color-mix(in srgb, var(--gamma) 22%, transparent), transparent 70%)",
        }}
      />

      {ready ? (
        createElement("model-viewer", mvProps)
      ) : (
        <div className="absolute inset-0 grid place-items-center">
          <span className="text-micro uppercase tracking-[1.5px] text-grey-dim">carregando 3D</span>
        </div>
      )}

      {/* dica de interacao */}
      <span className="pointer-events-none absolute bottom-4 left-1/2 -translate-x-1/2 text-micro uppercase tracking-[1.5px] text-grey-dim">
        {active ? "zoom ativo · role para sair" : "arraste para girar · clique para dar zoom"}
      </span>
    </div>
  );
}
