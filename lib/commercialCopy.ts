/**
 * Contenido comercial V3 de las dos experiencias: todo lo que va después de
 * la introducción cinematográfica de /empresas y /eventos.
 *
 * Fuentes: documento de Eventos y Celebraciones (14/11/2026), información de
 * lanzamiento de la administración de la finca (18/11/2026) y los dos
 * documentos confirmados por Toni (20/11/2026): condiciones comerciales e
 * información práctica (capacidades, equipamiento, catering, exteriores,
 * pickleball, lluvia, aparcamiento y recogida). Climatización de la sala,
 * piscina (exterior, sin climatizar), iniciación al pickleball y accesos: confirmados el 29/12/2026.
 *
 * Reglas: nada de aforos, tarifas, inclusiones, condiciones de pago o
 * cancelación, clientes ni testimonios sin confirmar. Las tarifas viven en
 * Sanity (door.priceGuide), nunca en este repositorio, que es público.
 * Fotos: solo derivados web ya aprobados, sin atribuirlos a clientes u ocasiones.
 */

export type CommercialPhoto = { url: string; alt: string };

export type CommercialStories = {
  eyebrow: string;
  title: string;
  case: { title: string; body: string; quote: string; author: string; photos: { main: CommercialPhoto; secondary: CommercialPhoto[]; band: CommercialPhoto } };
  review: { quote: string; author: string; context: string; fragments: string[]; photo: CommercialPhoto };
};

export type CommercialPage = {
  /** slug del formulario existente (/solicitud/<slug>) */
  formSlug: "empresas" | "eventos";
  primaryCta: string;
  secondaryCta: string;
  value: { eyebrow: string; title: string; paragraphs: string[]; photo: CommercialPhoto };
  /** Las dos modalidades de contratación; `preference` preselecciona la respuesta del formulario. */
  /** Las dos maneras de organizarlo, en texto corrido dentro de «Servicios opcionales» (19/12, B y C). */
  ways: string;
  modes: { title: string; photo: CommercialPhoto; items: { title: string; audience: string; body: string; ctaLabel: string; preference: "reservar_espacio" | "experiencia_medida" }[] };
  formats: { title: string; intro?: string; items: { title: string; body: string }[]; note?: string; photo: CommercialPhoto };
  spaces: { title: string; intro: string; items: { title: string; body: string; photo: CommercialPhoto }[] };
  customization: { title: string; body: string; items: { title: string; body?: string }[]; note: string };
  /** Capacidades por montaje confirmadas (20/11/2026). */
  capacities: { title: string; intro: string; items: { label: string; value: string }[]; note: string };
  practical: { title: string; items: { label: string; value: string }[] };
  price: { title: string; body: string; ctaLabel: string };
  examples?: { title: string; photo: CommercialPhoto; caption: string };
  /** Caso real y reseña autorizados (Fase 1, 27/11/2026). */
  stories?: CommercialStories;
  plasty: { heading: string; body: string };
  steps: { title: string; items: { title: string; body: string }[] };
  faq: { title: string; items: { q: string; a: string }[] };
  closing: { title: string; body: string; photo: CommercialPhoto; crossLink: { label: string; url: string } };
};

