import Link from "next/link";
import type { Door, ImpactSettings, PriceGuide as PriceGuideData } from "@/types/content";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Container from "@/components/ui/Container";
import AnimatedIn from "@/components/ui/AnimatedIn";
import CommercialCover from "@/components/sections/commercial/CommercialCover";
import DoorIntro, { DOOR_INFO_ID, doorIntroTexts } from "@/components/sections/door/DoorIntro";
import PriceGuide from "@/components/sections/commercial/PriceGuide";
import PlastyImpactBlock from "@/components/sections/PlastyImpactBlock";
import { COMMERCIAL_INTRO, commercialCoverMedia } from "@/lib/commercialCover";
import { withApprovedImages } from "@/lib/approvedMedia";
import { INTRO_IMAGES } from "@/lib/introPlaceholders";
import { PHASE1_IMAGES } from "@/lib/phase1Images";
import type { CommercialPage, CommercialPhoto, CommercialStories } from "@/lib/commercialCopy";
import { cn } from "@/lib/utils";

/**
 * Páginas comerciales V3 (Jornadas profesionales y Eventos y celebraciones).
 *
 * A · portada de una foto o vídeo con los dos CTA (CommercialCover). La
 *     introducción cinematográfica (DoorIntro) se conserva y se recupera con
 *     COMMERCIAL_INTRO (lib/commercialCover.ts).
 * B · contenido comercial editorial (lib/commercialCopy.ts): propuesta de
 *     valor, modalidades, formatos, espacios, personalización, información práctica y
 *     capacidades por montaje, precios (door.priceGuide de Sanity), casos
 *     reales autorizados, PLASTY, cómo funciona y preguntas frecuentes.
 * C · cierre con los dos caminos: visita a la finca (principal, /visitar →
 *     formulario con ctaSource=visita) y presupuesto orientativo
 *     (formulario con ctaSource=presupuesto).
 *
 * Sin enlaces promocionales a Estancias ni Comunidad (V3).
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
  const visitHref = `/visitar?experiencia=${page.formSlug}`;
  const budgetHref = `/solicitud/${page.formSlug}?ctaSource=presupuesto`;

  const hasCover = COMMERCIAL_INTRO[page.formSlug] === "cover";

  return (
    <>
      <Header variant="transparent" mobileSolid={hasCover} />
      <main>
        {hasCover ? (
          <CommercialCover
            media={commercialCoverMedia(door, page.formSlug)}
            {...doorIntroTexts(door)}
            visitHref={visitHref}
            visitLabel={page.primaryCta}
            budgetHref={budgetHref}
            budgetLabel={page.secondaryCta}
          />
        ) : (
          <DoorIntro door={door} ctaSource="presupuesto" />
        )}

        {/* Propuesta de valor — destino de «Saltar introducción». */}
        <section id={DOOR_INFO_ID} tabIndex={-1} className="scroll-mt-16 bg-background py-20 outline-none sm:py-28 lg:py-32">
          <Container className="grid items-center gap-10 lg:grid-cols-12 lg:gap-16">
            <AnimatedIn className="flex flex-col gap-6 lg:col-span-5">
              <span className="font-sans text-xs uppercase tracking-[0.3em] text-olive">{page.value.eyebrow}</span>
              <h2 className="font-serif text-4xl leading-[1.08] text-text sm:text-5xl lg:text-[3.4rem]">{page.value.title}</h2>
              {page.value.paragraphs.map((text) => (
                <p key={text.slice(0, 24)} className="max-w-xl font-sans text-base leading-relaxed text-muted sm:text-lg">
                  {text}
                </p>
              ))}
              <CtaPair visitHref={visitHref} visitLabel={page.primaryCta} budgetHref={budgetHref} budgetLabel={page.secondaryCta} />
            </AnimatedIn>
            <AnimatedIn delay={0.1} className="lg:col-span-7">
              <Photo photo={page.value.photo} sizes="(min-width: 1024px) 58vw, 100vw" className="aspect-[4/3] lg:aspect-[5/4]" />
            </AnimatedIn>
          </Container>
        </section>

        {/* Las dos modalidades: foto real y lista editorial, cada opción lleva al formulario con su preferencia. */}
        <section aria-labelledby="modalidades-title" className="bg-background pb-20 sm:pb-28">
          <Container className="grid items-center gap-10 lg:grid-cols-12 lg:gap-16">
            <AnimatedIn className="lg:col-span-5">
              <Photo photo={page.modes.photo} sizes="(min-width: 1024px) 40vw, 100vw" className="aspect-[4/3] lg:aspect-[4/5]" />
            </AnimatedIn>
            <div className="lg:col-span-7">
              <AnimatedIn>
                <h2 id="modalidades-title" className="max-w-2xl font-serif text-4xl leading-tight text-text sm:text-5xl">{page.modes.title}</h2>
              </AnimatedIn>
              <ul className="mt-9 border-b border-border">
                {page.modes.items.map((mode, index) => (
                  <li key={mode.title} className="border-t border-border">
                    <AnimatedIn delay={index * 0.1}>
                      <Link
                        href={`${budgetHref}&preferencia=${mode.preference}`}
                        className="group/mode flex flex-col gap-3 py-8 outline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-olive"
                      >
                        <h3 className="font-serif text-3xl leading-tight text-text transition-colors group-hover/mode:text-olive-dark sm:text-[2.5rem]">{mode.title}</h3>
                        <p className="font-serif text-xl italic leading-snug text-olive-dark">{mode.audience}</p>
                        <p className="max-w-xl font-sans text-base leading-relaxed text-muted">{mode.body}</p>
                        <span className="mt-2 inline-flex items-center gap-3 font-sans text-xs font-medium uppercase tracking-[0.2em] text-olive-dark">
                          {mode.ctaLabel}
                          <span aria-hidden className="block h-px w-8 bg-olive-dark transition-[width] duration-500 group-hover/mode:w-14 group-focus-visible/mode:w-14" />
                        </span>
                      </Link>
                    </AnimatedIn>
                  </li>
                ))}
              </ul>
            </div>
          </Container>
        </section>

        {/* Formatos / tipos de celebración: lista editorial numerada junto a una foto vertical. */}
        <section aria-labelledby="formatos-title" className="bg-surface py-20 sm:py-28">
          <Container className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="hidden lg:order-2 lg:col-span-5 lg:block">
              <div className="sticky top-28">
                <Photo photo={page.formats.photo} sizes="40vw" className="aspect-[4/5]" />
              </div>
            </div>
            <div className="lg:order-1 lg:col-span-7">
              <AnimatedIn className="flex flex-col gap-4">
                <h2 id="formatos-title" className="font-serif text-4xl leading-tight text-text sm:text-5xl">{page.formats.title}</h2>
                {page.formats.intro ? <p className="max-w-lg font-sans text-base leading-relaxed text-muted sm:text-lg">{page.formats.intro}</p> : null}
              </AnimatedIn>
              <ol className="mt-10 border-b border-border">
                {page.formats.items.map((item, index) => (
                  <li key={item.title} className="grid gap-3 border-t border-border py-8 sm:grid-cols-[4rem_1fr] sm:gap-6">
                    <span className="font-serif text-2xl text-olive">{String(index + 1).padStart(2, "0")}</span>
                    <div className="flex flex-col gap-2">
                      <h3 className="font-serif text-2xl text-text sm:text-[1.75rem]">{item.title}</h3>
                      <p className="max-w-xl font-sans text-base leading-relaxed text-muted">{item.body}</p>
                    </div>
                  </li>
                ))}
              </ol>
              {page.formats.note ? <p className="mt-8 max-w-xl font-serif text-xl italic leading-snug text-olive-dark">{page.formats.note}</p> : null}
              <Photo photo={page.formats.photo} sizes="100vw" className="mt-10 aspect-[4/5] sm:aspect-[4/3] lg:hidden" />
            </div>
          </Container>
        </section>

        {/* Espacios: dos grandes filas alternas y el resto en pareja. */}
        <section aria-labelledby="espacios-title" className="bg-background py-20 sm:py-28">
          <Container>
            <AnimatedIn className="mb-12 grid gap-4 sm:mb-16 lg:grid-cols-[1fr_auto] lg:items-end lg:gap-16">
              <h2 id="espacios-title" className="max-w-2xl font-serif text-4xl leading-tight text-text sm:text-5xl">{page.spaces.title}</h2>
              <p className="max-w-md font-sans text-base leading-relaxed text-muted sm:text-lg lg:pb-2">{page.spaces.intro}</p>
            </AnimatedIn>
            <div className="flex flex-col gap-14 sm:gap-20">
              {page.spaces.items.slice(0, 2).map((space, index) => (
                <AnimatedIn key={space.title} className="grid items-center gap-6 lg:grid-cols-12 lg:gap-14">
                  <Photo
                    photo={space.photo}
                    sizes="(min-width: 1024px) 58vw, 100vw"
                    className={cn("aspect-[3/2] lg:col-span-7", index % 2 === 1 && "lg:order-2")}
                  />
                  <div className={cn("flex flex-col gap-3 lg:col-span-4", index % 2 === 1 ? "lg:order-1 lg:col-start-2" : "lg:col-start-9")}>
                    <span className="font-sans text-xs uppercase tracking-[0.3em] text-olive">{String(index + 1).padStart(2, "0")}</span>
                    <h3 className="font-serif text-3xl text-text">{space.title}</h3>
                    <p className="font-sans text-base leading-relaxed text-muted">{space.body}</p>
                  </div>
                </AnimatedIn>
              ))}
              {page.spaces.items.length > 2 ? (
                <div className="grid gap-12 sm:grid-cols-2 sm:gap-8 lg:gap-14">
                  {page.spaces.items.slice(2).map((space, index) => (
                    <AnimatedIn key={space.title} delay={index * 0.1} className="flex flex-col gap-5">
                      <Photo photo={space.photo} sizes="(min-width: 640px) 50vw, 100vw" className="aspect-[4/3]" />
                      <div className="flex flex-col gap-2">
                        <span className="font-sans text-xs uppercase tracking-[0.3em] text-olive">{String(index + 3).padStart(2, "0")}</span>
                        <h3 className="font-serif text-2xl text-text sm:text-3xl">{space.title}</h3>
                        <p className="max-w-md font-sans text-base leading-relaxed text-muted">{space.body}</p>
                      </div>
                    </AnimatedIn>
                  ))}
                </div>
              ) : null}
            </div>
          </Container>
        </section>

        {/* Personalización: banda oliva, título y lista de extras (todo sujeto a confirmación). */}
        <section aria-labelledby="personalizacion-title" className="bg-olive-dark py-20 text-background sm:py-24">
          <Container className="grid gap-10 lg:grid-cols-12 lg:gap-16">
            <AnimatedIn className="flex flex-col gap-5 lg:col-span-5">
              <h2 id="personalizacion-title" className="font-serif text-4xl leading-tight sm:text-5xl">{page.customization.title}</h2>
              <p className="max-w-md font-sans text-base leading-relaxed text-background/80 sm:text-lg">{page.customization.body}</p>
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

        {/* Información práctica y precios orientativos. */}
        <section aria-label="Información práctica y precios" className="bg-background py-16 sm:py-20">
          <Container className="flex flex-col gap-16 sm:gap-20">
            <AnimatedIn className="grid gap-8 lg:grid-cols-12 lg:gap-16">
              <div className="flex flex-col gap-5 lg:col-span-5">
                <h2 className="font-serif text-4xl leading-tight text-text sm:text-5xl">{page.capacities.title}</h2>
                <p className="max-w-md font-sans text-base leading-relaxed text-muted sm:text-lg">{page.capacities.intro}</p>
              </div>
              <div className="lg:col-span-7">
                <dl className="border-b border-border">
                  {page.capacities.items.map((item) => (
                    <div key={item.label} className="grid gap-1 border-t border-border py-5 sm:grid-cols-[1fr_auto] sm:items-baseline sm:gap-8">
                      <dt className="font-serif text-xl text-text sm:text-2xl">{item.label}</dt>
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
              <PriceGuide guide={localPrices ?? door.priceGuide} fallback={page.price} budgetHref={budgetHref} ctaLabel={page.price.ctaLabel} />
            </AnimatedIn>
          </Container>
        </section>

        {/* Ejemplos reales: una foto a todo el ancho con su pie (sin testimonios no autorizados). */}
        {page.examples ? (
          <section aria-labelledby="ejemplos-title" className="bg-background pb-20 sm:pb-28">
            <Container>
              <AnimatedIn>
                <h2 id="ejemplos-title" className="mb-8 max-w-2xl font-serif text-3xl leading-tight text-text sm:mb-10 sm:text-4xl">
                  {page.examples.title}
                </h2>
              </AnimatedIn>
            </Container>
            <figure>
              <Photo photo={page.examples.photo} sizes="100vw" className="aspect-[4/3] sm:aspect-[21/9]" />
              <Container>
                <figcaption className="mt-4 max-w-2xl font-sans text-sm leading-relaxed text-muted">{page.examples.caption}</figcaption>
              </Container>
            </figure>
          </section>
        ) : null}

        {page.stories ? <Stories stories={page.stories} ctaLabel={page.primaryCta} visitHref={visitHref} /> : null}

        <PlastyImpactBlock impact={impact} heading={page.plasty.heading} body={page.plasty.body} />

        {/* Cómo funciona: tres pasos en línea. */}
        <section aria-labelledby="pasos-title" className="bg-surface py-20 sm:py-28">
          <Container>
            <AnimatedIn>
              <h2 id="pasos-title" className="font-serif text-4xl leading-tight text-text sm:text-5xl">{page.steps.title}</h2>
            </AnimatedIn>
            <ol className="mt-12 grid gap-10 md:grid-cols-3 md:gap-10">
              {page.steps.items.map((step, index) => (
                <li key={step.title} className="border-t border-olive/40 pt-6">
                  <AnimatedIn delay={index * 0.1} className="flex flex-col gap-3">
                    <span className="font-serif text-5xl leading-none text-olive">{index + 1}</span>
                    <h3 className="font-serif text-2xl leading-snug text-text">{step.title}</h3>
                    <p className="font-sans text-base leading-relaxed text-muted">{step.body}</p>
                  </AnimatedIn>
                </li>
              ))}
            </ol>
          </Container>
        </section>

        {/* Preguntas frecuentes (details/summary: accesible y sin JavaScript). */}
        <section aria-labelledby="faq-title" className="bg-background py-20 sm:py-28">
          <Container className="grid gap-10 lg:grid-cols-12 lg:gap-16">
            <AnimatedIn className="lg:col-span-4">
              <h2 id="faq-title" className="font-serif text-4xl leading-tight text-text sm:text-5xl">{page.faq.title}</h2>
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

        {/* Cierre: visita (principal) y presupuesto orientativo. */}
        <section aria-labelledby="cierre-title" className="relative flex min-h-[560px] items-end overflow-hidden bg-ink sm:min-h-[640px] lg:min-h-[78vh]">
          <Photo photo={page.closing.photo} sizes="100vw" fill />
          <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/65 via-55% to-ink/20" />
          <Container className="relative z-10 py-16 sm:py-20 lg:py-24">
            <AnimatedIn className="flex max-w-2xl flex-col gap-5">
              <h2 id="cierre-title" className="font-serif text-4xl leading-[1.08] text-white sm:text-5xl lg:text-[3.6rem]">{page.closing.title}</h2>
              <p className="max-w-lg font-sans text-base leading-relaxed text-white/85 sm:text-lg">{page.closing.body}</p>
              <div className="mt-2 flex flex-col gap-3 sm:flex-row sm:items-center">
                <Link href={visitHref} className="btn-primary w-fit">
                  {page.primaryCta} <span aria-hidden>→</span>
                </Link>
                <Link href={budgetHref} className="btn-secondary w-fit border-white/60">
                  {page.secondaryCta}
                </Link>
              </div>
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

function CtaPair({ visitHref, visitLabel, budgetHref, budgetLabel }: { visitHref: string; visitLabel: string; budgetHref: string; budgetLabel: string }) {
  return (
    <div className="mt-2 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
      <Link href={visitHref} className="btn-primary w-fit">
        {visitLabel} <span aria-hidden>→</span>
      </Link>
      <Link href={budgetHref} className="btn-secondary-light w-fit">
        {budgetLabel}
      </Link>
    </div>
  );
}

/**
 * Casos reales autorizados (Fase 1): el caso de Antonio en composición
 * asimétrica con sus fotos y, debajo, la reseña de Alexandra junto a su foto.
 */
function Stories({ stories, visitHref, ctaLabel }: { stories: CommercialStories; visitHref: string; ctaLabel: string }) {
  const { case: story, review } = stories;
  return (
    <section aria-labelledby="historias-title" className="bg-background pb-20 sm:pb-28">
      <Container>
        <AnimatedIn className="mb-10 flex flex-col gap-4 border-t border-border pt-16 sm:mb-14 sm:pt-20">
          <span className="font-sans text-xs uppercase tracking-[0.3em] text-olive">{stories.eyebrow}</span>
          <h2 id="historias-title" className="max-w-3xl font-serif text-4xl leading-tight text-text sm:text-5xl">{stories.title}</h2>
        </AnimatedIn>

        <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
          <AnimatedIn className="flex flex-col gap-6 lg:col-span-5 lg:pt-6">
            <h3 className="font-serif text-3xl leading-tight text-text sm:text-[2.6rem]">{story.title}</h3>
            <p className="max-w-md font-sans text-base leading-relaxed text-muted sm:text-lg">{story.body}</p>
            <figure className="mt-2 flex flex-col gap-4 border-l-2 border-olive pl-6">
              <blockquote className="font-serif text-2xl italic leading-snug text-olive-dark sm:text-[1.75rem]">«{story.quote}»</blockquote>
              <figcaption className="font-sans text-xs uppercase tracking-[0.2em] text-muted">{story.author}</figcaption>
            </figure>
          </AnimatedIn>
          <AnimatedIn delay={0.1} className="grid grid-cols-2 gap-3 sm:gap-4 lg:col-span-7">
            <Photo photo={story.photos.main} sizes="(min-width: 1024px) 34vw, 50vw" className="row-span-2" />
            {story.photos.secondary.map((photo) => (
              <Photo key={photo.url} photo={photo} sizes="(min-width: 1024px) 28vw, 50vw" className="aspect-[4/3]" />
            ))}
          </AnimatedIn>
        </div>
      </Container>

      <AnimatedIn className="mt-10 sm:mt-14">
        <Photo photo={story.photos.band} sizes="100vw" className="aspect-[4/3] sm:aspect-[21/9]" />
      </AnimatedIn>

      <Container className="mt-20 grid items-center gap-10 sm:mt-28 lg:grid-cols-12 lg:gap-16">
        <AnimatedIn className="lg:order-2 lg:col-span-6">
          <Photo photo={review.photo} sizes="(min-width: 1024px) 50vw, 100vw" className="aspect-[4/3]" />
        </AnimatedIn>
        <AnimatedIn delay={0.1} className="flex flex-col gap-6 lg:order-1 lg:col-span-6">
          <p aria-label="Valoración de 5 estrellas" className="font-sans text-lg tracking-[0.3em] text-olive">★★★★★</p>
          <figure className="flex flex-col gap-5">
            <blockquote className="font-serif text-3xl italic leading-[1.15] text-text sm:text-[2.6rem]">«{review.quote}»</blockquote>
            <figcaption className="font-sans text-xs uppercase tracking-[0.2em] text-muted">
              {review.author} · {review.context}
            </figcaption>
          </figure>
          <Link href={visitHref} className="btn-secondary-light mt-2 w-fit">
            {ctaLabel} <span aria-hidden>→</span>
          </Link>
        </AnimatedIn>
      </Container>

      <Container className="mt-14 sm:mt-16">
        <ul className="grid gap-8 md:grid-cols-3 md:gap-10">
          {review.fragments.map((fragment, index) => (
            <li key={fragment} className="border-t border-olive/40 pt-5">
              <AnimatedIn delay={index * 0.08}>
                <p className="font-serif text-xl italic leading-snug text-olive-dark">«{fragment}»</p>
              </AnimatedIn>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}

/** Foto real con los anchos estáticos ya generados (sin el optimizador de Next). */
function Photo({ photo, sizes, className, fill = false }: { photo: CommercialPhoto; sizes: string; className?: string; fill?: boolean }) {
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
