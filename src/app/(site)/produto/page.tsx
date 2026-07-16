import type { Metadata } from "next";
import Image from "next/image";
import { Eyebrow } from "@/components/site/Eyebrow";
import { TechnicalOverlay } from "@/components/site/TechnicalOverlay";
import { Table } from "@/components/ui/Table";
import { Button } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Produto",
  description:
    "SURTO: headband de fibra de carbono, 78g, sem botões. Especificações completas.",
};

const specs = [
  { item: "Peso", valor: "78g" },
  { item: "Material", valor: "Fibra de carbono" },
  { item: "Sensores", valor: "6 canais EEG" },
  { item: "Autonomia", valor: "14h de sessão contínua" },
  { item: "Carregamento", valor: "USB-C, 40min para 100%" },
  { item: "Resistência", valor: "IP54" },
  { item: "Conectividade", valor: "Bluetooth 5.3, app SURTO" },
  { item: "Botões", valor: "0" },
];

const anatomia = [
  { codigo: "01", label: "Contato temporal", detalhe: "2 eletrodos secos" },
  { codigo: "02", label: "Contato occipital", detalhe: "4 eletrodos secos" },
  { codigo: "03", label: "Núcleo de processamento", detalhe: "on-device, sem cloud" },
  { codigo: "04", label: "Indicador de estado", detalhe: "LED âmbar único" },
];

export default function ProdutoPage() {
  return (
    <main className="flex flex-1 flex-col">
      <section className="border-b border-line py-[--section-padding-y]">
        <div className="mx-auto max-w-[1180px] px-[clamp(22px,5vw,50px)]">
          <Eyebrow>Produto</Eyebrow>
          <h1 className="mt-6 max-w-2xl font-display text-hero uppercase leading-[0.95]">
            A máquina.
          </h1>
          <p className="mt-6 max-w-lg text-body text-grey">
            Sem alma. Sem enfeite. Um instrumento de precisão que existe para
            uma única função: ler o seu estado neural.
          </p>
        </div>

        <div className="relative mx-auto mt-11 aspect-[16/9] max-w-[1180px] bg-carbon">
          <Image
            src="/img/product.webp"
            alt="SURTO — headband de fibra de carbono, vista frontal"
            fill
            sizes="100vw"
            className="object-contain p-11"
          />
          <TechnicalOverlay code="SRT-001" rev="REV.02" />
        </div>
      </section>

      <section className="border-b border-line py-[--section-padding-y]">
        <div className="mx-auto max-w-[1180px] px-[clamp(22px,5vw,50px)]">
          <Eyebrow>Ficha técnica</Eyebrow>
          <div className="mt-11">
            <Table
              columns={[
                { header: "Item", render: (r) => r.item },
                { header: "Valor", align: "right", render: (r) => r.valor },
              ]}
              rows={specs}
              keyFor={(r) => r.item}
            />
          </div>
        </div>
      </section>

      <section className="border-b border-line py-[--section-padding-y]">
        <div className="mx-auto max-w-[1180px] px-[clamp(22px,5vw,50px)]">
          <Eyebrow>Anatomia</Eyebrow>
          <div className="mt-11 grid grid-cols-1 gap-px bg-line md:grid-cols-4">
            {anatomia.map((a) => (
              <div key={a.codigo} className="flex flex-col gap-3 bg-blackout p-8">
                <span className="font-display text-h2 text-grey-dim">
                  {a.codigo}
                </span>
                <span className="text-body-sm font-medium uppercase tracking-[1px] text-cream">
                  {a.label}
                </span>
                <span className="text-body-sm text-grey">{a.detalhe}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-[--section-padding-y]">
        <div className="mx-auto flex max-w-[1180px] flex-col items-start gap-8 px-[clamp(22px,5vw,50px)]">
          <h2 className="font-display text-h1 uppercase leading-tight">
            Especificação lida. Decisão tomada.
          </h2>
          <Button href="/reservar" variant="primary">
            Reservar
          </Button>
        </div>
      </section>
    </main>
  );
}
