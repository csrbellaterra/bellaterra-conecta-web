import type { FormDoc, FormQuestion } from "@/types/content";

/**
 * Formulario comercial V3 (Fase 3): una sola definición para las dos
 * experiencias (Jornadas profesionales y Eventos y celebraciones) y las dos
 * intenciones (presupuesto orientativo y visita), en vez de cuatro
 * formularios. Vive en el código —y no en Sanity— para que el cliente y el
 * servidor validen exactamente las mismas preguntas.
 *
 * Cualificación BANT simplificada: necesidad (tipo, servicios, comentarios),
 * plazo (fecha), presupuesto (opcional, con «Todavía no lo sé»).
 * La autoridad de decisión se completa en la llamada comercial.
 */

export type CommercialExperience = "empresas" | "eventos";
export type CommercialIntent = "presupuesto" | "visita";
/** Formularios que viven en el código: las dos experiencias y la consulta general de /contacto. */
export type CodeFormSlug = CommercialExperience | "consulta";

export const COMMERCIAL_SLUGS: CommercialExperience[] = ["empresas", "eventos"];
export const isCommercialSlug = (slug: string): slug is CommercialExperience => (COMMERCIAL_SLUGS as string[]).includes(slug);
export const isCodeFormSlug = (slug: string): slug is CodeFormSlug => slug === "consulta" || isCommercialSlug(slug);
export const normalizeIntent = (value?: string): CommercialIntent => (value === "visita" ? "visita" : "presupuesto");

/** Pregunta del formulario único (D-21) que decide la intención: visita o primero una orientación de precio. */
export const INTENT_QUESTION_ID = "intencion";

export const EXPERIENCE_LABELS: Record<CodeFormSlug, string> = {
  empresas: "Jornadas profesionales",
  eventos: "Eventos y celebraciones",
  consulta: "Otra consulta",
};
export const INTENT_LABELS: Record<CommercialIntent, string> = {
  presupuesto: "Presupuesto orientativo",
  visita: "Visita a la finca",
};

const opts = (list: [string, string][]) => list.map(([value, label]) => ({ value, label }));
const q = (question: Omit<FormQuestion, "required"> & { required?: boolean }): FormQuestion => ({ required: false, width: "full", ...question });
const onlyIfVisit = { dependsOnQuestionId: INTENT_QUESTION_ID, condition: "equals" as const, value: "visita" };

/** Los valores internos se conservan (hoja Leads); solo cambian las etiquetas. */
const TYPES: Record<CommercialExperience, [string, string][]> = {
  empresas: [
    ["reunion_formacion", "Reunión o formación"],
    ["manana_equipo_comida", "Media jornada con comida"],
    ["jornada_completa", "Jornada completa"],
    ["otro", "Otro formato"],
  ],
  eventos: [
    ["cumpleanos_encuentro", "Cumpleaños o encuentro"],
    ["celebracion_familiar", "Celebración familiar"],
    ["boda", "Boda"],
    ["celebracion_empresa", "Celebración de empresa"],
    ["otro", "Otra celebración"],
  ],
};

/** Títulos de las pantallas que reúnen varios datos en la ventana de solicitud. */
export const GROUP_TITLES: Record<string, string> = { persona: "¿Con quién hablamos?", contacto: "¿Cómo te localizamos?" };

const contactQuestions = (step: number, { company = false, origin = false } = {}): FormQuestion[] => [
  q({ id: "nombre", type: "shortText", step, group: "persona", label: "Nombre y apellidos", required: true }),
  ...(company ? [q({ id: "empresa", type: "shortText", step, group: "persona", label: "Empresa", helpText: "Opcional." })] : []),
  ...(origin ? [q({ id: "localidad", type: "shortText", step, group: "persona", label: "¿De dónde eres?", placeholder: "Ej.: Sabadell", helpText: "Opcional." })] : []),
  q({ id: "email", type: "email", step, group: "contacto", width: "half", label: "Email", required: true }),
  q({ id: "telefono", type: "phone", step, group: "contacto", width: "half", label: "Teléfono", placeholder: "Para llamarte y avanzar", required: true }),
];

/**
 * Formulario único «Cuéntanos tu idea» (D-21, 20/12/2026). Dos pasos:
 * la idea (formato, fecha, personas, duración y qué prefieres hacer
 * primero) y el contacto. La orientación de precio no exige visita.
 */
