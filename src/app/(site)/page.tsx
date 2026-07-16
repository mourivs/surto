import { Hero } from "@/components/site/Hero";
import { Diagnostico } from "@/components/site/Diagnostico";
import { ProdutoTeaser } from "@/components/site/ProdutoTeaser";
import { Estados } from "@/components/site/Estados";
import { Pico } from "@/components/site/Pico";
import { AppTeaser } from "@/components/site/AppTeaser";
import { CtaFinal } from "@/components/site/CtaFinal";

export default function Home() {
  return (
    <main className="flex flex-1 flex-col">
      <Hero />
      <Diagnostico />
      <ProdutoTeaser />
      <Estados />
      <Pico />
      <AppTeaser />
      <CtaFinal />
    </main>
  );
}
