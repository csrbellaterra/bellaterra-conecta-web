import { LANDING_LINKS } from "@/lib/navigation";
import { ALEXANDRA_CASE, LEVIS_CASE, type TestimonialPhoto } from "@/lib/testimonials";

/**
 * Páginas de búsqueda (29/12/2026): una por necesidad concreta, enlazadas
 * desde /empresas o /eventos y el pie, fuera del menú. Textos revisados por
 * dirección; datos de piscina, pickleball, accesos, climatización y
 * cumpleaños infantiles confirmados por la finca el 29/12/2026.
 *
 * Capacidades, horarios y condiciones repiten lib/commercialCopy.ts: si
 * cambian allí, cambiarlas aquí. Sin tarifas ni cifras PLASTY.
 */

/** Foto de la galería (/images/galeria/<id>.webp y <id>-640.webp). */
export type LandingPhoto = { id: string; alt: string; width?: number };

export type LandingSection = {
  title: string;
  intro?: string;
  items: { label: string; body: string }[];
  note?: string;
  photo?: LandingPhoto;
};

export type LandingPage = {
  path: string;
  /** Nombre corto para migas y enlaces. */
  name: string;
  experience: "empresas" | "eventos";
  serviceType: string;
  /** Texto del enlace desde la página de su experiencia. */
  teaser: string;
  seo: { title: string; description: string; image: "finca" | "jornadas" | "eventos" };
  hero: { title: string; body: string; photo: LandingPhoto };
  intro: { title: string; paragraphs: string[]; photo: LandingPhoto };
  /** Primera sección en claro; segunda en oscuro. */
  sections: [LandingSection, LandingSection];
  proof?: { title: string; reviews: { quote: string; author: string; role: string }[]; photo: TestimonialPhoto };
  faq: { q: string; a: string }[];
  closing: { title: string; body: string };
};

const PRICE_FAQ = { q: "¿Cuánto cuesta?", a: "Depende del día, la duración, el número de personas y los servicios que añadáis. Os enviamos una propuesta detallada, con el total con IVA." };
const ARRIVE = "En coche, a unos 20 minutos de Barcelona y a unos 10 del centro de Sant Cugat. En tren, la estación de Ferrocarrils de Bellaterra queda a unos 15 minutos a pie.";

