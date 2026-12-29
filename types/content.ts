/**
 * Formas de contenido compartidas entre Sanity (lib/sanity/queries.ts)
 * y los datos locales de respaldo (lib/sanity/seed-data.ts). Mantener
 * esto sincronizado con sanity/schemaTypes/*.ts — son la misma forma
 * de datos vista desde dos sitios distintos.
 */

export type SanityImage = {
  /** URL ya resuelta (Sanity Image o ruta local en /public) */
  url: string;
  alt: string;
  width?: number;
  height?: number;
  /** Posición del hotspot en % (para object-position) */
  hotspot?: { x: number; y: number };
};

export type MediaField = {
  type: "image" | "video" | "externalVideo";
  image?: SanityImage;
  /** vídeo subido, ya resuelto a URL */
  videoUrl?: string;
  /** URL de un vídeo externo (ej. Mux/Cloudinary/YouTube) */
  externalVideoUrl?: string;
  poster?: SanityImage;
  /** ---------- Campos V2 (aditivos, opcionales) ---------- */
  /** sustituye a `image` en pantallas estrechas; si no está, se usa `image` */
  mobileImage?: SanityImage;
  /** sustituye al vídeo principal en pantallas estrechas; si no está, se usa el vídeo principal */
  mobileVideoUrl?: string;
  autoplay?: boolean;
  loop?: boolean;
  /** ---------- Vídeo externo por formato (opcional; usado por el hero de la Home) ---------- */
  /** versión AV1 de externalVideoUrl (que queda como H.264 de respaldo) */
  externalVideoUrlAv1?: string;
  /** vídeo externo para móvil: H.264 y AV1 */
  mobileExternalVideoUrl?: string;
  mobileExternalVideoUrlAv1?: string;
  /** cómo encaja el vídeo móvil: "cover" rellena la pantalla; "contain" lo muestra entero sobre tinta */
  mobileVideoFit?: "cover" | "contain";
};

export type SeoFields = {
  title?: string;
  description?: string;
  ogImage?: SanityImage;
};

export type DoorId = "empresas" | "eventos" | "estancias" | "comunidad" | "pickleball";

export type PlastyContribution = {
  /** ej. "Por evento reservado", "Por cada noche reservada" */
  label: string;
  amountEur: number;
  kg: number;
  /** texto libre para matices (ej. "vinculación voluntaria anual, 12 meses") */
  note?: string;
};

export type Door = {
  id: DoorId;
  slug: DoorId;
  order: number;
  name: string;
  /** nombre corto para el selector, ej. "Empresas" */
  eyebrow: string;
  shortDescription: string;
  icon: DoorIconName;
  selectorImage: SanityImage;
  heroMedia: MediaField;
  headline: string;
  introduction: string;
  contentBlocks: PageBlock[];
  gallery: SanityImage[];
  ctaLabel: string;
  ctaUrl: string;
  plastyContribution?: PlastyContribution;
  seo: SeoFields;
  /** ---------- Campos V2 (aditivos, opcionales) ---------- */
  heroMobileMedia?: Media;
  featureSections?: (FeatureItem | TimelineItem)[];
  spacesGallery?: SpaceItem[];
  relatedExperiences?: RelatedExperience[];
  /** slug del formulario principal de esta puerta (ver FormDoc) */
  primaryForm?: string;
  /** desactivado por defecto para Pickleball: no hay modelo PLASTY nuevo definido todavía */
  plastyContributionEnabled?: boolean;
  plastyContributionText?: string;
  /** ---------- Teaser en la Home (V2, aditivo, opcional) ---------- */
  homeEyebrow?: string;
  homeHeadline?: string;
  homeDescription?: string;
  homeCtaLabel?: string;
  homeMedia?: Media;
  /** ---------- Página de la puerta (V2, Fase 3, aditivo, opcional) ---------- */
  heroEyebrow?: string;
  heroHeadline?: string;
  heroDescription?: string;
  primaryCtaLabel?: string;
  featuresTitle?: string;
  timelineTitle?: string;
  timelineItems?: TimelineItem[];
  spacesTitle?: string;
  finalCtaHeadline?: string;
  finalCtaBody?: string;
  finalCtaLabel?: string;
  /** slug del formulario; tiene prioridad sobre primaryForm y sobre el slug de la puerta */
  finalCtaForm?: string;
  /** Introducción cinematográfica por scroll (bloque A); apagada si no está activada */
  cinematicIntro?: { enabled?: boolean; scenes?: CinematicSceneDoc[] };
  /** Portada de las páginas comerciales (/empresas y /eventos): foto o vídeo; sin ella, la foto aprobada en código */
  coverMedia?: MediaField;
  /** V3: tarifas orientativas aprobadas (Sanity); sin ellas, invitación a pedir presupuesto */
  priceGuide?: PriceGuide;
};

