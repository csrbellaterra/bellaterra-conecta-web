/**
 * Testimonios autorizados (permisos de personas, fotos y textos confirmados
 * por dirección el 20/12/2026). Citas literales de las reseñas: no se
 * reescriben. Las dos citas de Levi's son del mismo equipo: no se presentan
 * como dos empresas ni como una declaración oficial de la marca.
 */

export type TestimonialPhoto = { url: string; srcSet: string; alt: string; width: number; height: number; /** Encuadre (object-position) al recortar. */ position?: string };

const photo = (base: string, alt: string, width: number, height: number): TestimonialPhoto => ({
  url: `${base}.jpg`,
  srcSet: `${base}-960.jpg 960w, ${base}.jpg ${width}w`,
  alt,
  width,
  height,
});

export const LEVIS_PHOTO = photo("/images/testimonios/levis-equipo", "El equipo de Levi's con sus palas en una de las pistas de pickleball de la finca", 2000, 1500);
export const ALEXANDRA_PHOTO: TestimonialPhoto = {
  ...photo("/images/testimonios/alexandra-celebracion", "Un niño con sombrero canta con micrófono junto a una invitada, al lado de la piscina, durante la celebración de Alexandra", 1320, 1798),
  position: "50% 58%",
};

/** Reseña de Google de Alexandra (5 estrellas). Frases literales y sueltas: cada una lleva sus comillas. */
export const ALEXANDRA_CASE = {
  quote: ["La cantidad de recursos que ofrecen para una celebración de 60 personas es insuperable.", "Superó nuestras expectativas y estamos seguros de que volveremos."],
  longQuote: [
    "La cantidad de recursos que ofrecen para una celebración de 60 personas es insuperable.",
    "Gran trato personal y profesional de sus propietarios, fueron muy facilitadores, súper amables y atentos.",
    "Superó nuestras expectativas y estamos seguros de que volveremos.",
  ],
  author: "Alexandra M.",
  role: "Celebración para 60 personas",
  photo: ALEXANDRA_PHOTO,
};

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
    quote: ALEXANDRA_CASE.quote,
    author: ALEXANDRA_CASE.author,
    role: ALEXANDRA_CASE.role,
    link: { label: "Ver la celebración", url: "/eventos#testimonios" },
    photo: ALEXANDRA_PHOTO,
  },
];
