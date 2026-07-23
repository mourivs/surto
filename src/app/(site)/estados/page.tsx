import type { Metadata } from "next";
import { Eyebrow } from "@/components/site/Eyebrow";
import { Waveform } from "@/components/brand/Waveform";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { StatesArchive } from "@/components/home/StatesArchive";

export const metadata: Metadata = {
  title: "Estados",
  description:
    "Alfa, beta, gama. A escala neural do SURTO. Do aquecimento ao surto. Nenhum quarto estado existe.",
};

const estados = [
  {
    nome: "Aquecimento",
    state: "ALFA" as const,
    wave: "alfa" as const,
    body: "O ruído começa a cair. O mundo ainda existe, mas não manda.",
  },
  {
    nome: "Tração",
    state: "BETA" as const,
    wave: "beta" as const,
    body: "A tarefa vira a única coisa nítida. O trabalho acontece.",
  },
  {
    nome: "Surto",
    state: "GAMA" as const,
    wave: "gama" as const,
    body: "O produto. Duas horas viram dez minutos. Aqui o magenta acende.",
  },
];

export default function EstadosPage() {
  return (
    <main className="flex flex-1 flex-col">
      <section className="border-b border-line pt-[clamp(110px,16vh,160px)] pb-(--section-padding-y)">
        <div className="mx-auto max-w-[1180px] px-[clamp(22px,5vw,50px)]">
          <Eyebrow>Estados</Eyebrow>
          <h1 className="mt-6 max-w-3xl font-display text-hero uppercase leading-[0.9]">
            Escala
            <br />
            <span className="text-gamma">neural.</span>
          </h1>
          <p className="mt-6 max-w-lg text-body text-grey">
            Três estados reais. Do aquecimento ao surto. É a espinha do
            produto, do app e do site. Nenhum quarto estado existe.
          </p>
        </div>
      </section>

      <section className="border-b border-line py-(--section-padding-y)">
        <div className="mx-auto max-w-[1180px] px-[clamp(22px,5vw,50px)]">
          <div className="grid grid-cols-1 gap-px bg-line md:grid-cols-3">
            {estados.map((e) => (
              <div key={e.state} className="flex flex-col gap-6 bg-blackout p-8">
                <div className="flex items-center justify-between">
                  <span className="font-display text-h2 uppercase text-cream">{e.nome}</span>
                  <Badge state={e.state} />
                </div>
                <Waveform state={e.wave} />
                <p className="text-body-sm text-grey">{e.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <StatesArchive />

      <section className="py-(--section-padding-y)">
        <div className="mx-auto flex max-w-[1180px] flex-col items-start gap-8 px-[clamp(22px,5vw,50px)]">
          <h2 className="font-display text-h1 uppercase leading-tight">
            O sinal é seu. O pico também.
          </h2>
          <Button href="/reservar" variant="primary">
            Reservar
          </Button>
        </div>
      </section>
    </main>
  );
}