export type PriceGuide = {
  enabled?: boolean;
  title?: string;
  intro?: string;
  tables?: PriceTable[];
  note?: string;
  /** Servicios adicionales con precio propio (p. ej. pickleball) */
  extrasTitle?: string;
  extras?: { label: string; price: number }[];
  extrasNote?: string;
  /** Solo vista previa local (lib/localPricePreview.ts) */
  previewLabel?: string;
};

export type PriceTable = {
  season: string;
  period?: string;
  modality: string;
  inclusions?: string[];
  /** `total`: importe final con la aportación PLASTY, introducido como contenido (no se calcula). */
  rates: { dayType: "weekday" | "weekend"; hours: number; price: number; total?: number }[];
  taxNote?: string;
  plastyNote?: string;
};

/** Movimiento de cámara simulado sobre la foto (nunca altera la imagen). */
// panUp/panDown solo se usan desde el código (lib/doorExperience.ts), no en el Studio.
export type CinematicMotion = "pushIn" | "pullOut" | "driftLeft" | "driftRight" | "panUp" | "panDown";

/** Escena de la introducción cinematográfica tal y como llega de Sanity. */
export type CinematicSceneDoc = {
  media?: Media;
  eyebrow?: string;
  title?: string;
  body?: string;
  motion?: CinematicMotion;
};

export type DoorIconName = "briefcase" | "party" | "bed" | "community" | "pickleball";

/** ---------- Bloques del page builder ---------- */

export type HeroBlock = {
  _type: "heroSection";
  eyebrow?: string;
  title: string;
  subtitle?: string;
  location?: string;
  media: MediaField;
  ctaLabel?: string;
  ctaUrl?: string;
};

export type DoorSelectorBlock = {
  _type: "doorSelectorSection";
  heading: string;
  subheading?: string;
};

export type ImageTextBlock = {
  _type: "imageTextSection";
  eyebrow: string;
  headline: string;
  body: string;
  ctaLabel?: string;
  ctaUrl?: string;
  media: MediaField;
  /** qué lado ocupa la imagen en desktop */
  imageSide: "left" | "right";
};

export type ExperienceBlock = Omit<ImageTextBlock, "_type"> & { _type: "experienceSection"; doorId?: DoorId };

export type GalleryBlock = {
  _type: "gallerySection";
  heading?: string;
  images: SanityImage[];
};

export type ImpactBlock = {
  _type: "impactSection";
  heading?: string;
  body?: string;
  ctaLabel?: string;
  ctaUrl?: string;
};

export type TextBlock = {
  _type: "textSection";
  eyebrow?: string;
  heading?: string;
  body: string;
};

export type CtaBlock = {
  _type: "ctaSection";
  heading: string;
  ctaLabel: string;
  ctaUrl: string;
};

export type FullWidthMediaBlock = {
  _type: "fullWidthMediaSection";
  media: MediaField;
  caption?: string;
  overlayText?: string;
};

export type PageBlock =
  | HeroBlock
  | DoorSelectorBlock
  | ImageTextBlock
  | ExperienceBlock
  | GalleryBlock
  | ImpactBlock
  | TextBlock
  | CtaBlock
  | FullWidthMediaBlock;

/** ---------- Páginas ---------- */

export type Page = {
  slug: string;
  title: string;
  blocks: PageBlock[];
  seo: SeoFields;
};

export type HomePage = {
  hero: HeroBlock;
  selectorHeading: string;
  /** heredado — usar selectorIntroduction en su lugar cuando exista */
  selectorSubheading: string;
  connectionSection: {
    /** heredado — usar connectionHeadline en su lugar cuando exista */
    heading: string;
    media: MediaField;
  };
  impactSection: ImpactBlock;
  /** heredado — usar los campos finalCta* en su lugar cuando existan */
  footerCta?: CtaBlock;
  seo: SeoFields;
  /** ---------- Copy editorial V2 (aditivo, opcional) ---------- */
  selectorIntroduction?: string;
  connectionEyebrow?: string;
  connectionHeadline?: string;
  plastyEyebrow?: string;
  plastyHeadline?: string;
  plastyBody?: string;
  plastyCtaLabel?: string;
  plastyCtaUrl?: string;
  finalCtaEyebrow?: string;
  finalCtaHeadline?: string;
  finalCtaBody?: string;
  finalCtaLabel?: string;
  /** slug del formulario referenciado; tiene prioridad sobre finalCtaUrl */
  finalCtaForm?: string;
  finalCtaUrl?: string;
};

