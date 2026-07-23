"use client";

import { useEffect, useRef, useState } from "react";
import { lockScroll, unlockScroll } from "@/components/system/SmoothScroll";

/**
 * Preloader — abertura do SURTO.
 * Esquema invertido (SO nesta tela): fundo verde, elementos em preto, sem
 * branco. Barra de carregamento CIRCULAR preenchendo em volta do simbolo Γ.
 * Ao terminar, a sessao inicia (auto ou clique) com um wipe pra cima.
 */
export function Preloader() {
  const [progress, setProgress] = useState(0);
  const [ready, setReady] = useState(false);
  const [entered, setEntered] = useState(false);
  const [gone, setGone] = useState(false);
  const raf = useRef(0);

  useEffect(() => {
    lockScroll();
    const start = performance.now();
    const total = 1700;
    const tick = (now: number) => {
      const p = Math.min(100, Math.round(((now - start) / total) * 100));
      setProgress(p);
      if (p >= 100) {
        setReady(true);
        return;
      }
      raf.current = requestAnimationFrame(tick);
    };
    raf.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf.current);
  }, []);

  function enter() {
    if (!ready || entered) return;
    setEntered(true);
    unlockScroll();
    window.setTimeout(() => setGone(true), 900);
  }

  useEffect(() => {
    if (!ready) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Enter" || e.key === " ") enter();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ready, entered]);

  if (gone) return null;

  const R = 54;
  const C = 2 * Math.PI * R;
  const offset = C * (1 - progress / 100);

  return (
    <div
      className={`fixed inset-0 z-[100] flex flex-col overflow-hidden bg-gamma text-blackout transition-transform duration-[900ms] ease-(--ease) ${
        entered ? "-translate-y-full" : "translate-y-0"
      }`}
      role="dialog"
      aria-label="Iniciando SURTO"
    >
      {/* topo: readout */}
      <div className="flex items-center justify-between px-[clamp(22px,5vw,50px)] py-6 text-micro uppercase tracking-[1.5px] text-blackout/70">
        <span>boot do sinal neural</span>
        <span className="surto-blink">online</span>
      </div>

      {/* centro: anel circular em volta do Γ */}
      <div className="flex flex-1 flex-col items-center justify-center gap-8 px-6 text-center">
        <div className="relative grid place-items-center">
          <svg viewBox="0 0 120 120" className="h-[240px] w-[240px] -rotate-90">
            <circle cx="60" cy="60" r={R} fill="none" stroke="var(--blackout)" strokeOpacity="0.18" strokeWidth="3" />
            <circle
              cx="60"
              cy="60"
              r={R}
              fill="none"
              stroke="var(--blackout)"
              strokeWidth="3"
              strokeLinecap="round"
              strokeDasharray={C}
              strokeDashoffset={offset}
              style={{ transition: "stroke-dashoffset 100ms linear" }}
            />
          </svg>
          <span className="absolute font-display leading-none text-blackout" style={{ fontSize: "104px" }}>
            Γ
          </span>
        </div>

        <div className="flex flex-col items-center gap-1">
          <span className="font-display text-h2 uppercase leading-none tracking-tight text-blackout">SURΓO</span>
          <span className="text-micro uppercase tracking-[4px] text-blackout/70">
            {String(progress).padStart(3, "0")}%
          </span>
        </div>

        {/* entrar */}
        <button
          type="button"
          onClick={enter}
          disabled={!ready}
          className={`mt-2 border px-8 py-4 text-label font-bold uppercase tracking-[1px] transition-all duration-(--dur) ease-(--ease) ${
            ready
              ? "border-blackout text-blackout hover:bg-blackout hover:text-gamma"
              : "cursor-default border-blackout/30 text-blackout/40"
          }`}
        >
          {ready ? "iniciar sessao" : "carregando"}
        </button>
      </div>

      {/* rodape */}
      <div className="px-[clamp(22px,5vw,50px)] py-6 text-center text-micro uppercase tracking-[1.5px] text-blackout/70">
        desligue o mundo. ligue você.
      </div>
    </div>
  );
}
