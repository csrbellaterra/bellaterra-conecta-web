import type { CommercialPhoto } from "@/lib/commercialCopy";
import { ALEXANDRA_CASE, LEVIS_CASE } from "@/lib/testimonials";

/**
 * Textos de las páginas de venta por pasos (V4, aprobada el 20/12/2026).
 * Completan lib/commercialCopy.ts (espacios, formatos, capacidades, FAQ…).
 * Se apoyan solo en hechos ya publicados: sin cifras, precios, plazos ni
 * urgencias inventadas. Pendientes de revisión final de dirección.
 */

type Lines = readonly [string, string];

type ProofPhoto = { url: string; srcSet?: string; alt: string; position?: string };

/** Con `photo`, cada testimonio se muestra junto a la suya. */
export type SalesTestimonial = { quote: string | readonly string[]; author: string; role: string; photo?: ProofPhoto };

export type SalesCopy = {
  picture: { eyebrow: string; title: Lines; paragraphs: readonly string[] };
  problem: { eyebrow: string; title: Lines; paragraphs: readonly string[] };
  solution: { eyebrow: string; title: Lines };
  creds: { eyebrow: string; title: Lines; badges: readonly string[] };
  spaces: { eyebrow: string; title: Lines };
  after: { eyebrow: string; title: Lines; items: readonly { title: string; body: string }[] };
  proof: { eyebrow: string; title: Lines; testimonials: readonly SalesTestimonial[]; photo: ProofPhoto };
  offer: { eyebrow: string; title: Lines; intro: string };
  promise: { eyebrow: string; title: Lines; items: readonly string[] };
  apply: { eyebrow: string; title: Lines; bullets: readonly string[]; button: string };
  ps: string;
  more: { title: Lines; body: string; link: { label: string; url: string }; photo: CommercialPhoto };
};

const ANTONIO_PHOTO: ProofPhoto = { url: "/images/fase1/antonio-grupo.jpg", alt: "Familiares y amigos de Antonio reunidos en el jardín durante la celebración de sus 60 años" };

const PLASTY_LINE = "Las aportaciones PLASTY ayudan a financiar la recuperación y el reciclaje de plástico.";

const PROMISE = {
  eyebrow: "Nuestro compromiso",
  title: ["Claros", "con vosotros."],
  items: [
    "Enviar la solicitud no reserva ninguna fecha: primero hablamos.",
    "La propuesta detalla el alquiler, los extras, la aportación PLASTY y el total con IVA.",
    "Antes de decidir podéis visitar la finca. El día y la hora los acordamos con vosotros.",
  ],
} as const;

const APPLY = {
  eyebrow: "Empezar",
  title: ["Cuéntanos", "tu idea."],
  bullets: ["Unas preguntas cortas. Unos dos minutos.", "Te llamamos para concretar la visita o la orientación de precio.", "Nada queda reservado hasta que confirméis."],
  button: "Cuéntanos tu idea",
} as const;

