"use client";

import { useEffect, useState } from "react";

/**
 * ThemeToggle — alterna modo escuro (classico) e claro (inverso, verde).
 * Guarda a escolha em localStorage. O tema e aplicado via data-theme no <html>.
 */
export function ThemeToggle() {
  const [light, setLight] = useState(false);

  useEffect(() => {
    setLight(document.documentElement.getAttribute("data-theme") === "light");
  }, []);

  function toggle() {
    const next = !light;
    setLight(next);
    const root = document.documentElement;
    if (next) root.setAttribute("data-theme", "light");
    else root.removeAttribute("data-theme");
    try {
      localStorage.setItem("surto-theme", next ? "light" : "dark");
    } catch {
      /* ignore */
    }
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={light ? "Ativar modo escuro" : "Ativar modo claro"}
      className="text-label uppercase tracking-[1px] text-grey transition-colors duration-(--dur-fast) hover:text-gamma"
    >
      {light ? "escuro" : "claro"}
    </button>
  );
}
