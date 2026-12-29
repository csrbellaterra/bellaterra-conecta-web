import type { Metadata } from "next";
import { LEGAL_OWNER } from "@/lib/legal";
import { GOOGLE_REVIEWS } from "@/lib/googleReviews";
import { LANDING_LINKS } from "@/lib/navigation";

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
    title: "Bellaterra Conecta | Finca para eventos y empresas, Barcelona",
    description:
      "Bellaterra Conecta es una finca privada en Bellaterra, a unos 20 minutos de Barcelona, para jornadas de empresa y celebraciones de hasta 70 personas. Ven a verla.",
    image: OG_IMAGES.finca,
    absoluteTitle: true,
  },
  empresas: {
    path: "/empresas",
    title: "Finca para reuniones y team building cerca de Barcelona",
    description:
      "Reuniones, formaciones y team building en una finca privada de Bellaterra: sala equipada, terraza con vistas, comida y pistas de pickleball. Cuéntanos tu idea.",
    image: OG_IMAGES.jornadas,
  },
  eventos: {
    path: "/eventos",
    title: "Finca con piscina para celebraciones cerca de Barcelona",
    description:
      "Celebra cumpleaños, aniversarios, comuniones o una boda íntima en una finca de Bellaterra con jardín, piscina y barbacoa. Hasta 70 personas al aire libre.",
    image: OG_IMAGES.eventos,
  },
  sobreNosotros: {
    path: "/sobre-nosotros",
    title: "Sobre nosotros: la finca familiar y sus fotos",
    description:
      "Quiénes somos: una finca familiar de 1964 en Bellaterra, cerca de Barcelona, abierta a empresas y celebraciones. Nuestra historia, CSR Bellaterra y fotos reales de la casa.",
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
export const SITEMAP_PATHS = ["/", "/empresas", "/eventos", "/impacto", "/sobre-nosotros", "/contacto", ...Object.values(LANDING_LINKS).map((page) => page.path)];

/**
 * Datos estructurados de la Home. Solo información ya publicada y verificable:
 * sin horarios de apertura, teléfono, valoraciones, precios ni coordenadas
 * (Google no admite que un negocio marque sus propias reseñas).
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
      "@type": ["Organization", "LocalBusiness", "EventVenue"],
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
      hasMap: GOOGLE_REVIEWS.url,
      maximumAttendeeCapacity: 70,
      areaServed: ["Bellaterra", "Cerdanyola del Vallès", "Sant Cugat del Vallès", "Vallès Occidental", "Barcelona"],
      amenityFeature: ["Salón con pantalla y wifi", "Cocina", "Terraza", "Jardín", "Piscina", "Barbacoa", "3 pistas de pickleball"].map((name) => ({ "@type": "LocationFeatureSpecification", name, value: true })),
      sameAs: ["https://instagram.com/bellaterraconecta", GOOGLE_REVIEWS.url, "https://venuu.com/es/es/espacios/bellaterraconecta"],
    },
  ],
};

/** Datos estructurados de una página interior: migas y, en las comerciales, el servicio que se ofrece. */
export function pageJsonLd({ path, name, service }: { path: string; name: string; service?: { type: string; description: string } }) {
  const url = `${SITE_URL}${path}`;
  const organization = { "@id": `${SITE_URL}/#organization` };
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Inicio", item: `${SITE_URL}/` },
          { "@type": "ListItem", position: 2, name, item: url },
        ],
      },
      service
        ? { "@type": "Service", "@id": `${url}#servicio`, url, name, serviceType: service.type, description: service.description, provider: organization, areaServed: "Barcelona" }
        : { "@type": "AboutPage", "@id": url, url, name, inLanguage: "es-ES", about: organization },
      // Entidad completa en cada página: los buscadores de IA suelen leer solo una.
      HOME_JSON_LD["@graph"][1],
    ],
  };
}
