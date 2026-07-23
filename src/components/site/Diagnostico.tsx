import { Grain } from "@/components/brand/Grain";
import { Eyebrow } from "@/components/site/Eyebrow";

export function Diagnostico() {
  return (
    <section className="relative border-b border-line py-(--section-padding-y)">
      <Grain opacity={0.03} />
      <div className="relative mx-auto grid max-w-[1180px] grid-cols-1 gap-11 px-[clamp(22px,5vw,50px)] md:grid-cols-[1fr_2fr]">
        <Eyebrow>Diagnóstico</Eyebrow>
        <div className="flex flex-col gap-6 text-h1 font-display uppercase leading-tight">
          <p>
            O mundo inteiro foi projetado pra roubar sua atenção.
            <br />
            Cada notificação. Cada scroll. Cada aba aberta.
          </p>
          <p className="text-gamma">Você não está cansado. Você está sitiado.</p>
        </div>
      </div>
      <div className="relative mx-auto mt-11 grid max-w-[1180px] grid-cols-1 gap-11 px-[clamp(22px,5vw,50px)] md:grid-cols-[1fr_2fr]">
        <span aria-hidden="true" />
        <p className="max-w-xl text-body text-grey">
          SURTO não é um dispositivo. É uma declaração de guerra contra a
          distração. A gente não vende calma — vende o estado que vem antes
          do impossível: aquele momento em que o ruído morre e só sobra você
          e a coisa que precisa ser feita.
        </p>
      </div>
    </section>
  );
}
