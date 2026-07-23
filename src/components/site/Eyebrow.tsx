export function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex items-center gap-3">
      <span className="text-label uppercase tracking-[2px] text-gamma">
        {children}
      </span>
    </div>
  );
}
