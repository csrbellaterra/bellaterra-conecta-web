/**
 * Testimonios autorizados (permisos de personas, fotos y textos confirmados
 * por dirección el 20/12/2026). Citas literales de las reseñas: no se
 * reescriben. Las dos citas de Levi's son del mismo equipo: no se presentan
 * como dos empresas ni como una declaración oficial de la marca.
 */

export type TestimonialPhoto = { url: string; srcSet: string; alt: string; width: number; height: number };

const photo = (base: string, alt: string, width: number, height: number): TestimonialPhoto => ({
  url: `${base}.jpg`,
  srcSet: `${base}-960.jpg 960w, ${base}.jpg ${width}w`,
  alt,
  width,
  height,
});

export const LEVIS_PHOTO = photo("/images/testimonios/levis-equipo", "El equipo de Levi's con sus palas en una de las pistas de pickleball de la finca", 2000, 1500);
export const ALEXANDRA_PERGOLA = photo("/images/testimonios/alexandra-pergola", "Pérgola junto a la piscina decorada con banderines y globos para una celebración", 1600, 1200);

export const LEVIS_CASE = {
  eyebrow: "Jornadas reales",
  title: "El equipo de Levi's en Bellaterra Conecta",
  quote:
    "Las instalaciones son una maravilla, pero el trato recibido por parte del equipo es todavía mejor, haciéndonos sentir como en casa. Además, el torneo de pickleball nos encantó: divertidísimo y adictivo desde el minuto uno.",
  author: "Joakin Saez",
  role: "Participante en el encuentro del equipo de Levi's",
  support: { quote: "¡Por tercer año consecutivo hacemos nuestro evento corporativo dedicado al deporte en Bellaterra Conecta!", author: "Liliana Guerra", role: "Participante en el encuentro del equipo de Levi's" },
  photo: LEVIS_PHOTO,
};

/** Extractos para la Home, tras las dos experiencias (informe del 19/12, bloque E). */
export const HOME_TESTIMONIALS = [
  {
    experience: "Jornadas profesionales",
    quote: "Las instalaciones son una maravilla, pero el trato recibido por parte del equipo es todavía mejor, haciéndonos sentir como en casa.",
    author: "Joakin Saez",
    role: "Participante en el encuentro del equipo de Levi's",
    link: { label: "Conocer la jornada", url: "/empresas#testimonios" },
    photo: LEVIS_PHOTO,
  },
  {
    experience: "Eventos y celebraciones",
    quote: "El espacio es perfecto para que todos pudiéramos estar viéndonos.",
    author: "Alexandra M.",
    role: "Celebración para 60 personas",
    link: { label: "Ver la celebración", url: "/eventos#testimonios" },
    photo: ALEXANDRA_PERGOLA,
  },
];
