import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import { PAGE_SEO, pageJsonLd, pageMetadata } from "@/lib/seo";
import { notFound } from "next/navigation";
import { draftMode } from "next/headers";
import { getDoor, getImpactSettings } from "@/lib/content";
import SalesPageTemplate from "@/components/SalesPageTemplate";
import { COMMERCIAL_PAGES } from "@/lib/commercialCopy";
import { getLocalPricePreview } from "@/lib/localPricePreview";

const DOOR_ID = "empresas" as const;

export const metadata: Metadata = pageMetadata(PAGE_SEO[DOOR_ID]);

export default async function EmpresasPage({ searchParams }: { searchParams: { precios?: string } }) {
  const { isEnabled: preview } = draftMode();
  const [door, impact] = await Promise.all([getDoor(DOOR_ID, preview), getImpactSettings(preview)]);
  if (!door) notFound();
  // Solo en desarrollo; en producción ni se consulta la URL y la página sigue siendo estática.
  const localPrices = process.env.NODE_ENV === "development" && searchParams.precios === "1" ? await getLocalPricePreview(DOOR_ID) : undefined;
  return (
    <>
      <JsonLd data={pageJsonLd({ path: "/empresas", name: "Jornadas profesionales", service: { type: "Alquiler de finca para reuniones, formaciones y team building", description: PAGE_SEO[DOOR_ID].description } })} />
      <SalesPageTemplate door={door} page={COMMERCIAL_PAGES[DOOR_ID]} impact={impact} localPrices={localPrices} />
    </>
  );
}
