import type { Metadata } from "next";
import { draftMode } from "next/headers";
import type { ImpactContributor } from "@/types/content";
import { getImpactContributors, getImpactSettings } from "@/lib/content";
import ImpactPageTemplate from "@/components/ImpactPageTemplate";

export const metadata: Metadata = {
  title: "Impacto — Bellaterra Conecta",
  description:
    "Cómo cada jornada y cada celebración en Bellaterra Conecta ayuda, a través de PLASTY, a financiar la recuperación y el reciclaje de plástico.",
};

/** Solo en desarrollo (/impacto?hall=1): huecos rotulados para revisar el diseño del Hall of Fame. Nunca en producción. */
const HALL_DESIGN_PREVIEW: ImpactContributor[] = [
  { name: "[Nombre de la empresa]", type: "company", shortDescription: "[Jornada profesional]", featured: false },
  { name: "[Nombre de la familia o persona]", type: "event", shortDescription: "[Celebración]", featured: false },
  { name: "[Nombre del grupo]", type: "community", featured: false },
];

export default async function ImpactoPage({ searchParams }: { searchParams?: { hall?: string } }) {
  const { isEnabled: preview } = draftMode();
  const [impact, contributors] = await Promise.all([getImpactSettings(preview), getImpactContributors(preview)]);
  const designPreview = process.env.NODE_ENV === "development" && searchParams?.hall === "1" && contributors.length === 0;
  return (
    <ImpactPageTemplate
      impact={impact}
      contributors={designPreview ? HALL_DESIGN_PREVIEW : contributors}
      hallPreviewLabel={designPreview ? "Vista local · diseño sin datos, no publicado" : undefined}
    />
  );
}
