import type { GalleryCategory, GalleryItem } from "@/types/content";
import { PHASE1_IMAGES } from "@/lib/phase1Images";

/**
 * Galería V3: selección aprobada en la Fase 1 (27/11/2026), fotos actuales y
 * publicables, sin las condicionadas. Derivados web en /images/fase1; los
 * originales no se modifican. Sustituye a los elementos antiguos de Sanity
 * hasta que la galería se gestione allí con esta misma selección.
 */
const SELECTION: { slug: string; category: GalleryCategory; title: string }[] = [
  { slug: "gal-exterior-1", category: "finca", title: "Vista desde la finca hacia el valle, rodeada de bosque" },
  { slug: "jor-sala", category: "empresas", title: "Sala de reuniones con pantalla y ventanal" },
  { slug: "eve-banquete", category: "eventos", title: "Mesa larga de banquete junto a la piscina" },
  { slug: "gal-exterior-3", category: "finca", title: "Piscina rodeada de jardín y flores" },
  { slug: "jor-reunion", category: "empresas", title: "Equipo trabajando en la sala, visto desde el altillo" },
  { slug: "comedor-montado", category: "eventos", title: "Salón de doble altura con mesas largas montadas" },
  { slug: "gal-interior", category: "finca", title: "Terraza con mesas y toldo junto a la casa" },
  { slug: "jor-mesa", category: "empresas", title: "Mesa preparada para una comida de equipo" },
  { slug: "eve-piscina", category: "finca", title: "Piscina, tumbonas y pérgola rodeadas de naturaleza" },
  { slug: "eve-catering", category: "eventos", title: "Mesa de catering junto a la piscina" },
  { slug: "gal-exterior-2", category: "finca", title: "Barbacoa de obra en la zona exterior" },
  { slug: "terraza-pausa", category: "empresas", title: "Terraza con mesas altas y vistas a los pinos" },
  { slug: "pickleball-actividad", category: "empresas", title: "Partido de pickleball en las pistas de la finca" },
  { slug: "gal-detalle", category: "finca", title: "Reloj de sol en la fachada de la casa" },
];

export const PHASE1_GALLERY: GalleryItem[] = SELECTION.map((item, index) => {
  const url = `/images/fase1/${item.slug}.jpg`;
  const meta = PHASE1_IMAGES[url];
  return {
    title: item.title,
    category: item.category,
    featured: false,
    order: index,
    media: { mediaType: "image", image: { url, alt: item.title, width: meta?.width, height: meta?.height } },
  };
});
