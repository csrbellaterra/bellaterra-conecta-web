import Link from "next/link";
import HeroBackgroundVideo from "@/components/sections/home/HeroBackgroundVideo";
import type { CommercialCoverMedia } from "@/lib/commercialCover";

/**
 * Portada de las páginas comerciales: una sola foto (o un vídeo sobre ella,
 * con el mismo reproductor que la Home), la propuesta y los dos caminos,
 * visita y presupuesto, desde la primera pantalla. Scroll natural.
 *
 * Misma composición que la Home: en teléfonos (< 640 px), ventana de imagen
 * bajo la cabecera crema y textos sobre crema; desde tablet, imagen a sangre
 * con el texto abajo a la izquierda. No llena la pantalla: asoma lo siguiente.
 *
 * Sin JavaScript propio: solo el vídeo, cuando exista, es cliente.
 */
export default function CommercialCover({
  media,
  eyebrow,
  headline,
  description,
  visitHref,
  visitLabel,
  budgetHref,
  budgetLabel,
}: {
  media: CommercialCoverMedia;
  eyebrow: string;
  headline: string;
  description?: string;
  visitHref: string;
  visitLabel: string;
  budgetHref: string;
  budgetLabel: string;
}) {
  const { wide, portrait, portraitOnPhones } = media;
  const portraitMedia = `${portraitOnPhones ? "(max-width: 639px), " : ""}(min-width: 640px) and (max-aspect-ratio: 4/5)`;
  const portraitFocus = portrait?.focus ?? wide.focus;

  return (
    <section
      aria-labelledby="portada-title"
      data-header-overlay
      className="relative flex w-full flex-col overflow-hidden bg-background sm:min-h-[88svh] sm:justify-end sm:bg-ink"
    >
      <div className="relative mt-[72px] h-[min(75vw,36svh)] min-h-[180px] w-full overflow-hidden bg-ink sm:absolute sm:inset-0 sm:mt-0 sm:h-full">
        <picture>
          {portrait ? <source media={portraitMedia} srcSet={portrait.srcSet ?? portrait.src} sizes="100vw" /> : null}
          <img
            src={wide.src}
            srcSet={wide.srcSet}
            sizes="100vw"
            alt={media.alt}
            loading="eager"
            fetchPriority="high"
            decoding="async"
            className="absolute inset-0 h-full w-full object-cover [object-position:var(--foco)] sm:[@media(max-aspect-ratio:4/5)]:[object-position:var(--foco-vertical)]"
            style={{ ["--foco" as string]: portraitOnPhones ? portraitFocus : wide.focus, ["--foco-vertical" as string]: portraitFocus }}
          />
        </picture>
        {media.video ? <HeroBackgroundVideo sources={media.video} /> : null}
      </div>

      <div className="relative sm:pt-44 [@media(max-height:500px)]:sm:pt-20">
        {/* El velo pertenece al bloque de texto: lo cubre siempre entero (WCAG AA), tenga las líneas
            que tenga, y en escritorio se abre hacia la derecha para dejar limpia la foto. */}
        <div aria-hidden className="pointer-events-none absolute inset-0 hidden bg-gradient-to-t from-ink/60 to-transparent sm:block [@media(max-height:500px)]:bg-ink/40" />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 hidden bg-[linear-gradient(to_top,rgba(20,19,15,0.72)_0%,rgba(20,19,15,0.6)_calc(100%-11rem),rgba(20,19,15,0.3)_calc(100%-6rem),rgba(20,19,15,0)_100%)] sm:block lg:[mask-image:linear-gradient(to_right,black_45%,transparent_85%)]"
        />
        <div className="relative mx-auto flex w-full max-w-content flex-col px-5 pb-12 pt-7 sm:px-8 sm:pb-16 sm:pt-0 lg:px-12 lg:pb-20 [@media(max-height:500px)]:sm:pb-6">
          <p data-cover-text className="font-sans text-xs uppercase tracking-[0.3em] text-olive sm:text-white">
            {eyebrow}
          </p>
          <h1
            id="portada-title"
            data-cover-text
            className="mt-3 max-w-4xl font-serif text-[2.25rem] leading-[1.06] text-olive-dark max-[359px]:text-[2rem] sm:mt-5 sm:whitespace-pre-line sm:text-6xl sm:text-white lg:text-7xl [@media(max-height:500px)]:sm:mt-2 [@media(max-height:500px)]:sm:text-4xl"
          >
            {headline}
          </h1>
          {/* En teléfonos los botones van antes que la descripción: visibles sin desplazarse. */}
          {description ? (
            <p data-cover-text className="order-last mt-6 max-w-xl font-sans text-base leading-relaxed text-muted sm:order-none sm:text-lg sm:text-white [@media(max-height:500px)]:sm:mt-2 [@media(max-height:500px)]:sm:text-sm">
              {description}
            </p>
          ) : null}
          <div className="mt-6 flex flex-col items-start gap-3 sm:mt-8 sm:flex-row sm:flex-wrap sm:items-center [@media(max-height:500px)]:sm:mt-4">
            <Link href={visitHref} className="btn-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-olive sm:focus-visible:outline-white">
              {visitLabel} <span aria-hidden>→</span>
            </Link>
            <Link
              href={budgetHref}
              className="btn-secondary-light focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-olive sm:border-white/70 sm:bg-ink/25 sm:text-white sm:hover:border-white sm:hover:bg-white sm:focus-visible:outline-white"
            >
              {budgetLabel}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
