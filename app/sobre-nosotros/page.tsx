import type { Metadata } from "next";
import AboutPageTemplate from "@/components/AboutPageTemplate";
import JsonLd from "@/components/JsonLd";
import { PAGE_SEO, pageJsonLd, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata(PAGE_SEO.sobreNosotros);

export default function SobreNosotrosPage() {
  return (
    <>
      <JsonLd data={pageJsonLd({ path: "/sobre-nosotros", name: "Sobre nosotros" })} />
      <AboutPageTemplate />
    </>
  );
}
