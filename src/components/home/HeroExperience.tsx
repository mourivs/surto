"use client";

import { useEffect, useRef } from "react";
import { Grain } from "@/components/brand/Grain";
import { Gamma } from "@/components/brand/Gamma";
import { Waveform } from "@/components/brand/Waveform";
import { Marquee } from "@/components/system/Marquee";
import { hero } from "@/lib/content/home";

/**
 * HeroExperience — abertura do conteudo. Wordmark gigante, parallax leve no
 * fundo, widget de "proxima sessao" e faixa em loop. Ritmo do site de referencia,
 * cara 100% SURTO.
 */
export function HeroExperience() {
  const bg = useRef<HTMLDivElement>(null);
  const content = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let raf = 0;
    const render = () => {
      const y = window.scrollY;
      if (bg.current) bg.current.style.transform = `translate3d(0, ${y * 0.14}px, 0) scale(1.15)`;
      if (content.current) {
        content.current.style.transform = `translate3d(0, ${y * 0.06}px, 0)`;
        content.current.style.opacity = String(Math.max(0, 1 - y / 760));
      }
      raf = requestAnimationFrame(render);
    };
    raf = requestAnimationFrame(render);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <section className="relative flex min-h-[100svh] flex-col overflow-hidden border-b border-line">
      {/* fundo com parallax */}
      <div ref={bg} className="absolute inset-0 will-change-transform" style={{ transform: "scale(1.15)" }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={hero.bg.src}
          alt=""
          className="h-full w-full object-cover opacity-55"
        />
        <Grain opacity={0.06} />
      </div>
      <div className="surto-vignette absolute inset-0" />

      {/* conteudo */}
      <div
        ref={content}
        className="relative z-10 mx-auto flex w-full max-w-[1180px] flex-1 flex-col justify-between px-[clamp(22px,5vw,50px)] pb-8 pt-28"
      >
        {/* topo */}
        <div className="flex items-center justify-between pt-6">
          <div className="flex items-center gap-3">
            <span className="text-label uppercase tracking-[2px] text-gamma">{hero.eyebrow}</span>
          </div>
          <span className="hidden items-center gap-2 text-micro uppercase tracking-[1.5px] text-cream/80 sm:flex">
            <span className="inline-block h-[6px] w-[6px] rounded-full bg-gamma" />
            {hero.since}
          </span>
        </div>

        {/* centro */}
        <div className="flex flex-col gap-5">
          <h1 className="font-display uppercase leading-[0.86] tracking-tight text-cream" style={{ fontSize: "clamp(72px, 20vw, 300px)" }}>
            SUR<Gamma state="ativo" className="align-baseline" />O
          </h1>
          <div className="flex flex-wrap items-end justify-between gap-5">
            <p className="max-w-md text-body text-cream/85">
              <span className="font-bold text-cream">{hero.subtitle}</span>{" "}
              {hero.support}
            </p>

            {/* proxima sessao */}
            <div className="flex items-center gap-4 border border-line bg-blackout/40 px-5 py-4 backdrop-blur">
              <Waveform state="gama" className="h-10 w-16" />
              <div className="flex flex-col">
                <span className="text-micro uppercase tracking-[1.5px] text-grey-dim">{hero.nextLabel}</span>
                <span className="font-display text-h2 uppercase leading-none text-gamma">{hero.nextValue}</span>
              </div>
            </div>
          </div>
        </div>

        {/* rodape do hero */}
        <div className="flex items-center justify-between pt-6">
          <span className="flex items-center gap-3 text-micro uppercase tracking-[1.5px] text-cream/70">
            <span className="inline-block h-4 w-px animate-pulse bg-gamma" />
            {hero.scrollCue}
          </span>
        </div>
      </div>

      {/* faixa */}
      <div className="relative z-10 border-t border-line bg-blackout/60 py-3 font-display text-h2 uppercase backdrop-blur">
        <Marquee speed={30}>
          {hero.marqueeItems.map((item) => (
            <span key={item} className="flex items-center">
              <span className="px-6 text-grey">{item}</span>
              <span className="text-gamma">Γ</span>
            </span>
          ))}
        </Marquee>
      </div>
    </section>
  );
}
