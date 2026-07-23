"use client";

import { useEffect, useRef, useState } from "react";
import { MediaSlot } from "@/components/system/MediaSlot";
import { gallery } from "@/lib/content/home";

/**
 * HorizontalGallery — o scroll vertical vira movimento horizontal (secao fixada),
 * a assinatura do site de referencia. Fotos de campanha com legenda, intercaladas
 * com frases gigantes do manifesto.
 *
 * Desktop: pin + translateX interpolado (lerp) para movimento fluido.
 * Mobile / reduced motion: rolagem horizontal nativa com snap.
 */
function ratioNum(r: string) {
  const [a, b] = r.split("/").map((n) => parseFloat(n.trim()));
  return b ? a / b : 1;
}

export function HorizontalGallery() {
  const section = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const travel = useRef(0);
  const current = useRef(0);
  const [pin, setPin] = useState(false);
  const [height, setHeight] = useState<string | undefined>();

  useEffect(() => {
    const decide = () => {
      setPin(window.innerWidth >= 1024);
    };
    decide();
    window.addEventListener("resize", decide);
    return () => window.removeEventListener("resize", decide);
  }, []);

  useEffect(() => {
    if (!pin) {
      setHeight(undefined);
      if (track.current) track.current.style.transform = "";
      return;
    }
    let raf = 0;

    const measure = () => {
      const t = track.current;
      if (!t) return;
      travel.current = Math.max(0, t.scrollWidth - window.innerWidth);
      setHeight(`${window.innerHeight + travel.current}px`);
    };

    const loop = () => {
      const s = section.current;
      const t = track.current;
      if (s && t) {
        const rect = s.getBoundingClientRect();
        const span = rect.height - window.innerHeight || 1;
        const progress = Math.min(1, Math.max(0, -rect.top / span));
        const target = -progress * travel.current;
        // interpolacao para suavizar
        current.current += (target - current.current) * 0.12;
        if (Math.abs(target - current.current) < 0.4) current.current = target;
        t.style.transform = `translate3d(${current.current.toFixed(2)}px, 0, 0)`;
      }
      raf = requestAnimationFrame(loop);
    };

    measure();
    raf = requestAnimationFrame(loop);
    window.addEventListener("resize", measure);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", measure);
    };
  }, [pin]);

  const panels = (
    <>
      {/* painel de abertura */}
      <div className="flex h-[62vh] shrink-0 flex-col justify-between" style={{ width: "min(78vw, 440px)" }}>
        <div className="flex items-center gap-3">
          <span className="text-label uppercase tracking-[2px] text-gamma">o sinal em movimento</span>
        </div>
        <h2 className="font-display uppercase leading-[0.9] text-cream" style={{ fontSize: "clamp(38px, 6vw, 92px)" }}>
          Do ru<span className="text-gamma">í</span>do
          <br />
          ao pico.
        </h2>
        <p className="max-w-xs text-body-sm text-grey">
          Role. Cada quadro e um passo de estado: alfa, beta, gama.
        </p>
      </div>

      {gallery.map((item, i) => {
        if (item.type === "quote") {
          return (
            <div
              key={i}
              className="flex h-[62vh] shrink-0 items-center"
              style={{ width: "min(86vw, 720px)" }}
            >
              <blockquote className="font-display uppercase leading-[0.98] text-cream" style={{ fontSize: "clamp(28px, 4.2vw, 64px)" }}>
                {item.text}
                <span className="text-gamma">Γ</span>
                {item.sign && (
                  <cite className="mt-6 block font-body text-micro not-italic uppercase tracking-[1.5px] text-grey-dim">
                    {item.sign}
                  </cite>
                )}
              </blockquote>
            </div>
          );
        }
        if (item.peak) {
          // Quadro de pico: glitch magenta ("surto") no hover.
          return (
            <figure
              key={i}
              className="peakfig group/gl h-[62vh] shrink-0 bg-carbon"
              style={{ width: `calc(62vh * ${ratioNum(item.ratio)})` }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={item.src} alt={item.alt} className="peakfig__img absolute inset-0 h-full w-full object-cover" />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={item.src} alt="" aria-hidden="true" className="peakfig__layer peakfig__layer--m absolute inset-0 h-full w-full object-cover" />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={item.src} alt="" aria-hidden="true" className="peakfig__layer peakfig__layer--g absolute inset-0 h-full w-full object-cover" />
              <span aria-hidden="true" className="peakfig__flash absolute inset-0" />
              <span aria-hidden="true" className="peakfig__scan absolute inset-x-0" />
              <figcaption className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between bg-gradient-to-t from-blackout/80 to-transparent p-4">
                <span className="font-display text-h2 uppercase leading-none text-cream transition-colors duration-200 group-hover/gl:text-magenta">
                  {item.place}
                </span>
                <span className="text-micro uppercase tracking-[1.5px] text-gamma transition-colors duration-200 group-hover/gl:text-magenta">
                  {item.year}
                </span>
              </figcaption>
            </figure>
          );
        }
        return (
          <figure key={i} className="relative h-[62vh] shrink-0">
            <MediaSlot
              src={item.src}
              alt={item.alt}
              ratio={item.ratio}
              className="h-full"
              imgClassName="object-cover transition-transform duration-[700ms] ease-(--ease) group-hover/media:scale-105"
              priority={i < 2}
            />
            <figcaption className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between bg-gradient-to-t from-blackout/80 to-transparent p-4">
              <span className="font-display text-h2 uppercase leading-none text-cream">
                {item.place}
              </span>
              <span className="text-micro uppercase tracking-[1.5px] text-gamma">{item.year}</span>
            </figcaption>
          </figure>
        );
      })}

      {/* painel final */}
      <div className="flex h-[62vh] shrink-0 items-center" style={{ width: "min(70vw, 340px)" }}>
        <div className="flex flex-col gap-4">
          <span className="text-micro uppercase tracking-[1.5px] text-grey-dim">fim do arquivo</span>
          <span className="font-display text-h1 uppercase leading-none text-carbon-2">SURΓO</span>
        </div>
      </div>
    </>
  );

  if (!pin) {
    return (
      <section className="border-b border-line py-[clamp(60px,8vh,100px)]">
        <div
          className="flex snap-x snap-mandatory gap-4 overflow-x-auto px-[clamp(22px,5vw,50px)] pb-4 [&::-webkit-scrollbar]:hidden"
          style={{ WebkitOverflowScrolling: "touch", scrollbarWidth: "none" }}
        >
          <div className="flex gap-4 [&>*]:snap-start">{panels}</div>
        </div>
      </section>
    );
  }

  return (
    <section ref={section} className="relative border-b border-line" style={{ height }}>
      <div className="sticky top-0 flex h-screen items-center overflow-hidden">
        <div ref={track} className="flex items-center gap-4 pl-[clamp(22px,5vw,50px)] pr-[20vw] will-change-transform">
          {panels}
        </div>
      </div>
    </section>
  );
}
