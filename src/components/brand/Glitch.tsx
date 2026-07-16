"use client";

import { useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";

/**
 * Glitch (DESIGN-SYSTEM.md §5): deslocamento RGB de 2px + salto de 1 frame, 400ms, nunca em loop.
 * Dispara uma única vez quando o elemento entra na viewport — motion como dado (o pico gama), não enfeite.
 */
export function Glitch({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const [triggered, setTriggered] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || triggered) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTriggered(true);
          observer.disconnect();
        }
      },
      { threshold: 0.6 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [triggered]);

  return (
    <span
      ref={ref}
      className={`inline-block ${triggered ? "animate-[gamma-glitch_400ms_ease-in-out_1]" : ""} ${className}`}
    >
      {children}
    </span>
  );
}
