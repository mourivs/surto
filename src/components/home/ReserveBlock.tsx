import Link from "next/link";
import { MediaSlot } from "@/components/system/MediaSlot";
import { Reveal } from "@/components/system/Reveal";
import { reserve } from "@/lib/content/home";

/**
 * ReserveBlock — a vitrine do "World Drivers' Champion" do site de referencia
 * vira a chamada de reserva do SURTO. Declaracao + colecao de imagens + CTA.
 */
export function ReserveBlock() {
  return (
    <section className="border-b border-line bg-carbon/30">
      <div className="mx-auto max-w-[1180px] px-[clamp(22px,5vw,50px)] py-[clamp(52px,8vh,92px)]">
        <Reveal className="flex flex-col items-start gap-6 text-left">
          <div className="flex items-center gap-3">
            <span className="text-label uppercase tracking-[2px] text-gamma">{reserve.eyebrow}</span>
          </div>
          <h2 className="font-display uppercase leading-[0.85] tracking-tight text-cream" style={{ fontSize: "clamp(38px, 8.5vw, 150px)" }}>
            {reserve.title1} <span className="text-gamma">{reserve.title2}</span>
          </h2>
          <p className="max-w-xl text-body text-grey">{reserve.copy}</p>
          <Link
            href={reserve.ctaHref}
            className="mt-2 inline-flex border border-gamma bg-gamma px-8 py-4 text-label font-bold uppercase tracking-[1px] text-blackout transition-colors duration-(--dur-fast) hover:bg-transparent hover:text-gamma"
          >
            {reserve.ctaLabel}
          </Link>
        </Reveal>

        <div className="mt-10 grid grid-cols-2 gap-3 md:grid-cols-4">
          {reserve.images.map((img, i) => (
            <Reveal key={img.src} delay={(i % 4) * 70}>
              <MediaSlot src={img.src} alt={img.alt} ratio={img.ratio} label="edicao" />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
