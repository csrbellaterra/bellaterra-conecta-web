import Image from "next/image";
import Link from "next/link";
import type { ImpactContributor, ImpactContributorType, ImpactSettings } from "@/types/content";
import Container from "@/components/ui/Container";
import AnimatedIn from "@/components/ui/AnimatedIn";
import CountUp from "@/components/ui/CountUp";
import Media from "@/components/ui/Media";
import { verifiedImpactKg } from "@/components/sections/PlastyImpactBlock";
import { PHASE1_IMAGES } from "@/lib/phase1Images";

/**
 * /impacto V3 (Fase 2 comercial): cómo funciona la aportación PLASTY en las
 * dos experiencias, contador preparado y Hall of Fame editorial.
 *
 * Reglas (CLAUDE.md · Content policy): ninguna cifra en el código. El
 * contador solo muestra datos verificados en Sanity (activado, cifra, fecha
 * y metodología) y habla de financiación, nunca de kilos ya recuperados
 * sin la acreditación de PLASTY. El Hall of Fame solo aparece con
 * participantes que tengan consentimiento de publicación.
 */

const HOW_PHOTO = "/images/fase1/gal-exterior-1.jpg";

const STEPS = [
  {
    title: "Reserváis una jornada o una celebración",
    body: "Jornadas profesionales y Eventos y celebraciones incluyen la aportación PLASTY en la reserva.",
  },
  {
    title: "La aportación se suma a la de otros grupos",
    body: "Cada encuentro en la finca se convierte en una aportación concreta, registrada y vinculada a vuestra reserva.",
  },
  {
    title: "PLASTY financia la recuperación y el reciclaje de plástico",
    body: "Las aportaciones ayudan a financiar proyectos de recuperación y reciclaje de plástico a través de PLASTY.",
  },
];

