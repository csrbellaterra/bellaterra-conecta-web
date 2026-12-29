import Link from "next/link";
import type { ReactNode } from "react";
import type { Door, ImpactSettings, PriceGuide as PriceGuideData } from "@/types/content";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Container from "@/components/ui/Container";
import AnimatedIn from "@/components/ui/AnimatedIn";
import V3Cover from "@/components/sections/V3Cover";
import PriceGuide from "@/components/sections/commercial/PriceGuide";
import PlastyImpactBlock from "@/components/sections/PlastyImpactBlock";
import { Photo } from "@/components/CommercialDoorTemplate";
import Review from "@/components/ui/Review";
import { withApprovedImages } from "@/lib/approvedMedia";
import { V3_COVERS } from "@/lib/v3Cover";
import { SALES_COPY } from "@/lib/salesCopy";
import { LANDING_LIST } from "@/lib/landingPages";
import type { CommercialPage } from "@/lib/commercialCopy";
import { cn } from "@/lib/utils";

/**
 * Páginas de venta V4 de Jornadas profesionales y Eventos y celebraciones
 * (aprobadas el 20/12/2026): página por pasos inspirada en la estructura de
 * bananaultras.com, con nuestro contenido y nuestra paleta.
 *
 * Portada → imagínatelo → el problema → la solución y los formatos → quién
 * os recibe → los espacios → galería → lo que os lleváis → prueba social →
 * lo que incluye → precio → compromiso → preguntas → solicitud → P. D. →
 * la otra experiencia.
 *
 * Sin la sección de urgencia/escasez del original: no tenemos fechas
 * cerradas y no inventamos plazas ni prisas. Todos los CTA importantes
 * llevan a la misma acción: «Cuéntanos tu idea», que abre la ventana de
 * solicitud (ApplyProvider en app/layout.tsx). Textos: lib/salesCopy.ts.
 * La plantilla anterior (CommercialDoorTemplate) se conserva en el código.
 */
