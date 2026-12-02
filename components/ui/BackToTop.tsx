/**
 * «Volver arriba», al empezar el pie de página: aparece justo donde termina el
 * recorrido y nunca flota sobre los CTA ni los formularios. Es un ancla nativa
 * (sin JavaScript): el desplazamiento suave y su desactivación con
 * prefers-reduced-motion ya están en globals.css (html { scroll-behavior }).
 */
export default function BackToTop() {
  return (
    <a
      href="#top"
      className="group inline-flex shrink-0 items-center gap-3 rounded-pill font-sans text-sm text-muted transition-colors hover:text-text focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-olive"
    >
      <span className="max-sm:sr-only">Volver arriba</span>
      <span
        aria-hidden
        className="flex h-11 w-11 items-center justify-center rounded-full border border-olive/50 text-olive-dark transition-colors group-hover:border-olive group-hover:bg-olive group-hover:text-white"
      >
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M8 13.5v-11M3.5 7 8 2.5 12.5 7" />
        </svg>
      </span>
    </a>
  );
}
