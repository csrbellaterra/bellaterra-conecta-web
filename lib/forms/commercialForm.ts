import type { FormDoc, FormQuestion } from "@/types/content";

/**
 * Formulario comercial V3 (Fase 3): una sola definición para las dos
 * experiencias (Jornadas profesionales y Eventos y celebraciones) y las dos
 * intenciones (presupuesto orientativo y visita), en vez de cuatro
 * formularios. Vive en el código —y no en Sanity— para que el cliente y el
 * servidor validen exactamente las mismas preguntas.
 *
 * Cualificación BANT simplificada: necesidad (tipo, servicios, comentarios),
 * plazo (fecha aproximada), presupuesto (opcional, con «Todavía no lo sé»).
 * La autoridad de decisión se completa en la llamada comercial.
 */

export type CommercialExperience = "empresas" | "eventos";
export type CommercialIntent = "presupuesto" | "visita";

export const COMMERCIAL_SLUGS: CommercialExperience[] = ["empresas", "eventos"];
export const isCommercialSlug = (slug: string): slug is CommercialExperience => (COMMERCIAL_SLUGS as string[]).includes(slug);
export const normalizeIntent = (value?: string): CommercialIntent => (value === "visita" ? "visita" : "presupuesto");

export const EXPERIENCE_LABELS: Record<CommercialExperience, string> = {
  empresas: "Jornadas profesionales",
  eventos: "Eventos y celebraciones",
};
export const INTENT_LABELS: Record<CommercialIntent, string> = {
  presupuesto: "Presupuesto orientativo",
  visita: "Visita a la finca",
};

const opts = (list: [string, string][]) => list.map(([value, label]) => ({ value, label }));
const q = (question: Omit<FormQuestion, "required"> & { required?: boolean }): FormQuestion => ({ required: false, width: "full", ...question });
const onlyFor = (intent: CommercialIntent) => ({ dependsOnQuestionId: "ctaSource", condition: "equals" as const, value: intent });

const TYPES: Record<CommercialExperience, [string, string][]> = {
  empresas: [
    ["reunion_formacion", "Reunión o formación"],
    ["manana_equipo_comida", "Mañana de equipo con comida"],
    ["jornada_completa", "Jornada completa"],
    ["otro", "Otro formato"],
  ],
  eventos: [
    ["cumpleanos_encuentro", "Cumpleaños o encuentro"],
    ["celebracion_familiar", "Celebración familiar"],
    ["boda", "Boda"],
    ["otro", "Otra celebración"],
  ],
};

const SERVICES: Record<CommercialExperience, [string, string][]> = {
  empresas: [
    ["coffee_break", "Coffee break"],
    ["comida_catering", "Comida o catering"],
    ["pickleball", "Pickleball"],
    ["actividades", "Otras actividades"],
    ["foto_video", "Fotografía y vídeo"],
  ],
  eventos: [
    ["catering", "Catering coordinado"],
    ["paella_fideua", "Paella o fideuá"],
    ["pickleball", "Pickleball"],
    ["carpas", "Carpas"],
    ["foto_video", "Fotografía y vídeo"],
    ["mas_tiempo", "Más tiempo para decorar"],
  ],
};

const BUDGET: [string, string][] = [
  ["hasta_500", "Hasta 500 €"],
  ["500_1000", "500 – 1.000 €"],
  ["1000_2000", "1.000 – 2.000 €"],
  ["mas_2000", "Más de 2.000 €"],
  ["no_se", "Todavía no lo sé"],
];

export function buildCommercialForm(experience: CommercialExperience): FormDoc {
  const isCompany = experience === "empresas";
  const questions: FormQuestion[] = [
    // Paso 1 · El encuentro
    q({ id: "tipo_encuentro", type: "singleChoice", step: 1, label: isCompany ? "¿Qué tipo de jornada tenéis en mente?" : "¿Qué queréis celebrar?", required: true, options: opts(TYPES[experience]) }),
    q({ id: "fecha", type: "shortText", step: 1, label: "Fecha aproximada", placeholder: "Ej.: un viernes de marzo", unknownLabel: "Todavía no lo sé", required: true }),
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
        ["mas_70", "Más de 70"],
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
      id: "preferencia",
      type: "singleChoice",
      step: 1,
      label: "¿Cómo os gustaría organizarlo?",
      options: opts([
        ["reservar_espacio", "Reservar el espacio"],
        ["experiencia_medida", "Experiencia a medida"],
        ["valorando", "Todavía no lo hemos decidido"],
      ]),
    }),
    // Paso 2 · Detalles
    q({ id: "servicios", type: "multiSelect", step: 2, label: "Servicios adicionales que os interesan", helpText: "Opcional. Puedes marcar varios.", options: opts(SERVICES[experience]) }),
    q({ id: "presupuesto", type: "select", step: 2, label: "Presupuesto aproximado", helpText: "Opcional. Nos ayuda a proponer lo que mejor encaja.", options: opts(BUDGET) }),
    q({
      id: "fecha_visita",
      type: "shortText",
      step: 2,
      label: "¿Qué días u horarios os vendrían bien para la visita?",
      placeholder: "Ej.: martes o jueves por la tarde",
      helpText: "Es orientativo: te llamaremos para acordarla según disponibilidad.",
      conditionalLogic: onlyFor("visita"),
    }),
    q({ id: "mensaje", type: "longText", step: 2, label: "Comentarios o necesidades especiales", placeholder: "Programa, accesibilidad, alergias, lo que quieras contarnos…" }),
    // Paso 3 · Contacto
    q({ id: "nombre", type: "shortText", step: 3, label: "Nombre y apellidos", required: true }),
    ...(isCompany ? [q({ id: "empresa", type: "shortText", step: 3, label: "Empresa" })] : []),
    q({ id: "email", type: "email", step: 3, width: "half", label: "Email", required: true }),
    q({ id: "telefono", type: "phone", step: 3, width: "half", label: "Teléfono", placeholder: "Para llamarte y avanzar", required: true }),
  ];

  return {
    slug: experience,
    title: EXPERIENCE_LABELS[experience],
    active: true,
    submitLabel: "Enviar solicitud",
    questions,
    steps: [
      { step: 1, title: isCompany ? "La jornada" : "La celebración" },
      { step: 2, title: "Detalles" },
      { step: 3, title: "Contacto" },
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