export default function SalesPageTemplate({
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
  const idea = `/contacto?experiencia=${page.formSlug}`;
  const S = SALES_COPY[page.formSlug];

  return (
    <>
      <Header variant="transparent" />
      <main>
        <V3Cover {...V3_COVERS[page.formSlug === "empresas" ? "jornadas" : "eventos"]} ctaHref={idea} secondary={{ href: "#incluye", label: "Ver qué incluye" }} />

        {/* 1 · Imagínatelo */}
        <Band tone="light">
          <Container className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
            <AnimatedIn>
              <Photo photo={page.value.photo} sizes="(min-width: 1024px) 50vw, 100vw" className="aspect-[4/5] rounded-[22px] sm:aspect-[5/4]" />
            </AnimatedIn>
            <AnimatedIn delay={0.1} className="flex flex-col gap-5">
              <Heading eyebrow={S.picture.eyebrow} lines={S.picture.title} />
              {S.picture.paragraphs.map((p) => (
                <Lead key={p}>{p}</Lead>
              ))}
            </AnimatedIn>
          </Container>
        </Band>

        {/* 2 · El problema */}
        <Band tone="light" tight>
          <Container className="grid gap-8 lg:grid-cols-12">
            <AnimatedIn className="lg:col-span-5">
              <Heading eyebrow={S.problem.eyebrow} lines={S.problem.title} />
            </AnimatedIn>
            <AnimatedIn delay={0.1} className="flex flex-col gap-4 lg:col-span-6 lg:col-start-7 lg:pt-10">
              {S.problem.paragraphs.map((p) => (
                <Lead key={p}>{p}</Lead>
              ))}
            </AnimatedIn>
          </Container>
        </Band>

        {/* 3 · La solución + formatos */}
        <Band tone="dark">
          <Container className="flex flex-col gap-14">
            <div className="grid gap-10 lg:grid-cols-12">
              <AnimatedIn className="lg:col-span-6">
                <Heading eyebrow={S.solution.eyebrow} lines={S.solution.title} dark />
              </AnimatedIn>
              <AnimatedIn delay={0.1} className="flex flex-col gap-4 lg:col-span-6 lg:pt-10">
                {/* El párrafo 1 (la casa familiar) va solo en «Quién os recibe», para no repetirlo. */}
                {page.value.paragraphs.filter((_, i) => i !== 1).map((p) => (
                  <Lead key={p} dark>
                    {p}
                  </Lead>
                ))}
              </AnimatedIn>
            </div>
            <ol className="grid gap-4 md:grid-cols-3">
              {page.formats.items.map((item, i) => (
                <li key={item.title} className="flex flex-col gap-3 rounded-[22px] bg-white/[0.06] p-7">
                  <span className="font-serif text-5xl font-black leading-none text-[#c9cfa6]">{i + 1}</span>
                  <h3 className="font-serif text-[28px] text-white">{item.title}</h3>
                  <p className="font-sans text-[16px] leading-relaxed text-white/75">{item.body}</p>
                </li>
              ))}
            </ol>
            <ToApply dark />
          </Container>
        </Band>

        {/* 4 · Quién os recibe */}
        <Band tone="soft" tight>
          <Container className="grid items-center gap-10 lg:grid-cols-12">
            <AnimatedIn className="flex flex-col gap-6 lg:col-span-6">
              <Heading eyebrow={S.creds.eyebrow} lines={S.creds.title} />
              <Lead>{page.value.paragraphs[1]}</Lead>
              {/* Cuatro puntos en dos columnas iguales (2 + 2). */}
              <ul className="grid gap-2.5 sm:grid-cols-2">
                {S.creds.badges.map((b) => (
                  <li key={b} className="flex items-center gap-3 rounded-2xl bg-[#c9cfa6] px-4 py-3 font-sans text-[15px] font-bold leading-snug text-ink">
                    <span aria-hidden className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-ink text-[12px] text-[#c9cfa6]">
                      ✓
                    </span>
                    {b}
                  </li>
                ))}
              </ul>
            </AnimatedIn>
            <AnimatedIn delay={0.1} className="lg:col-span-6">
              <Photo photo={page.closing.photo} sizes="(min-width: 1024px) 50vw, 100vw" className="aspect-[4/3] rounded-[22px]" />
            </AnimatedIn>
          </Container>
        </Band>

        {/* 5 · Los espacios */}
        <Band tone="olive">
          <Container className="flex flex-col gap-10">
            <AnimatedIn className="grid gap-4 lg:grid-cols-2 lg:items-end">
              <Heading eyebrow={S.spaces.eyebrow} lines={S.spaces.title} />
              <Lead>{page.spaces.intro}</Lead>
            </AnimatedIn>
            <div className={cn("-mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-2 sm:mx-0 sm:grid sm:overflow-visible sm:px-0", page.spaces.items.length >= 4 ? "sm:grid-cols-2 lg:grid-cols-4" : "sm:grid-cols-3")}>
              {page.spaces.items.map((space) => (
                <article key={space.title} className="flex w-[82vw] shrink-0 snap-start flex-col overflow-hidden rounded-[22px] bg-surface sm:w-auto">
                  <Photo photo={space.photo} sizes="(min-width: 640px) 33vw, 82vw" className="aspect-[4/3]" />
                  <div className="flex flex-col gap-2 p-6">
                    <h3 className="font-serif text-[28px] text-ink">{space.title}</h3>
                    <p className="font-sans text-[16px] leading-relaxed text-muted">{space.body}</p>
                  </div>
                </article>
              ))}
            </div>
            <ToApply />
          </Container>
        </Band>

        {/* 6 · Galería */}
        <section aria-label="Galería" className="bg-background py-4">
          <div className="grid grid-cols-2 gap-2 px-2 sm:grid-cols-4">
            {[page.formats.photo, page.modes.photo, page.spaces.items[1].photo, page.spaces.items[2].photo].map((photo, i) => (
              <Photo key={photo.url + i} photo={photo} sizes="(min-width: 640px) 25vw, 50vw" className="aspect-square rounded-[14px]" />
            ))}
          </div>
        </section>

        {/* 7 · Lo que os lleváis */}
        <Band tone="olive" tight>
          <Container className="grid gap-10 lg:grid-cols-12">
            <AnimatedIn className="lg:col-span-4">
              <Heading eyebrow={S.after.eyebrow} lines={S.after.title} />
            </AnimatedIn>
            <dl className="grid gap-6 sm:grid-cols-3 lg:col-span-8">
              {S.after.items.map((item) => (
                <div key={item.title} className="flex flex-col gap-2 border-t-2 border-ink pt-5">
                  <dt className="font-serif text-[26px] leading-tight text-ink">{item.title}</dt>
                  <dd className="font-sans text-[16px] leading-relaxed text-ink/75">{item.body}</dd>
                </div>
              ))}
            </dl>
          </Container>
        </Band>

        {/* 8 · Prueba social */}
        <Band tone="dark" id="testimonios">
          {S.proof.testimonials.every((c) => c.photo) ? (
            <Container className="flex flex-col gap-12">
              <AnimatedIn>
                <Heading eyebrow={S.proof.eyebrow} lines={S.proof.title} dark />
              </AnimatedIn>
              {S.proof.testimonials.map((c, i) => (
                <AnimatedIn key={c.author} className="grid items-center gap-6 lg:grid-cols-2 lg:gap-12">
                  <ProofImage photo={c.photo!} className={i % 2 === 1 ? "lg:order-2" : undefined} />
                  <Review quote={c.quote} author={c.author} role={c.role} dark />
                </AnimatedIn>
              ))}
              <ToApply dark />
            </Container>
          ) : (
            <Container className="grid items-center gap-12 lg:grid-cols-2">
              <AnimatedIn className="flex flex-col gap-8">
                <Heading eyebrow={S.proof.eyebrow} lines={S.proof.title} dark />
                {S.proof.testimonials.map((c) => (
                  <Review key={c.author} quote={c.quote} author={c.author} role={c.role} dark />
                ))}
              </AnimatedIn>
              <AnimatedIn delay={0.1}>
                <ProofImage photo={S.proof.photo} />
              </AnimatedIn>
              <ToApply dark className="lg:col-span-2" />
            </Container>
          )}
        </Band>

        {/* 9 · Lo que incluye */}
        <Band tone="light" id="incluye">
          <Container className="flex flex-col gap-12">
            <AnimatedIn className="grid gap-4 lg:grid-cols-2 lg:items-end">
              <Heading eyebrow={S.offer.eyebrow} lines={S.offer.title} />
              <Lead>{S.offer.intro}</Lead>
            </AnimatedIn>
            <div className="grid gap-4 lg:grid-cols-3">
              <Panel title="El espacio">
                {page.practical.items.slice(0, 5).map((item) => (
                  <Item key={item.label} label={item.label} value={item.value} />
                ))}
              </Panel>
              <Panel title="Capacidades">
                {page.capacities.items.map((item) => (
                  <Item key={item.label} label={item.label} value={item.value} />
                ))}
              </Panel>
              <Panel title={page.customization.title}>
                {page.customization.items.map((item) => (
                  <Item key={item.title} label={item.title} value={item.body ?? ""} />
                ))}
              </Panel>
            </div>
            <AnimatedIn>
              <PriceGuide guide={localPrices ?? door.priceGuide} fallback={page.price} budgetHref="#solicitud" ctaLabel="Pedir orientación de precio" />
            </AnimatedIn>
          </Container>
        </Band>

        {/* 10 · Compromiso */}
        <Band tone="dark" tight>
          <Container className="grid gap-10 lg:grid-cols-12">
            <AnimatedIn className="lg:col-span-5">
              <Heading eyebrow={S.promise.eyebrow} lines={S.promise.title} dark />
            </AnimatedIn>
            <ul className="flex flex-col gap-4 lg:col-span-7 lg:pt-10">
              {S.promise.items.map((p) => (
                <li key={p} className="flex gap-4 font-sans text-[18px] leading-relaxed text-white/85">
                  <span aria-hidden className="mt-1 text-[#c9cfa6]">
                    ✓
                  </span>
                  {p}
                </li>
              ))}
            </ul>
          </Container>
        </Band>

        <PlastyImpactBlock impact={impact} heading={page.plasty.heading} body={page.plasty.body} />

        {/* 11 · Preguntas */}
        <Band tone="soft">
          <Container className="grid gap-10 lg:grid-cols-12">
            <AnimatedIn className="lg:col-span-4">
              <Heading eyebrow="Preguntas" lines={["Buenas", "preguntas."]} />
            </AnimatedIn>
            <div className="flex flex-col gap-3 lg:col-span-8">
              {page.faq.items.map((item) => (
                <details key={item.q} className="group rounded-[18px] bg-white px-6">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 font-sans text-[18px] font-bold text-ink [&::-webkit-details-marker]:hidden">
                    {item.q}
                    <span aria-hidden className="text-2xl font-normal leading-none transition-transform group-open:rotate-45">
                      +
                    </span>
                  </summary>
                  <p className="pb-6 font-sans text-[16px] leading-relaxed text-muted">{item.a}</p>
                </details>
              ))}
            </div>
          </Container>
        </Band>

        {/* Páginas de detalle de esta experiencia (lib/landingPages.ts). */}
        <Band tone="light" tight>
          <Container>
            <ul className="border-b border-ink/15">
              {LANDING_LIST.filter((l) => l.experience === page.formSlug).map((l) => (
                <li key={l.path} className="border-t border-ink/15">
                  <Link href={l.path} className="group grid gap-2 py-7 lg:grid-cols-2 lg:items-center lg:gap-10">
                    <span className="font-serif text-[clamp(30px,3.6vw,44px)] leading-tight text-ink">{l.name}</span>
                    <span className="flex items-center justify-between gap-6 font-sans text-[17px] leading-relaxed text-ink/80">
                      {l.teaser}
                      <span aria-hidden className="text-2xl transition-transform group-hover:translate-x-1">
                        →
                      </span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </Container>
        </Band>

        {/* 12 · P. D.: resumen para quien llega al final saltando secciones; da paso a la solicitud. */}
        <Band tone="dark" tight>
          <Container>
            <p className="max-w-3xl font-sans text-[clamp(20px,2.2vw,26px)] font-semibold leading-snug text-white">
              <span className="font-serif text-[1.3em] font-black">P. D.</span> {S.ps}
            </p>
          </Container>
        </Band>

        {/* 13 · Solicitud: el único destino de todos los CTA de la página. */}
        <Band tone="olive" id="solicitud">
          <Container className="grid items-center gap-10 lg:grid-cols-2">
            <AnimatedIn>
              <Heading eyebrow={S.apply.eyebrow} lines={S.apply.title} />
            </AnimatedIn>
            <AnimatedIn delay={0.1} className="flex flex-col gap-7">
              <ol className="flex flex-col gap-3">
                {S.apply.bullets.map((b, i) => (
                  <li key={b} className="flex gap-4 font-sans text-[17px] font-medium leading-snug text-ink">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-ink font-sans text-sm font-bold text-white">{i + 1}</span>
                    {b}
                  </li>
                ))}
              </ol>
              <Link href={idea} className="btn-primary w-fit">
                {S.apply.button}
              </Link>
            </AnimatedIn>
          </Container>
        </Band>

        {/* 14 · La otra experiencia: enlace cruzado para quien ha llegado a la página que no es (no es un CTA de conversión). */}
        <Band tone="light" tight>
          <Container>
            <Link href={S.more.link.url} className="group grid overflow-hidden rounded-[22px] bg-olive-dark text-white sm:grid-cols-2">
              <Photo photo={S.more.photo} sizes="(min-width: 640px) 50vw, 100vw" className="aspect-[4/3] sm:aspect-auto" />
              <div className="flex flex-col justify-center gap-4 p-8 sm:p-12">
                <h2 className="font-serif text-[clamp(40px,5vw,64px)] text-white">
                  {S.more.title[0]}
                  <br />
                  {S.more.title[1]}
                </h2>
                <p className="font-sans text-[17px] leading-relaxed text-white/80">{S.more.body}</p>
                <span className="font-sans text-[17px] font-bold underline underline-offset-4">{S.more.link.label} →</span>
              </div>
            </Link>
          </Container>
        </Band>
      </main>
      <Footer />
    </>
  );
}

const TONES = {
  light: "bg-background text-ink",
  soft: "bg-surface text-ink",
  dark: "bg-ink text-white",
  olive: "bg-[#dfe2cc] text-ink",
} as const;

function Band({ tone, tight, id, children }: { tone: keyof typeof TONES; tight?: boolean; id?: string; children: ReactNode }) {
  return (
    <section id={id} className={cn(TONES[tone], tight ? "py-16 sm:py-20" : "py-20 sm:py-28", "scroll-mt-20 sm:scroll-mt-24")}>
      {children}
    </section>
  );
}

function ProofImage({ photo, className }: { photo: { url: string; srcSet?: string; alt: string; position?: string }; className?: string }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={photo.url}
      srcSet={photo.srcSet}
      sizes="(min-width: 1024px) 50vw, 100vw"
      alt={photo.alt}
      loading="lazy"
      style={{ objectPosition: photo.position }}
      className={cn("aspect-[4/5] w-full rounded-[22px] object-cover sm:aspect-[4/3]", className)}
    />
  );
}

/** CTA intermedio: baja a la sección de solicitud (#solicitud), el único destino de la página. */
function ToApply({ dark, className }: { dark?: boolean; className?: string }) {
  return (
    <a href="#solicitud" className={cn(dark ? "btn-cta" : "btn-primary", "w-fit justify-self-center self-center", className)}>
      Cuéntanos tu idea
      <svg aria-hidden width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M8 2.5v11M3.5 9 8 13.5 12.5 9" />
      </svg>
    </a>
  );
}

function Heading({ eyebrow, lines, dark }: { eyebrow: string; lines: readonly string[]; dark?: boolean }) {
  return (
    <div className="flex flex-col gap-4">
      <span className={cn("font-sans text-[13px] font-bold uppercase tracking-[0.14em]", dark ? "text-[#c9cfa6]" : "text-olive")}>{eyebrow}</span>
      <h2 className={cn("font-serif text-[clamp(44px,6.2vw,72px)]", dark ? "text-white" : "text-ink")}>
        {lines.map((line) => (
          <span key={line} className="block">
            {line}
          </span>
        ))}
      </h2>
    </div>
  );
}

function Lead({ children, dark }: { children: ReactNode; dark?: boolean }) {
  return <p className={cn("max-w-xl font-sans text-[18px] leading-[1.55]", dark ? "text-white/80" : "text-ink/80")}>{children}</p>;
}

function Panel({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="flex flex-col gap-1 rounded-[22px] bg-surface p-7">
      <h3 className="mb-3 font-serif text-[30px] text-ink">{title}</h3>
      <dl className="flex flex-col">{children}</dl>
    </div>
  );
}

function Item({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex flex-col gap-1 border-t border-ink/10 py-3">
      <dt className="font-sans text-[15px] font-bold text-ink">{label}</dt>
      {value ? <dd className="font-sans text-[15px] leading-snug text-muted">{value}</dd> : null}
    </div>
  );
}
