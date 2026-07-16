export function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex items-center gap-3">
      <span className="h-px w-[26px] bg-gamma" />
      <span className="text-label uppercase tracking-[5px] text-gamma">
        {children}
      </span>
    </div>
  );
}
