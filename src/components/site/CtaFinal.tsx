import { Button } from "@/components/ui/Button";

export function CtaFinal() {
  return (
    <section className="py-(--section-padding-y)">
      <div className="mx-auto flex max-w-[1180px] flex-col items-start gap-8 px-[clamp(22px,5vw,50px)]">
        <h2 className="font-display text-hero uppercase leading-[0.95]">
          Reserve o seu.
        </h2>
        <p className="max-w-md text-body text-grey">
          Sem lista de espera educada. Sem &quot;em breve&quot;. Território
          fictício, reserva real de portfólio.
        </p>
        <Button href="/reservar" variant="primary">
          Reservar
        </Button>
      </div>
    </section>
  );
}
