import type { Metadata } from "next";
import { draftMode } from "next/headers";
import { getHomePage, getImpactSettings } from "@/lib/content";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import HomeHero from "@/components/sections/home/HomeHero";
import HomeTwoPortals from "@/components/sections/home/HomeTwoPortals";
import PlastyImpactBlock from "@/components/sections/PlastyImpactBlock";
import VisitRequest from "@/components/sections/VisitRequest";
import { HOME_V2_COPY, HOME_V3_COPY, v2Copy } from "@/lib/homeCopy";

export async function generateMetadata(): Promise<Metadata> {
  const { isEnabled: preview } = draftMode();
  const home = await getHomePage(preview);
  return {
    title: { absolute: v2Copy(home.seo.title, HOME_V2_COPY.seoTitle) },
    description: v2Copy(home.seo.description, HOME_V3_COPY.seoDescription),
  };
}

/**
 * Home V3 (reestructuración comercial, 14/11/2026), orientada a conseguir
 * visitas a la finca: hero con el vídeo de siempre → dos experiencias
 * (Jornadas profesionales, Eventos y celebraciones) → Impacto PLASTY →
 * solicitud de visita → footer.
 *
 * El hero sigue saliendo de Sanity (homePage.hero) sin cambios. Los bloques
 * V2 (HomePortals, HomeIdentity, PlastySection, HomeFinalCta) se conservan
 * pero ya no se montan; el copy V3 está en lib/homeCopy.ts.
 */
export default async function HomePage() {
  const { isEnabled: preview } = draftMode();
  const [home, impact] = await Promise.all([getHomePage(preview), getImpactSettings(preview)]);

  return (
    <>
      <Header variant="transparent" mobileSolid />
      <main>
        <HomeHero block={home.hero} />
        <HomeTwoPortals />
        <PlastyImpactBlock impact={impact} />
        <VisitRequest />
      </main>
      <Footer />
    </>
  );
}
