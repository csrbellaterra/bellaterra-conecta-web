import AnimatedIn from "@/components/ui/AnimatedIn";
import { HOME_V3_COPY } from "@/lib/homeCopy";
import { COMMERCIAL_LINKS, VISIT_PATH } from "@/lib/navigation";
import { cn } from "@/lib/utils";

/**
 * Cierre «Solicitar una visita» (Home V3 y /visitar): se elige la
 * experiencia y se pasa al formulario real de esa experiencia
 * (/solicitud/empresas|eventos, Sanity + Airtable) con ctaSource=visita,
 * que en Airtable distingue la visita de una solicitud de presupuesto.
 *
 * Es un formulario GET normal hacia /visitar (funciona sin JavaScript). No
 * muestra fechas ni disponibilidad: la visita se acuerda después.
 */
export default function VisitRequest({
  id = "visitar",
  headingLevel = "h2",
  fullScreen = false,
}: {
  id?: string;
  headingLevel?: "h1" | "h2";
  /** /visitar: cabe en una pantalla, con márgenes contenidos. */
  fullScreen?: boolean;
}) {
  const Heading = headingLevel;
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={cn("scroll-mt-24 bg-surface", fullScreen ? "w-full py-5 sm:py-10" : "py-20 sm:py-28 lg:py-32")}>
      <AnimatedIn className="mx-auto flex w-full max-w-content flex-col items-center gap-6 px-5 text-center sm:px-8 lg:px-12">
        <Heading id={`${id}-title`} className="max-w-3xl font-serif text-4xl leading-tight text-text sm:text-5xl lg:text-[3.25rem]">
          {HOME_V3_COPY.visitHeading}
        </Heading>
        <p className="max-w-xl font-sans text-base leading-relaxed text-muted">{HOME_V3_COPY.visitBody}</p>

        <form action={VISIT_PATH} method="get" className="mt-4 flex w-full max-w-2xl flex-col items-center gap-6">
          <fieldset className="w-full">
            <legend className="mb-4 w-full font-sans text-xs uppercase tracking-[0.25em] text-olive">¿Qué te gustaría organizar?</legend>
            <div className="grid gap-3 sm:grid-cols-2">
              {COMMERCIAL_LINKS.map((link, i) => (
                <label key={link.formSlug} className="cursor-pointer">
                  <input type="radio" name="experiencia" value={link.formSlug} required defaultChecked={i === 0} className="peer sr-only" />
                  <span className="flex min-h-16 items-center justify-center border border-border bg-background px-5 py-4 font-serif text-xl text-text transition-colors hover:border-olive peer-checked:border-olive peer-checked:bg-olive peer-checked:text-white peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-olive">
                    {link.label}
                  </span>
                </label>
              ))}
            </div>
          </fieldset>
          <button type="submit" className="btn-primary">
            {HOME_V3_COPY.visitCtaLabel} <span aria-hidden>→</span>
          </button>
        </form>
      </AnimatedIn>
    </section>
  );
}
