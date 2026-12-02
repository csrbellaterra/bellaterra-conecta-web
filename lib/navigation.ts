/**
 * Navegación V3 (reestructuración comercial, 14/11/2026): dos experiencias
 * comerciales, Impacto PLASTY, Galería y el CTA «Visitar la finca».
 *
 * Estancias, Comunidad, Pickleball y Reservar pista salen de la navegación
 * y de los enlaces comerciales, pero sus páginas, su código y sus datos en
 * Sanity/Airtable siguen existiendo (las URLs antiguas no se rompen
 * mientras se decide su tratamiento). Nuestra historia y Contacto quedan
 * en el pie.
 */

export const COMMERCIAL_LINKS = [
  { label: "Jornadas profesionales", url: "/empresas", formSlug: "empresas" },
  { label: "Eventos y celebraciones", url: "/eventos", formSlug: "eventos" },
] as const;

export const MAIN_NAV_LINKS = [
  ...COMMERCIAL_LINKS,
  { label: "Impacto PLASTY", url: "/impacto" },
  { label: "Galería", url: "/galeria" },
] as const;

/** Lo que renderizan el Header (escritorio) y el menú móvil. */
export const VISIBLE_NAV_LINKS = MAIN_NAV_LINKS;

/** Página que abre la solicitud de visita (ver app/visitar/page.tsx). */
export const VISIT_PATH = "/visitar";

/**
 * Destino de «Visitar la finca» desde una página: dentro de una
 * experiencia comercial conserva el contexto; en el resto, el selector.
 */
export function visitHref(pathname: string | null): string {
  const commercial = COMMERCIAL_LINKS.find((link) => pathname === link.url || pathname?.startsWith(`${link.url}/`));
  return commercial ? `${VISIT_PATH}?experiencia=${commercial.formSlug}` : VISIT_PATH;
}

/** Rutas que ya no se enlazan desde la web comercial. */
const RETIRED_URLS = new Set(["/estancias", "/comunidad", "/pickleball", "/reservar-pista", "/experiencias"]);

const FOOTER_LINKS = [
  ...COMMERCIAL_LINKS,
  { label: "Impacto PLASTY", url: "/impacto" },
  { label: "Galería", url: "/galeria" },
  // En /empresas y /eventos los demás CTA llevan al formulario: este es su único enlace a la página de visita.
  { label: "Visitar la finca", url: "/visitar" },
  { label: "Nuestra historia", url: "/nuestra-historia" },
  { label: "Contacto", url: "/contacto" },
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
