"use client";

import { useEffect, useRef, useState } from "react";
import { ScrollScrubVideo } from "@/components/system/ScrollScrubVideo";
import { surtoBreak } from "@/lib/content/home";

/**
 * SurtoBreak — o momento de pico. O video se monta conforme voce rola (scrub).
 * O texto aparece cheio ao entrar na secao (logo depois do bloco horizontal)
 * e vai encolhendo e sumindo conforme a barra do surto cresce. Sem imagem de
 * poster: so o video.
 */
export function SurtoBreak() {
  const ref = useRef<HTMLDivElement>(null);
  const [p, setP] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let raf = 0;
    const loop = () => {
      const rect = el.getBoundingClientRect();
      const span = rect.height - window.innerHeight || 1;
      setP(Math.min(1, Math.max(0, -rect.top / span)));
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, []);

  // texto cheio na entrada, some por volta de metade da secao
  const textVis = Math.max(0, 1 - p / 0.5);
  const hot = p > 0.55;

  return (
    <div ref={ref} className="relative border-b border-line bg-blackout">
      <ScrollScrubVideo mp4={surtoBreak.video.mp4} webm={surtoBreak.video.webm} heightVh={260}>
        {/* veu: escurece quando o texto esta na tela, abre quando o texto some */}
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-blackout via-blackout/20 to-blackout/50"
          style={{ opacity: 0.35 + 0.55 * textVis }}
        />

        {/* bloco de texto central: entra cheio, encolhe e some com o scroll */}
        <div
          className="absolute inset-0 flex items-center justify-center px-6"
          style={{
            opacity: textVis,
            transform: `translateY(${-(1 - textVis) * 44}px) scale(${0.7 + 0.3 * textVis})`,
            willChange: "opacity, transform",
          }}
        >
          <div className="flex flex-col items-center text-center">
            <div className="mb-6 flex items-center gap-3">
              <span className="text-label uppercase tracking-[2px] text-gamma">{surtoBreak.eyebrow}</span>
            </div>
            <h2
              className="font-display uppercase leading-[0.9] text-cream"
              style={{ fontSize: "clamp(44px, 11vw, 168px)" }}
            >
              {surtoBreak.title}
            </h2>
            <p className="mt-6 max-w-md text-body text-cream/85">{surtoBreak.copy}</p>
          </div>
        </div>

        {/* rodape: barra de progresso do surto (sempre visivel) */}
        <div className="absolute inset-x-0 bottom-0 mx-auto flex max-w-[1180px] items-center justify-between gap-4 px-[clamp(22px,5vw,50px)] pb-10 text-micro uppercase tracking-[1.5px] text-grey-dim">
          <span>{hot ? "surto" : "role para disparar"}</span>
          <span className="mx-6 h-px flex-1 bg-line">
            <span
              className="block h-full transition-[width] duration-100"
              style={{ width: `${Math.round(p * 100)}%`, background: hot ? "var(--magenta)" : "var(--gamma)" }}
            />
          </span>
          <span className={hot ? "text-magenta" : "text-gamma"}>{String(Math.round(p * 100)).padStart(3, "0")}%</span>
        </div>
      </ScrollScrubVideo>
    </div>
  );
}
