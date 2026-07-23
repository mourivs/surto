"use client";

import type { ReactNode } from "react";

/**
 * Marquee — faixa de texto em loop horizontal.
 * Usa a keyframe `surto-marquee` do globals.css. Pausa em reduced motion.
 */
export function Marquee({
  children,
  speed = 32,
  reverse = false,
  className = "",
}: {
  children: ReactNode;
  speed?: number; // segundos por volta
  reverse?: boolean;
  className?: string;
}) {
  return (
    <div className={`surto-marquee ${className}`} aria-hidden="true">
      <div
        className="surto-marquee__track"
        style={{
          animationDuration: `${speed}s`,
          animationDirection: reverse ? "reverse" : "normal",
        }}
      >
        <span className="surto-marquee__group">{children}</span>
        <span className="surto-marquee__group">{children}</span>
      </div>
    </div>
  );
}