export const SALES_COPY: Record<"empresas" | "eventos", SalesCopy> = {
  empresas: {
    picture: {
      eyebrow: "Imagínatelo",
      title: ["Un día fuera", "de la oficina."],
      paragraphs: [
        "Llegáis por la mañana a una casa rodeada de bosque, en Bellaterra. La sala de doble altura ya está lista: pantalla, wifi y luz natural.",
        "A media mañana, la pausa se hace en la terraza, con vistas al Vallès. Las conversaciones siguen fuera.",
        "Después, comida compartida. Y si queréis, una partida de pickleball para cerrar el día.",
        "Volvéis a la oficina con las ideas más claras.",
      ],
    },
    problem: {
      eyebrow: "¿Y si cambiáis de escenario?",
      title: ["Más que otra", "reunión."],
      paragraphs: [
        "Las reuniones importantes suelen acabar en la sala de siempre: las mismas paredes, las mismas prisas y el móvil encima de la mesa.",
        "Funciona. Pero no cambia las conversaciones.",
        "Hay temas que piden tiempo, otro aire y una mesa compartida.",
      ],
    },
    solution: { eyebrow: "Bellaterra Conecta", title: ["Así que salid", "de la oficina."] },
    creds: {
      eyebrow: "Quién os recibe",
      title: ["Una casa", "familiar."],
      badges: [
        "La casa solo para vuestro equipo",
        "Sala con pantalla, wifi y videollamada",
        "Trabajo, comida y terraza en un mismo sitio",
        "Comida a vuestra manera: la traéis, catering o lo coordinamos",
        "Os ayudamos a preparar la jornada",
      ],
    },
    spaces: { eyebrow: "Los espacios", title: ["Dentro, fuera", "y al aire libre."] },
    after: {
      eyebrow: "Al terminar",
      title: ["Lo que os", "lleváis."],
      items: [
        { title: "Conversaciones con tiempo", body: "Las que no caben entre dos reuniones de la oficina." },
        { title: "Un equipo que ha compartido mesa", body: "Trabajar, comer y descansar juntos cambia cómo se habla al día siguiente." },
        { title: "Un día que también suma", body: PLASTY_LINE },
      ],
    },
    proof: {
      eyebrow: "Jornadas reales",
      title: ["Están en", "buenas manos."],
      testimonials: [
        { quote: LEVIS_CASE.quote, author: LEVIS_CASE.author, role: LEVIS_CASE.role },
        { quote: LEVIS_CASE.support.quote, author: LEVIS_CASE.support.author, role: LEVIS_CASE.support.role },
      ],
      photo: LEVIS_CASE.photo,
    },
    offer: { eyebrow: "Lo que incluye", title: ["Qué", "tenéis."], intro: "Un espacio privado para vuestro grupo y los servicios que decidáis añadir." },
    promise: PROMISE,
    apply: APPLY,
    ps: "Una sala de doble altura, una terraza con vistas al Vallès y un jardín rodeado de naturaleza, en Bellaterra, junto a Barcelona. Para un día de trabajo distinto.",
    more: {
      title: ["¿Celebráis", "algo?"],
      body: "Cumpleaños, comidas familiares, aniversarios, bodas íntimas y celebraciones de empresa.",
      link: { label: "Ver Eventos y celebraciones", url: "/eventos" },
      photo: { url: "/images/fase1/eve-banquete.jpg", alt: "Mesa larga de banquete junto a la piscina" },
    },
  },
  eventos: {
    picture: {
      eyebrow: "Imagínatelo",
      title: ["Una sobremesa", "sin prisas."],
      paragraphs: [
        "Los invitados llegan a una casa rodeada de bosque, en Bellaterra. El aperitivo, en el jardín.",
        "La mesa larga, en la terraza o en el salón, según el día y cuántos seáis.",
        "Si hace sol, una partida de pickleball antes o después de comer.",
        "Y una sobremesa que nadie quiere terminar.",
      ],
    },
    problem: {
      eyebrow: "¿Dónde lo celebramos?",
      title: ["Más que un", "restaurante."],
      paragraphs: [
        "Un restaurante tiene horarios, otras mesas al lado y poco margen para hacerlo a vuestra manera.",
        "Una casa particular se queda pequeña cuando sois muchos.",
        "Lo que buscáis es espacio, intimidad y tiempo para estar juntos.",
      ],
    },
    solution: { eyebrow: "Bellaterra Conecta", title: ["Celebradlo", "en una finca."] },
    creds: {
      eyebrow: "Quién os recibe",
      title: ["Una casa", "familiar."],
      badges: [
        "La casa solo para vosotros",
        "Jardín para 70, salón para 40",
        "Comida a vuestra manera: la traéis, catering o lo coordinamos",
        "Plan B si llueve",
        "Os ayudamos a preparar la celebración",
      ],
    },
    spaces: { eyebrow: "Los espacios", title: ["Salón, terraza", "y jardín."] },
    after: {
      eyebrow: "Al terminar",
      title: ["Lo que os", "lleváis."],
      items: [
        { title: "Tiempo con los vuestros", body: "Sin prisas y sin otras mesas al lado." },
        { title: "Una celebración a vuestra manera", body: "Con vuestros proveedores o con los que os propongamos." },
        { title: "Una fiesta que también suma", body: PLASTY_LINE },
      ],
    },
    proof: {
      eyebrow: "Celebraciones reales",
      title: ["Lo que", "cuentan."],
      testimonials: [
        { quote: "Siempre proponiendo actividades y sugerencias para hacer del evento algo inolvidable... como así fue.", author: "Antonio Martínez", role: "Celebración de los 60 años", photo: ANTONIO_PHOTO },
        { quote: ALEXANDRA_CASE.longQuote, author: ALEXANDRA_CASE.author, role: ALEXANDRA_CASE.role, photo: ALEXANDRA_CASE.photo },
      ],
      photo: ANTONIO_PHOTO,
    },
    offer: { eyebrow: "Lo que incluye", title: ["Qué", "tenéis."], intro: "Un espacio privado para vuestra celebración y los servicios que decidáis añadir." },
    promise: PROMISE,
    apply: APPLY,
    ps: "Un jardín rodeado de naturaleza, una terraza para la sobremesa y un salón con mesa para 40, en Bellaterra, junto a Barcelona. Para celebrar sin prisas.",
    more: {
      title: ["¿Algo con", "la empresa?"],
      body: "Reuniones, formaciones, talleres y jornadas de equipo.",
      link: { label: "Ver Jornadas profesionales", url: "/empresas" },
      photo: { url: "/images/fase1/jor-reunion.jpg", alt: "Equipo trabajando alrededor de una mesa larga en la sala de doble altura" },
    },
  },
};
