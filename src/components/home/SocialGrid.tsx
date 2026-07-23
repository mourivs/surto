import { MediaSlot } from "@/components/system/MediaSlot";
import { Reveal } from "@/components/system/Reveal";
import { social } from "@/lib/content/home";

/**
 * SocialGrid — "what's up on socials" do site de referencia. Grade de quadros
 * do territorio + links para seguir o sinal.
 */
export function SocialGrid() {
  return (
    <section className="border-b border-line">
      <div className="mx-auto max-w-[1180px] px-[clamp(22px,5vw,50px)] py-[clamp(52px,8vh,92px)]">
        <Reveal className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <div className="flex items-center gap-3">
              <span className="text-label uppercase tracking-[2px] text-gamma">{social.eyebrow}</span>
            </div>
            <h2 className="mt-6 font-display uppercase leading-[0.85] tracking-tight text-cream" style={{ fontSize: "clamp(34px, 6.5vw, 104px)" }}>
              {social.title1} <span className="text-gamma">{social.title2}</span>
            </h2>
          </div>
          <div className="flex flex-wrap gap-x-6 gap-y-2">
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
        </Reveal>

        <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {social.images.map((img, i) => (
            <Reveal key={img.src} delay={(i % 6) * 60}>
              <MediaSlot src={img.src} alt={img.alt} ratio={img.ratio} label="territorio" grain={false} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
