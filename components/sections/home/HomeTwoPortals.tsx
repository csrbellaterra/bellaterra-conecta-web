import Link from "next/link";
import AnimatedIn from "@/components/ui/AnimatedIn";
import { HOME_V3_COPY, HOME_V3_PORTALS } from "@/lib/homeCopy";

/**
 * Selector de la Home V3: las dos experiencias comerciales como dos grandes
 * paneles fotográficos con el mismo peso, una elección entre dos maneras de
 * vivir la finca (no un grid de cards).
 *
 * - Escritorio (lg+): dos paneles a lo alto de la pantalla, uno junto al
 *   otro. El panel activo (hover o foco) se ensancha un poco y su foto se
 *   acerca muy levemente; el otro cede espacio y se oscurece un punto.
 * - Móvil y tablet: paneles apilados con la foto legible y el texto completo
 *   siempre visible; todo el panel es la zona táctil.
 */
export default function HomeTwoPortals() {
  return (
    <section id="experiencias" aria-labelledby="experiencias-title" className="scroll-mt-0 bg-background pb-16 pt-20 sm:pb-24 sm:pt-24 lg:pb-28">
      <div className="mx-auto w-full max-w-content px-5 sm:px-8 lg:px-12">
        <AnimatedIn className="mb-10 grid gap-4 sm:mb-12 lg:grid-cols-[1fr_auto] lg:items-end lg:gap-16">
          <h2 id="experiencias-title" className="max-w-2xl font-serif text-4xl leading-[1.05] text-text sm:text-5xl lg:text-[3.5rem]">
            {HOME_V3_COPY.portalsHeading}
          </h2>
          <p className="max-w-md font-sans text-base leading-relaxed text-muted sm:text-lg lg:pb-3">{HOME_V3_COPY.portalsIntroduction}</p>
        </AnimatedIn>

        <ul className="group/portals flex flex-col gap-4 sm:gap-5 lg:h-[clamp(460px,64vh,620px)] lg:flex-row">
          {HOME_V3_PORTALS.map((portal, index) => (
            <li
              key={portal.id}
              className="group/portal lg:min-w-0 lg:flex-1 lg:transition-[flex-grow] lg:duration-700 lg:ease-[cubic-bezier(0.22,1,0.36,1)] lg:hover:flex-[1.25] lg:focus-within:flex-[1.25]"
            >
              <AnimatedIn delay={index * 0.1} className="h-full">
                <Link
                  href={portal.url}
                  className="relative block aspect-[4/5] max-[359px]:aspect-[5/8] w-full overflow-hidden bg-ink outline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-olive sm:aspect-[16/11] lg:aspect-auto lg:h-full"
                >
                  {/* Anchos estáticos ya generados (sin el optimizador de Next, lento en frío). */}
                  <img
                    src={portal.image.url}
                    srcSet={`${portal.image.url.replace(".jpg", "-1280.jpg")} 1280w, ${portal.image.url.replace(".jpg", "-1920.jpg")} 1920w, ${portal.image.url} 2400w`}
                    sizes="(min-width: 1024px) 60vw, 100vw"
                    alt={portal.image.alt}
                    width={portal.image.width}
                    height={portal.image.height}
                    loading="lazy"
                    decoding="async"
                    className="absolute inset-0 h-full w-full object-cover transition-[transform,filter] duration-[1200ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/portal:scale-[1.03] group-focus-within/portal:scale-[1.03] lg:group-hover/portals:brightness-[0.8] lg:group-hover/portal:!brightness-100"
                    style={{ objectPosition: portal.focus }}
                  />
                  {/* El degradado pertenece al bloque de texto: cubre siempre todo el texto (WCAG AA sobre la foto más clara)
                      y se desvanece en el margen superior, sea cual sea el alto del panel o el número de líneas. */}
                  <div className="absolute inset-x-0 bottom-0 flex flex-col gap-4 bg-[linear-gradient(to_top,rgba(20,19,15,0.88)_0%,rgba(20,19,15,0.62)_calc(100%-8rem),rgba(20,19,15,0.42)_calc(100%-5rem),rgba(20,19,15,0.15)_calc(100%-2rem),rgba(20,19,15,0)_100%)] p-6 pt-32 sm:p-8 sm:pt-32 lg:p-10 lg:pt-32 xl:p-12 xl:pt-32">
                    {/* Escritorio: el nombre de la experiencia es el titular del panel; móvil: etiqueta sobre la frase. */}
                    <h3 className="w-fit rounded-full border border-white/45 bg-white/10 px-4 py-1.5 font-sans text-[13px] font-semibold uppercase tracking-[0.16em] text-white backdrop-blur-sm sm:text-[14px] lg:rounded-none lg:border-0 lg:bg-transparent lg:p-0 lg:font-serif lg:text-[clamp(2.6rem,4vw,4.1rem)] lg:!font-black lg:!leading-[0.95] lg:tracking-[0.005em] lg:backdrop-blur-none">{portal.title}</h3>
                    <p className="max-w-[17ch] font-serif text-[2.1rem] leading-[1.05] text-white sm:text-[2.6rem] lg:min-h-[2.75em] lg:max-w-md lg:font-sans lg:text-[20px] lg:font-semibold lg:leading-snug">{portal.statement}</p>
                    <p className="max-w-sm font-sans text-[15px] leading-relaxed text-white/95">{portal.detail}</p>
                    <span className="btn-cta mt-2 w-fit gap-3 pr-2.5">
                      {portal.ctaLabel}
                      <span aria-hidden className="flex h-9 w-9 items-center justify-center rounded-full bg-ink text-[#c9cfa6] transition-transform duration-300 group-hover/portal:rotate-45">
                        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M4.5 11.5l7-7M5.5 4.5h6v6" />
                        </svg>
                      </span>
                    </span>
                  </div>
                </Link>
              </AnimatedIn>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
