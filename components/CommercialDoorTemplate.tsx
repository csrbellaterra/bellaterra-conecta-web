import Link from "next/link";
import type { Door, ImpactSettings, PriceGuide as PriceGuideData } from "@/types/content";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Container from "@/components/ui/Container";
import AnimatedIn from "@/components/ui/AnimatedIn";
import V3Cover from "@/components/sections/V3Cover";
import { DOOR_INFO_ID } from "@/components/sections/door/DoorIntro";
import PriceGuide from "@/components/sections/commercial/PriceGuide";
import PlastyImpactBlock from "@/components/sections/PlastyImpactBlock";
import { withApprovedImages } from "@/lib/approvedMedia";
import { INTRO_IMAGES } from "@/lib/introPlaceholders";
import { PHASE1_IMAGES } from "@/lib/phase1Images";
import { V3_COVERS } from "@/lib/v3Cover";
import { LEVIS_CASE } from "@/lib/testimonials";
import { CONTACT_CTA_LABEL } from "@/lib/navigation";
import type { CommercialPage, CommercialPhoto, CommercialStories } from "@/lib/commercialCopy";
import { cn } from "@/lib/utils";

/**
 * Páginas comerciales V3 (Jornadas profesionales y Eventos y celebraciones),
 * versión corta del 20/12/2026 (feedback de Toni del 07/12 e informe del 19/12):
 *
 * portada V3 → qué se puede organizar → espacios → servicios opcionales y
 * las dos maneras de organizarlo → testimonios (antes de los datos
 * prácticos) → información práctica y precio → PLASTY → preguntas
 * frecuentes con el proceso resumido → cierre.
 *
 * Un solo CTA, «Cuéntanos tu idea» (D-21), hacia /contacto con la
 * experiencia preseleccionada. La portada anterior (CommercialCover) y la
 * introducción por scroll (DoorIntro) se conservan en el código.
 */
