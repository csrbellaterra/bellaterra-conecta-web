import type { Metadata } from "next";
import { redirect } from "next/navigation";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import VisitRequest from "@/components/sections/VisitRequest";
import { COMMERCIAL_LINKS } from "@/lib/navigation";

export const metadata: Metadata = {
  title: "Visitar la finca",
  description: "Solicita una visita a Bellaterra Conecta para tu jornada profesional o tu celebración.",
};

/**
 * «Visitar la finca»: con ?experiencia=empresas|eventos lleva directamente
 * al formulario de esa experiencia marcado como visita; sin ella, muestra
 * el selector (destino del CTA del menú fuera de las páginas comerciales).
 */
export default function VisitarPage({ searchParams }: { searchParams: { experiencia?: string | string[] } }) {
  const experience = COMMERCIAL_LINKS.find((link) => link.formSlug === searchParams.experiencia);
  if (experience) redirect(`/solicitud/${experience.formSlug}?ctaSource=visita`);

  return (
    <>
      <Header />
      <main>
        <VisitRequest id="solicitar-visita" headingLevel="h1" />
      </main>
      <Footer />
    </>
  );
}
