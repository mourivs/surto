type GammaState = "repouso" | "ativo" | "surto";

const stateClasses: Record<GammaState, string> = {
  repouso: "text-gamma/40",
  ativo: "text-gamma anim-gamma-pulse animate-[gamma-pulse_2.4s_ease-in-out_infinite]",
  surto: "text-magenta anim-gamma-glitch animate-[gamma-glitch_400ms_ease-in-out_1]",
};

export function Gamma({
  state = "repouso",
  className = "",
}: {
  state?: GammaState;
  className?: string;
}) {
  return (
    <span
      aria-hidden="true"
      className={`font-display inline-block ${stateClasses[state]} ${className}`}
    >
      Γ
    </span>
  );
}
