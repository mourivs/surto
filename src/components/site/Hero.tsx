import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { Grain } from "@/components/brand/Grain";
import { Eyebrow } from "@/components/site/Eyebrow";

export function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-line">
      <div className="absolute inset-0">
        <Image
          src="/img/hero.webp"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-60"
        />
        <Grain opacity={0.06} />
        <div className="absolute inset-0 bg-gradient-to-t from-blackout via-blackout/70 to-blackout/20" />
      </div>

      <div className="relative mx-auto flex max-w-[1180px] flex-col gap-8 px-[clamp(22px,5vw,50px)] py-[clamp(120px,18vh,220px)]">
        <Eyebrow>Neuro-wearable de foco</Eyebrow>
        <h1 className="font-display text-hero uppercase leading-[0.95]">
          Desligue o mundo.
          <br />
          <span className="text-gamma">Ligue você.</span>
        </h1>
        <p className="max-w-lg text-body text-grey">
          Um headband de fibra de carbono, 78g, sem botões. Ele lê o seu
          estado neural e dispara o pico de foco. Não vende calma. Calma é
          pra quem desistiu.
        </p>
        <div className="flex flex-wrap gap-4 pt-4">
          <Button href="/reservar" variant="primary">
            Reservar
          </Button>
          <Button href="/produto" variant="ghost">
            Ver o produto
          </Button>
        </div>
      </div>
    </section>
  );
}
