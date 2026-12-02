import type { Metadata } from "next";
import { LEGAL_OWNER } from "@/lib/legal";

/**
 * SEO técnico mínimo de la V1 (02/12/2026). Títulos y descripciones de las
 * páginas principales en código, como el resto del contenido comercial V3;
 * las demás páginas siguen usando los textos de Sanity a través de
 * `pageMetadata`, que añade canonical, Open Graph y tarjeta social.
 * La estrategia SEO/AEO completa pertenece al Proyecto 4.
 */
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").replace(/\/$/, "");
export const SITE_NAME = "Bellaterra Conecta";

type OgImage = { url: string; alt: string };

export const OG_IMAGES = {
  finca: { url: "/images/og/finca.jpg", alt: "Piscina y jardín de la finca, entre pinos, con pérgola y barbacoa al fondo" },
  jornadas: { url: "/images/og/jornadas.jpg", alt: "Sala de reuniones de la finca con mesa de madera, sillas mostaza y pantalla" },
  eventos: { url: "/images/og/eventos.jpg", alt: "Mesa larga de banquete preparada junto a la piscina" },
} satisfies Record<string, OgImage>;

export const PAGE_SEO = {
  home: {
    path: "/",
    title: "Bellaterra Conecta | Finca para empresas y celebraciones",
    description:
      "Bellaterra Conecta es una finca privada en Bellaterra, cerca de Barcelona, para jornadas profesionales, reuniones de empresa y celebraciones. Descubre nuestros espacios y ven a visitarnos.",
    image: OG_IMAGES.finca,
    absoluteTitle: true,
  },
  empresas: {
    path: "/empresas",
    title: "Jornadas profesionales en Bellaterra, Barcelona",
    description:
      "Reuniones, formaciones y jornadas de equipo en una finca de Bellaterra, fuera de la oficina. Sala equipada, terraza y comida compartida. Pide una orientación de precio.",
    image: OG_IMAGES.jornadas,
  },
  eventos: {
    path: "/eventos",
    title: "Finca para eventos y celebraciones en Bellaterra",
    description:
      "Celebra cumpleaños, aniversarios y encuentros familiares en una finca de Bellaterra, Barcelona, con jardín, terraza y espacios interiores. Solicita presupuesto o visita.",
    image: OG_IMAGES.eventos,
  },
  galeria: {
    path: "/galeria",
    title: "Galería: fotos de la finca y sus encuentros",
    description:
      "Fotografías reales de Bellaterra Conecta: los interiores, la terraza, el jardín y la piscina, y cómo se preparan para jornadas de empresa y celebraciones.",
    image: OG_IMAGES.finca,
  },
  impacto: {
    path: "/impacto",
    title: "Impacto PLASTY: encuentros que ayudan a reciclar plástico",
    description:
      "Cómo cada jornada y cada celebración en Bellaterra Conecta ayuda, a través de PLASTY, a financiar la recuperación y el reciclaje de plástico.",
    image: OG_IMAGES.finca,
  },
} satisfies Record<string, PageSeo>;

type PageSeo = {
  path: string;
  title?: string;
  description?: string;
  image?: OgImage;
  /** El título ya incluye la marca: no aplicar la plantilla «%s — Bellaterra Conecta». */
  absoluteTitle?: boolean;
  noindex?: boolean;
};

/** Los títulos guardados en Sanity ya llevan la marca; la plantilla del layout la añade otra vez. */
function withoutBrand(title: string): string {
  return title.replace(/\s*[—–|-]\s*Bellaterra Conecta\s*$/i, "").trim();
}

/** `openGraph` no se hereda por campos entre layout y página: aquí se escribe siempre completo. */
export function pageMetadata({ path, title, description, image = OG_IMAGES.finca, absoluteTitle, noindex }: PageSeo): Metadata {
  const base = title ? withoutBrand(title) : undefined;
  const fullTitle = !base ? SITE_NAME : absoluteTitle ? title! : `${base} — ${SITE_NAME}`;
  const images = [{ ...image, width: 1200, height: 630 }];
  return {
    title: { absolute: fullTitle },
    description,
    alternates: { canonical: path },
    openGraph: { type: "website", locale: "es_ES", siteName: SITE_NAME, url: path, title: fullTitle, description, images },
    twitter: { card: "summary_large_image", title: fullTitle, description, images },
    ...(noindex ? { robots: { index: false, follow: true } } : {}),
  };
}

/** Páginas públicas que se envían a Google. Formularios, legales y páginas fuera de la navegación V3 no se incluyen. */
export const SITEMAP_PATHS = ["/", "/empresas", "/eventos", "/galeria", "/impacto", "/nuestra-historia", "/visitar", "/contacto"];

/**
 * Datos estructurados de la Home. Solo información ya publicada y verificable:
 * sin horarios de apertura, teléfono, valoraciones, precios ni coordenadas.
 * Dirección confirmada el 02/12/2026 como dirección física de la finca (coincide
 * con el domicilio del titular en el aviso legal).
 */
export const HOME_JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: `${SITE_URL}/`,
      name: SITE_NAME,
      inLanguage: "es-ES",
      publisher: { "@id": `${SITE_URL}/#organization` },
    },
    {
      "@type": ["Organization", "LocalBusiness"],
      "@id": `${SITE_URL}/#organization`,
      name: SITE_NAME,
      legalName: LEGAL_OWNER.name,
      url: `${SITE_URL}/`,
      description: PAGE_SEO.home.description,
      logo: `${SITE_URL}/images/general/logo-mark.png`,
      image: [OG_IMAGES.finca, OG_IMAGES.jornadas, OG_IMAGES.eventos].map((item) => `${SITE_URL}${item.url}`),
      email: LEGAL_OWNER.email,
      address: {
        "@type": "PostalAddress",
        streetAddress: "Carrer Enric Losantos, 4",
        addressLocality: "Cerdanyola del Vallès",
        addressRegion: "Barcelona",
        postalCode: "08193",
        addressCountry: "ES",
      },
      sameAs: ["https://instagram.com/bellaterraconecta"],
    },
  ],
};