const P = {
  reunion: { url: "/images/experiencias/empresas/reunion-desktop.jpg", alt: "Reunión de trabajo alrededor de una mesa larga con pantalla, vista desde arriba" },
  presentar: { url: "/images/experiencias/empresas/presentar-desktop.jpg", alt: "Presentación ante un grupo en el salón de doble altura con pantalla" },
  salon: { url: "/images/experiencias/empresas/salon-desktop.jpg", alt: "Salón de doble altura con mesas preparadas, sillas mostaza y la escalera hacia el altillo" },
  aireLibre: { url: "/images/experiencias/empresas/aire-libre-desktop.jpg", alt: "Grupo sentado al aire libre junto a las pistas, con pinos y vistas al valle" },
  terraza: { url: "/images/experiencias/empresas/terraza-vistas-desktop.jpg", alt: "Terraza con mesas de madera y sillas verdes entre pinos, con vistas a la sierra" },
  comedor: { url: "/images/experiencias/empresas/comedor-mesas-espacio.jpg", alt: "Comedor con mesas en línea, sillas mostaza y ventanales con estores" },
  terrazaCubierta: { url: "/images/experiencias/empresas/terraza-espacio.jpg", alt: "Terraza cubierta con toldo junto a la fachada blanca y el jardín" },
  pistas: { url: "/images/experiencias/comunidad/pistas-desktop.jpg", alt: "Pistas de pickleball bajo un gran pino, con la casa y su terraza al fondo" },
  exterior: { url: "/images/experiencias/comunidad/encuentro-desktop.jpg", alt: "Personas reunidas junto a la piscina y la pérgola, entre pinos y olivos" },
  jardin: { url: "/images/experiencias/eventos/jardin-desktop.jpg", alt: "Piscina y jardín entre pinos, con sombrillas y pérgola al fondo" },
  ceremonia: { url: "/images/experiencias/eventos/ceremonia-desktop.jpg", alt: "Invitados sentados en una ceremonia al aire libre, con pinos y la sierra al fondo" },
  mesa: { url: "/images/experiencias/eventos/mesa-desktop.jpg", alt: "Mesa larga de banquete con platos, velas y caminos de yute junto a la piscina" },
  aperitivo: { url: "/images/experiencias/eventos/aperitivo-desktop.jpg", alt: "Buffet de aperitivos al aire libre sobre una mesa larga con mantel blanco" },
  noche: { url: "/images/experiencias/eventos/noche-desktop.jpg", alt: "Montaje al atardecer junto a la piscina, con guirnaldas de luces entre los pinos" },
  // Selección aprobada en la Fase 1 (derivados web en /images/fase1).
  sala: { url: "/images/fase1/jor-sala.jpg", alt: "Sala de reuniones con mesa de madera, sillas mostaza, pantalla y ventanal" },
  reunionReal: { url: "/images/fase1/jor-reunion.jpg", alt: "Equipo trabajando alrededor de una mesa larga con pantalla, visto desde el altillo" },
  mesaEquipo: { url: "/images/fase1/jor-mesa.jpg", alt: "Mesa larga preparada para una comida de equipo junto al ventanal" },
  comedorMontado: { url: "/images/fase1/comedor-montado.jpg", alt: "Salón de doble altura con mesas largas montadas, sillas mostaza y caminos de mesa verdes" },
  terrazaPausa: { url: "/images/fase1/terraza-pausa.jpg", alt: "Terraza con mesas altas de madera, sillas verdes y vistas a los pinos" },
  pickleballActividad: { url: "/images/fase1/pickleball-actividad.jpg", alt: "Partido de pickleball en las pistas, con la casa y los pinos al fondo" },
  banquete: { url: "/images/fase1/eve-banquete.jpg", alt: "Mesa larga de banquete con platos, servilletas y camino de yute junto a la piscina" },
  catering: { url: "/images/fase1/eve-catering.jpg", alt: "Mesa de catering con aperitivos junto a la piscina" },
  piscina: { url: "/images/fase1/eve-piscina.jpg", alt: "Piscina rodeada de jardín, tumbonas y pérgola, con la barbacoa al fondo" },
  antonioGrupo: { url: "/images/fase1/antonio-grupo.jpg", alt: "Familiares y amigos de Antonio reunidos en el jardín durante la celebración de sus 60 años" },
  antonio60: { url: "/images/fase1/antonio-60.jpg", alt: "Antonio celebrando sus 60 años junto a dos invitadas, con globos dorados" },
  antonioPickleball: { url: "/images/fase1/antonio-pickleball.jpg", alt: "Invitados jugando a pickleball durante la celebración" },
  alexandra: { url: "/images/fase1/alexandra.jpg", alt: "Terraza preparada para una celebración, con manteles rojos, sombrillas y globos" },
} satisfies Record<string, CommercialPhoto>;

