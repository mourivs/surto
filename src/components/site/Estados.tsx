import { Grain } from "@/components/brand/Grain";
import { Badge } from "@/components/ui/Badge";
import { Waveform } from "@/components/brand/Waveform";
import { Eyebrow } from "@/components/site/Eyebrow";

const estados = [
  {
    state: "ALFA" as const,
    nome: "Aquecimento",
    descricao: "O ruído começa a cair. O mundo ainda existe, mas não manda.",
    wave: "alfa" as const,
  },
  {
    state: "BETA" as const,
    nome: "Tração",
    descricao: "A tarefa vira a única coisa nítida. O trabalho acontece.",
    wave: "beta" as const,
  },
  {
    state: "GAMA" as const,
    nome: "Surto",
    descricao: "Duas horas viram dez minutos. Aqui o magenta acende.",
    wave: "gama" as const,
  },
];

export function Estados() {
  return (
    <section className="relative border-b border-line bg-carbon py-(--section-padding-y)">
      <Grain opacity={0.1} />
      <div className="relative mx-auto max-w-[1180px] px-[clamp(22px,5vw,50px)]">
        <Eyebrow>Três estados. Nenhum quarto.</Eyebrow>
        <div className="mt-11 grid grid-cols-1 gap-px bg-line md:grid-cols-3">
          {estados.map((e) => (
            <div key={e.state} className="flex flex-col gap-6 bg-blackout p-8">
              <div className="flex items-center justify-between">
                <Badge state={e.state} />
                <span className="text-micro uppercase tracking-[1.5px] text-grey-dim">
                  {e.nome}
                </span>
              </div>
              <Waveform state={e.wave} />
              <p className="text-body text-grey">{e.descricao}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
