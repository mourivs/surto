import { Gamma } from "@/components/brand/Gamma";
import { Glitch } from "@/components/brand/Glitch";

export function Pico() {
  return (
    <section className="relative flex flex-col items-center gap-8 overflow-hidden border-b border-line py-(--section-padding-y) text-center">
      <Gamma state="surto" className="text-[120px] leading-none" />
      <h2 className="font-display text-hero uppercase leading-[0.95]">
        Duas horas passam
        <br />
        como <Glitch className="text-magenta">dez minutos.</Glitch>
      </h2>
      <p className="text-label uppercase tracking-[2px] text-grey-dim">
        Aqui o magenta acende.
      </p>
    </section>
  );
}