const PRICE_CTA = "Cuéntanos tu idea";
const VISIT_CTA = "Cuéntanos tu idea";
const HOURS = "De 09:00 a 20:00 h. La música y los equipos de sonido terminan, como máximo, a las 19:30 h.";
const DURATION = "Modalidades de 4 y 8 horas, con acceso 30 minutos antes para los preparativos básicos. Más antelación u horas adicionales, a consultar y presupuestar antes.";
const CATERING_NOTE = "Elegid cómo organizar la comida: traed vuestra comida y bebida, contratad un catering externo o dejad que coordinemos una propuesta con nuestros colaboradores, que se presupuesta aparte.";
const CAPACITY_ITEMS = [
  { label: "Reunión en mesa conjunta", value: "12–14 personas" },
  { label: "Reunión o taller con mesas en U", value: "16–20 personas" },
  { label: "Formato teatro, sin mesas", value: "45 personas, en la sala principal y el anexo, con pasillo central" },
  { label: "Comida sentada en la sala principal", value: "40 personas cómodas, en 5 mesas de 8" },
  { label: "Espacios exteriores", value: "Hasta 70 personas, con la distribución según el formato" },
];
const CAPACITY_NOTE = "Otros montajes se valoran en cada caso. El alquiler incluye hasta 60 sillas de distintos modelos y 6 mesas, 4 de ellas plegables. Para grupos de hasta 70 personas concretamos si el montaje necesita mobiliario adicional.";
const PARKING = "Se aparca en la calle, en el entorno de la finca. Hay acceso hasta la casa, pero la finca aún no está totalmente adaptada: si alguna persona tiene movilidad reducida, contactad antes con nosotros para valorar el recorrido y los espacios.";
const LOCATION = "En el Carrer Enric Losantos, 4, en Bellaterra (Cerdanyola del Vallès, 08193), a unos 20 minutos en coche de Barcelona y a unos 10 de Sant Cugat. La estación de Ferrocarrils de Bellaterra queda a unos 15 minutos a pie.";
const RAIN = "Valoramos una alternativa según el número de personas y el formato: adaptar el montaje a los espacios interiores (comida sentada cómoda hasta 40 personas) o gestionar carpas con coste adicional y según disponibilidad. La alternativa y su coste se acuerdan antes de confirmar la reserva.";
const CLEANUP = "Devolved el espacio tal como lo recibisteis, recogido y ordenado. Dejad la basura en bolsas y nosotros nos encargamos de retirarlas.";
const BOOKING_FAQ = {
  q: "¿Cómo se confirma la reserva?",
  a: "Con el pago del 50 % del importe total al aceptar la propuesta: la fecha queda confirmada al recibirlo. El resto se abona como máximo 48 horas antes. Los presupuestos son válidos durante 5 días naturales y la disponibilidad no queda garantizada hasta recibir la paga y señal. La aportación PLASTY forma parte de la reserva.",
};
const CANCEL_FAQ = {
  q: "¿Y si tenemos que cancelar o cambiar la fecha?",
  a: "Las condiciones de cancelación y cambio de fecha aplicables se facilitarán con la propuesta.",
};
const PICKLEBALL_BODY = "Servicio adicional, aparte del alquiler de los espacios: las 3 pistas durante 2 horas, con pelotas incluidas y palas de alquiler aparte.";
const capacities = (title: string) => ({
  title,
  intro:
    "Adaptamos los espacios al formato del encuentro: reuniones en mesa conjunta, talleres en U, presentaciones en formato teatro o celebraciones con comida sentada. Os ayudamos a escoger la distribución según el número de personas y las actividades previstas.",
  items: CAPACITY_ITEMS,
  note: CAPACITY_NOTE,
});
const CUSTOM_BODY = "Os ayudamos a diseñar el programa y coordinamos los servicios que decidáis delegar. El alcance y el precio se definen en cada propuesta.";

