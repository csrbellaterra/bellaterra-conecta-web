import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Container from "@/components/ui/Container";
import AnimatedIn from "@/components/ui/AnimatedIn";
import HeroReveal from "@/components/ui/HeroReveal";
import GalleryExplorer from "@/components/sections/galeria/GalleryExplorer";
import { ABOUT_PAGE as C } from "@/lib/aboutPage";
import { GALLERY_PHOTOS } from "@/lib/galleryPhotos";
import { cn } from "@/lib/utils";

/** /sobre-nosotros: quiénes somos → la casa hoy → CSR Bellaterra → galería → contacto. */
export default function AboutPageTemplate() {
  return (
    <>
      <Header variant="transparent" />
      <main>
        <section className="relative flex h-[100svh] min-h-[560px] items-end overflow-hidden bg-ink">
          <Photo id="ext-18" alt="Fachada de la finca con porche de azulejo verde y grandes ventanales" sizes="100vw" eager className="absolute inset-0 h-full w-full" />
          <div className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/30 to-black/80" />
          <Container className="relative z-10 flex flex-col gap-5 pb-16 text-white sm:pb-20">
            <HeroReveal>
              <span className="font-sans text-[13px] font-bold uppercase tracking-[0.14em] text-[#c9cfa6]">{C.hero.eyebrow}</span>
            </HeroReveal>
            <HeroReveal delay={0.1}>
              <h1 className="font-serif text-[clamp(40px,7.4vw,104px)] leading-[0.95]">
                {C.hero.title.map((l) => (
                  <span key={l} className="block">
                    {l}
                  </span>
                ))}
              </h1>
            </HeroReveal>
            <HeroReveal delay={0.2}>
              <p className="max-w-xl font-sans text-[18px] font-medium leading-relaxed sm:text-[20px]">{C.hero.body}</p>
            </HeroReveal>
          </Container>
        </section>

        <section className="bg-background py-20 sm:py-28">
          <Container className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
            <AnimatedIn className="flex flex-col gap-6">
              <Title {...C.story} />
              {C.story.paragraphs.map((p) => (
                <p key={p} className="max-w-xl font-sans text-[18px] leading-[1.6] text-ink/80">
                  {p}
                </p>
              ))}
            </AnimatedIn>
            <AnimatedIn delay={0.1}>
              <Photo id="aerea" width={960} alt="Vista aérea de la finca: la casa con su terraza, las pistas de pickleball y el Vallès al fondo" sizes="(min-width: 1024px) 50vw, 100vw" className="aspect-[4/3] w-full rounded-[22px]" />
            </AnimatedIn>
          </Container>
        </section>

        <section className="bg-surface py-20 sm:py-28">
          <Container className="flex flex-col gap-12">
            <Title {...C.today} />
            <ul className="grid gap-8 md:grid-cols-3">
              {C.today.items.map((item) => (
                <li key={item.title} className="flex flex-col gap-3 border-t-2 border-ink pt-6">
                  <h3 className="font-serif text-[30px] leading-tight text-ink">{item.title}</h3>
                  <p className="max-w-sm font-sans text-[17px] leading-relaxed text-muted">{item.body}</p>
                </li>
              ))}
            </ul>
          </Container>
        </section>

        <section className="bg-olive-dark py-20 text-white sm:py-28">
          <Container className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
            <AnimatedIn className="lg:order-2">
              <div className="flex flex-col gap-6">
                <Title {...C.csr} dark />
                {C.csr.paragraphs.map((p) => (
                  <p key={p} className="max-w-xl font-sans text-[18px] leading-[1.6] text-white/85">
                    {p}
                  </p>
                ))}
                <Link href={C.csr.link.url} className="link-editorial-invert text-[17px]">
                  {C.csr.link.label} <span aria-hidden>→</span>
                </Link>
              </div>
            </AnimatedIn>
            <AnimatedIn delay={0.1}>
              <Photo id="ext-11" alt="Vista del valle desde la finca" sizes="(min-width: 1024px) 50vw, 100vw" className="aspect-[4/3] w-full rounded-[22px]" />
            </AnimatedIn>
          </Container>
        </section>

        <section className="bg-surface py-20 sm:py-28">
          <Container className="grid gap-12 lg:grid-cols-2 lg:gap-16">
            <div className="flex flex-col gap-6">
              <Title {...C.facts} />
              <p className="max-w-xl font-sans text-[18px] leading-[1.6] text-ink/80">{C.facts.intro}</p>
            </div>
            <dl className="border-b border-ink/15">
              {C.facts.items.map((item) => (
                <div key={item.label} className="grid gap-1 border-t border-ink/15 py-4 font-sans text-[17px] sm:grid-cols-[150px_1fr] sm:gap-6">
                  <dt className="font-bold text-ink">{item.label}</dt>
                  <dd className="text-ink/80">{item.value}</dd>
                </div>
              ))}
            </dl>
          </Container>
        </section>

        <section id="galeria" className="scroll-mt-20 bg-background pt-20 sm:scroll-mt-24 sm:pt-28">
          <Container className="pb-10">
            <Title {...C.gallery} />
          </Container>
          <GalleryExplorer items={GALLERY_PHOTOS} />
        </section>

        <section className="bg-[#dfe2cc] py-20 sm:py-28">
          <Container className="flex flex-col items-center gap-7 text-center">
            <Title title={C.closing.title} />
            <p className="font-sans text-[18px] text-ink/80 sm:text-[20px]">{C.closing.body}</p>
            <Link href="/contacto" className="btn-primary">
              {C.closing.cta}
            </Link>
          </Container>
        </section>
      </main>
      <Footer />
    </>
  );
}

function Photo({ id, width = 1600, alt, sizes, eager, className }: { id: string; width?: number; alt: string; sizes: string; eager?: boolean; className?: string }) {
  const url = `/images/galeria/${id}`;
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={`${url}.webp`} srcSet={`${url}-640.webp 640w, ${url}.webp ${width}w`} sizes={sizes} alt={alt} loading={eager ? "eager" : "lazy"} decoding="async" className={cn("object-cover", className)} />
  );
}

function Title({ eyebrow, title, dark }: { eyebrow?: string; title: readonly string[]; dark?: boolean }) {
  return (
    <div className="flex flex-col gap-4">
      {eyebrow ? <span className={cn("font-sans text-[13px] font-bold uppercase tracking-[0.14em]", dark ? "text-[#c9cfa6]" : "text-olive")}>{eyebrow}</span> : null}
      <h2 className={cn("font-serif text-[clamp(38px,5.6vw,68px)]", dark ? "text-white" : "text-ink")}>
        {title.map((l) => (
          <span key={l} className="block">
            {l}
          </span>
        ))}
      </h2>
    </div>
  );
}
