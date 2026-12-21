import type { Metadata } from "next";
import { draftMode } from "next/headers";
import { getImpactSettings } from "@/lib/content";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import V3Cover from "@/components/sections/V3Cover";
import HomeTestimonials from "@/components/sections/home/HomeTestimonials";
import IdeaCta from "@/components/sections/IdeaCta";
import { V3_COVERS } from "@/lib/v3Cover";
import HomeTwoPortals from "@/components/sections/home/HomeTwoPortals";
import PlastyImpactBlock from "@/components/sections/PlastyImpactBlock";
import { HOME_JSON_LD, PAGE_SEO, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata(PAGE_SEO.home);

/**
 * Home V3 (portadas del 20/12/2026): portada V3 a pantalla completa →
 * dos experiencias (Jornadas profesionales, Eventos y celebraciones) →
 * voces reales → Impacto PLASTY → «Cuéntanos tu idea» (D-21) → footer.
 *
 * El hero anterior (HomeHero, homePage.hero de Sanity) se conserva en el
 * código para poder volver a él. Los bloques
 * V2 (HomePortals, HomeIdentity, PlastySection, HomeFinalCta) se conservan
 * pero ya no se montan; el copy V3 está en lib/homeCopy.ts.
 */
export default async function HomePage() {
  const { isEnabled: preview } = draftMode();
  const impact = await getImpactSettings(preview);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(HOME_JSON_LD).replace(/</g, "\\u003c") }} />
      <Header variant="transparent" />
      <main>
        <V3Cover {...V3_COVERS.inicio} ctaHref="/contacto" secondary={{ href: "/empresas", label: "Ver Jornadas" }} />
        <HomeTwoPortals />
        <HomeTestimonials />
        <PlastyImpactBlock impact={impact} />
        <IdeaCta />
      </main>
      <Footer />
    </>
  );
}
