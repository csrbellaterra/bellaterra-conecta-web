import type { ImpactSettings } from "@/types/content";
import Container from "@/components/ui/Container";
import Media from "@/components/ui/Media";
import HeroReveal from "@/components/ui/HeroReveal";
import { mediaFieldFromV2 } from "@/lib/media";

/**
 * Hero de /impacto (Fase 5). Mismo lenguaje visual que el hero de
 * /nuestra-historia (fundido + reveal al cargar, sin CTA propio: el
 * CTA emocional vive al final de la página, ver ImpactFinalCta). A
 * diferencia de StoryHero, aquí sí se muestra un párrafo de cuerpo
 * (heroBody), porque el hero introduce qué es PLASTY antes de entrar
 * en cifras y puertas.
 */
export default function ImpactHero({ impact, ctaLabel = "Cómo funciona" }: { impact: ImpactSettings; ctaLabel?: string }) {
  if (!impact.heroMedia) {
    return (
      <section className="bg-ink py-24 sm:py-32">
        <Container className="flex flex-col gap-4">
          {impact.heroEyebrow ? (
            <span className="font-sans text-xs uppercase tracking-[0.3em] text-white/75">{impact.heroEyebrow}</span>
          ) : null}
          {impact.heroHeadline ? (
            <h1 className="max-w-3xl whitespace-pre-line font-serif text-4xl leading-[1.1] text-white sm:text-5xl lg:text-6xl">
              {impact.heroHeadline}
            </h1>
          ) : null}
          {impact.heroBody ? <p className="max-w-xl font-sans text-base leading-relaxed text-white/85 sm:text-lg">{impact.heroBody}</p> : null}
        </Container>
      </section>
    );
  }

  const media = mediaFieldFromV2(impact.heroMedia);

  return (
    <section className="relative flex h-[100svh] min-h-[560px] w-full items-end overflow-hidden bg-ink">
      <Media media={media} alt={impact.heroHeadline ?? "Impacto"} priority sizes="100vw" className="brightness-[0.8]" />
      {/* Velo de legibilidad (como las portadas V3): arriba para la cabecera, abajo a la izquierda para el texto. */}
      <div className="absolute inset-0 [background:linear-gradient(to_bottom,rgba(8,18,11,.5),rgba(8,15,12,0)_26%,rgba(6,14,9,.25)_60%,rgba(6,14,9,.7)),radial-gradient(ellipse_80%_75%_at_0%_85%,rgba(5,16,10,.72),rgba(5,17,9,.35)_55%,transparent_100%)]" />
      <Container className="relative z-10 flex flex-col gap-4 pb-16 sm:pb-20">
        {impact.heroEyebrow ? (
          <HeroReveal>
            <span className="font-sans text-xs uppercase tracking-[0.3em] text-white/75">{impact.heroEyebrow}</span>
          </HeroReveal>
        ) : null}
        <HeroReveal delay={0.1}>
          <h1 className="max-w-3xl whitespace-pre-line font-serif text-4xl leading-[1.1] text-white sm:text-5xl lg:text-6xl">
            {impact.heroHeadline}
          </h1>
        </HeroReveal>
        {impact.heroBody ? (
          <HeroReveal delay={0.2}>
            <p className="max-w-xl font-sans text-[17px] font-medium leading-relaxed text-white [text-shadow:0_1px_8px_rgba(5,18,11,0.45)] sm:text-[19px]">{impact.heroBody}</p>
          </HeroReveal>
        ) : null}
        <HeroReveal delay={0.3}>
          <a href="#como-funciona" className="btn-cta mt-3 w-fit">
            {ctaLabel}
            <svg aria-hidden width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M8 2.5v11M3.5 9 8 13.5 12.5 9" />
            </svg>
          </a>
        </HeroReveal>
      </Container>
    </section>
  );
}
