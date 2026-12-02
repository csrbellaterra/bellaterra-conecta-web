import type { HeroVideoSources } from "@/components/sections/home/HeroBackgroundVideo";
import type { MediaField, SanityImage } from "@/types/content";

/**
 * Vídeo de fondo desde un campo `mediaField` de Sanity, común a la Home
 * (homePage.hero.media) y a las portadas comerciales (door.coverMedia):
 * vídeo subido o externo, con sus versiones AV1 y móvil opcionales.
 * null si el campo no es un vídeo o está incompleto (se ve solo la foto).
 */
export function videoSourcesFromMedia(media?: MediaField | null): HeroVideoSources | null {
  if (media?.type === "video" && media.videoUrl) {
    return {
      desktop: { h264: media.videoUrl },
      mobile: media.mobileVideoUrl ? { h264: media.mobileVideoUrl } : undefined,
      mobileFit: media.mobileVideoFit,
    };
  }
  if (media?.type === "externalVideo" && (media.externalVideoUrl || media.externalVideoUrlAv1)) {
    return {
      desktop: { av1: media.externalVideoUrlAv1, h264: media.externalVideoUrl },
      mobile: { av1: media.mobileExternalVideoUrlAv1, h264: media.mobileExternalVideoUrl ?? media.mobileVideoUrl },
      mobileFit: media.mobileVideoFit,
    };
  }
  return null;
}

/** Foto fija del campo: la imagen o, si es un vídeo, su póster. */
export const stillFromMedia = (media?: MediaField | null): SanityImage | undefined =>
  (media?.type === "image" ? media.image : media?.poster) ?? undefined;

export const hotspotPosition = (image: SanityImage) => (image.hotspot ? `${image.hotspot.x}% ${image.hotspot.y}%` : "50% 50%");