export default function CommercialDoorTemplate({
  door: sanityDoor,
  page,
  impact,
  localPrices,
}: {
  door: Door;
  page: CommercialPage;
  impact: ImpactSettings;
  /** Solo desarrollo: vista previa de tarifas no publicadas (lib/localPricePreview.ts). */
  localPrices?: PriceGuideData;
}) {
  const door = withApprovedImages(sanityDoor);
  const ideaHref = `/contacto?experiencia=${page.formSlug}`;
  const cover = V3_COVERS[page.formSlug === "empresas" ? "jornadas" : "eventos"];

  return (
    <>
      <Header variant="transparent" />
      <main>
        <V3Cover {...cover} ctaHref={ideaHref} />

        {/* Qué se puede organizar: introducción y formatos en un solo bloque. */}
        <section id={DOOR_INFO_ID} tabIndex={-1} aria-labelledby="intro-title" className="scroll-mt-16 bg-background py-20 outline-none sm:py-28">
          <Container className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <AnimatedIn className="flex flex-col gap-6 lg:col-span-5">
              <span className="font-sans text-xs uppercase tracking-[0.3em] text-olive">{page.value.eyebrow}</span>
              <h2 id="intro-title" className="font-serif text-4xl leading-[1.08] text-text sm:text-5xl">{page.value.title}</h2>
              {page.value.paragraphs.map((text) => (
                <p key={text.slice(0, 24)} className="max-w-xl font-sans text-base leading-relaxed text-muted sm:text-lg">
                  {text}
                </p>
              ))}
              <Photo photo={page.value.photo} sizes="(min-width: 1024px) 40vw, 100vw" className="mt-2 aspect-[4/3]" />
            </AnimatedIn>
            <div className="lg:col-span-7 lg:pt-14">
              <AnimatedIn>
                <h3 className="font-serif text-3xl leading-tight text-text sm:text-4xl">{page.formats.title}</h3>
                {page.formats.intro ? <p className="mt-3 max-w-lg font-sans text-base leading-relaxed text-muted">{page.formats.intro}</p> : null}
              </AnimatedIn>
              <ol className="mt-8 border-b border-border">
                {page.formats.items.map((item, index) => (
                  <li key={item.title} className="grid gap-3 border-t border-border py-7 sm:grid-cols-[4rem_1fr] sm:gap-6">
                    <span className="font-serif text-2xl text-olive">{String(index + 1).padStart(2, "0")}</span>
                    <div className="flex flex-col gap-2">
                      <h4 className="font-serif text-2xl text-text sm:text-[1.75rem]">{item.title}</h4>
                      <p className="max-w-xl font-sans text-base leading-relaxed text-muted">{item.body}</p>
                    </div>
                  </li>
                ))}
              </ol>
              {page.formats.note ? <p className="mt-8 max-w-xl font-serif text-xl italic leading-snug text-olive-dark">{page.formats.note}</p> : null}
            </div>
          </Container>
        </section>

        {/* Espacios: el primero a lo grande y el resto en fila. */}
        <section aria-labelledby="espacios-title" className="bg-surface py-20 sm:py-28">
          <Container>
            <AnimatedIn className="mb-12 grid gap-4 sm:mb-16 lg:grid-cols-[1fr_auto] lg:items-end lg:gap-16">
              <h2 id="espacios-title" className="max-w-2xl font-serif text-4xl leading-tight text-text sm:text-5xl">{page.spaces.title}</h2>
              <p className="max-w-md font-sans text-base leading-relaxed text-muted sm:text-lg lg:pb-2">{page.spaces.intro}</p>
            </AnimatedIn>
            <div className={cn("grid gap-12 sm:gap-8 lg:gap-10", page.spaces.items.length >= 4 ? "sm:grid-cols-2 lg:grid-cols-4" : "sm:grid-cols-3")}>
              {page.spaces.items.map((space, index) => (
                <AnimatedIn key={space.title} delay={index * 0.08} className="flex flex-col gap-5">
                  <Photo photo={space.photo} sizes="(min-width: 1024px) 30vw, (min-width: 640px) 50vw, 100vw" className="aspect-[4/3]" />
                  <div className="flex flex-col gap-2">
                    <span className="font-sans text-xs uppercase tracking-[0.3em] text-olive">{String(index + 1).padStart(2, "0")}</span>
                    <h3 className="font-serif text-2xl text-text sm:text-[1.7rem]">{space.title}</h3>
                    <p className="max-w-md font-sans text-[15px] leading-relaxed text-muted">{space.body}</p>
                  </div>
                </AnimatedIn>
              ))}
            </div>
          </Container>
        </section>

        {/* Servicios opcionales y las dos maneras de organizarlo (sin repetir la pregunta en otro bloque). */}
        <section aria-labelledby="personalizacion-title" className="bg-olive-dark py-20 text-background sm:py-24">
          <Container className="grid gap-10 lg:grid-cols-12 lg:gap-16">
            <AnimatedIn className="flex flex-col gap-5 lg:col-span-5">
              <h2 id="personalizacion-title" className="font-serif text-4xl leading-tight sm:text-5xl">{page.customization.title}</h2>
              <p className="max-w-md font-sans text-base leading-relaxed text-background/85 sm:text-lg">{page.ways}</p>
              <p className="max-w-md font-sans text-[15px] leading-relaxed text-background/70">{page.customization.note}</p>
            </AnimatedIn>
            <dl className="grid gap-x-10 sm:grid-cols-2 lg:col-span-7">
              {page.customization.items.map((item) => (
                <div key={item.title} className="flex flex-col gap-2 border-t border-background/20 py-5">
                  <dt className="font-serif text-2xl">{item.title}</dt>
                  {item.body ? <dd className="font-sans text-[15px] leading-relaxed text-background/75">{item.body}</dd> : null}
                </div>
              ))}
            </dl>
          </Container>
        </section>

        {/* Testimonios, antes de la información práctica (Toni, 07/12). */}
        {page.formSlug === "empresas" ? <LevisCase /> : page.stories ? <Stories stories={page.stories} /> : null}

        {/* Información práctica y precio. */}
        <section aria-labelledby="practica-title" className="bg-background py-16 sm:py-20">
          <Container className="flex flex-col gap-14 sm:gap-16">
            <AnimatedIn className="grid gap-8 lg:grid-cols-12 lg:gap-16">
              <div className="flex flex-col gap-5 lg:col-span-5">
                <h2 id="practica-title" className="font-serif text-4xl leading-tight text-text sm:text-5xl">{page.capacities.title}</h2>
                <p className="max-w-md font-sans text-base leading-relaxed text-muted sm:text-lg">{page.capacities.intro}</p>
              </div>
              <div className="lg:col-span-7">
                <dl className="border-b border-border">
                  {page.capacities.items.map((item) => (
                    <div key={item.label} className="grid gap-1 border-t border-border py-4 sm:grid-cols-[1fr_auto] sm:items-baseline sm:gap-8">
                      <dt className="font-serif text-xl text-text">{item.label}</dt>
                      <dd className="font-sans text-[15px] leading-relaxed text-olive-dark sm:max-w-[16rem] sm:text-right">{item.value}</dd>
                    </div>
                  ))}
                </dl>
                <p className="mt-5 max-w-2xl font-sans text-sm leading-relaxed text-muted">{page.capacities.note}</p>
              </div>
            </AnimatedIn>
            <AnimatedIn className="flex flex-col gap-6">
              <h2 className="font-serif text-3xl leading-tight text-text sm:text-4xl">{page.practical.title}</h2>
              <dl className="grid gap-x-10 sm:grid-cols-2 lg:grid-cols-4">
                {page.practical.items.map((item) => (
                  <div key={item.label} className="flex flex-col gap-2 border-t border-border py-5">
                    <dt className="font-sans text-xs uppercase tracking-[0.2em] text-olive">{item.label}</dt>
                    <dd className="font-sans text-[15px] leading-relaxed text-text">{item.value}</dd>
                  </div>
                ))}
              </dl>
            </AnimatedIn>
            <AnimatedIn delay={0.1}>
              <PriceGuide guide={localPrices ?? door.priceGuide} fallback={page.price} budgetHref={`${ideaHref}&intencion=presupuesto`} ctaLabel={CONTACT_CTA_LABEL} />
            </AnimatedIn>
          </Container>
        </section>

        <PlastyImpactBlock impact={impact} heading={page.plasty.heading} body={page.plasty.body} />

        {/* Preguntas frecuentes (details/summary: accesible y sin JavaScript). */}
        <section aria-labelledby="faq-title" className="bg-background py-20 sm:py-24">
          <Container className="grid gap-10 lg:grid-cols-12 lg:gap-16">
            <AnimatedIn className="flex flex-col gap-8 lg:col-span-4">
              <h2 id="faq-title" className="font-serif text-4xl leading-tight text-text sm:text-5xl">{page.faq.title}</h2>
              <div className="flex flex-col gap-3 border-t border-olive/40 pt-6">
                <h3 className="font-sans text-xs uppercase tracking-[0.25em] text-olive">{page.steps.title}</h3>
                <ol className="flex flex-col gap-2 font-sans text-[15px] leading-relaxed text-muted">
                  {page.steps.items.map((step, index) => (
                    <li key={step.title} className="grid grid-cols-[1.5rem_1fr]">
                      <span className="font-serif text-lg leading-snug text-olive">{index + 1}</span>
                      {step.title}
                    </li>
                  ))}
                </ol>
              </div>
            </AnimatedIn>
            <div className="border-b border-border lg:col-span-8">
              {page.faq.items.map((item) => (
                <details key={item.q} className="group border-t border-border">
                  <summary className="flex cursor-pointer list-none items-start justify-between gap-6 py-6 font-serif text-xl text-text marker:content-none sm:text-2xl [&::-webkit-details-marker]:hidden">
                    {item.q}
                    <span aria-hidden className="mt-1 font-sans text-xl leading-none text-olive transition-transform duration-300 group-open:rotate-45">
                      +
                    </span>
                  </summary>
                  <p className="max-w-2xl pb-7 font-sans text-base leading-relaxed text-muted">{item.a}</p>
                </details>
              ))}
            </div>
          </Container>
        </section>

        {/* Cierre: un solo botón hacia el formulario único. */}
        <section aria-labelledby="cierre-title" className="relative flex min-h-[480px] items-end overflow-hidden bg-ink sm:min-h-[540px] lg:min-h-[60vh]">
          <Photo photo={page.closing.photo} sizes="100vw" fill />
          <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/65 via-55% to-ink/20" />
          <Container className="relative z-10 py-16 sm:py-20 lg:py-24">
            <AnimatedIn className="flex max-w-2xl flex-col gap-5">
              <h2 id="cierre-title" className="font-serif text-4xl leading-[1.08] text-white sm:text-5xl lg:text-[3.6rem]">{page.closing.title}</h2>
              <p className="max-w-lg font-sans text-base leading-relaxed text-white/85 sm:text-lg">{page.closing.body}</p>
              <Link href={ideaHref} className="btn-primary mt-2 w-fit">
                {CONTACT_CTA_LABEL} <span aria-hidden>↗</span>
              </Link>
              <Link href={page.closing.crossLink.url} className="mt-6 w-fit font-sans text-sm text-white/75 underline-offset-4 transition-colors hover:text-white hover:underline">
                {page.closing.crossLink.label} <span aria-hidden>→</span>
              </Link>
            </AnimatedIn>
          </Container>
        </section>
      </main>
      <Footer />
    </>
  );
}

