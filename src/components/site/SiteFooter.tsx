import Link from "next/link";
import { Gamma } from "@/components/brand/Gamma";
import { Waveform } from "@/components/brand/Waveform";
import { Marquee } from "@/components/system/Marquee";
import { VideoSlot } from "@/components/system/VideoSlot";
import { nav, footer, social } from "@/lib/content/home";

/**
 * SiteFooter — rodape assinatura no ritmo do site de referencia:
 * declaracao gigante, colunas de links, wordmark enorme e marquee.
 */
export function SiteFooter() {
  return (
    <footer className="relative overflow-hidden border-t border-line bg-blackout">
      {/* declaracao */}
      <div className="mx-auto max-w-[1180px] px-[clamp(22px,5vw,50px)] pt-[clamp(52px,8vh,88px)]">
        <div className="flex items-start gap-6">
          <h2 className="font-display uppercase leading-[0.95] text-cream" style={{ fontSize: "clamp(32px, 7.5vw, 120px)" }}>
            A marca nunca
            <br />
            pede licen<span className="text-gamma">ç</span>a.
          </h2>
        </div>

        <div className="mt-10 flex flex-wrap items-end justify-between gap-8">
          <Waveform state="beta" className="opacity-80" />
          <a
            href={`mailto:${footer.email}`}
            className="border border-line px-5 py-3 text-label uppercase tracking-[1px] text-grey transition-colors duration-(--dur-fast) hover:border-gamma hover:text-gamma"
          >
            {footer.email}
          </a>
        </div>
      </div>

      {/* colunas */}
      <div className="mx-auto mt-10 grid max-w-[1180px] gap-10 border-t border-line px-[clamp(22px,5vw,50px)] py-10 sm:grid-cols-3">
        <div className="flex flex-col gap-4">
          <span className="text-micro uppercase tracking-[1.5px] text-grey-dim">{footer.pagesLabel}</span>
          {nav.links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="text-label uppercase tracking-[1px] text-grey transition-colors duration-(--dur-fast) hover:text-gamma"
            >
              {l.label}
            </Link>
          ))}
        </div>

        <div className="flex flex-col gap-4">
          <span className="text-micro uppercase tracking-[1.5px] text-grey-dim">{footer.followLabel}</span>
          {social.links.map((l) => (
            <a
              key={l.label}
              href={l.href}
              target="_blank"
              rel="noreferrer"
              className="text-label uppercase tracking-[1px] text-grey transition-colors duration-(--dur-fast) hover:text-gamma"
            >
              {l.label}
            </a>
          ))}
        </div>

        <div className="flex flex-col gap-4">
          <span className="text-micro uppercase tracking-[1.5px] text-grey-dim">sinal</span>
          <Link
            href="/reservar"
            className="inline-flex w-fit border border-gamma px-6 py-3 text-label font-bold uppercase tracking-[1px] text-gamma transition-colors duration-(--dur-fast) hover:bg-gamma hover:text-blackout"
          >
            {footer.signup}
          </Link>
          <p className="max-w-[26ch] text-body-sm text-grey">{nav.tagline}</p>
        </div>
      </div>

      {/* logo animado (Motion) */}
      <div className="border-t border-line">
        <div className="mx-auto max-w-[1180px] px-[clamp(22px,5vw,50px)] py-10">
          <VideoSlot mp4="/video/surto-logo.mp4" ratio="16 / 9" className="w-full" />
        </div>
      </div>

      {/* marquee */}
      <div className="border-y border-line py-3 text-micro uppercase tracking-[1.5px] text-grey-dim">
        <Marquee speed={40}>
          <span className="px-6">desligue o mundo. ligue você.</span>
          <span className="px-6 text-gamma">Γ</span>
          <span className="px-6">calma é pra quem desistiu.</span>
          <span className="px-6 text-gamma">Γ</span>
        </Marquee>
      </div>

      {/* base legal */}
      <div className="mx-auto flex max-w-[1180px] flex-col gap-3 px-[clamp(22px,5vw,50px)] py-8 text-micro uppercase tracking-[1.5px] text-grey-dim sm:flex-row sm:items-center sm:justify-between">
        <span className="inline-flex items-center gap-2">
          SUR<Gamma state="repouso" className="text-[0.8em]" />O © 2026. {footer.copyright}
        </span>
        <span className="flex gap-6">
          {footer.legal.map((l) => (
            <a key={l.label} href={l.href} className="transition-colors duration-(--dur-fast) hover:text-gamma">
              {l.label}
            </a>
          ))}
        </span>
      </div>
    </footer>
  );
}
