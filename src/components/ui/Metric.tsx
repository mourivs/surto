interface MetricProps {
  label: string;
  value: string;
  delta?: string;
  deltaDirection?: "up" | "down";
  isKey?: boolean;
}

export function Metric({
  label,
  value,
  delta,
  deltaDirection = "up",
  isKey = false,
}: MetricProps) {
  return (
    <div className="flex flex-col gap-2">
      <span className="text-micro uppercase tracking-[1.5px] text-grey-dim">
        {label}
      </span>
      <span
        className={`font-display text-metric ${isKey ? "text-gamma" : "text-cream"}`}
      >
        {value}
      </span>
      {delta && (
        <span
          className={`text-body-sm ${deltaDirection === "up" ? "text-gamma" : "text-magenta"}`}
        >
          {deltaDirection === "up" ? "▲" : "▼"} {delta}
        </span>
      )}
    </div>
  );
}
