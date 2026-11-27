import type { ImpactContributor, ImpactSettings } from "@/types/content";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ImpactHero from "@/components/sections/impacto/ImpactHero";
import { ImpactClosing, ImpactCounterV3, ImpactHallOfFame, ImpactHow } from "@/components/sections/impacto/ImpactEditorial";

/**
 * Plantilla de /impacto (V3). Hero (Sanity) → cómo funciona la aportación
 * PLASTY en las dos experiencias → contador (solo datos verificados) →
 * Hall of Fame (solo participantes con consentimiento) → cierre con las dos
 * experiencias y la visita. Sin sección pública de "Transparencia" ni cifras
 * por puerta (ver CLAUDE.md).
 */
export default function ImpactPageTemplate({
  impact,
  contributors,
  hallPreviewLabel,
}: {
  impact: ImpactSettings;
  contributors: ImpactContributor[];
  /** Solo desarrollo: etiqueta de la vista previa de diseño del Hall of Fame. */
  hallPreviewLabel?: string;
}) {
  return (
    <>
      <Header variant="transparent" />
      <main>
        <ImpactHero impact={impact} />
        <ImpactHow />
        <ImpactCounterV3 impact={impact} />
        <ImpactHallOfFame enabled={Boolean(impact.hallOfFameEnabled) || Boolean(hallPreviewLabel)} contributors={contributors} previewLabel={hallPreviewLabel} />
        <ImpactClosing />
      </main>
      <Footer />
    </>
  );
}