/** Aportación real de una puerta dentro de /impacto (distinto de door.plastyContributionText). */
export type DoorImpactItem = {
  door: DoorId;
  doorName: string;
  enabled: boolean;
  contributionText?: string;
  contributions?: number;
  kg?: number;
  percentage?: number;
};

export type ImpactCertificate = { year: number; period: string; kg: number; date?: string; fileUrl: string };

export type ImpactSettings = {
  impactEnabled: boolean;
  impactKg?: number;
  impactUpdatedAt?: string;
  impactMethodology?: string;
  impactMethodologyUrl?: string;
  /** Periodo que cubren las cifras, p. ej. «Mayo – octubre de 2026». */
  impactPeriod?: string;
  certificates?: ImpactCertificate[];
  /** ---------- Fase 5 (aditivo, opcional) ---------- */
  heroEyebrow?: string;
  heroHeadline?: string;
  heroBody?: string;
  heroMedia?: Media;
  totalContributions?: number;
  annualTargetEnabled?: boolean;
  annualTarget?: number;
  doorImpact?: DoorImpactItem[];
  hallOfFameEnabled?: boolean;
  finalCtaHeadline?: string;
  finalCtaBody?: string;
  finalCtaLabel?: string;
  finalCtaUrl?: string;
};

/** Futuro "Hall of Fame" (Fase 5: solo arquitectura de datos + UI mínima). */
export type ImpactContributorType = "person" | "company" | "event" | "community";

export type ImpactContributor = {
  name: string;
  slug?: string;
  type: ImpactContributorType;
  image?: SanityImage;
  logo?: SanityImage;
  shortDescription?: string;
  kgAssociated?: number;
  date?: string;
  relatedDoor?: DoorId;
  featured: boolean;
  order?: number;
};

/**
 * /nuestra-historia (Fase 4B) — documento único, no es un page builder
 * genérico: el diseño vive en código
 * (components/sections/historia/*), Sanity solo controla contenido y
 * media. Ver sanity/schemaTypes/documents/storyPage.ts.
 */
export type StoryPage = {
  heroMedia: Media;
  heroEyebrow?: string;
  heroHeadline: string;
  heroDetail?: string;
  originTitle?: string;
  originBody: string;
  originMedia?: Media;
  identityTitle?: string;
  identityBody: string;
  identityItems?: TimelineItem[];
  statement: string;
  statementMedia?: Media;
  futureTitle?: string;
  futureBody: string;
  futureMedia?: Media;
  timelineEnabled?: boolean;
  timelineItems?: TimelineItem[];
  finalCtaHeadline?: string;
  finalCtaBody?: string;
  finalCtaLabel?: string;
  finalCtaForm?: string;
  finalCtaUrl?: string;
  seo: SeoFields;
};

/**
 * /contacto (Fase 5, corrección posterior) — documento único, mismo
 * patrón que StoryPage: el diseño del router de intención vive en
 * código (components/sections/contacto/*), Sanity controla el copy
 * del hero, las opciones del router (`intents`) y los datos de
 * contacto secundarios. Ver sanity/schemaTypes/documents/contactPage.ts.
 */
export type ContactIntent = {
  id: string;
  title: string;
  description?: string;
  url: string;
  order: number;
  enabled: boolean;
  icon?: string;
};

export type ContactPage = {
  heroEyebrow?: string;
  heroHeadline?: string;
  heroBody?: string;
  intents?: ContactIntent[];
  locationText?: string;
  email?: string;
  instagramUrl?: string;
  mapsUrl?: string;
};

export type NavLink = {
  label: string;
  url: string;
};

export type SiteSettings = {
  siteTitle: string;
  logo?: SanityImage;
  languages: { code: "es" | "ca" | "en"; label: string; enabled: boolean }[];
  showLanguageSwitcher: boolean;
  navigation: NavLink[];
  address?: string;
  email?: string;
  phone?: string;
  instagramUrl?: string;
  linkedinUrl?: string;
  footerMessage?: string;
  footerLinks: NavLink[];
  legalLinks: NavLink[];
};

