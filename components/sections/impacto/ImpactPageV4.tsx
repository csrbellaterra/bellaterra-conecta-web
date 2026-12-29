import Image from "next/image";
import Link from "next/link";
import type { ImpactContributor, ImpactSettings } from "@/types/content";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Container from "@/components/ui/Container";
import AnimatedIn from "@/components/ui/AnimatedIn";
import ImpactHero from "@/components/sections/impacto/ImpactHero";
import { ImpactHallOfFame } from "@/components/sections/impacto/ImpactEditorial";
import { verifiedImpactKg } from "@/components/sections/PlastyImpactBlock";
import { IMPACT_PAGE as C } from "@/lib/impactPage";
import { cn } from "@/lib/utils";

/** Impacto PLASTY con los bloques del documento de Toni (11/12/2026), en estilo V4. */
export default function ImpactPageV4({ impact, contributors, hallPreviewLabel }: { impact: ImpactSettings; contributors: ImpactContributor[]; hallPreviewLabel?: string }) {
  // Las cifras de Sanity mandan solo si están completas: nunca se mezclan con las del código.
  const kg = verifiedImpactKg(impact);
  const live = kg !== null && typeof impact.totalContributions === "number" && !!impact.impactPeriod;
  const totals = live
    ? { kg: kg as number, encounters: impact.totalContributions as number, period: impact.impactPeriod as string, updatedAt: impact.impactUpdatedAt as string }
    : C.totals;
  const certificates = impact.certificates ?? [];
  return (
    <>
      <Header variant="transparent" />
      <main>
        <ImpactHero impact={{ ...impact, heroEyebrow: C.hero.eyebrow, heroHeadline: C.hero.title, heroBody: C.hero.body }} ctaLabel={C.hero.cta} />

        <section id="como-funciona" className="scroll-mt-20 bg-background py-20 sm:scroll-mt-24 sm:py-28">
          <Container className="flex flex-col gap-14">
            <div className="grid items-end gap-10 lg:grid-cols-12">
              <AnimatedIn className="lg:col-span-7">
                <Title eyebrow={C.how.eyebrow} lines={C.how.title} />
              </AnimatedIn>
              <AnimatedIn delay={0.1} className="flex items-center gap-7 lg:col-span-5">
                <Image src="/images/plasty/plasty-impact-fee-transparente.svg" alt="PLASTY Impact Fee" width={114} height={129} className="h-24 w-auto shrink-0 sm:h-28" />
                <p className="font-sans text-[18px] leading-[1.55] text-ink/80">{C.how.body}</p>
              </AnimatedIn>
            </div>
            <ol className="grid gap-8 md:grid-cols-3">
              {C.how.steps.map((step, i) => (
                <li key={step.title} className="flex flex-col gap-3 border-t-2 border-ink pt-6">
                  <span className="font-serif text-5xl font-black leading-none text-olive">{i + 1}</span>
                  <h3 className="font-serif text-[32px] text-ink">{step.title}</h3>
                  <p className="max-w-sm font-sans text-[17px] leading-relaxed text-muted">{step.body}</p>
                </li>
              ))}
            </ol>
          </Container>
        </section>

        <section className="bg-olive-dark py-20 text-white sm:py-28">
          <Container className="flex flex-col gap-14">
            <AnimatedIn>
              <Title eyebrow={totals.period} lines={C.totals.title} dark />
            </AnimatedIn>
            <dl className="grid gap-10 lg:grid-cols-12 lg:items-end">
              <div className="flex flex-col-reverse gap-3 lg:col-span-7">
                <dt className="font-sans text-[18px] font-semibold text-white/85 sm:text-[20px]">{C.totals.kgLabel}</dt>
                <dd className="whitespace-nowrap font-serif text-[clamp(84px,15vw,208px)] font-black leading-[0.85] text-[#c9cfa6]">
                  {formatNumber(totals.kg)} kg
                </dd>
              </div>
              <div className="flex flex-col-reverse gap-3 lg:col-span-5">
                <dt className="max-w-xs font-sans text-[18px] font-semibold text-white/85 sm:text-[20px]">{C.totals.encountersLabel}</dt>
                <dd className="font-serif text-[clamp(72px,9vw,128px)] font-black leading-[0.85]">
                  {formatNumber(totals.encounters)}
                </dd>
              </div>
            </dl>
            <div className="flex flex-col gap-3 font-sans text-[16px] leading-relaxed text-white/80">
              <p className="max-w-3xl">{C.totals.note}</p>
              <p className="font-bold text-white">Datos del registro a {formatDate(totals.updatedAt)}</p>
            </div>
          </Container>
        </section>

        {/* Se muestran solo con autorizaciones y con el primer certificado (Sanity). */}
        <ImpactHallOfFame enabled={Boolean(impact.hallOfFameEnabled) || Boolean(hallPreviewLabel)} contributors={contributors} previewLabel={hallPreviewLabel} />

        {certificates.length > 0 ? (
          <section className="bg-background py-20 sm:py-28">
            <Container className="grid gap-12 lg:grid-cols-2">
              <Title eyebrow="Año a año" lines={["Resultados", "y certificados."]} />
              <ul className="border-b border-ink/15">
                {certificates.map((c) => (
                  <li key={c.fileUrl} className="flex flex-col gap-1 border-t border-ink/15 py-5 font-sans">
                    <strong className="font-serif text-[32px] font-black text-ink">{c.year}</strong>
                    <span className="text-[17px] text-muted">
                      {c.period} · {formatNumber(c.kg)} kg acreditados{c.date ? ` · ${formatDate(c.date)}` : ""}
                    </span>
                    <a href={c.fileUrl} target="_blank" rel="noopener noreferrer" className="link-editorial mt-1">
                      Ver el certificado
                    </a>
                  </li>
                ))}
              </ul>
            </Container>
          </section>
        ) : null}

        <section className="bg-[#dfe2cc] py-20 sm:py-28">
          <Container className="flex flex-col items-center gap-7 text-center">
            <Title lines={C.closing.title} />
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

const formatNumber = (n: number) => new Intl.NumberFormat("es-ES", { useGrouping: "always" as unknown as boolean }).format(n);
const formatDate = (d: string) => new Intl.DateTimeFormat("es-ES", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(new Date(d));

function Title({ eyebrow, lines, dark }: { eyebrow?: string; lines: readonly string[]; dark?: boolean }) {
  return (
    <div className="flex flex-col gap-4">
      {eyebrow ? <span className={cn("font-sans text-[13px] font-bold uppercase tracking-[0.14em]", dark ? "text-[#c9cfa6]" : "text-olive")}>{eyebrow}</span> : null}
      <h2 className={cn("font-serif text-[clamp(40px,6.2vw,76px)]", dark ? "text-white" : "text-ink")}>
        {lines.map((l) => (
          <span key={l} className="block">
            {l}
          </span>
        ))}
      </h2>
    </div>
  );
}
