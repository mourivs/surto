import Link from "next/link";
import { MediaSlot } from "@/components/system/MediaSlot";
import { Reveal } from "@/components/system/Reveal";
import { showcase } from "@/lib/content/home";

/**
 * SplitShowcase — dois blocos tipograficos gigantes (ON/OFF TRACK do site de
 * referencia). Palavras enormes, imagem alta ao lado, lados alternados.
 */
export function SplitShowcase() {
  return (
    <div className="border-b border-line">
      {showcase.map((block, i) => {
        const flip = i % 2 === 1;
        return (
          <section
            key={block.word2}
            className="mx-auto grid max-w-[1180px] items-center gap-10 px-[clamp(22px,5vw,50px)] py-[clamp(52px,8vh,92px)] lg:grid-cols-2"
          >
            <Reveal className={`flex flex-col gap-8 ${flip ? "lg:order-2" : ""}`}>
              <div className="flex items-center gap-3">
                <span className="text-label uppercase tracking-[2px] text-gamma">{block.kicker}</span>
              </div>

              <h2 className="font-display uppercase leading-[0.82] tracking-tight text-cream">
                <span className="block text-grey" style={{ fontSize: "clamp(30px, 4vw, 56px)" }}>
                  {block.word1}
                </span>
                <span className="block whitespace-nowrap" style={{ fontSize: "clamp(32px, 6.5vw, 92px)" }}>
                  {block.word2}
                </span>
              </h2>

              <p className="max-w-md text-body text-grey">{block.copy}</p>

              <Link
                href={block.href}
                className="group inline-flex w-fit items-center gap-3 text-label uppercase tracking-[1px] text-gamma"
              >
                {block.hrefLabel}
              </Link>
            </Reveal>

            <Reveal delay={80} className={flip ? "lg:order-1" : ""}>
              <MediaSlot src={block.img.src} alt={block.img.alt} ratio={block.img.ratio} label={block.kicker} />
            </Reveal>
          </section>
        );
      })}
    </div>
  );
}
