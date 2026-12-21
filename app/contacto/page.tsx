import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import ContactIdeaPage from "@/components/forms/CommercialFormPage";
import { isCodeFormSlug } from "@/lib/forms/commercialForm";

export async function generateMetadata(): Promise<Metadata> {
  return pageMetadata({
    path: "/contacto",
    title: "Cuéntanos tu idea",
    description: "Cuéntanos qué te gustaría organizar en Bellaterra Conecta. Podemos enseñarte la finca o darte primero una orientación de precio.",
  });
}

/**
 * /contacto · entrada única «Cuéntanos tu idea» (D-21, 20/12/2026).
 * ?experiencia=empresas|eventos|consulta preselecciona la opción y
 * ?intencion=visita|presupuesto, la preferencia (las URL antiguas de
 * /visitar y /solicitud/<experiencia> redirigen aquí con ambos valores).
 * El selector anterior (ContactIntentRouter) se conserva en el código.
 */
export default function ContactoPage({ searchParams }: { searchParams: { experiencia?: string | string[]; intencion?: string | string[] } }) {
  const experience = typeof searchParams.experiencia === "string" && isCodeFormSlug(searchParams.experiencia) ? searchParams.experiencia : null;
  const intent = typeof searchParams.intencion === "string" ? searchParams.intencion : undefined;
  return <ContactIdeaPage experience={experience} intent={intent} />;
}
