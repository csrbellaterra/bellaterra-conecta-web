/**
 * Navegación V3 (reestructuración comercial, 14/11/2026): dos experiencias
 * comerciales, Impacto PLASTY, Sobre nosotros (historia y galería) y el CTA «Cuéntanos tu idea» (D-21).
 *
 * Estancias, Comunidad, Pickleball y Reservar pista salen de la navegación
 * y de los enlaces comerciales, pero sus páginas, su código y sus datos en
 * Sanity/Airtable siguen existiendo (las URLs antiguas no se rompen
 * mientras se decide su tratamiento). Contacto queda en el pie.
 */

export const COMMERCIAL_LINKS = [
  { label: "Jornadas profesionales", url: "/empresas", formSlug: "empresas" },
  { label: "Eventos y celebraciones", url: "/eventos", formSlug: "eventos" },
] as const;

/** Páginas de búsqueda (contenido en lib/landingPages.ts): en el pie y en su experiencia, no en el menú. */
export const LANDING_LINKS = {
  pickleball: { path: "/team-building-pickleball", name: "Team building con pickleball", experience: "empresas" },
  cumpleanos: { path: "/cumpleanos-con-piscina", name: "Cumpleaños con piscina", experience: "eventos" },
  santCugat: { path: "/reuniones-cerca-de-sant-cugat", name: "Reuniones cerca de Sant Cugat", experience: "empresas" },
} as const;

export const MAIN_NAV_LINKS = [
  ...COMMERCIAL_LINKS,
  { label: "Impacto PLASTY", url: "/impacto" },
  { label: "Sobre nosotros", url: "/sobre-nosotros" },
] as const;

/** Lo que renderizan el Header (escritorio) y el menú móvil. */
export const VISIBLE_NAV_LINKS = MAIN_NAV_LINKS;

/** Entrada única de contacto «Cuéntanos tu idea» (D-21). */
export const CONTACT_PATH = "/contacto";
export const CONTACT_CTA_LABEL = "Cuéntanos tu idea";
/** @deprecated URL anterior a D-21: redirige a CONTACT_PATH. */
export const VISIT_PATH = "/visitar";

/**
 * Destino de «Cuéntanos tu idea» desde una página: dentro de una
 * experiencia comercial la deja preseleccionada en el formulario.
 */
export function ideaHref(pathname: string | null): string {
  const slug =
    COMMERCIAL_LINKS.find((link) => pathname === link.url || pathname?.startsWith(`${link.url}/`))?.formSlug ?? Object.values(LANDING_LINKS).find((page) => page.path === pathname)?.experience;
  return slug ? `${CONTACT_PATH}?experiencia=${slug}` : CONTACT_PATH;
}
/** @deprecated Alias de ideaHref. */
export const visitHref = ideaHref;

/** Rutas que ya no se enlazan desde la web comercial. */
const RETIRED_URLS = new Set(["/estancias", "/comunidad", "/pickleball", "/reservar-pista", "/experiencias", "/galeria", "/nuestra-historia"]);

const FOOTER_LINKS = [
  ...COMMERCIAL_LINKS,
  { label: "Impacto PLASTY", url: "/impacto" },
  { label: "Sobre nosotros", url: "/sobre-nosotros" },
  { label: "Contacto", url: "/contacto" },
  ...Object.values(LANDING_LINKS).map((page) => ({ label: page.name, url: page.path })),
];

/**
 * Enlaces del pie (siteSettings.footerLinks, Sanity) adaptados a la V3: sin
 * las puertas retiradas, con las etiquetas de las dos experiencias y con
 * los enlaces V3 que falten. Los demás enlaces de Sanity se conservan.
 */
export function v3FooterLinks<T extends { label: string; url: string }>(links: T[]): { label: string; url: string }[] {
  const kept = links
    .filter((link) => !RETIRED_URLS.has(link.url))
    .map((link) => FOOTER_LINKS.find((v3) => v3.url === link.url) ?? link);
  const missing = FOOTER_LINKS.filter((v3) => !kept.some((link) => link.url === v3.url));
  const all = [...kept, ...missing];
  // Orden V3 primero; los enlaces propios de Sanity, después.
  const rank = (url: string) => {
    const i = FOOTER_LINKS.findIndex((v3) => v3.url === url);
    return i === -1 ? FOOTER_LINKS.length : i;
  };
  return all.map(({ label, url }) => ({ label, url })).sort((a, b) => rank(a.url) - rank(b.url));
}
