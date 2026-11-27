/**
 * Datos del prototipo /experimento-scroll (aislado: no lo usa ninguna
 * otra página). Las secuencias de fotogramas se generan aparte a partir
 * de los clips aprobados y NO se versionan: en local viven en
 * public/experimento-scroll-media/ (ignorado por git) y en Vercel
 * Preview se sirven desde NEXT_PUBLIC_SCROLL_MEDIA_BASE (CDN/Blob).
 */

export const SCROLL_MEDIA_BASE = (
  process.env.NEXT_PUBLIC_SCROLL_MEDIA_BASE || "/experimento-scroll-media"
).replace(/\/$/, "");

export type FrameSet = "desktop" | "mobile";

export type Scene = {
  id: "ia1" | "ia7";
  /** Nº de fotogramas de cada secuencia (desktop = 24 fps; móvil = 12 fps). */
  frames: Record<FrameSet, number>;
  /** Punto focal horizontal (0–1) al recortar en pantallas más estrechas que 16:9. */
  focusX: Record<FrameSet, number>;
  alt: string;
};

export const SCENES: Record<Scene["id"], Scene> = {
  ia1: {
    id: "ia1",
    frames: { desktop: 121, mobile: 61 },
    focusX: { desktop: 0.45, mobile: 0.5 },
    alt: "Terraza chill out de la finca, con mesas de madera, sillas verdes y pinos al fondo",
  },
  ia7: {
    id: "ia7",
    // IA-7_v1 aprobado solo para prototipo y recortado a 0–3,5 s (84 fotogramas).
    frames: { desktop: 84, mobile: 43 },
    focusX: { desktop: 0.55, mobile: 0.62 },
    alt: "Sierra de Collserola con la Torre de Collserola y el Tibidabo, vista entre pinos",
  },
};

export function frameUrl(scene: Scene, set: FrameSet, index: number): string {
  const dir = set === "desktop" ? "d" : "m";
  return `${SCROLL_MEDIA_BASE}/${scene.id}/${dir}/${String(index).padStart(3, "0")}.webp`;
}

export function posterUrl(scene: Scene, which: "first" | "last"): string {
  return `${SCROLL_MEDIA_BASE}/${scene.id}/poster-${which}.jpg`;
}

/**
 * Guion del scroll, en fracciones del recorrido total (0–1).
 * IA-1 se recorre entero; la transición es un "cambio de mirada"
 * editorial (velo crema + titular), no un falso plano continuo;
 * después IA-7 se recorre entero.
 */
export const TIMELINE = {
  terrace: [0.0, 0.46] as const,
  veil: [0.44, 0.51, 0.6] as const, // entra, máximo, sale
  views: [0.54, 0.96] as const,
};

export const COPY = {
  kicker: "Bellaterra · Barcelona",
  opening: "Una finca. Cuatro formas de vivirla.",
  terrace: "Un lugar para desconectar y conectar.",
  bridge: "Las vistas forman parte de la experiencia.",
  viewsLabel: "Desde la finca · Collserola",
};
