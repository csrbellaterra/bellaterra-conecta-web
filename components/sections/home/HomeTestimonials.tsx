import Link from "next/link";
import AnimatedIn from "@/components/ui/AnimatedIn";
import { HOME_TESTIMONIALS } from "@/lib/testimonials";
import { cn } from "@/lib/utils";
import Review from "@/components/ui/Review";
import { GoogleReviewsBand } from "@/components/sections/home/GoogleReviews";

/**
 * Voces reales tras las dos experiencias (Home V3): una frase de cada
 * producto con su foto y enlace a la historia completa. Composición
 * editorial alterna, sin carrusel ni tarjetas.
 */
export default function HomeTestimonials() {
  return (
    <section aria-labelledby="voces-title" className="bg-background py-20 sm:py-28">
      <div className="mx-auto w-full max-w-content px-5 sm:px-8 lg:px-12">
        <AnimatedIn className="mb-14 sm:mb-20">
          <GoogleReviewsBand />
        </AnimatedIn>
        <AnimatedIn className="mb-12 flex flex-col gap-3 sm:mb-16">
          <h2 id="voces-title" className="max-w-3xl font-serif text-4xl leading-tight text-text sm:text-5xl">
            Lo que cuentan quienes ya han venido
          </h2>
        </AnimatedIn>
        <div className="flex flex-col gap-16 sm:gap-24">
          {HOME_TESTIMONIALS.map((item, index) => (
            <AnimatedIn key={item.author} className="grid items-center gap-8 lg:grid-cols-12 lg:gap-14">
              <div className={cn("relative aspect-[4/3] overflow-hidden bg-surface lg:col-span-6", index % 2 === 1 && "lg:order-2 lg:col-start-7")}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={item.photo.url}
                  srcSet={item.photo.srcSet}
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  alt={item.photo.alt}
                  width={item.photo.width}
                  height={item.photo.height}
                  loading="lazy"
                  decoding="async"
                  style={{ objectPosition: item.photo.position }}
                  className="absolute inset-0 h-full w-full object-cover"
                />
              </div>
              <div className={cn("flex flex-col gap-5 lg:col-span-6", index % 2 === 1 ? "lg:order-1 lg:col-start-1" : "lg:col-start-7")}>
                <Review experience={item.experience} quote={item.quote} author={item.author} role={item.role} />
                <Link href={item.link.url} className="group inline-flex h-[52px] w-fit items-center gap-3 rounded-full border-2 border-ink bg-transparent pl-6 pr-1.5 font-sans text-[17px] font-bold text-ink transition-colors hover:bg-ink hover:text-white">
                  {item.link.label}
                  <span aria-hidden className="flex h-9 w-9 items-center justify-center rounded-full bg-olive text-white transition-transform duration-300 group-hover:translate-x-0.5">
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M2.5 8h11M9 3.5 13.5 8 9 12.5" />
                    </svg>
                  </span>
                </Link>
              </div>
            </AnimatedIn>
          ))}
        </div>
      </div>
    </section>
  );
}
