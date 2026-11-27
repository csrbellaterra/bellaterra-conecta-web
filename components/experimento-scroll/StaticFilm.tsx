import Link from "next/link";
import { COPY, SCENES, posterUrl } from "@/lib/experimento-scroll/scenes";

/**
 * Alternativa sin animación (prefers-reduced-motion o ahorro de datos):
 * las dos escenas como fotografías a sangre con sus titulares, en el
 * mismo orden narrativo. No carga ninguna secuencia de fotogramas.
 */
export default function StaticFilm() {
  return (
    <div className="bg-background">
      <figure className="relative h-[100svh] w-full overflow-hidden bg-ink">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={posterUrl(SCENES.ia1, "first")} alt={SCENES.ia1.alt} className="h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/10 to-transparent" />
        <Link href="/" className="absolute left-5 top-5 font-serif text-xl tracking-wide text-white/90 sm:left-8 lg:left-12">
          Bellaterra Conecta
        </Link>
        <figcaption className="absolute inset-x-0 bottom-[12svh] px-5 sm:px-8 lg:px-12">
          <p className="mb-4 font-sans text-xs uppercase tracking-[0.28em] text-white/75">{COPY.kicker}</p>
          <h1 className="max-w-3xl font-serif text-5xl leading-[1.02] text-white sm:text-6xl">{COPY.opening}</h1>
          <p className="mt-6 max-w-xl font-serif text-2xl italic text-white/90">{COPY.terrace}</p>
        </figcaption>
      </figure>

      <p className="mx-auto max-w-2xl px-5 py-2xl text-center font-serif text-4xl leading-tight text-text sm:text-5xl">
        {COPY.bridge}
      </p>

      <figure className="relative h-[100svh] w-full overflow-hidden bg-ink">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={posterUrl(SCENES.ia7, "first")}
          alt={SCENES.ia7.alt}
          className="h-full w-full object-cover"
          style={{ objectPosition: `${SCENES.ia7.focusX.desktop * 100}% 50%` }}
          loading="lazy"
        />
        <figcaption className="absolute bottom-[10svh] left-5 font-sans text-xs uppercase tracking-[0.28em] text-white/85 sm:left-8 lg:left-12">
          {COPY.viewsLabel}
        </figcaption>
      </figure>

      <div className="mx-auto flex w-full max-w-content flex-col gap-6 px-5 py-2xl sm:px-8 lg:px-12">
        <Link href="/" className="link-editorial">
          Volver a la web
        </Link>
        <p className="font-sans text-xs text-muted">Prototipo interno · no indexado</p>
      </div>
    </div>
  );
}
