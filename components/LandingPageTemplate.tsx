import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import JsonLd from "@/components/JsonLd";
import Container from "@/components/ui/Container";
import AnimatedIn from "@/components/ui/AnimatedIn";
import HeroReveal from "@/components/ui/HeroReveal";
import Review from "@/components/ui/Review";
import type { LandingPage, LandingPhoto, LandingSection } from "@/lib/landingPages";
import { COMMERCIAL_LINKS } from "@/lib/navigation";
import { pageJsonLd } from "@/lib/seo";
import { cn } from "@/lib/utils";

/** Páginas de búsqueda (lib/landingPages.ts): portada → por qué → dos bloques de datos → testimonio → preguntas → solicitud. */
export default function LandingPageTemplate({ page }: { page: LandingPage }) {
  const idea = `/contacto?experiencia=${page.experience}`;
  const parent = COMMERCIAL_LINKS.find((link) => link.formSlug === page.experience)!;
  return (
    <>
      <JsonLd data={pageJsonLd({ path: page.path, name: page.name, service: { type: page.serviceType, description: page.seo.description } })} />
      <Header variant="transparent" />
      <main>
        <section className="relative flex h-[100svh] min-h-[600px] items-end overflow-hidden bg-ink">
          <Photo photo={page.hero.photo} sizes="100vw" eager className="absolute inset-0 h-full w-full" />
          <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/25 to-black/80" />
          <Container className="relative z-10 flex flex-col gap-6 pb-16 text-white sm:pb-20">
            <HeroReveal>
              <h1 className="max-w-[13em] font-serif text-[clamp(44px,7vw,100px)] leading-[0.95] [text-wrap:balance]">{page.hero.title}</h1>
            </HeroReveal>
            <HeroReveal delay={0.1}>
              <p className="max-w-xl font-sans text-[18px] font-medium leading-relaxed sm:text-[20px]">{page.hero.body}</p>
            </HeroReveal>
            <HeroReveal delay={0.2}>
              <Link href={idea} className="btn-cta">
                Cuéntanos tu idea
              </Link>
            </HeroReveal>
          </Container>
        </section>

        <section className="bg-background py-20 sm:py-28">
          <Container className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
            <AnimatedIn className="flex flex-col gap-6">
              <Title>{page.intro.title}</Title>
              {page.intro.paragraphs.map((p) => (
                <p key={p} className="max-w-xl font-sans text-[18px] leading-[1.6] text-ink/80">
                  {p}
                </p>
              ))}
            </AnimatedIn>
            <AnimatedIn delay={0.1}>
              <Photo photo={page.intro.photo} sizes="(min-width: 1024px) 50vw, 100vw" className="aspect-[4/3] w-full rounded-[22px]" />
            </AnimatedIn>
          </Container>
        </section>

        <Rows section={page.sections[0]} />
        <Rows section={page.sections[1]} dark />

        {page.proof ? (
          <section className="bg-surface py-20 sm:py-28">
            <Container className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
              <AnimatedIn className="flex flex-col gap-8">
                <Title>{page.proof.title}</Title>
                {page.proof.reviews.map((r) => (
                  <Review key={r.author} {...r} />
                ))}
              </AnimatedIn>
              <AnimatedIn delay={0.1}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={page.proof.photo.url}
                  srcSet={page.proof.photo.srcSet}
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  alt={page.proof.photo.alt}
                  loading="lazy"
                  style={{ objectPosition: page.proof.photo.position }}
                  className="aspect-[4/5] w-full rounded-[22px] object-cover sm:aspect-[4/3]"
                />
              </AnimatedIn>
            </Container>
          </section>
        ) : null}

        <section className="bg-background py-20 sm:py-28">
          <Container className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <Title>Preguntas frecuentes.</Title>
            </div>
            <div className="flex flex-col gap-3 lg:col-span-8">
              {page.faq.map((item) => (
                <details key={item.q} className="group rounded-[18px] bg-surface px-6">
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
        </section>

        <section className="bg-[#dfe2cc] py-20 sm:py-28">
          <Container className="flex flex-col items-center gap-7 text-center">
            <Title>{page.closing.title}</Title>
            <p className="max-w-xl font-sans text-[18px] text-ink/80 sm:text-[20px]">{page.closing.body}</p>
            <Link href={idea} className="btn-primary">
              Cuéntanos tu idea
            </Link>
            <Link href={parent.url} className="link-editorial text-[17px]">
              Ver {parent.label} <span aria-hidden>→</span>
            </Link>
          </Container>
        </section>
      </main>
      <Footer />
    </>
  );
}

function Rows({ section, dark }: { section: LandingSection; dark?: boolean }) {
  return (
    <section className={cn("py-20 sm:py-28", dark ? "bg-olive-dark text-white" : "bg-[#dfe2cc] text-ink")}>
      <Container className="grid gap-10 lg:grid-cols-2 lg:gap-16">
        <div className="flex flex-col gap-6">
          <Title dark={dark}>{section.title}</Title>
          {section.intro ? <p className={cn("max-w-md font-sans text-[18px] leading-[1.6]", dark ? "text-white/85" : "text-ink/80")}>{section.intro}</p> : null}
          {section.photo ? <Photo photo={section.photo} sizes="(min-width: 1024px) 50vw, 100vw" className="aspect-[4/3] w-full rounded-[22px]" /> : null}
        </div>
        <div className="flex flex-col gap-6">
          <dl className={cn("border-b", dark ? "border-white/20" : "border-ink/20")}>
            {section.items.map((item) => (
              <div key={item.label} className={cn("grid gap-1 border-t py-5 font-sans text-[17px] leading-relaxed sm:grid-cols-[180px_1fr] sm:gap-6", dark ? "border-white/20" : "border-ink/20")}>
                <dt className="font-bold">{item.label}</dt>
                <dd className={dark ? "text-white/85" : "text-ink/80"}>{item.body}</dd>
              </div>
            ))}
          </dl>
          {section.note ? <p className={cn("font-sans text-[16px] leading-relaxed", dark ? "text-white/85" : "text-ink/80")}>{section.note}</p> : null}
        </div>
      </Container>
    </section>
  );
}

function Photo({ photo, sizes, eager, className }: { photo: LandingPhoto; sizes: string; eager?: boolean; className?: string }) {
  const url = `/images/galeria/${photo.id}`;
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={`${url}.webp`} srcSet={`${url}-640.webp 640w, ${url}.webp ${photo.width ?? 1600}w`} sizes={sizes} alt={photo.alt} loading={eager ? "eager" : "lazy"} decoding="async" className={cn("object-cover", className)} />
  );
}

function Title({ children, dark }: { children: string; dark?: boolean }) {
  return <h2 className={cn("font-serif text-[clamp(38px,5.6vw,68px)] [text-wrap:balance]", dark ? "text-white" : "text-ink")}>{children}</h2>;
}