export const COMMERCIAL_PAGES: Record<"empresas" | "eventos", CommercialPage> = {
  empresas: {
    formSlug: "empresas",
    primaryCta: VISIT_CTA,
    secondaryCta: PRICE_CTA,
    ways: "Podéis reservar los espacios que hayamos acordado y organizar el día a vuestro aire. Si preferís delegar, definimos el programa juntos y os presupuestamos los servicios que necesitéis.",
    value: {
      eyebrow: "Jornadas profesionales",
      title: "Salir de la oficina para trabajar, comer y pasar tiempo en equipo.",
      paragraphs: [
        "Cuando un equipo sale de la rutina, cambian las conversaciones: hay tiempo para pensar juntos, compartir mesa y volver con las ideas más claras.",
        "Bellaterra Conecta es una casa familiar de los años sesenta, en Bellaterra, donde combinar en un mismo día trabajo, comida y tiempo compartido.",
      ],
      photo: P.reunionReal,
    },
    modes: {
      title: "Dos maneras de organizar vuestra jornada",
      photo: P.sala,
      items: [
        {
          title: "Reservar el espacio",
          audience: "Para quienes prefieren organizarla por su cuenta.",
          body: "Disponéis de los espacios de la modalidad acordada y os encargáis del programa y de los servicios.",
          ctaLabel: "Quiero reservar el espacio",
          preference: "reservar_espacio",
        },
        {
          title: "Diseñar una experiencia a medida",
          audience: "Para quienes quieren centrarse en su equipo.",
          body: CUSTOM_BODY,
          ctaLabel: "Quiero diseñar mi jornada",
          preference: "experiencia_medida",
        },
      ],
    },
    formats: {
      title: "Tres formatos para empezar",
      intro: "Cada formato se ajusta después a vuestro grupo y a vuestro horario.",
      items: [
        { title: "Reunión o formación", body: "Una sesión de trabajo con pausa para café. Para comités, reuniones de dirección, formaciones o presentaciones." },
        { title: "Mañana de equipo con comida", body: "Reunión por la mañana, coffee break y comida compartida. Si queréis, una actividad para cerrar la jornada." },
        { title: "Jornada completa", body: "Trabajo durante la mañana, comida juntos y la posibilidad de continuar por la tarde, con más sesiones o con actividades." },
      ],
      photo: P.mesaEquipo,
    },
    spaces: {
      title: "Los espacios de la jornada",
      intro: "Trabajad dentro, haced las pausas fuera y, si queréis, alargad el día al aire libre.",
      items: [
        { title: "Sala de trabajo", body: "Doble altura y luz natural para trabajar o presentar. Con pantalla, conexión HDMI, wifi, cámara para videollamadas, micrófono, altavoz y pizarra con soporte para papelógrafo.", photo: P.sala },
        { title: "Terraza y zona chill-out", body: "Para las pausas, el café y las conversaciones que continúan fuera de la sala, con vistas al Vallès.", photo: P.terrazaPausa },
        { title: "Jardín y exterior", body: "Según la propuesta, podéis ampliar la jornada con jardín, piscina y barbacoa.", photo: P.aireLibre },
      ],
    },
    customization: {
      title: "Servicios opcionales",
      body: "Añadid solo lo que necesitéis, según disponibilidad y propuesta.",
      items: [
        { title: "Pausa para café", body: "Un descanso entre sesiones, con horario y servicio a concretar." },
        { title: "Comida y catering", body: "Coordinación presupuestada aparte." },
        { title: "Experiencia de pickleball", body: PICKLEBALL_BODY },
        { title: "Otras actividades", body: "Las valoramos según el tiempo y el grupo." },
        { title: "Fotografía y vídeo", body: "Acordamos qué momentos cubrir." },
        { title: "Horas extra y tiempo de montaje", body: "Bajo consulta previa." },
      ],
      note: CATERING_NOTE,
    },
    capacities: capacities("Capacidades según el montaje"),
    practical: {
      title: "Información práctica",
      items: [
        { label: "Horario habitual", value: HOURS },
        { label: "Duración", value: DURATION },
        { label: "Equipamiento incluido", value: "Pantalla, conexión HDMI, wifi, cámara para videollamadas, micrófono, altavoz y pizarra con soporte para papelógrafo." },
        { label: "Comida y bebida", value: CATERING_NOTE },
        { label: "Uso de los espacios", value: "Privado para vuestro grupo, en los espacios contratados. Catering, bebidas y personal solo se incluyen si se especifica." },
        { label: "Si llueve", value: RAIN },
        { label: "Aparcamiento y accesibilidad", value: PARKING },
        { label: "Al terminar", value: CLEANUP },
      ],
    },
    price: {
      title: "Precios orientativos",
      body: "Dependen de la modalidad, el día, la duración y los servicios que añadáis. Contadnos qué tenéis en mente y os enviaremos una orientación.",
      ctaLabel: PRICE_CTA,
    },
    plasty: {
      heading: "Encuentros que también miran fuera de la finca.",
      body: "Las aportaciones PLASTY ayudan a financiar la recuperación y el reciclaje de plástico.",
    },
    steps: {
      title: "Cómo funciona",
      items: [
        { title: "Contadnos qué jornada queréis organizar", body: "Con la fecha orientativa, el número aproximado de personas y el formato que tenéis en mente podemos orientaros." },
        { title: "Recibid una propuesta y venid a conocer la finca", body: "Os proponemos espacios y servicios. En la visita veréis dónde trabajaríais, comeríais y haríais las pausas." },
        { title: "Confirmad los detalles de vuestra jornada", body: "Acordamos horario, espacios, servicios y, si hace falta, la alternativa si llueve." },
      ],
    },
    faq: {
      title: "Preguntas frecuentes",
      items: [
        { q: "¿Podemos venir solo para una reunión?", a: "Sí. Una reunión o una formación con pausa para café es uno de los formatos. Indicadnos la fecha orientativa, el horario y cuántas personas seréis." },
        { q: "¿Cómo se calcula el precio?", a: "Depende de la modalidad, el día, la duración de 4 u 8 horas y los servicios que añadáis. La propuesta detalla el alquiler, los extras, la aportación PLASTY y el total con IVA." },
                BOOKING_FAQ,
        CANCEL_FAQ,
        { q: "¿Se puede hacer un team building en la finca?", a: "Sí. Podéis combinar la reunión con una comida y una actividad para el equipo. La más habitual es el pickleball: 3 pistas durante 2 horas, con iniciación si no habéis jugado nunca, pelotas incluidas y palas de alquiler aparte. Se contrata como servicio adicional." },
        { q: "¿Cuántas personas caben en una reunión?", a: "En mesa conjunta, de 12 a 14 personas; con mesas en U, de 16 a 20; y en formato teatro, sin mesas, 45. En el exterior, hasta 70 personas según el formato." },
        { q: "¿La sala tiene calefacción y aire acondicionado?", a: "Sí, las dos cosas." },
        { q: "¿Dónde está la finca?", a: LOCATION },
        { q: "¿Se puede aparcar?", a: PARKING },
        { q: "¿Qué pasa si llueve?", a: RAIN },
        { q: "¿Podemos visitar la finca antes?", a: "Sí, y os lo recomendamos. En la visita veréis los espacios y podremos ajustar la propuesta. El día y la hora los acordamos con vosotros." },
      ],
    },
    closing: {
      title: "La mejor forma de decidir es ver la finca.",
      body: "Os enseñamos los espacios y pensamos juntos cómo sería vuestra jornada.",
      photo: P.terraza,
      crossLink: { label: "¿Celebráis algo con el equipo? Eventos y celebraciones", url: "/eventos" },
    },
  },

  eventos: {
    formSlug: "eventos",
    primaryCta: VISIT_CTA,
    secondaryCta: PRICE_CTA,
    ways: "Podéis reservar el espacio y traer a vuestros proveedores, o dejar que os ayudemos a organizar la celebración: acordamos el alcance y el presupuesto de cada servicio antes de contratarlo.",
    value: {
      eyebrow: "Eventos y celebraciones",
      title: "Celebrad a vuestra manera.",
      paragraphs: [
        "Lo que queda de una celebración es haber tenido cerca a los vuestros, sin prisas, y una sobremesa que nadie quiere terminar.",
        "En esta casa familiar de los años sesenta podéis recibir a los invitados en el jardín, compartir mesa en la terraza o preparar la celebración en el salón. Os ayudamos a elegir el montaje según la fecha, el número de invitados y lo que tengáis en mente.",
      ],
      photo: P.banquete,
    },
    modes: {
      title: "Dos maneras de preparar vuestra celebración",
      photo: P.banquete,
      items: [
        {
          title: "Reservar el espacio",
          audience: "Para quienes prefieren organizarla por su cuenta.",
          body: "Disponéis de los espacios acordados y os encargáis de la celebración y de sus proveedores.",
          ctaLabel: "Quiero reservar el espacio",
          preference: "reservar_espacio",
        },
        {
          title: "Diseñar una experiencia a medida",
          audience: "Para quienes quieren disfrutar más del día.",
          body: CUSTOM_BODY,
          ctaLabel: "Quiero diseñar mi celebración",
          preference: "experiencia_medida",
        },
      ],
    },
    formats: {
      title: "¿Qué os gustaría celebrar?",
      items: [
        { title: "Cumpleaños y encuentros", body: "Un cumpleaños, un aniversario, una jubilación o una comida con amigos o familia. Podéis empezar con un aperitivo en el jardín y seguir con una comida en la terraza o en el salón." },
        { title: "Celebraciones familiares", body: "Baby showers, revelaciones del sexo del bebé, bautizos y comuniones. Os ayudamos a preparar el espacio para el momento principal y a elegir dónde compartir un aperitivo, una merienda o una comida." },
        { title: "Bodas", body: "Si estáis preparando una boda íntima o queréis celebrarla con los vuestros, venid a conocer la finca. En la visita veremos cómo encajan la ceremonia, el aperitivo y la comida según el número de invitados y la época del año." },
      ],
      note: "¿Ya tenéis un plan en mente? Contadnos qué celebráis y os recomendaremos cómo aprovechar la finca.",
      photo: P.catering,
    },
    spaces: {
      title: "Espacios y configuraciones",
      intro: "Os ayudamos a elegir los espacios y el montaje según la fecha, el número de invitados y vuestra idea.",
      items: [
        { title: "Salón y cocina", body: "Para celebrar en el interior, con comida sentada cómoda hasta 40 personas en 5 mesas de 8. Cocina incluida, disponible para preparar vuestra comida o para uso del catering contratado.", photo: P.comedorMontado },
        { title: "Terraza y chill-out", body: "Para recibir a los invitados, compartir mesa al aire libre y alargar la sobremesa.", photo: P.terraza },
        { title: "Jardín y zona exterior", body: "Para el aperitivo, la ceremonia o los momentos que piden espacio y aire libre, hasta 70 personas según el formato.", photo: P.ceremonia },
        { title: "Piscina y barbacoa", body: "Piscina exterior sin climatizar y barbacoa con utensilios básicos; el grupo trae los alimentos y el combustible. Confirmamos los usos disponibles para vuestra fecha al preparar la propuesta.", photo: P.piscina },
      ],
    },
    customization: {
      title: "Servicios opcionales",
      body: "Preparad el encuentro a vuestro gusto, según disponibilidad y presupuesto.",
      items: [
        { title: "Catering coordinado", body: "Una propuesta con nuestros colaboradores, presupuestada aparte." },
        { title: "Paella o fideuá", body: "A propuesta de nuestros colaboradores." },
        { title: "Fotografía y vídeo", body: "Para los momentos que queráis recordar." },
        { title: "Experiencia de pickleball", body: PICKLEBALL_BODY },
        { title: "Tiempo adicional de montaje y decoración", body: "Contratado antes y según disponibilidad." },
        { title: "Carpas", body: "Con coste adicional y según disponibilidad." },
      ],
      note: CATERING_NOTE,
    },
    capacities: capacities("Capacidades según el montaje"),
    practical: {
      title: "Información práctica",
      items: [
        { label: "Horario habitual", value: HOURS },
        { label: "Duración", value: DURATION },
        { label: "Comida y bebida", value: CATERING_NOTE },
        { label: "Jardín, piscina y barbacoa", value: "Jardín y zonas exteriores, piscina sin climatizar y barbacoa con utensilios básicos. Confirmamos los usos disponibles para vuestra fecha en la propuesta." },
        { label: "Uso de los espacios", value: "Privado para vuestro grupo, en los espacios contratados, respetando los horarios, las instalaciones y el entorno residencial." },
        { label: "Si llueve", value: RAIN },
        { label: "Aparcamiento y accesibilidad", value: PARKING },
        { label: "Al terminar", value: CLEANUP },
      ],
    },
    price: {
      title: "Precios orientativos",
      body: "Dependen de la modalidad, el día, la duración y los servicios que queráis añadir. Contadnos qué celebráis y os enviaremos una orientación.",
      ctaLabel: PRICE_CTA,
    },
    stories: {
      eyebrow: "Celebraciones reales",
      title: "Lo que cuentan quienes ya han celebrado aquí",
      case: {
        title: "Los 60 de Antonio",
        body: "Una celebración con pickleball, aperitivo, comida y chocolatada, compartida con familiares y amigos.",
        quote: "Siempre proponiendo actividades y sugerencias para hacer del evento algo inolvidable... como así fue.",
        author: "Antonio Martínez · Celebración de los 60 años",
        photos: { main: P.antonio60, secondary: [P.antonioPickleball, P.comedorMontado], band: P.antonioGrupo },
      },
      review: {
        quote: "Superó nuestras expectativas y estamos seguros de que volveremos.",
        author: "Alexandra M.",
        context: "Celebración para 60 personas",
        fragments: [
          "El espacio es perfecto para que todos pudiéramos estar viéndonos.",
          "…gran trato personal y profesional de sus propietarios, fueron muy facilitadores, súper amables y atentos.",
          "La cantidad de recursos que ofrecen para una celebración de 60 personas es insuperable.",
        ],
        photo: P.alexandra,
      },
    },
    plasty: {
      heading: "Cada celebración deja huella, también fuera de la finca.",
      body: "Las aportaciones PLASTY ayudan a financiar la recuperación y el reciclaje de plástico. En vuestra propuesta veréis cómo se aplica a la celebración.",
    },
    steps: {
      title: "Cómo funciona",
      items: [
        { title: "Contadnos qué queréis celebrar", body: "Con la fecha orientativa, el número aproximado de invitados y el horario que tenéis en mente podemos orientaros." },
        { title: "Recibid una propuesta y venid a conocer la finca", body: "Os recomendamos un formato y un montaje. En la visita veréis dónde recibiríais a los invitados y cómo quedaría preparado el espacio." },
        { title: "Confirmad la celebración", body: "Acordamos horario, espacios, servicios y, cuando haga falta, la alternativa si llueve." },
      ],
    },
    faq: {
      title: "Preguntas frecuentes",
      items: [
        { q: "¿Cuántas personas pueden venir?", a: "En los exteriores, hasta 70 personas según el formato. En el interior, 40 personas cómodas en comida sentada (5 mesas de 8). Con el número aproximado de invitados os diremos qué configuración encaja y qué alternativa cubierta sería viable." },
        { q: "¿Podemos traer nuestra comida o un catering?", a: "Sí. Podéis traer vuestra comida y bebida, contratar un catering externo o dejar que coordinemos una propuesta con nuestros colaboradores, que se presupuesta aparte. La cocina está incluida." },
        { q: "¿Se puede usar la piscina?", a: "Sí. La cuidamos todo el año, pero es exterior y no está climatizada, así que se disfruta sobre todo con buen tiempo. Es pequeña y la vigilancia corre a cargo de vuestro grupo: si vienen niños, tiene que haber siempre un adulto pendiente de ellos." },
        { q: "¿Hasta qué hora puede haber música?", a: "El horario habitual es de 9:00 a 20:00 h. La música y los equipos de sonido terminan, como máximo, a las 19:30 h." },
        { q: "¿Dónde está la finca?", a: LOCATION },
        { q: "¿Se puede aparcar?", a: PARKING },
        { q: "¿Qué pasa si llueve?", a: RAIN },
        { q: "¿Cuánto tiempo podemos reservar?", a: "Trabajamos con modalidades de 4 y 8 horas, con acceso 30 minutos antes para los preparativos básicos. Si necesitáis más tiempo para decorar o montar, se contrata antes y según disponibilidad." },
        { q: "¿Cómo se calcula el precio?", a: "Depende de la modalidad, el día, la duración y los servicios que queráis añadir. En la propuesta detallamos el alquiler, los extras, la aportación PLASTY y el total con IVA." },
                BOOKING_FAQ,
        CANCEL_FAQ,
      ],
    },
    closing: {
      title: "¿Cómo os imagináis vuestra celebración?",
      body: "Decidnos la fecha, cuántas personas seréis y qué tenéis en mente. Os propondremos un montaje y, si os encaja, concertamos una visita.",
      photo: P.aperitivo,
      crossLink: { label: "¿Organizáis algo para vuestra empresa? Jornadas profesionales", url: "/empresas" },
    },
  },
};
