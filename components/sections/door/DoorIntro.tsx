import type { Door } from "@/types/content";
import CinematicIntro from "@/components/cinematic/CinematicIntro";
import DoorCover from "@/components/cinematic/DoorCover";
import DoorHero from "@/components/sections/door/DoorHero";
import { DOOR_PAGE_COPY, type DoorCopyId } from "@/lib/doorCopy";
import { experienceCopy, getDoorExperience, resolveIntro } from "@/lib/doorExperience";

/** id del primer bloque tras la introducción, destino de «Saltar introducción». */
export const DOOR_INFO_ID = "informacion";

/** Textos de apertura de la puerta: Sanity y, si faltan, los de código. */
export function doorIntroTexts(door: Door) {
  const { hero } = DOOR_PAGE_COPY[door.id as DoorCopyId];
  return {
    eyebrow: door.heroEyebrow || door.eyebrow || hero.eyebrow,
    headline: door.heroHeadline || door.headline || hero.headline,
    description: door.heroDescription || door.introduction || hero.description,
  };
}

/**
 * Bloque A de las páginas de experiencia: la introducción cinematográfica si
 * la puerta tiene escenas suficientes (Sanity o lib/doorExperience.ts), su
 * portada editorial si no, y el hero estático de siempre como último recurso.
 * Los textos siguen el mismo orden que DoorHero.
 */
export default function DoorIntro({ door, ctaSource }: { door: Door; ctaSource?: string }) {
  const intro = resolveIntro(door);
  if (!intro) return <DoorHero door={door} />;

  const fallbackCta = getDoorExperience(door.id)?.ctaLabel ?? DOOR_PAGE_COPY[door.id as DoorCopyId].hero.ctaLabel;
  const props = {
    ...doorIntroTexts(door),
    ctaLabel: experienceCopy(door.primaryCtaLabel, fallbackCta),
    ctaHref: `/solicitud/${door.primaryForm || door.slug}${ctaSource ? `?ctaSource=${ctaSource}` : ""}`,
    skipTo: DOOR_INFO_ID,
  };
  return intro.kind === "film" ? <CinematicIntro scenes={intro.scenes} {...props} /> : <DoorCover scene={intro.scene} {...props} />;
}