export const LANDING_PAGES = {
  pickleball: {
    ...LANDING_LINKS.pickleball,
    serviceType: "Team building con pickleball",
    teaser: "Tres pistas, iniciación para quien no haya jugado nunca y torneo si os apetece competir.",
    seo: {
      title: "Team building con pickleball cerca de Barcelona",
      description: "Reunión, comida y pickleball en una finca privada de Bellaterra, a unos 20 minutos de Barcelona. 3 pistas, iniciación para principiantes y torneos.",
      image: "jornadas",
    },
    hero: {
      title: "Pickleball para todo el equipo.",
      body: "Trabajáis por la mañana, jugáis juntos y os quedáis a comer. Todo en la misma finca, a unos 20 minutos de Barcelona.",
      photo: { id: "pic-07", alt: "Pistas de pickleball de la finca con varios partidos a la vez" },
    },
    intro: {
      title: "No hace falta saber jugar.",
      paragraphs: [
        "El pickleball se juega con una pala y una bola ligera, en una pista más pequeña que la de tenis. Si no habéis jugado nunca, empezamos con una iniciación y enseguida estáis jugando.",
        "Se juega por parejas: hay que hablarse, repartirse la pista y ayudar al compañero. Si vais cambiando de pareja, acabáis jugando con personas de otros departamentos con las que casi no coincidís en el día a día.",
      ],
      photo: { id: "pic-09", alt: "Partido de dobles en las pistas de la finca" },
    },
    sections: [
      {
        title: "Qué incluye la actividad.",
        items: [
          { label: "3 pistas", body: "Para vuestro grupo, durante 2 horas." },
          { label: "12 personas a la vez", body: "En partidos de dobles. Si sois más, os vais turnando." },
          { label: "Iniciación", body: "Una explicación práctica para quien no haya jugado antes." },
          { label: "Material", body: "Las pelotas están incluidas. Tenemos 12 palas de alquiler, aparte." },
          { label: "Torneo", body: "Si queréis competir, os organizamos uno." },
        ],
        note: "La actividad se contrata como servicio adicional al alquiler de los espacios.",
      },
      {
        title: "Cómo podría ser el día.",
        intro: "Un ejemplo de jornada de 8 horas. El horario lo decidís vosotros.",
        items: [
          { label: "9:30", body: "Llegada y café" },
          { label: "10:00", body: "Reunión en la sala" },
          { label: "12:00", body: "Pickleball" },
          { label: "14:00", body: "Comida en la terraza o en el salón" },
          { label: "15:30", body: "Última sesión o sobremesa" },
          { label: "17:30", body: "Fin de la jornada" },
        ],
        note: "¿Solo tenéis medio día? En 4 horas os da tiempo a jugar y a comer.",
      },
    ],
    proof: {
      title: "El equipo de Levi's ya ha jugado aquí.",
      reviews: [{ quote: "…el torneo de pickleball nos encantó: divertidísimo y adictivo desde el minuto uno.", author: LEVIS_CASE.author, role: LEVIS_CASE.role }],
      photo: LEVIS_CASE.photo,
    },
    faq: [
      { q: "¿Cuántas personas pueden participar?", a: "En las pistas juegan 12 a la vez y el resto se turna. En el exterior caben hasta 70 personas, según el formato." },
      { q: "¿Tenemos que traer material?", a: "No. Las pelotas están incluidas y tenemos 12 palas de alquiler, una para cada persona en pista. Venid con ropa cómoda y calzado deportivo." },
      { q: "¿Podemos hacer también una reunión?", a: "Sí. La sala tiene pantalla, wifi y cámara para videollamadas. Caben de 12 a 20 personas en mesa y 45 en formato teatro." },
      { q: "¿Y si llueve?", a: "Las pistas están al aire libre. Antes de confirmar la reserva acordamos con vosotros una alternativa." },
      { q: "¿Cómo se llega?", a: ARRIVE },
      PRICE_FAQ,
    ],
    closing: { title: "¿Organizamos el partido?", body: "Decidnos cuántos sois y qué fecha tenéis en mente." },
  },
  cumpleanos: {
    ...LANDING_LINKS.cumpleanos,
    serviceType: "Alquiler de finca con piscina para cumpleaños",
    teaser: "Piscina, jardín y barbacoa para celebrarlo con toda la gente que quieras invitar.",
    seo: {
      title: "Finca con piscina para cumpleaños cerca de Barcelona",
      description: "Celebra tu cumpleaños en una finca privada con piscina, jardín y barbacoa en Bellaterra. Hasta 70 personas en el exterior. Con tu comida o con catering.",
      image: "eventos",
    },
    hero: {
      title: "Tu cumpleaños, con jardín y piscina.",
      body: "Una casa en Bellaterra para celebrarlo con los tuyos durante 4 u 8 horas, a unos 20 minutos de Barcelona.",
      photo: { id: "ext-07", alt: "Piscina de la finca con tumbonas, pérgola, mesas y barbacoa al fondo" },
    },
    intro: {
      title: "Aquí cabéis todos.",
      paragraphs: [
        "En casa no hay sitio y en el restaurante hay que dejar la mesa. Aquí tenéis el jardín para el aperitivo, la terraza para comer y el salón si refresca.",
        "En el exterior podéis ser hasta 70 personas, según el formato. En el salón, 40 sentadas a comer.",
      ],
      photo: { id: "eve-06", alt: "Grupo celebrando bajo la pérgola, junto a la piscina" },
    },
    sections: [
      {
        title: "Lo que tenéis en la finca.",
        items: [
          { label: "Piscina", body: "Exterior y sin climatizar. Cuidada todo el año." },
          { label: "Barbacoa", body: "Con utensilios básicos. Vosotros traéis la comida y el combustible." },
          { label: "Cocina", body: "Para preparar vuestra comida o para el catering." },
          { label: "Sillas y mesas", body: "Hasta 60 sillas y 6 mesas. Si sois más, vemos qué hace falta." },
          { label: "Pickleball", body: "Si queréis añadirlo: 3 pistas durante 2 horas, con iniciación." },
        ],
      },
      {
        title: "La comida, como prefiráis.",
        items: [
          { label: "La traéis vosotros", body: "Tenéis cocina y barbacoa para prepararla." },
          { label: "Traéis un catering", body: "El que más os guste." },
          { label: "Nos lo pedís", body: "Os proponemos catering, paella o fideuá con nuestros colaboradores, con presupuesto aparte." },
        ],
        photo: { id: "eve-16", alt: "Cocinando una paella junto a la piscina", width: 1200 },
      },
    ],
    proof: {
      title: "Así lo han celebrado otros.",
      reviews: [
        { quote: ALEXANDRA_CASE.quote[0], author: ALEXANDRA_CASE.author, role: ALEXANDRA_CASE.role },
        { quote: "Siempre proponiendo actividades y sugerencias para hacer del evento algo inolvidable... como así fue.", author: "Antonio Martínez", role: "Celebración de los 60 años" },
      ],
      photo: ALEXANDRA_CASE.photo,
    },
    faq: [
      { q: "¿La finca es solo para nosotros?", a: "Los espacios que contratéis son privados para vuestro grupo." },
      { q: "¿Cuándo se puede usar la piscina?", a: "La cuidamos todo el año, pero es exterior y no está climatizada, así que se disfruta sobre todo con buen tiempo. Es pequeña y la vigilancia corre a cargo de vuestro grupo: si vienen niños, tiene que haber siempre un adulto pendiente de ellos." },
      { q: "¿Se pueden celebrar cumpleaños infantiles?", a: "Sí. Los padres o responsables se encargan de organizar la fiesta y de estar con los niños en todo momento." },
      { q: "¿Hasta qué hora podemos quedarnos?", a: "El horario habitual es de 9:00 a 20:00 h y la música termina, como máximo, a las 19:30 h. Por eso recomendamos celebrarlo de día." },
      { q: "¿Podemos decorar?", a: "Sí. Podéis entrar 30 minutos antes. Si necesitáis más tiempo, se contrata con antelación y según disponibilidad." },
      { q: "¿Y si llueve?", a: "Podéis pasar al salón, con comida sentada para hasta 40 personas, o valorar una carpa con coste adicional. Lo acordamos antes de confirmar la reserva." },
      { q: "¿Tenemos que limpiar?", a: "Solo dejar la casa recogida y la basura en bolsas. Nosotros nos encargamos de retirarlas." },
      { q: "¿Cómo se llega?", a: ARRIVE },
      PRICE_FAQ,
    ],
    closing: { title: "¿Cuántos cumples?", body: "Cuéntanos la fecha y cuántos seréis. Si os encaja, podéis venir a ver la casa antes de decidir." },
  },
  santCugat: {
    ...LANDING_LINKS.santCugat,
    serviceType: "Alquiler de sala para reuniones de empresa",
    teaser: "Sala equipada a unos 10 minutos en coche de Sant Cugat, para reuniones de 4 u 8 horas.",
    seo: {
      title: "Sala para reuniones de empresa cerca de Sant Cugat",
      description: "Reuniones y formaciones en una casa privada de Bellaterra, a 10 minutos de Sant Cugat. Sala equipada para 12-20 personas en mesa o 45 en teatro.",
      image: "jornadas",
    },
    hero: {
      title: "Vuestra reunión, a 10 minutos de Sant Cugat.",
      body: "Una casa en Bellaterra para comités, formaciones y días de planificación, con sala equipada y terraza para las pausas.",
      photo: { id: "jor-02", alt: "Reunión de equipo en la sala de los ventanales, vista desde el altillo" },
    },
    intro: {
      title: "Para reuniones que necesitan tiempo.",
      paragraphs: [
        "Cerrar el plan del año, formar a un equipo o resolver un tema que lleva semanas pendiente. Son reuniones que no se hacen bien entre llamada y llamada.",
        "Reserváis la casa 4 u 8 horas. Trabajáis, coméis y seguís por la tarde sin tener que moveros.",
      ],
      photo: { id: "jor-07", alt: "Pausa de una jornada de empresa en la terraza con vistas" },
    },
    sections: [
      {
        title: "La sala.",
        items: [
          { label: "Mesa conjunta", body: "De 12 a 14 personas." },
          { label: "Mesas en U", body: "De 16 a 20 personas." },
          { label: "Teatro, sin mesas", body: "45 personas." },
          { label: "Equipamiento incluido", body: "Pantalla con HDMI, wifi, cámara para videollamadas, micrófono, altavoz y pizarra con soporte para papelógrafo." },
          { label: "Climatización", body: "Calefacción y aire acondicionado." },
        ],
      },
      {
        title: "Tres formas de usarla.",
        items: [
          { label: "Comité de dirección", body: "Media jornada en una sola mesa, con pausa para café." },
          { label: "Formación o presentación", body: "Hasta 45 personas en formato teatro." },
          { label: "Día de planificación", body: "Trabajo por la mañana, comida en la casa y una segunda sesión por la tarde." },
        ],
        note: "El café y la comida podéis traerlos, contratar un catering o pedirnos que lo coordinemos.",
        photo: { id: "jor-04", alt: "Asistentes a una presentación en la sala, vistos desde arriba" },
      },
    ],
    faq: [
      { q: "¿Dónde está exactamente?", a: "En el Carrer Enric Losantos, 4, en Bellaterra (Cerdanyola del Vallès)." },
      { q: "¿Cómo se llega?", a: ARRIVE },
      { q: "¿Se puede alquilar por horas?", a: "Trabajamos con modalidades de 4 y 8 horas. Si necesitáis más tiempo, se presupuesta antes." },
      { q: "¿Se puede aparcar?", a: "Sí, en la calle, en el entorno de la finca." },
      { q: "¿Es accesible?", a: "Hay acceso hasta la casa, pero la finca aún no está totalmente adaptada. Si viene alguien con movilidad reducida, avisadnos y vemos juntos el recorrido." },
      { q: "¿Podemos conectar a personas en remoto?", a: "Sí. La sala tiene wifi, cámara para videollamadas, micrófono y altavoz." },
      { q: "¿Podemos verla antes?", a: "Sí, y os lo recomendamos. Acordamos con vosotros el día y la hora." },
      PRICE_FAQ,
    ],
    closing: { title: "Venid a ver la sala.", body: "Decidnos cuántos seréis y qué reunión queréis organizar." },
  },
} satisfies Record<string, LandingPage>;

export const LANDING_LIST: LandingPage[] = Object.values(LANDING_PAGES);
