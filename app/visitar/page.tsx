import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { redirect } from "next/navigation";
import Header from "@/components/Header";
import VisitRequest from "@/components/sections/VisitRequest";
import { COMMERCIAL_LINKS } from "@/lib/navigation";

export const metadata: Metadata = pageMetadata({
  path: "/visitar",
  title: "Visitar la finca",
  description: "Solicita una visita a Bellaterra Conecta para tu jornada profesional o tu celebración.",
});

/**
 * «Visitar la finca»: con ?experiencia=empresas|eventos lleva directamente
 * al formulario de esa experiencia marcado como visita; sin ella, muestra
 * el selector (destino del CTA del menú fuera de las páginas comerciales).
 * Pantalla única y sin footer, para que la única acción sea elegir y continuar.
 */
export default function VisitarPage({ searchParams }: { searchParams: { experiencia?: string | string[] } }) {
  const experience = COMMERCIAL_LINKS.find((link) => link.formSlug === searchParams.experiencia);
  if (experience) redirect(`/solicitud/${experience.formSlug}?ctaSource=visita`);

  return (
    <div className="flex min-h-[100svh] flex-col bg-surface">
      <Header />
      <main className="flex flex-1 items-center">
        <VisitRequest id="solicitar-visita" headingLevel="h1" fullScreen />
      </main>
    </div>
  );
}
