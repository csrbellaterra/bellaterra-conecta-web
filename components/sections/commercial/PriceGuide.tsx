import Link from "next/link";
import type { PriceGuide as PriceGuideData, PriceTable } from "@/types/content";

const euroFormat = new Intl.NumberFormat("es-ES", { style: "currency", currency: "EUR", minimumFractionDigits: 2, maximumFractionDigits: 2 });
const euroWhole = new Intl.NumberFormat("es-ES", { style: "currency", currency: "EUR", maximumFractionDigits: 0 });
/** Sin decimales cuando el importe es entero; con dos cuando no (p. ej. IVA incluido). */
const euros = { format: (value: number) => (Number.isInteger(value) ? euroWhole : euroFormat).format(value) };
const DAY_TYPES = [
  { value: "weekday", label: "Entre semana" },
  { value: "weekend", label: "Fin de semana" },
] as const;

/**
 * Precios orientativos (V3), reutilizable en las páginas comerciales.
 *
 * - Con tarifas aprobadas y activadas en Sanity (door.priceGuide): una carta
 *   de tarifas por temporada y modalidad, con inclusiones, impuestos y
 *   aportación PLASTY.
 * - Sin ellas: banda compacta con una explicación breve y el CTA. Nunca cifras
 *   de ejemplo ni tablas vacías.
 */
export default function PriceGuide({
  guide,
  fallback,
  budgetHref,
  ctaLabel,
}: {
  guide?: PriceGuideData;
  fallback: { title: string; body: string };
  budgetHref: string;
  ctaLabel: string;
}) {
  const tables = guide?.enabled ? (guide.tables ?? []).filter((table) => table.modality?.trim() && table.rates?.length) : [];

  if (tables.length === 0) {
    return (
      <div className="flex flex-col gap-5 border border-border bg-surface px-6 py-6 sm:px-8 md:flex-row md:items-center md:justify-between md:gap-10">
        <div className="flex flex-col gap-1.5">
          <h2 className="font-serif text-2xl leading-tight text-text sm:text-[1.75rem]">{fallback.title}</h2>
          <p className="max-w-2xl font-sans text-[15px] leading-relaxed text-muted">{fallback.body}</p>
        </div>
        <Link href={budgetHref} className="btn-secondary-light w-fit shrink-0 max-sm:shrink sm:whitespace-nowrap">
          {ctaLabel} <span aria-hidden>→</span>
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-surface px-5 py-9 sm:px-10 sm:py-12 lg:px-14 lg:py-14">
      <div className="flex flex-col gap-3">
        {guide?.previewLabel ? (
          <span className="w-fit bg-olive-dark px-3 py-1 font-sans text-[11px] uppercase tracking-[0.18em] text-background">{guide.previewLabel}</span>
        ) : null}
        <h2 className="font-serif text-4xl leading-tight text-text sm:text-5xl">{guide?.title?.trim() || fallback.title}</h2>
        {guide?.intro ? <p className="max-w-2xl font-sans text-base leading-relaxed text-muted">{guide.intro}</p> : null}
      </div>

      <div className="mt-10 flex flex-col gap-12">
        {tables.map((table) => (
          <RateTable key={`${table.season}-${table.modality}`} table={table} />
        ))}
      </div>

      {guide?.extras?.length ? (
        <section className="mt-12 grid gap-6 border-t border-olive/40 pt-7 lg:grid-cols-12 lg:gap-14">
          <h3 className="font-serif text-2xl leading-tight text-text sm:text-[1.75rem] lg:col-span-5">{guide.extrasTitle}</h3>
          <div className="lg:col-span-7">
            <dl className="border-b border-border">
              {guide.extras.map((extra) => (
                <div key={extra.label} className="flex items-baseline justify-between gap-6 border-t border-border py-4 first:border-t-0">
                  <dt className="font-sans text-[15px] leading-relaxed text-text">{extra.label}</dt>
                  <dd className="whitespace-nowrap font-serif text-2xl text-olive-dark [font-variant-numeric:lining-nums_tabular-nums]">{euros.format(extra.price)}</dd>
                </div>
              ))}
            </dl>
            {guide.extrasNote ? <p className="mt-3 font-sans text-xs leading-relaxed text-muted">{guide.extrasNote}</p> : null}
          </div>
        </section>
      ) : null}

      <div className="mt-9 flex flex-col gap-5 md:flex-row md:items-center md:justify-between md:gap-10">
        <p className="max-w-xl font-sans text-xs leading-relaxed text-muted">{guide?.note}</p>
        <Link href={budgetHref} className="btn-primary w-fit shrink-0 whitespace-nowrap">
          {ctaLabel} <span aria-hidden>→</span>
        </Link>
      </div>
    </div>
  );
}

function RateTable({ table }: { table: PriceTable }) {
  const durations = Array.from(new Set(table.rates.map((rate) => rate.hours))).sort((a, b) => a - b);
  const days = DAY_TYPES.filter((day) => table.rates.some((rate) => rate.dayType === day.value));
  const notes = [table.taxNote, table.plastyNote].filter(Boolean);

  return (
    <section className="grid min-w-0 gap-8 border-t border-olive/40 pt-7 lg:grid-cols-12 lg:gap-14">
      <div className="flex flex-col gap-4 lg:col-span-5">
        <div className="flex min-w-0 flex-col gap-2">
          {table.season ? (
            <p className="font-sans text-xs uppercase tracking-[0.2em] text-olive">
              {table.season}
              {table.period ? ` · ${table.period}` : ""}
            </p>
          ) : null}
          <h3 className="font-serif text-3xl leading-tight text-text sm:text-[2.25rem]">{table.modality}</h3>
        </div>
        {table.inclusions?.length ? (
          <ul className="grid grid-cols-2 gap-x-6 gap-y-1.5 font-sans text-sm leading-relaxed text-muted">
            {table.inclusions.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        ) : null}
      </div>

      <div className="min-w-0 lg:col-span-7">
        <table className="w-full border-collapse text-left">
          <caption className="sr-only">Tarifas de {table.modality}</caption>
          <thead>
            <tr className="border-b border-border font-sans text-[11px] uppercase tracking-[0.18em] text-muted">
              <th scope="col" className="pb-3 pr-3 font-normal">
                <span className="sr-only">Día</span>
              </th>
              {durations.map((hours) => (
                <th key={hours} scope="col" className="pb-3 pl-3 text-right font-normal">
                  {hours} horas
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {days.map((day) => (
              <tr key={day.value} className="border-b border-border">
                <th scope="row" className="py-5 pr-3 font-serif text-xl font-normal text-text sm:text-2xl">
                  {day.label}
                </th>
                {durations.map((hours) => {
                  const rate = table.rates.find((item) => item.dayType === day.value && item.hours === hours);
                  return (
                    <td key={hours} className="whitespace-nowrap py-5 pl-3 text-right font-serif text-[1.7rem] leading-none text-olive-dark [font-variant-numeric:lining-nums_tabular-nums] sm:text-[2.5rem]">
                      {rate ? (
                        <>
                          {euros.format(rate.price)}
                          {rate.total ? (
                            <span className="mt-2 block whitespace-normal font-sans text-[10px] uppercase leading-snug tracking-[0.1em] text-muted sm:text-xs">
                              Total con PLASTY {euros.format(rate.total)}
                            </span>
                          ) : null}
                        </>
                      ) : (
                        <span className="font-sans text-sm text-muted">Consultar</span>
                      )}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
        {notes.length ? <p className="mt-3 font-sans text-xs leading-relaxed text-muted">{notes.join(" ")}</p> : null}
      </div>
    </section>
  );
}
