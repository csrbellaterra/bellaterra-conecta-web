import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { FormShell } from "@/components/forms/CommercialFormPage";
import FormTracker from "@/components/forms/FormTracker";
import { EXPERIENCE_LABELS, isCommercialSlug, normalizeIntent, type CommercialIntent } from "@/lib/forms/commercialForm";

export const metadata: Metadata = { title: "Solicitud recibida", robots: { index: false, follow: false } };

/** Nunca se da por enviado un presupuesto ni por confirmada una visita: solo que la solicitud está registrada. */
const COPY: Record<CommercialIntent, { title: string; body: string[] }> = {
  presupuesto: {
    title: "Gracias por contarnos tu idea",
    body: [
      "Revisaremos los datos y te llamaremos personalmente para conocer los detalles y prepararte una orientación de precio. Todavía no hay ninguna fecha reservada.",
      "Si te encaja, después podremos enseñarte la finca.",
    ],
  },
  visita: {
    title: "Hemos recibido tu solicitud de visita",
    body: [
      "La visita todavía no está confirmada. Te llamaremos personalmente para acordar el día y la hora según los horarios que nos has indicado y la disponibilidad.",
      "En la visita veremos juntos los espacios y hablaremos de tu encuentro.",
    ],
  },
};

export default function GraciasPage({ params, searchParams }: { params: { slug: string }; searchParams: { tipo?: string } }) {
  if (!isCommercialSlug(params.slug)) notFound();
  const intent = normalizeIntent(searchParams.tipo);
  const copy = COPY[intent];

  return (
    <FormShell photoKey={params.slug} backHref={`/${params.slug}`}>
      <FormTracker event="form_confirmation_view" experience={params.slug} intent={intent} />
      <div className="flex flex-col gap-6 pt-4 sm:pt-10">
        <span className="font-sans text-xs uppercase tracking-[0.3em] text-olive">{EXPERIENCE_LABELS[params.slug]}</span>
        <h1 className="font-serif text-4xl leading-[1.08] text-text sm:text-5xl">{copy.title}</h1>
        {copy.body.map((text) => (
          <p key={text.slice(0, 20)} className="max-w-xl font-sans text-base leading-relaxed text-muted sm:text-lg">
            {text}
          </p>
        ))}
        <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center">
          <Link href={`/${params.slug}`} className="btn-primary w-fit">
            Volver a {EXPERIENCE_LABELS[params.slug]} <span aria-hidden>→</span>
          </Link>
          <Link href="/sobre-nosotros#galeria" className="btn-secondary-light w-fit">
            Ver la galería
          </Link>
        </div>
      </div>
    </FormShell>
  );
}
