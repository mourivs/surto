import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { Eyebrow } from "@/components/site/Eyebrow";

const specs = [
  ["Peso", "78g"],
  ["Material", "Fibra de carbono"],
  ["Controles", "0"],
  ["Sensores", "6 canais EEG"],
];

export function ProdutoTeaser() {
  return (
    <section className="border-b border-line py-(--section-padding-y)">
      <div className="mx-auto grid max-w-[1180px] grid-cols-1 items-center gap-11 px-[clamp(22px,5vw,50px)] md:grid-cols-2">
        <div className="relative aspect-square bg-carbon">
          <Image
            src="/img/product.webp"
            alt="SURTO — headband de fibra de carbono"
            fill
            sizes="(min-width: 768px) 50vw, 100vw"
            className="object-contain p-11"
          />
        </div>
        <div className="flex flex-col gap-8">
          <Eyebrow>O dispositivo</Eyebrow>
          <h2 className="font-display text-h1 uppercase leading-tight">
            Polido. Frio. Preciso.
          </h2>
          <p className="max-w-md text-body text-grey">
            Sem alma — porque é uma máquina. A camada humana fica por conta
            de quem usa.
          </p>
          <dl className="grid grid-cols-2 gap-6 border-t border-line pt-8">
            {specs.map(([label, value]) => (
              <div key={label} className="flex flex-col gap-1">
                <dt className="text-micro uppercase tracking-[1.5px] text-grey-dim">
                  {label}
                </dt>
                <dd className="font-display text-h2">{value}</dd>
              </div>
            ))}
          </dl>
          <div>
            <Button href="/produto" variant="ghost">
              Especificações completas
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
