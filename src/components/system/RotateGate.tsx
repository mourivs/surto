"use client";

import { useEffect, useState } from "react";

/**
 * RotateGate — em telas pequenas na horizontal, pede para virar o aparelho
 * ("This is a vertical drive" no site de referencia). A sessao e vertical.
 */
export function RotateGate() {
  const [landscape, setLandscape] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(max-height: 500px) and (orientation: landscape)");
    const update = () => setLandscape(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  if (!landscape) return null;

  return (
    <div className="fixed inset-0 z-[110] flex flex-col items-center justify-center gap-6 bg-blackout px-8 text-center">
      <div className="relative h-14 w-9 rounded-sm border border-gamma">
        <span className="absolute left-1/2 top-2 h-[3px] w-4 -translate-x-1/2 rounded-full bg-gamma/60" />
        <span
          className="absolute -right-9 top-1/2 h-5 w-5 -translate-y-1/2 rounded-full border border-gamma/60"
          style={{ animation: "gamma-pulse 1.6s ease-in-out infinite" }}
        />
      </div>
      <p className="max-w-xs text-label uppercase tracking-[1.5px] text-cream">
        Vire o aparelho
      </p>
      <p className="text-micro uppercase tracking-[1.5px] text-grey-dim">
        Isto e uma sessao vertical.
      </p>
    </div>
  );
}