/** Caso de empresa autorizado: el equipo de Levi's (cita principal y apoyo breve, mismo equipo). */
function LevisCase() {
  const c = LEVIS_CASE;
  return (
    <section id="testimonios" aria-labelledby="historias-title" className="scroll-mt-20 bg-background py-20 sm:py-28">
      <Container className="grid items-center gap-10 lg:grid-cols-12 lg:gap-16">
        <AnimatedIn className="lg:order-2 lg:col-span-6">
          <div className="relative aspect-[4/3] overflow-hidden bg-surface">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={c.photo.url} srcSet={c.photo.srcSet} sizes="(min-width: 1024px) 50vw, 100vw" alt={c.photo.alt} width={c.photo.width} height={c.photo.height} loading="lazy" decoding="async" className="absolute inset-0 h-full w-full object-cover" />
          </div>
        </AnimatedIn>
        <AnimatedIn delay={0.1} className="flex flex-col gap-6 lg:order-1 lg:col-span-6">
          <span className="font-sans text-xs uppercase tracking-[0.3em] text-olive">{c.eyebrow}</span>
          <h2 id="historias-title" className="font-serif text-3xl leading-tight text-text sm:text-[2.6rem]">{c.title}</h2>
          <figure className="flex flex-col gap-4 border-l-2 border-olive pl-6">
            <blockquote className="font-serif text-2xl italic leading-snug text-olive-dark sm:text-[1.7rem]">«{c.quote}»</blockquote>
            <figcaption className="font-sans text-xs uppercase tracking-[0.2em] text-muted">
              {c.author} · {c.role}
            </figcaption>
          </figure>
          <figure className="flex flex-col gap-3 pl-6">
            <blockquote className="font-serif text-xl italic leading-snug text-text">«{c.support.quote}»</blockquote>
            <figcaption className="font-sans text-xs uppercase tracking-[0.2em] text-muted">
              {c.support.author} · {c.support.role}
            </figcaption>
          </figure>
        </AnimatedIn>
      </Container>
    </section>
  );
}

