import Image from "next/image";
import { Eyebrow } from "@/components/site/Eyebrow";

export function AppTeaser() {
  return (
    <section className="border-b border-line py-(--section-padding-y)">
      <div className="mx-auto grid max-w-[1180px] grid-cols-1 items-center gap-11 px-[clamp(22px,5vw,50px)] md:grid-cols-2">
        <div className="flex flex-col gap-8 md:order-1">
          <Eyebrow>O app</Eyebrow>
          <h2 className="font-display text-h1 uppercase leading-tight">
            Cada sessão, registrada.
          </h2>
          <p className="max-w-md text-body text-grey">
            Alfa, beta, gama. Duração, pico, ruído residual. O app não
            comemora seu esforço — mostra o dado.
          </p>
        </div>
        <div className="relative order-first aspect-[4/5] bg-carbon md:order-2">
          <Image
            src="/img/app.webp"
            alt="App SURTO — histórico de sessões e estados neurais"
            fill
            sizes="(min-width: 768px) 50vw, 100vw"
            className="object-cover"
          />
        </div>
      </div>
    </section>
  );
}
