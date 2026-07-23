"use client";

import { useState } from "react";
import Link from "next/link";
import { Reveal } from "@/components/system/Reveal";
import { Marquee } from "@/components/system/Marquee";
import { partners } from "@/lib/content/home";

/** Caixa de logo com marcador enquanto o SVG nao existe. */
function LogoSlot({ src }: { src: string }) {
  const [failed, setFailed] = useState(false);
  return (
    <span className="group mx-4 inline-flex h-16 w-[160px] items-center justify-center border border-line px-4 transition-all duration-200 hover:border-gamma hover:bg-gamma/5 hover:shadow-[0_0_28px_-8px_var(--gamma)]">
      {failed ? (
        <span className="text-micro uppercase tracking-[1.5px] text-grey-dim transition-colors duration-200 group-hover:text-gamma">
          marca
        </span>
      ) : (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={src}
          alt=""
          onError={() => setFailed(true)}
          className="max-h-8 w-auto opacity-60 transition-opacity duration-200 group-hover:opacity-100"
        />
      )}
    </span>
  );
}

export function Partners() {
  return (
    <section className="border-b border-line">
      <div className="mx-auto grid max-w-[1180px] items-end gap-8 px-[clamp(22px,5vw,50px)] py-[clamp(52px,8vh,92px)] lg:grid-cols-2">
        <Reveal>
          <div className="flex items-center gap-3">
            <span className="text-label uppercase tracking-[2px] text-gamma">{partners.eyebrow}</span>
          </div>
          <h2 className="mt-6 font-display uppercase leading-[0.85] tracking-tight text-cream" style={{ fontSize: "clamp(34px, 6vw, 96px)" }}>
            {partners.title1}
            <br />
            <span className="text-gamma">{partners.title2}</span>
          </h2>
        </Reveal>
        <Reveal delay={80} className="max-w-md lg:justify-self-end">
          <p className="text-body text-grey">{partners.copy}</p>
          <Link
            href={partners.ctaHref}
            className="group mt-6 inline-flex items-center gap-3 text-label uppercase tracking-[1px] text-gamma"
          >
            {partners.ctaLabel}
          </Link>
        </Reveal>
      </div>

      <div className="border-t border-line py-8">
        <Marquee speed={36}>
          {partners.logos.map((src, i) => (
            <LogoSlot key={`${src}-${i}`} src={src} />
          ))}
        </Marquee>
      </div>
    </section>
  );
}
