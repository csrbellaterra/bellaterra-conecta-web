import { redirect } from "next/navigation";
import { COMMERCIAL_LINKS } from "@/lib/navigation";

/**
 * «Visitar la finca» (URL anterior a D-21): lleva al formulario único de
 * /contacto con la visita marcada y, si llega ?experiencia=, con la
 * experiencia elegida. Se conserva para no romper enlaces ya enviados.
 */
export default function VisitarPage({ searchParams }: { searchParams: { experiencia?: string | string[] } }) {
  const experience = COMMERCIAL_LINKS.find((link) => link.formSlug === searchParams.experiencia);
  redirect(experience ? `/contacto?experiencia=${experience.formSlug}&intencion=visita` : "/contacto?intencion=visita");
}
