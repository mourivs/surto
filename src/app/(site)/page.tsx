/**
 * Home provisória — placeholder de scaffold (Épico 1.1).
 * A home definitiva (hero + diagnóstico + produto + estados + pico + app + CTA)
 * é trabalho do Épico 2, com surto-front + surto-visual + surto-copy.
 * Ver docs/BACKLOG.md #2.3.
 */
export default function Home() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-6 px-6 text-center">
      <span className="text-label uppercase tracking-[3px] text-grey-dim">
        SURTO · scaffold
      </span>
      <h1 className="font-display text-hero uppercase leading-[0.95]">
        Desligue o mundo.
        <br />
        <span className="text-gamma">Ligue você.</span>
      </h1>
      <p className="max-w-md text-body text-grey">
        Base técnica em construção. Ver{" "}
        <code className="text-cream">docs/BACKLOG.md</code> para o roadmap.
      </p>
    </main>
  );
}
