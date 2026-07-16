/**
 * Camada humana suja (DESIGN-SYSTEM.md §6): grain via SVG feTurbulence, não imagem.
 * Posicionar dentro de um container com position: relative.
 */
export function Grain({ opacity = 0.05 }: { opacity?: number }) {
  return (
    <svg
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full mix-blend-overlay"
      style={{ opacity }}
    >
      <filter id="surto-grain">
        <feTurbulence
          type="fractalNoise"
          baseFrequency="0.85"
          numOctaves="2"
          stitchTiles="stitch"
        />
        <feColorMatrix type="saturate" values="0" />
      </filter>
      <rect width="100%" height="100%" filter="url(#surto-grain)" />
    </svg>
  );
}
