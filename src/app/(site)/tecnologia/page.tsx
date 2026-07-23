import type { Metadata } from "next";
import { Eyebrow } from "@/components/site/Eyebrow";
import { Waveform } from "@/components/brand/Waveform";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Tecnologia",
  description:
    "Como o SURTO lê o estado neural: EEG, classificação no aparelho e o disparo do pico gama.",
};

const pipeline = [
  {
    step: "01",
    title: "Leitura",
    body: "6 eletrodos secos captam atividade elétrica cortical em tempo real. Sem gel, sem calibração manual.",
    wave: "alfa" as const,
    state: "ALFA" as const,
  },
  {
    step: "02",
    title: "Classificação",
    body: "Um classificador no aparelho, sem cloud, sem latência de rede, reconhece o padrão de onda e determina o estado.",
    wave: "beta" as const,
    state: "BETA" as const,
  },
  {
    step: "03",
    title: "Disparo",
    body: "Ao atingir gama, o dispositivo confirma o pico. Duas horas de trabalho cabem em dez minutos de percepção.",
    wave: "gama" as const,
    state: "GAMA" as const,
  },
];

export default function TecnologiaPage() {
  return (
    <main className="flex flex-1 flex-col">
      <section className="border-b border-line pt-[clamp(110px,16vh,160px)] pb-(--section-padding-y)">
        <div className="mx-auto max-w-[1180px] px-[clamp(22px,5vw,50px)]">
          <Eyebrow>Tecnologia</Eyebrow>
          <h1 className="mt-6 max-w-2xl font-display text-hero uppercase leading-[0.95]">
            Como ele lê você.
          </h1>
          <p className="mt-6 max-w-lg text-body text-grey">
            Não é adivinhação. É EEG de 6 canais, um classificador no aparelho
            e uma escala de três estados. Nenhum quarto estado existe.
          </p>
        </div>
      </section>

      <section className="border-b border-line py-(--section-padding-y)">
        <div className="mx-auto max-w-[1180px] px-[clamp(22px,5vw,50px)]">
          <div className="grid grid-cols-1 gap-px bg-line md:grid-cols-3">
            {pipeline.map((p) => (
              <div key={p.step} className="flex flex-col gap-6 bg-blackout p-8">
                <div className="flex items-center justify-between">
                  <span className="font-display text-h2 text-grey-dim">
                    {p.step}
                  </span>
                  <Badge state={p.state} />
                </div>
                <Waveform state={p.wave} />
                <h2 className="font-display text-h2 uppercase">{p.title}</h2>
                <p className="text-body-sm text-grey">{p.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-line py-(--section-padding-y)">
        <div className="mx-auto grid max-w-[1180px] grid-cols-1 gap-11 px-[clamp(22px,5vw,50px)] md:grid-cols-[1fr_2fr]">
          <Eyebrow>Sem quarto estado</Eyebrow>
          <div className="flex flex-col gap-6 text-h1 font-display uppercase leading-tight">
            <p>
              Alfa é aquecimento. Beta é tração.
              <br />
              <span className="text-magenta">Gama é o produto.</span>
            </p>
          </div>
        </div>
      </section>

      <section className="py-(--section-padding-y)">
        <div className="mx-auto flex max-w-[1180px] flex-col items-start gap-8 px-[clamp(22px,5vw,50px)]">
          <h2 className="font-display text-h1 uppercase leading-tight">
            O dado é seu. A decisão também.
          </h2>
          <Button href="/reservar" variant="primary">
            Reservar
          </Button>
        </div>
      </section>
    </main>
  );
}
