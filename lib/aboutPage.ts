/**
 * «Sobre nosotros» (27/12/2026). Adapta los textos públicos de
 * csrbellaterra.com (inicio, quiénes somos y eventos) y de la antigua
 * /nuestra-historia. La casa es de 1964 y los hermanos son Luis, Toni y Rosa
 * (confirmado por dirección el 27/12/2026).
 */
export const ABOUT_PAGE = {
  hero: {
    eyebrow: "Sobre nosotros",
    title: ["Una finca familiar,", "abierta a los demás."],
    body: "Somos la familia Riba. Abrimos nuestra casa de Bellaterra a equipos y celebraciones que buscan un lugar propio, a 20 minutos de Barcelona.",
  },
  story: {
    eyebrow: "De dónde venimos",
    title: ["La casa de", "siempre, desde 1964."],
    paragraphs: [
      "Bellaterra Conecta nace en la finca familiar de los hermanos Luis, Toni y Rosa Riba, un lugar donde la naturaleza, la salud y el deporte siempre han sido importantes.",
      "Somos la primera generación que ha decidido abrirla y darle un propósito nuevo. Hoy vienen equipos a trabajar con calma, familias a celebrar y amigos a pasar el día.",
    ],
  },
  today: {
    eyebrow: "Qué encontraréis",
    title: ["Todo en", "la misma casa."],
    items: [
      { title: "Las mejores vistas de Bellaterra", body: "El Vallès a vuestros pies, desde la terraza, el jardín y los ventanales del salón." },
      { title: "Jardín, piscina y barbacoa", body: "Espacio al aire libre para comer, descansar y quedarse un rato más." },
      { title: "Pistas de pickleball", body: "Una actividad fácil de aprender y divertida para cualquier grupo." },
    ],
  },
  csr: {
    eyebrow: "CSR Bellaterra",
    title: ["Reunirse también", "puede hacer bien."],
    paragraphs: [
      "La finca es también la casa de CSR Bellaterra, nuestra asociación dedicada a la neutralidad plástica. CSR significa responsabilidad social corporativa.",
      "Junto a Corsair Group International ayudamos a empresas, particulares y organizaciones a reducir y compensar su huella de plástico. Por eso cada jornada y cada celebración incorpora una aportación PLASTY.",
    ],
    link: { label: "Ver el impacto PLASTY", url: "/impacto" },
  },
  /** Datos ya publicados en /empresas y /eventos: si cambian allí, cambiar aquí. */
  facts: {
    eyebrow: "En pocas palabras",
    title: ["Bellaterra Conecta,", "de un vistazo."],
    intro:
      "Bellaterra Conecta es una finca familiar privada en Bellaterra (Cerdanyola del Vallès), a unos 20 minutos de Barcelona. Se alquila para jornadas de empresa, reuniones, formaciones y celebraciones privadas.",
    items: [
      { label: "Dónde", value: "Carrer Enric Losantos, 4, 08193 Bellaterra, Barcelona" },
      { label: "Para cuántos", value: "Hasta 70 personas en el exterior y 40 sentadas a comer en el salón" },
      { label: "Para trabajar", value: "De 12 a 20 personas en mesa y 45 en formato teatro" },
      { label: "Horario", value: "De 9:00 a 20:00 h, en modalidades de 4 u 8 horas" },
      { label: "En la finca", value: "Salón, cocina, terraza, jardín, piscina en temporada, barbacoa y 3 pistas de pickleball" },
      { label: "La comida", value: "Podéis traerla, contratar un catering o pedirnos que lo coordinemos" },
    ],
  },
  gallery: { eyebrow: "Galería", title: ["La finca,", "en imágenes."] },
  closing: { title: ["Venid a", "conocernos."], body: "Contadnos qué queréis organizar y os enseñamos la casa.", cta: "Cuéntanos tu idea" },
} as const;
