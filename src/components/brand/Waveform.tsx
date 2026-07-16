type NeuralState = "alfa" | "beta" | "gama";

const barCount = 24;

const durationByState: Record<NeuralState, string> = {
  alfa: "1.6s",
  beta: "1s",
  gama: "0.5s",
};

const colorByState: Record<NeuralState, string> = {
  alfa: "bg-gamma/40",
  beta: "bg-gamma/70",
  gama: "bg-magenta",
};

export function Waveform({
  state = "beta",
  className = "",
}: {
  state?: NeuralState;
  className?: string;
}) {
  const duration = durationByState[state];
  const color = colorByState[state];

  return (
    <div
      aria-hidden="true"
      className={`flex items-end gap-[3px] h-16 ${className}`}
    >
      {Array.from({ length: barCount }).map((_, i) => (
        <span
          key={i}
          className={`anim-waveform-bar w-[3px] h-full origin-bottom ${color}`}
          style={{
            animation: `waveform-bar ${duration} ease-in-out infinite`,
            animationDelay: `${(i % 6) * 90}ms`,
          }}
        />
      ))}
    </div>
  );
}
