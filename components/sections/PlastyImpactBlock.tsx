import Image from "next/image";
import Link from "next/link";
import type { ImpactSettings } from "@/types/content";
import AnimatedIn from "@/components/ui/AnimatedIn";
import CountUp from "@/components/ui/CountUp";
import { HOME_V3_COPY } from "@/lib/homeCopy";

/**
 * Total de kg solo si está documentado como verificado: activado, con
 * cifra, fecha de actualización y nota de metodología (mismo criterio que
 * PlastySection). El dato heredado de 350 kg no cumple y no se muestra.
 */
export function verifiedImpactKg(impact: ImpactSettings): number | null {
  const verified =
    impact.impactEnabled && typeof impact.impactKg === "number" && !!impact.impactUpdatedAt && !!impact.impactMethodology?.trim();
  return verified ? (impact.impactKg as number) : null;
}

/**
 * Bloque Impacto PLASTY de la V3: pequeño, en verde oliva oscuro y crema,
 * con el logo oficial (public/images/plasty, derivado del PDF de marca).
 * Reutilizable en la Home y en las dos páginas comerciales.
 */
export default function PlastyImpactBlock({ impact, heading, body }: { impact: ImpactSettings; heading?: string; body?: string }) {
  const kg = verifiedImpactKg(impact);

  return (
    <section aria-labelledby="plasty-title" className="bg-background py-12 sm:py-16">
      <div className="mx-auto w-full max-w-content px-5 sm:px-8 lg:px-12">
      <AnimatedIn className="grid w-full items-center gap-8 bg-olive-dark p-7 text-background sm:grid-cols-[auto_1fr] sm:gap-10 sm:p-10 lg:grid-cols-[auto_1fr_auto] lg:gap-14 lg:p-12">
        <div className="flex w-fit items-center justify-center bg-background p-4 sm:p-5">
          <Image src="/images/plasty/plasty-impact-fee.svg" alt="PLASTY Impact Fee" width={114} height={129} className="h-24 w-auto sm:h-28" />
        </div>

        <div className="flex flex-col gap-3">
          <span className="font-sans text-xs uppercase tracking-[0.3em] text-background/70">Impacto PLASTY</span>
          <h2 id="plasty-title" className="max-w-2xl font-serif text-[1.9rem] leading-[1.12] sm:text-4xl">
            {heading || HOME_V3_COPY.plastyHeading}
          </h2>
          <p className="max-w-xl font-sans text-[15px] leading-relaxed text-background/80 sm:text-base">{body || HOME_V3_COPY.plastyBody}</p>
        </div>

        <div className="flex flex-col items-start gap-5 sm:col-span-2 lg:col-span-1 lg:items-end">
          {kg !== null ? (
            <p className="flex flex-col lg:items-end">
              <span className="font-serif text-5xl leading-none">
                <CountUp value={kg} suffix=" kg" />
              </span>
              <span className="mt-2 font-sans text-xs uppercase tracking-[0.2em] text-background/70">asociados a las aportaciones registradas</span>
            </p>
          ) : null}
          <Link href="/impacto" className="btn-secondary whitespace-nowrap">
            {HOME_V3_COPY.plastyCtaLabel} <span aria-hidden>→</span>
          </Link>
        </div>
      </AnimatedIn>
      </div>
    </section>
  );
}