/**
 * Celebraciones reales autorizadas: el caso de Antonio con dos fotos y la
 * reseña de Alexandra con la suya. Sin banda panorámica ni frases sueltas
 * sin firma (informe del 19/12, bloque F).
 */
function Stories({ stories }: { stories: CommercialStories }) {
  const { case: story, review } = stories;
  return (
    <section id="testimonios" aria-labelledby="historias-title" className="scroll-mt-20 bg-background py-20 sm:py-28">
      <Container>
        <AnimatedIn className="mb-10 flex flex-col gap-4 sm:mb-14">
          <span className="font-sans text-xs uppercase tracking-[0.3em] text-olive">{stories.eyebrow}</span>
          <h2 id="historias-title" className="max-w-3xl font-serif text-4xl leading-tight text-text sm:text-5xl">{stories.title}</h2>
        </AnimatedIn>

        <div className="grid gap-16 lg:grid-cols-2 lg:gap-16">
          <AnimatedIn className="flex flex-col gap-6">
            <div className="grid grid-cols-2 gap-3 sm:gap-4">
              <Photo photo={story.photos.main} sizes="(min-width: 1024px) 24vw, 50vw" className="aspect-[4/5]" />
              <Photo photo={story.photos.band} sizes="(min-width: 1024px) 24vw, 50vw" className="aspect-[4/5]" />
            </div>
            <h3 className="font-serif text-3xl leading-tight text-text">{story.title}</h3>
            <p className="max-w-md font-sans text-base leading-relaxed text-muted">{story.body}</p>
            <figure className="flex flex-col gap-4 border-l-2 border-olive pl-6">
              <blockquote className="font-serif text-2xl italic leading-snug text-olive-dark">«{story.quote}»</blockquote>
              <figcaption className="font-sans text-xs uppercase tracking-[0.2em] text-muted">{story.author}</figcaption>
            </figure>
          </AnimatedIn>
          <AnimatedIn delay={0.1} className="flex flex-col gap-6">
            <Photo photo={review.photo} sizes="(min-width: 1024px) 48vw, 100vw" className="aspect-[8/5]" />
            <p aria-label="Valoración de 5 estrellas" className="font-sans text-lg tracking-[0.3em] text-olive">★★★★★</p>
            <figure className="flex flex-col gap-4">
              <blockquote className="font-serif text-3xl italic leading-[1.15] text-text">«{review.quote}»</blockquote>
              <figcaption className="font-sans text-xs uppercase tracking-[0.2em] text-muted">
                {review.author} · {review.context}
              </figcaption>
            </figure>
          </AnimatedIn>
        </div>
      </Container>
    </section>
  );
}

/** Foto real con los anchos estáticos ya generados (sin el optimizador de Next). */
export function Photo({ photo, sizes, className, fill = false }: { photo: CommercialPhoto; sizes: string; className?: string; fill?: boolean }) {
  const meta = INTRO_IMAGES[photo.url] ?? PHASE1_IMAGES[photo.url];
  return (
    <div className={cn(fill ? "absolute inset-0" : "relative", "overflow-hidden bg-surface", className)}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={photo.url}
        srcSet={meta?.srcSet}
        sizes={meta ? sizes : undefined}
        alt={photo.alt}
        width={meta?.width}
        height={meta?.height}
        loading="lazy"
        decoding="async"
        className="absolute inset-0 h-full w-full object-cover"
      />
    </div>
  );
}
