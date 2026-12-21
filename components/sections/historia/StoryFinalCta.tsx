import Link from "next/link";
import type { StoryPage } from "@/types/content";
import Container from "@/components/ui/Container";
import AnimatedIn from "@/components/ui/AnimatedIn";

/**
 * CTA final de /nuestra-historia — deliberadamente simple (sin media,
 * sin PLASTY, sin contador): "no hace falta una sección PLASTY
 * grande... no contador, no kg, no bloque comercial de impacto". Eso
 * lo desarrolla /impacto.
 */
export default function StoryFinalCta({ story }: { story: StoryPage }) {
  // V4 (20/12/2026): todos los CTA importantes llevan a la misma acción,
  // «Cuéntanos tu idea» (ventana de solicitud), con la visita como intención.
  // Los campos finalCtaForm / finalCtaUrl de Sanity se conservan pero ya no se usan.
  const ctaUrl = "/contacto?intencion=visita";

  return (
    <section className="bg-surface py-20 sm:py-28">
      <Container className="flex flex-col items-center gap-4 text-center">
        <AnimatedIn className="flex flex-col items-center gap-4">
          {story.finalCtaHeadline ? (
            <h2 className="max-w-xl font-serif text-3xl text-text sm:text-4xl">{story.finalCtaHeadline}</h2>
          ) : null}
          {story.finalCtaBody ? <p className="max-w-md font-sans text-base text-muted">{story.finalCtaBody}</p> : null}
          <Link
            href={ctaUrl}
            className="btn-primary mt-2"
          >
            Cuéntanos tu idea
          </Link>
        </AnimatedIn>
      </Container>
    </section>
  );
}
