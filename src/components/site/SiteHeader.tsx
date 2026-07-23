"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Gamma } from "@/components/brand/Gamma";
import { MediaSlot } from "@/components/system/MediaSlot";
import { ThemeToggle } from "@/components/system/ThemeToggle";
import { lockScroll, unlockScroll } from "@/components/system/SmoothScroll";
import { nav } from "@/lib/content/home";

/**
 * SiteHeader — barra minima + menu em tela cheia com grade de imagens,
 * no ritmo do site de referencia. O menu trava o scroll e revela a
 * imagem do link em foco.
 */
export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hover, setHover] = useState(0);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (open) lockScroll();
    else unlockScroll();
  }, [open]);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const featured = nav.menuImages[hover % nav.menuImages.length];

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-[80] transition-colors duration-(--dur) ${
          scrolled && !open
            ? "border-b border-line bg-blackout/80 backdrop-blur"
            : "border-b border-transparent"
        }`}
      >
        <div className="mx-auto flex max-w-[1180px] items-center justify-between px-[clamp(22px,5vw,50px)] py-5">
          <Link
            href="/"
            className="font-display text-h2 uppercase leading-none tracking-tight text-cream"
            aria-label="SURTO, inicio"
          >
            SUR<Gamma state="repouso" />O
          </Link>

          <div className="flex items-center gap-6">
            <ThemeToggle />
            <Link
              href="/reservar"
              className="hidden text-label uppercase tracking-[1px] text-grey transition-colors duration-(--dur-fast) hover:text-gamma sm:block"
            >
              Reservar
            </Link>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-label={open ? "Fechar menu" : "Abrir menu"}
              className="flex items-center gap-3 text-label uppercase tracking-[1px] text-cream"
            >
              <span className="hidden md:inline">{open ? "fechar" : "menu"}</span>
              <span className="relative block h-3 w-6">
                <span
                  className={`absolute left-0 h-px w-6 bg-cream transition-all duration-(--dur) ${
                    open ? "top-1/2 rotate-45" : "top-0"
                  }`}
                />
                <span
                  className={`absolute bottom-0 left-0 h-px w-6 bg-cream transition-all duration-(--dur) ${
                    open ? "bottom-1/2 -rotate-45" : ""
                  }`}
                />
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Menu em tela cheia */}
      <div
        className={`fixed inset-0 z-[70] bg-blackout transition-opacity duration-(--dur) ${
          open ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
        }`}
        aria-hidden={!open}
      >
        <div className="mx-auto grid h-full max-w-[1180px] grid-rows-[1fr_auto] px-[clamp(22px,5vw,50px)] pb-10 pt-24">
          <div className="grid min-h-0 items-center gap-12 overflow-y-auto lg:grid-cols-[1.1fr_0.9fr]">
            {/* links */}
            <nav className="flex flex-col">
              {nav.links.map((link, i) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onMouseEnter={() => setHover(i)}
                  onFocus={() => setHover(i)}
                  className="group flex items-baseline gap-4 border-b border-line py-4 font-display uppercase leading-none text-cream transition-colors duration-(--dur-fast) hover:text-gamma"
                  style={{
                    fontSize: "clamp(34px, 6vw, 76px)",
                    opacity: open ? 1 : 0,
                    transform: open ? "translateY(0)" : "translateY(20px)",
                    transition: `opacity var(--dur) var(--ease) ${120 + i * 60}ms, transform var(--dur) var(--ease) ${120 + i * 60}ms, color var(--dur-fast)`,
                  }}
                >
                  <span className="text-micro tracking-[1px] text-grey-dim group-hover:text-gamma">
                    0{i + 1}
                  </span>
                  {link.label}
                </Link>
              ))}
            </nav>

            {/* imagem em foco + grade */}
            <div className="hidden gap-3 lg:grid">
              <MediaSlot
                src={featured.src}
                alt={featured.alt}
                ratio="16 / 10"
                label="menu"
              />
              <div className="grid grid-cols-4 gap-3">
                {nav.menuImages.map((img, i) => (
                  <button
                    key={img.src}
                    type="button"
                    onMouseEnter={() => setHover(i)}
                    className={`transition-opacity duration-(--dur-fast) ${
                      i === hover % nav.menuImages.length ? "opacity-100" : "opacity-45 hover:opacity-80"
                    }`}
                  >
                    <MediaSlot src={img.src} alt={img.alt} ratio="1 / 1" grain={false} />
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* rodape do menu */}
          <div className="flex flex-col gap-4 border-t border-line pt-6 text-micro uppercase tracking-[1.5px] text-grey-dim sm:flex-row sm:items-center sm:justify-between">
            <span>{nav.tagline}</span>
            <a
              href={`mailto:${nav.email}`}
              className="text-grey transition-colors duration-(--dur-fast) hover:text-gamma"
            >
              {nav.email}
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
