import type { Metadata } from "next";
import { Eyebrow } from "@/components/site/Eyebrow";
import { ReservaForm } from "./ReservaForm";

export const metadata: Metadata = {
  title: "Reservar",
  description: "Reserve o seu SURTO. Sem lista de espera educada.",
};

export default function ReservarPage() {
  return (
    <main className="flex flex-1 flex-col">
      <section className="pt-[clamp(110px,16vh,160px)] pb-(--section-padding-y)">
        <div className="mx-auto grid max-w-[1180px] grid-cols-1 gap-11 px-[clamp(22px,5vw,50px)] md:grid-cols-2">
          <div className="flex flex-col gap-8">
            <Eyebrow>Reservar</Eyebrow>
            <h1 className="font-display text-hero uppercase leading-[0.95]">
              Reserve
              <br />o seu.
            </h1>
            <p className="max-w-sm text-body text-grey">
              Sem lista de espera educada. Sem &quot;em breve&quot;. Território
              fictício, reserva real de portfólio.
            </p>
          </div>
          <ReservaForm />
        </div>
      </section>
    </main>
  );
}