export function ImpactHow() {
  const meta = PHASE1_IMAGES[HOW_PHOTO];
  return (
    <section id="como-funciona" aria-labelledby="impacto-como-title" className="scroll-mt-20 bg-background py-20 sm:py-28">
      <Container className="grid gap-12 lg:grid-cols-12 lg:gap-16">
        <AnimatedIn className="lg:col-span-5">
          <div className="relative aspect-[4/5] overflow-hidden bg-surface">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={HOW_PHOTO}
              srcSet={meta?.srcSet}
              sizes="(min-width: 1024px) 40vw, 100vw"
              alt="Vista desde la finca hacia el valle, entre pinos"
              loading="lazy"
              decoding="async"
              className="absolute inset-0 h-full w-full object-cover"
            />
          </div>
        </AnimatedIn>
        <div className="flex flex-col justify-center lg:col-span-7">
          <AnimatedIn className="flex flex-col gap-5">
            <span className="font-sans text-xs uppercase tracking-[0.3em] text-olive">Cómo funciona</span>
            <h2 id="impacto-como-title" className="max-w-2xl font-serif text-4xl leading-tight text-text sm:text-5xl">
              Cada encuentro ayuda a financiar la recuperación de plástico.
            </h2>
          </AnimatedIn>
          <ol className="mt-10 border-b border-border">
            {STEPS.map((step, index) => (
              <li key={step.title} className="grid gap-3 border-t border-border py-7 sm:grid-cols-[4rem_1fr] sm:gap-6">
                <span className="font-serif text-2xl text-olive">{String(index + 1).padStart(2, "0")}</span>
                <div className="flex flex-col gap-2">
                  <h3 className="font-serif text-2xl text-text sm:text-[1.75rem]">{step.title}</h3>
                  <p className="max-w-xl font-sans text-base leading-relaxed text-muted">{step.body}</p>
                </div>
              </li>
            ))}
          </ol>
          <div className="mt-8 flex items-center gap-5">
            <div className="flex w-fit items-center justify-center border border-border bg-background p-3">
              <Image src="/images/plasty/plasty-impact-fee.svg" alt="PLASTY Impact Fee" width={114} height={129} className="h-14 w-auto" />
            </div>
            <p className="max-w-md font-sans text-sm leading-relaxed text-muted">
              La propuesta de cada reserva detalla la aportación PLASTY. Si ya tenéis una aportación vigente, la comprobamos para no cobrarla de nuevo.
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}

/**
 * Contador: aportaciones y kilos cuya recuperación contribuyen a financiar.
 * Sin datos verificados, una nota honesta (nunca un 0 ni una cifra heredada).
 */
export function ImpactCounterV3({ impact }: { impact: ImpactSettings }) {
  const kg = verifiedImpactKg(impact);
  // Oculto hasta disponer de datos confirmados por PLASTY; se activa solo al verificarlos en Sanity.
  if (kg === null) return null;
  const contributions = kg !== null && typeof impact.totalContributions === "number" ? impact.totalContributions : null;
  const updatedAt = kg !== null && impact.impactUpdatedAt
    ? new Intl.DateTimeFormat("es-ES", { day: "numeric", month: "long", year: "numeric" }).format(new Date(impact.impactUpdatedAt))
    : null;

  return (
    <section aria-labelledby="impacto-contador-title" className="bg-olive-dark py-20 text-background sm:py-28">
      <Container className="grid gap-12 lg:grid-cols-12 lg:items-end lg:gap-16">
        <AnimatedIn className="flex flex-col gap-5 lg:col-span-5">
          <span className="font-sans text-xs uppercase tracking-[0.3em] text-background/70">El contador</span>
          <h2 id="impacto-contador-title" className="font-serif text-4xl leading-tight sm:text-5xl">
            Lo que suman todas las aportaciones.
          </h2>
          <p className="max-w-md font-sans text-base leading-relaxed text-background/80">
            Publicamos solo cifras registradas y, en el caso de los kilos, siempre como financiación: los kilos recuperados se comunicarán cuando PLASTY los acredite.
          </p>
        </AnimatedIn>
        <AnimatedIn delay={0.1} className="lg:col-span-7">
          {kg !== null ? (
            <dl className="grid gap-10 border-t border-background/25 pt-8 sm:grid-cols-2">
              {contributions !== null ? (
                <div className="flex flex-col gap-3">
                  <dd className="font-serif text-6xl leading-none sm:text-7xl">
                    <CountUp value={contributions} />
                  </dd>
                  <dt className="font-sans text-xs uppercase tracking-[0.2em] text-background/70">aportaciones</dt>
                </div>
              ) : null}
              <div className="flex flex-col gap-3">
                <dd className="font-serif text-6xl leading-none sm:text-7xl">
                  <CountUp value={kg} suffix=" kg" />
                </dd>
                <dt className="font-sans text-xs uppercase tracking-[0.2em] text-background/70">de plástico cuya recuperación contribuyen a financiar</dt>
              </div>
              {updatedAt ? <p className="font-sans text-xs uppercase tracking-[0.2em] text-background/55 sm:col-span-2">Datos a {updatedAt}</p> : null}
            </dl>
          ) : (
            <div className="border-t border-background/25 pt-8">
              <p className="max-w-xl font-serif text-2xl italic leading-snug text-background/90 sm:text-3xl">
                Estamos cerrando el primer recuento con PLASTY. Las cifras aparecerán aquí en cuanto estén confirmadas.
              </p>
            </div>
          )}
        </AnimatedIn>
      </Container>
    </section>
  );
}

const TYPE_LABELS: Record<ImpactContributorType, string> = {
  person: "Persona",
  company: "Empresa",
  event: "Celebración",
  community: "Comunidad",
};

/**
 * Hall of Fame editorial: lista tipográfica de nombres, con logo o foto solo
 * si existen. Nunca se muestra vacío ni con datos de ejemplo publicados.
 */
export function ImpactHallOfFame({ enabled, contributors, previewLabel }: { enabled: boolean; contributors: ImpactContributor[]; previewLabel?: string }) {
  if (!enabled || contributors.length === 0) return null;

  return (
    <section aria-labelledby="hall-title" className="bg-background py-20 sm:py-28">
      <Container className="grid gap-12 lg:grid-cols-12 lg:gap-16">
        <AnimatedIn className="flex flex-col gap-5 lg:col-span-4">
          {previewLabel ? (
            <span className="w-fit bg-olive-dark px-3 py-1 font-sans text-[11px] uppercase tracking-[0.18em] text-background">{previewLabel}</span>
          ) : null}
          <span className="font-sans text-xs uppercase tracking-[0.3em] text-olive">Hall of Fame</span>
          <h2 id="hall-title" className="font-serif text-4xl leading-tight text-text sm:text-5xl">
            Quienes ya forman parte de este impacto.
          </h2>
          <p className="max-w-sm font-sans text-base leading-relaxed text-muted">
            Empresas, familias y grupos que han celebrado o trabajado en la finca y han aportado a PLASTY. Cada nombre aparece con su autorización.
          </p>
        </AnimatedIn>
        <ol className="border-b border-border lg:col-span-8">
          {contributors.map((contributor, index) => {
            const media = contributor.logo ?? contributor.image;
            const meta = [
              TYPE_LABELS[contributor.type],
              contributor.date ? new Intl.DateTimeFormat("es-ES", { month: "long", year: "numeric" }).format(new Date(contributor.date)) : null,
            ].filter(Boolean);
            return (
              <li key={contributor.slug ?? contributor.name} className="border-t border-border">
                <AnimatedIn delay={Math.min(index, 6) * 0.05} className="grid items-center gap-4 py-6 sm:grid-cols-[3.5rem_1fr_auto] sm:gap-8">
                  <span className="hidden font-serif text-xl text-olive sm:block">{String(index + 1).padStart(2, "0")}</span>
                  <div className="flex items-center gap-5">
                    {media ? (
                      <div className="relative aspect-square w-14 shrink-0 overflow-hidden rounded-full bg-surface">
                        <Media media={{ type: "image", image: media }} alt={contributor.name} sizes="56px" />
                      </div>
                    ) : null}
                    <div className="flex flex-col gap-1">
                      <p className="font-serif text-2xl leading-tight text-text sm:text-3xl">{contributor.name}</p>
                      {contributor.shortDescription ? <p className="font-sans text-sm leading-relaxed text-muted">{contributor.shortDescription}</p> : null}
                    </div>
                  </div>
                  <p className="font-sans text-xs uppercase tracking-[0.18em] text-olive-dark sm:text-right">{meta.join(" · ")}</p>
                </AnimatedIn>
              </li>
            );
          })}
        </ol>
      </Container>
    </section>
  );
}

/** Cierre: las dos experiencias y la visita a la finca. */
export function ImpactClosing() {
  return (
    <section aria-labelledby="impacto-cierre-title" className="bg-surface py-20 sm:py-28">
      <Container className="grid gap-10 lg:grid-cols-12 lg:items-end lg:gap-16">
        <AnimatedIn className="flex flex-col gap-5 lg:col-span-6">
          <h2 id="impacto-cierre-title" className="font-serif text-4xl leading-tight text-text sm:text-5xl">
            Todo empieza con un encuentro en la finca.
          </h2>
          <p className="max-w-md font-sans text-base leading-relaxed text-muted sm:text-lg">
            Una jornada con vuestro equipo o una celebración con los vuestros. Venid a conocer los espacios y os contamos cómo funciona.
          </p>
          <Link href="/contacto" className="btn-primary mt-2 w-fit">
            Cuéntanos tu idea <span aria-hidden>↗</span>
          </Link>
        </AnimatedIn>
        <ul className="border-b border-border lg:col-span-6">
          {[
            { label: "Jornadas profesionales", url: "/empresas" },
            { label: "Eventos y celebraciones", url: "/eventos" },
          ].map((item) => (
            <li key={item.url} className="border-t border-border">
              <Link href={item.url} className="group flex items-center justify-between gap-6 py-6 font-serif text-2xl text-text transition-colors hover:text-olive-dark sm:text-3xl">
                {item.label}
                <span aria-hidden className="font-sans text-xl text-olive transition-transform duration-300 group-hover:translate-x-1">→</span>
              </Link>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