/** ---------- Objetos reutilizables V2 ---------- */

/**
 * Objeto de media "V2" (sanity/schemaTypes/objects/media.ts), más
 * completo que MediaField: soporta variantes de móvil, poster y
 * control de autoplay/loop. Nuevo, no sustituye a MediaField (que
 * sigue usándose en heroMedia/contentBlocks ya publicados).
 */
export type Media = {
  mediaType: "image" | "uploadedVideo" | "externalVideo";
  image?: SanityImage;
  videoUrl?: string;
  externalVideoUrl?: string;
  poster?: SanityImage;
  mobileImage?: SanityImage;
  mobileVideoUrl?: string;
  caption?: string;
  autoplay?: boolean;
  loop?: boolean;
};

export type FeatureItem = {
  _type: "featureItem";
  eyebrow?: string;
  title: string;
  body?: string;
  media?: Media;
  ctaLabel?: string;
  ctaUrl?: string;
};

export type TimelineItem = {
  _type: "timelineItem";
  label?: string;
  title: string;
  body?: string;
  media?: Media;
};

export type SpaceItem = {
  media: Media;
  caption?: string;
};

export type Stat = {
  value: string;
  label: string;
  note?: string;
};

export type Cta = {
  label: string;
  actionType: "url" | "form";
  url?: string;
  /** slug del formulario referenciado, cuando actionType es "form" */
  form?: string;
};

export type RelatedExperience = {
  door: DoorId;
  note?: string;
};

/** ---------- Sistema de formularios V2 ---------- */

export type FormOption = {
  value: string;
  label: string;
  description?: string;
  media?: Media;
};

export type FormQuestionType =
  | "shortText"
  | "longText"
  | "email"
  | "phone"
  | "number"
  | "date"
  | "select"
  | "multiSelect"
  | "singleChoice"
  | "checkbox"
  | "yesNo"
  | "peopleCount"
  | "optionCards";

export type FormQuestionConditionalLogic = {
  dependsOnQuestionId?: string;
  condition?: "equals" | "notEquals" | "contains";
  value?: string;
};

export type FormQuestion = {
  /** id estable, se usa como clave en answersJson al enviar */
  id: string;
  type: FormQuestionType;
  label: string;
  helpText?: string;
  placeholder?: string;
  required: boolean;
  options?: FormOption[];
  step?: number;
  width?: "full" | "half";
  conditionalLogic?: FormQuestionConditionalLogic;
  /** Solo formularios del código (shortText): botón «Todavía no lo sé» que responde con este texto. */
  unknownLabel?: string;
  /** Solo formularios del código: preguntas con el mismo grupo comparten pantalla en la ventana de solicitud. */
  group?: string;
};

/** Título editable por número de paso (form.steps en Sanity), ej. {step:1, title:"Sobre ti"}. */
export type FormStep = {
  step: number;
  title: string;
};

export type FormDoc = {
  slug: string;
  title: string;
  internalName?: string;
  active: boolean;
  introTitle?: string;
  introText?: string;
  successTitle?: string;
  successText?: string;
  submitLabel: string;
  questions: FormQuestion[];
  /** ---------- Fase 6 (aditivo, opcional) ---------- */
  steps?: FormStep[];
  seo?: SeoFields;
};

/** ---------- Eventos (Family Days) V2 ---------- */

export type EventStatus = "upcoming" | "open" | "full" | "closed" | "past";

export type EventScheduleItem = {
  time: string;
  activity: string;
};

export type Event = {
  slug: string;
  title: string;
  type: "familyDay";
  date: string;
  startTime?: string;
  endTime?: string;
  status: EventStatus;
  priceText?: string;
  shortDescription?: string;
  media?: Media;
  mobileMedia?: Media;
  schedule: EventScheduleItem[];
  /** slug del formulario de inscripción de este evento */
  registrationForm?: string;
  registrationOpen: boolean;
  capacity?: number;
  featured: boolean;
  seo?: SeoFields;
};

/** ---------- Galería V2 ---------- */

export type GalleryCategory = "finca" | "empresas" | "eventos" | "estancias" | "comunidad" | "pickleball";

export type GalleryItem = {
  title?: string;
  media: Media;
  category: GalleryCategory;
  caption?: string;
  featured: boolean;
  order?: number;
};
