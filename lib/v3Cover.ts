import type { V3CoverMedia } from "@/components/sections/V3Cover";

/**
 * Portadas V3 (20/12/2026): titulares y descripciones literales de
 * 01_Portadas/Bellaterra_Portadas_v3.html y montajes de 03_Para_web.
 *
 * Los vídeos y las fotos de portada no están en el repositorio (es
 * público): se sirven desde V3_MEDIA_BASE_URL. En local, /media-v3
 * (public/media-v3, excluido de Git). Antes de publicar hay que alojar los
 * archivos y apuntar la variable a ese almacenamiento.
 */

type V3Page = "inicio" | "jornadas" | "eventos";

const BASE = (process.env.NEXT_PUBLIC_V3_MEDIA_BASE_URL || "/media-v3").replace(/\/$/, "");

const media = (prefix: V3Page, posterAlt: string): V3CoverMedia => ({
  poster: `${BASE}/${prefix}-portada.webp`,
  posterAlt,
  desktop: `${BASE}/${prefix}-escritorio.mp4`,
  mobile: `${BASE}/${prefix}-movil.mp4`,
});

export const V3_COVERS = {
  inicio: {
    lead: "Un lugar a la altura",
    words: ["de tu gente."],
    title: "Un lugar a la altura de tu gente.",
    description: "Una finca para jornadas de equipo y celebraciones privadas en Bellaterra, junto a Barcelona.",
    media: media("inicio", "Casa principal de Bellaterra Conecta con buganvilla, porche y jardín entre pinos"),
  },
  jornadas: {
    lead: "Organiza tu",
    words: ["reunión.", "formación.", "taller.", "jornada de equipo."],
    title: "Jornadas profesionales: organiza tu reunión, formación, taller o jornada de equipo.",
    description: "Empezad la mañana en el salón y seguid la conversación en la terraza, con vistas al Vallès.",
    media: media("jornadas", "Mesa del salón junto a los ventanales, con vistas a los pinos y al Vallès"),
  },
  eventos: {
    lead: "Celebra tu",
    words: ["cumpleaños.", "comida familiar.", "aniversario.", "boda.", "fiesta con amigos."],
    title: "Eventos y celebraciones: celebra tu cumpleaños, comida familiar, aniversario, boda o fiesta con amigos.",
    description: "Del aperitivo junto a la piscina a una sobremesa sin prisas, rodeados de naturaleza, en Bellaterra.",
    media: media("eventos", "Piscina con tumbonas y la barbacoa de obra entre los pinos"),
  },
} as const;
