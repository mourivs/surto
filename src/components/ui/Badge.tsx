type NeuralState = "ALFA" | "BETA" | "GAMA";

const styles: Record<NeuralState, string> = {
  ALFA: "text-gamma border-gamma/40 bg-gamma/[0.06]",
  BETA: "text-gamma border-gamma/70 bg-gamma/[0.1]",
  GAMA: "text-magenta border-magenta bg-magenta/[0.08]",
};

export function Badge({ state }: { state: NeuralState }) {
  return (
    <span
      className={`inline-block border px-3 py-1 text-micro font-medium uppercase tracking-[1.5px] ${styles[state]}`}
    >
      {state}
    </span>
  );
}
