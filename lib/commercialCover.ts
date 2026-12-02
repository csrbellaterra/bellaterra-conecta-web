import { getImageProps } from "next/image";
import type { HeroVideoSources } from "@/components/sections/home/HeroBackgroundVideo";
import { hotspotPosition, stillFromMedia, videoSourcesFromMedia } from "@/lib/heroVideo";
import type { Door } from "@/types/content";

/**
 * Portada de las páginas comerciales (/empresas y /eventos).
 *
 * Sanity manda: door.coverMedia admite una foto o un vídeo (subido o externo)
 * con su póster y su versión móvil. Sin ese campo, o si el vídeo no trae
 * póster, se usa la foto aprobada de la puerta (derivados WebP estáticos, sin
 * el optimizador de Next). Publicar un vídeo no requiere tocar código.
 */

type CommercialSlug = "empresas" | "eventos";

/**
 * "cover": portada de una foto o vídeo, con scroll natural (decisión del
 * 2/12/2026). "film": recupera la introducción cinematográfica por scroll.
 */
export const COMMERCIAL_INTRO: Record<CommercialSlug, "cover" | "film"> = { empresas: "cover", eventos: "cover" };

type CoverSource = { src: string; srcSet?: string; focus: string };
export type CommercialCoverMedia = {
  alt: string;
  wide: CoverSource;
  /** recorte vertical: tablets en vertical (y teléfonos, solo si viene de Sanity) */
  portrait?: CoverSource;
  /** la versión vertical también sirve a teléfonos */
  portraitOnPhones?: boolean;
  video: HeroVideoSources | null;
};

const approvedPhoto = (base: string, alt: string, focus: string): Omit<CommercialCoverMedia, "video"> => ({
  alt,
  wide: {
    src: `${base}-portada-1920.webp`,
    srcSet: [800, 1200, 1920].map((w) => `${base}-portada-${w}.webp ${w}w`).join(", "),
    focus,
  },
  portrait: { src: `${base}-portada-vertical.webp`, focus: "50% 50%" },
});

const APPROVED: Record<CommercialSlug, Omit<CommercialCoverMedia, "video">> = {
  empresas: approvedPhoto(
    "/images/experiencias/empresas/reunion",
    "Reunión de trabajo alrededor de una mesa larga con pantalla, vista desde arriba",
    "50% 55%"
  ),
  eventos: approvedPhoto("/images/experiencias/eventos/jardin", "Piscina y jardín entre pinos, con sombrillas y pérgola al fondo", "50% 50%"),
};

export function commercialCoverMedia(door: Door, slug: CommercialSlug): CommercialCoverMedia {
  const media = door.coverMedia;
  const video = videoSourcesFromMedia(media);
  const still = stillFromMedia(media);
  if (!still?.url) return { ...APPROVED[slug], video };

  const source = (image: typeof still): CoverSource => {
    const { props } = getImageProps({ src: image.url, alt: "", fill: true, sizes: "100vw" });
    return { src: props.src, srcSet: props.srcSet, focus: hotspotPosition(image) };
  };
  const mobile = media?.type === "image" ? media.mobileImage : undefined;
  return {
    alt: still.alt || APPROVED[slug].alt,
    wide: source(still),
    portrait: mobile?.url ? source(mobile) : undefined,
    portraitOnPhones: !!mobile?.url,
    video,
  };
}
