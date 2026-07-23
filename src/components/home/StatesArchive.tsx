import Link from "next/link";
import { MediaSlot } from "@/components/system/MediaSlot";
import { Reveal } from "@/components/system/Reveal";
import { statesArchive } from "@/lib/content/home";

/**
 * StatesArchive — grade de sessoes com troca no hover (o "Hall of Fame" de
 * capacetes do site de referencia). Base -> pico ao passar o cursor.
 */
export function StatesArchive() {
  return (
    <section className="border-b border-line">
      <div className="mx-auto max-w-[1180px] px-[clamp(22px,5vw,50px)] py-[clamp(52px,8vh,92px)]">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <Reveal className="max-w-xl">
            <div className="flex items-center gap-3">
              <span className="text-label uppercase tracking-[2px] text-gamma">{statesArchive.eyebrow}</span>
            </div>
            <h2 className="mt-6 font-display uppercase leading-[0.85] tracking-tight text-cream" style={{ fontSize: "clamp(38px, 7vw, 108px)" }}>
              {statesArchive.title1}
              <br />
              <span className="text-gamma">{statesArchive.title2}</span>
            </h2>
          </Reveal>
          <Reveal delay={80} className="max-w-sm">
            <p className="text-body text-grey">{statesArchive.copy}</p>
            <Link
              href={statesArchive.ctaHref}
              className="group mt-6 inline-flex items-center gap-3 text-label uppercase tracking-[1px] text-gamma"
            >
              {statesArchive.ctaLabel}
            </Link>
          </Reveal>
        </div>

        <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
          {statesArchive.items.map((it, i) => (
            <Reveal key={it.name} delay={(i % 4) * 70}>
              <figure className="group">
                <MediaSlot
                  src={it.base}
                  hoverSrc={it.hover}
                  alt={it.name}
                  ratio={it.ratio}
                  label={it.tag}
                  className="border border-magenta/25 transition-[border-color,box-shadow] duration-300 group-hover:border-magenta/90 group-hover:shadow-[0_0_36px_-8px_var(--magenta)]"
                />
                <figcaption className="mt-3 flex items-center justify-between border-t border-line pt-3">
                  <span className="font-display text-h2 uppercase leading-none text-cream">{it.name}</span>
                  <span className="text-micro uppercase tracking-[1.5px] text-grey-dim group-hover:text-gamma">
                    {it.tag}
                  </span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