export function buildCommercialForm(experience: CodeFormSlug): FormDoc {
  if (experience === "consulta") {
    return {
      slug: "consulta",
      title: EXPERIENCE_LABELS.consulta,
      active: true,
      submitLabel: "Enviar consulta",
      questions: [
        q({
          id: "motivo",
          type: "singleChoice",
          step: 1,
          label: "Motivo de la consulta",
          required: true,
          options: opts([
            ["informacion", "Información general"],
            ["accesibilidad", "Accesibilidad"],
            ["colaboracion", "Colaboración"],
            ["otro", "Otro motivo"],
          ]),
        }),
        q({ id: "mensaje", type: "longText", step: 1, label: "Tu consulta", required: true }),
        ...contactQuestions(1),
      ],
      successTitle: "Gracias por escribirnos",
      successText: "Hemos recibido tu consulta y te responderemos lo antes posible.",
    };
  }

  const isCompany = experience === "empresas";
  const questions: FormQuestion[] = [
    // Paso 1 · La idea
    q({ id: "tipo_encuentro", type: "singleChoice", step: 1, label: isCompany ? "¿Qué tipo de jornada tenéis en mente?" : "¿Qué queréis celebrar?", required: true, options: opts(TYPES[experience]) }),
    q({ id: "fecha", type: "date", step: 1, label: "Fecha", helpText: "Si dudas entre varias, elige la que mejor te vaya.", unknownLabel: "Todavía no lo sé", required: true }),
    q({
      id: "num_personas",
      type: "singleChoice",
      step: 1,
      label: "Número aproximado de personas",
      required: true,
      options: opts([
        ["hasta_15", "Hasta 15"],
        ["16_30", "16 – 30"],
        ["31_45", "31 – 45"],
        ["46_70", "46 – 70"],
        ["no_se", "Todavía no lo sé"],
      ]),
    }),
    q({
      id: "duracion",
      type: "singleChoice",
      step: 1,
      label: "Duración prevista",
      options: opts([
        ["4h", "Unas 4 horas"],
        ["8h", "Unas 8 horas"],
        ["no_se", "Todavía no lo sé"],
      ]),
    }),
    q({
      id: INTENT_QUESTION_ID,
      type: "singleChoice",
      step: 1,
      label: "¿Qué prefieres hacer primero?",
      required: true,
      options: opts([
        ["visita", "Visitar la finca"],
        ["presupuesto", "Recibir primero una orientación de precio"],
      ]),
    }),
    q({
      id: "fecha_visita",
      type: "shortText",
      step: 1,
      label: "¿Cuándo te vendría bien venir?",
      placeholder: "Ej.: entre semana por la tarde",
      helpText: "Opcional y orientativo: te llamaremos para acordarlo.",
      conditionalLogic: onlyIfVisit,
    }),
    // Paso 2 · Contacto
    ...contactQuestions(2, { company: isCompany, origin: true }),
    // Un toque y casi al final: no frena a quien ya ha dejado sus datos.
    q({
      id: "como_conocido",
      type: "singleChoice",
      step: 2,
      label: "¿Dónde nos has conocido?",
      options: opts([
        ["google", "Google"],
        ["ia", "ChatGPT u otra IA"],
        ["instagram", "Instagram"],
        ["recomendacion", "Me lo han recomendado"],
        ["portal", "Venuu u otro portal"],
        ["ya_he_venido", "Ya he estado en la finca"],
        ["otro", "Otro"],
      ]),
    }),
    q({ id: "mensaje", type: "longText", step: 2, label: "Comentarios", placeholder: "Programa, accesibilidad, alergias, lo que quieras contarnos…" }),
  ];

  return {
    slug: experience,
    title: EXPERIENCE_LABELS[experience],
    active: true,
    submitLabel: "Enviar solicitud",
    questions,
    steps: [
      { step: 1, title: "Tu idea" },
      { step: 2, title: "Contacto" },
    ],
  };
}

export const COMMERCIAL_INTRO: Record<CommercialIntent, Record<CommercialExperience, { eyebrow: string; title: string; text: string }>> = {
  presupuesto: {
    empresas: { eyebrow: "Jornadas profesionales", title: "Solicitar presupuesto orientativo", text: "Cuéntanos cómo imagináis la jornada. Te llamaremos para entender lo que necesitáis y prepararte una orientación de precio." },
    eventos: { eyebrow: "Eventos y celebraciones", title: "Solicitar presupuesto orientativo", text: "Cuéntanos qué queréis celebrar. Te llamaremos para conocer los detalles y prepararte una orientación de precio." },
  },
  visita: {
    empresas: { eyebrow: "Jornadas profesionales", title: "Visitar la finca", text: "Ven a ver dónde trabajaríais, comeríais y haríais las pausas. Te llamaremos para acordar el día y la hora." },
    eventos: { eyebrow: "Eventos y celebraciones", title: "Visitar la finca", text: "Ven a ver dónde recibiríais a los invitados y cómo quedaría el espacio. Te llamaremos para acordar el día y la hora." },
  },
};
