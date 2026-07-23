/**
 * Overlay técnico (REFERENCES.md §8): moldura de cantos + microcopy mono sobre imagem de produto.
 * Camada humana suja "instrumental" — nunca verde/magenta aqui, essas cores são reservadas a dado neural.
 */
const corner = "absolute h-8 w-8 border-grey-dim";

export function TechnicalOverlay({
  code,
  rev,
}: {
  code: string;
  rev: string;
}) {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-6">
      <span className={`${corner} left-0 top-0 border-l border-t`} />
      <span className={`${corner} right-0 top-0 border-r border-t`} />
      <span className={`${corner} bottom-0 left-0 border-b border-l`} />
      <span className={`${corner} bottom-0 right-0 border-b border-r`} />

      <span className="absolute left-4 top-4 text-micro uppercase tracking-[1.5px] text-grey-dim">
        {code}
      </span>
      <span className="absolute right-4 top-4 text-micro uppercase tracking-[1.5px] text-grey-dim">
        {rev}
      </span>
      <span className="absolute bottom-1/2 left-1/2 h-6 w-px -translate-x-1/2 bg-grey-dim/60" />
      <span className="absolute bottom-1/2 left-1/2 h-px w-6 -translate-x-1/2 bg-grey-dim/60" />
    </div>
  );
}
