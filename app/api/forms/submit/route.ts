import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";

import { AirtableConfigError, createAirtableSubmission, type SubmissionRecord } from "@/lib/forms/airtable";
import { buildCommercialForm, EXPERIENCE_LABELS, INTENT_LABELS, INTENT_QUESTION_ID, isCodeFormSlug, isCommercialSlug, normalizeIntent, type CodeFormSlug } from "@/lib/forms/commercialForm";
import { createSheetsLead, isSheetsConfigured, type LeadPayload } from "@/lib/forms/sheets";
import { checkRateLimit } from "@/lib/forms/rateLimit";
import { getForm } from "@/lib/content";
import type { FormQuestion } from "@/types/content";

export const runtime = "nodejs";

/**
 * Endpoint server-side único para todos los formularios V2 (ver
 * sanity/schemaTypes/documents/form.ts y el motor de formularios en
 * components/forms). Nunca se escribe a Airtable directamente desde
 * el navegador.
 *
 * Protecciones: honeypot anti-spam, rate limiting básico por IP,
 * validación server-side con Zod + validación dinámica contra la
 * definición REAL del formulario en Sanity (no basta con la
 * validación del navegador — "no confiar en datos enviados por
 * navegador"), y consentimiento de privacidad obligatorio y separado
 * del consentimiento de marketing (que nunca viene premarcado).
 *
 * Fase 3 (V3): los formularios comerciales (empresas, eventos) se validan
 * contra la definición del código (lib/forms/commercialForm.ts) y se
 * guardan en Google Sheets (Apps Script firmado, lib/forms/sheets.ts).
 * Con Sheets configurado, TODAS las solicitudes van solo a Sheets, sin
 * respaldo a Airtable: si falla, el usuario recibe un error y puede
 * reintentar (el mismo submissionId evita filas duplicadas). El código de
 * Airtable se conserva solo para entornos sin Sheets (formularios antiguos)
 * hasta completar la transición. Solo se responde ok con la solicitud guardada.
 */

const answerSchema = z.object({
  questionId: z.string().min(1),
  questionLabel: z.string().min(1),
  // La respuesta puede ser texto, número, booleano o una lista
  // (multiSelect/optionCards) — se serializa tal cual a answersJson.
  answer: z.union([z.string(), z.number(), z.boolean(), z.array(z.string())]),
});

/** Metadata de origen/seguimiento (Fase 6), estructurada aparte de `answers` — nunca se muestra al usuario ni depende de un campo de texto libre. */
const trackingSchema = z.object({
  ctaSource: z.string().optional(),
  eventId: z.string().optional(),
  eventTitle: z.string().optional(),
  eventDate: z.string().optional(),
  utmSource: z.string().optional(),
  utmMedium: z.string().optional(),
  utmCampaign: z.string().optional(),
  sourceUrl: z.string().optional(),
});

const submitSchema = z.object({
  formSlug: z.string().min(1),
  formTitle: z.string().optional(),
  pageSource: z.string().optional(),
  answers: z.array(answerSchema).min(1),
  tracking: trackingSchema.optional().default({}),
  privacyAccepted: z.literal(true, {
    errorMap: () => ({ message: "Confirma que has leído la Política de privacidad." }),
  }),
  marketingAccepted: z.boolean().optional().default(false),
  // Campo honeypot: un campo invisible para personas, atractivo para
  // bots. Debe llegar vacío siempre. El nombre es deliberadamente
  // "genérico" para no delatar su propósito a bots simples.
  website: z.string().max(0, "Solicitud rechazada.").optional().default(""),
  /** Generado en el navegador una vez por formulario: los reintentos no duplican filas. */
  submissionId: z.string().uuid().optional(),
  /** Milisegundos desde que se abrió el formulario (antispam básico). */
  elapsedMs: z.number().optional(),
});

/** Simulador de desarrollo: identificadores ya recibidos (un reintento con el mismo id no cuenta dos filas). */
const simulatedIds = new Set<string>();

/** Por debajo de este tiempo, el envío se anota en el log como posible automatizado (nunca se descarta). */
const MIN_FILL_MS = 2500;

/** Ids de pregunta habituales (ver los FORM_* definidos en scripts/create-forms.ts) usados para rellenar las columnas de conveniencia de Airtable. Todas las respuestas, mapeadas o no, quedan siempre en answersJson. */
const FIELD_ALIASES: Record<string, string[]> = {
  name: ["nombre", "name"],
  email: ["email", "correo"],
  phone: ["telefono", "teléfono", "phone"],
  company: ["empresa", "company"],
  eventDate: ["fecha", "fecha_aproximada", "fecha_entrada", "date"],
  peopleCount: ["num_personas", "numero_personas", "número_personas", "num_participantes", "num_huespedes", "num_jugadores", "peoplecount"],
  message: ["mensaje", "message"],
};

function normalizeId(id: string): string {
  return id
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "");
}

function findAnswerByAliases(
  answers: z.infer<typeof answerSchema>[],
  aliases: string[]
): string | undefined {
  const match = answers.find((a) => aliases.includes(normalizeId(a.questionId)));
  if (!match) return undefined;
  return Array.isArray(match.answer) ? match.answer.join(", ") : String(match.answer);
}

function findSelectedOptions(answers: z.infer<typeof answerSchema>[]): string | undefined {
  const arrays = answers.filter((a) => Array.isArray(a.answer)) as { answer: string[] }[];
  if (arrays.length === 0) return undefined;
  return arrays.flatMap((a) => a.answer).join(", ");
}

/**
 * Reimplementación server-side, deliberadamente pequeña, de la misma
 * lógica de visibilidad condicional que usa components/forms/
 * FormRenderer.tsx (isVisible). Debe evaluarse igual en los dos
 * sitios: si una pregunta está oculta por lógica condicional, no debe
 * exigirse aquí tampoco, aunque el cliente ya la haya ocultado.
 */
function isQuestionVisible(
  question: FormQuestion,
  answersByQuestionId: Map<string, z.infer<typeof answerSchema>["answer"]>,
  ctaSource?: string
): boolean {
  const cond = question.conditionalLogic;
  if (!cond?.dependsOnQuestionId) return true;
  // "ctaSource": depende de la intención del contacto (ver CTA_SOURCE_DEPENDENCY en FormRenderer).
  const dependsValue = cond.dependsOnQuestionId === "ctaSource" ? ctaSource ?? "" : answersByQuestionId.get(cond.dependsOnQuestionId);
  const compareValue = cond.value ?? "";

  if (cond.condition === "contains") {
    if (Array.isArray(dependsValue)) return dependsValue.includes(compareValue);
    return String(dependsValue ?? "").includes(compareValue);
  }

  const currentAsString = Array.isArray(dependsValue) ? dependsValue.join(",") : String(dependsValue ?? "");
  const matches = currentAsString === compareValue;
  return cond.condition === "notEquals" ? !matches : matches;
}

function isValueEmpty(value: z.infer<typeof answerSchema>["answer"] | undefined): boolean {
  if (value === undefined || value === null) return true;
  if (Array.isArray(value)) return value.length === 0;
  if (typeof value === "boolean") return false;
  return String(value).trim().length === 0;
}

/**
 * Valida las respuestas recibidas contra la definición REAL del
 * formulario cargada desde Sanity — required, email, teléfono básico,
 * número >= 1, fecha válida, opciones permitidas, y respeta las
 * preguntas ocultas por lógica condicional (nunca se exigen). Nunca
 * confía en que el navegador ya haya validado esto.
 */
function validateAnswersAgainstForm(
  questions: FormQuestion[],
  answers: z.infer<typeof answerSchema>[],
  ctaSource?: string
): string[] {
  const errors: string[] = [];
  const byId = new Map(answers.map((a) => [a.questionId, a.answer]));

  for (const question of questions) {
    if (!isQuestionVisible(question, byId, ctaSource)) continue;
    const value = byId.get(question.id);
    const empty = isValueEmpty(value);

    if (question.required && empty) {
      errors.push(`"${question.label}" es obligatorio.`);
      continue;
    }
    if (empty) continue;

    if (question.type === "email" && typeof value === "string" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
      errors.push(`"${question.label}" no es un email válido.`);
    }

    if (question.type === "phone" && typeof value === "string" && !/^[+\d][\d\s()-]{5,19}$/.test(value.trim())) {
      errors.push(`"${question.label}" no es un teléfono válido.`);
    }

    if ((question.type === "number" || question.type === "peopleCount") && (typeof value === "string" || typeof value === "number")) {
      const num = Number(value);
      if (!Number.isFinite(num) || num < 1) {
        errors.push(`"${question.label}" debe ser un número igual o mayor que 1.`);
      }
    }

    if (question.type === "date" && typeof value === "string" && value !== question.unknownLabel && Number.isNaN(new Date(value).getTime())) {
      errors.push(`"${question.label}" no es una fecha válida.`);
    }

    if (question.type === "yesNo" && typeof value === "string" && !["yes", "no"].includes(value)) {
      errors.push(`"${question.label}" no es una opción válida.`);
    }

    const optionBased = ["select", "singleChoice", "multiSelect", "checkbox", "optionCards"];
    if (optionBased.includes(question.type) && question.options && question.options.length > 0) {
      const allowed = new Set(question.options.map((o) => o.value));
      const submitted = Array.isArray(value) ? value : [String(value)];
      if (submitted.some((v) => !allowed.has(v))) {
        errors.push(`"${question.label}" contiene una opción no permitida.`);
      }
    }
  }

  return errors;
}

export async function POST(request: NextRequest) {
  let json: unknown;
  try {
    json = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "JSON inválido." }, { status: 400 });
  }

  const parsed = submitSchema.safeParse(json);
  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, error: "Datos de formulario inválidos.", issues: parsed.error.flatten() },
      { status: 400 }
    );
  }

  const data = parsed.data;

  // Honeypot relleno => tratado como spam silenciosamente (no
  // revelamos al bot que fue detectado).
  if (data.website) {
    return NextResponse.json({ ok: true });
  }

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  const rateLimit = checkRateLimit(ip);
  if (!rateLimit.allowed) {
    return NextResponse.json(
      { ok: false, error: "Demasiadas solicitudes. Inténtalo de nuevo en unos minutos." },
      { status: 429, headers: rateLimit.retryAfterSeconds ? { "Retry-After": String(rateLimit.retryAfterSeconds) } : undefined }
    );
  }

  // Un envío muy rápido no se descarta (podría ser una persona con autocompletado): se registra y se anota.
  if (typeof data.elapsedMs === "number" && data.elapsedMs < MIN_FILL_MS) {
    console.warn(`[api/forms/submit] Envío rápido (${data.elapsedMs} ms) de ${data.formSlug}: se registra igualmente.`);
  }

  // Carga el formulario REAL desde Sanity y valida dinámicamente contra
  // su definición actual — nunca contra lo que el cliente cree que es
  // el formulario. Si el formulario no existe o está inactivo, se
  // rechaza el envío (evita que alguien reproduzca una petición a un
  // slug borrado/desactivado).
  const commercial = isCommercialSlug(data.formSlug);
  const codeForm = isCodeFormSlug(data.formSlug);
  const form = codeForm ? buildCommercialForm(data.formSlug as CodeFormSlug) : await getForm(data.formSlug);
  if (!form || form.active === false) {
    return NextResponse.json({ ok: false, error: "Este formulario ya no está disponible." }, { status: 404 });
  }

  // Formulario único (D-21): la intención la elige la persona en el propio formulario.
  if (commercial) {
    const chosen = data.answers.find((a) => a.questionId === INTENT_QUESTION_ID)?.answer;
    data.tracking.ctaSource = normalizeIntent(typeof chosen === "string" && chosen ? chosen : data.tracking.ctaSource);
  }
  if (data.formSlug === "consulta") data.tracking.ctaSource = "consulta";
  const validationErrors = validateAnswersAgainstForm(form.questions, data.answers, data.tracking.ctaSource);
  if (validationErrors.length > 0) {
    console.error("[api/forms/submit] Validación server-side falló:", validationErrors);
    return NextResponse.json({ ok: false, error: "Revisa los datos del formulario.", issues: validationErrors }, { status: 400 });
  }

  // Family Day: una solicitud nunca debe crearse sin evento
  // identificado de forma estructurada (eventId/eventTitle/eventDate
  // en `tracking`) — nunca basta con que el navegador ya lo validara.
  // El cliente ya deshabilita el envío en este caso (ver
  // FormRenderer), pero el servidor es quien lo hace cumplir de
  // verdad.
  if (data.formSlug === "family-day" && (!data.tracking.eventId || !data.tracking.eventTitle || !data.tracking.eventDate)) {
    return NextResponse.json(
      { ok: false, error: "Elige a qué Family Day te apuntas antes de enviar la solicitud." },
      { status: 400 }
    );
  }

  const submissionId = data.submissionId ?? crypto.randomUUID();
  const createdAt = new Date().toISOString();
  const answer = (aliases: string[]) => findAnswerByAliases(data.answers, aliases);

  const airtableRecord: SubmissionRecord = {
    submissionId,
    createdAt,
    formSlug: data.formSlug,
    formTitle: data.formTitle,
    pageSource: data.pageSource,
    status: "New",
    name: answer(FIELD_ALIASES.name),
    email: answer(FIELD_ALIASES.email),
    phone: answer(FIELD_ALIASES.phone),
    company: answer(FIELD_ALIASES.company),
    ctaSource: data.tracking.ctaSource,
    sourceUrl: data.tracking.sourceUrl,
    eventId: data.tracking.eventId,
    eventTitle: data.tracking.eventTitle,
    eventDate: data.tracking.eventDate || answer(FIELD_ALIASES.eventDate),
    peopleCount: answer(FIELD_ALIASES.peopleCount),
    selectedOptions: findSelectedOptions(data.answers),
    message: answer(FIELD_ALIASES.message),
    answersJson: JSON.stringify(data.answers),
    utmSource: data.tracking.utmSource,
    utmMedium: data.tracking.utmMedium,
    utmCampaign: data.tracking.utmCampaign,
    privacyAccepted: data.privacyAccepted,
    marketingAccepted: data.marketingAccepted,
  };

  const failed = () =>
    NextResponse.json(
      { ok: false, error: "No se ha podido registrar la solicitud. Inténtalo de nuevo en unos segundos." },
      { status: 502 }
    );

  // Simulador (20/12/2026): en desarrollo nunca se escribe en la hoja Leads ni
  // se envía el aviso por correo, salvo FORMS_REAL_SUBMIT=1. El registro
  // muestra lo que llegaría a Leads, sin datos personales. Producción no cambia.
  if (process.env.NODE_ENV === "development" && process.env.FORMS_REAL_SUBMIT !== "1") {
    const lead = buildLead(form.questions, data, submissionId, createdAt, commercial);
    const { name, email, phone, company, message, answersJson, sourceUrl, ...safe } = lead;
    void [name, email, phone, company, message, answersJson, sourceUrl];
    simulatedIds.add(submissionId);
    console.info(`[api/forms/submit] SIMULADOR · fila que llegaría a Leads (${simulatedIds.size} distintas en esta sesión):`, JSON.stringify(safe));
    return NextResponse.json({ ok: true, submissionId, intent: data.tracking.ctaSource, simulated: true });
  }

  // Google Sheets es el destino de todas las solicitudes nuevas, sin respaldo
  // silencioso: si falla, el usuario ve el error y reintenta con el mismo
  // submissionId (el Apps Script no duplica filas con un ID ya registrado).
  if (isSheetsConfigured()) {
    try {
      const result = await createSheetsLead(buildLead(form.questions, data, submissionId, createdAt, commercial));
      if (result.notified === false) {
        // La fila está guardada; el aviso por correo falló y queda anotado en la hoja.
        console.error(`[api/forms/submit] Solicitud ${submissionId} guardada en Sheets sin aviso por correo: ${result.notifyError ?? "sin detalle"}`);
      }
      return NextResponse.json({ ok: true, submissionId, intent: data.tracking.ctaSource });
    } catch (error) {
      console.error(`[api/forms/submit] Solicitud ${submissionId} NO guardada: Google Sheets falló.`, error);
      return failed();
    }
  }

  // Sin Sheets configurado, los formularios comerciales no tienen otro destino.
  if (codeForm) {
    console.error(`[api/forms/submit] Solicitud ${submissionId} NO guardada: Google Sheets no está configurado.`);
    return failed();
  }

  // Transición: solo en entornos sin Sheets configurado, los formularios antiguos
  // de Sanity siguen usando Airtable (código conservado hasta retirarlo).
  try {
    await createAirtableSubmission(airtableRecord);
  } catch (error) {
    if (error instanceof AirtableConfigError) {
      console.error(`[api/forms/submit] Solicitud ${submissionId} NO guardada: ningún destino disponible.`, error.message);
    } else {
      console.error(`[api/forms/submit] Solicitud ${submissionId} NO guardada: Airtable también falló.`, error);
    }
    return failed();
  }

  return NextResponse.json({ ok: true, submissionId, intent: data.tracking.ctaSource });
}

/** Respuesta legible: para preguntas de opciones, la etiqueta en vez del valor interno. */
function readableAnswer(questions: FormQuestion[], answers: z.infer<typeof answerSchema>[], id: string): string | undefined {
  const found = answers.find((a) => a.questionId === id);
  if (!found) return undefined;
  const options = questions.find((question) => question.id === id)?.options ?? [];
  const label = (value: string) => options.find((option) => option.value === value)?.label ?? value;
  const values = Array.isArray(found.answer) ? found.answer.map(label) : [typeof found.answer === "string" ? label(found.answer) : String(found.answer)];
  const text = values.join(", ").trim();
  return text || undefined;
}

/** «2027-05-15» → «sábado, 15 de mayo de 2027»; cualquier otro texto se deja igual. */
function readableDate(value?: string): string | undefined {
  if (!value || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return value;
  return new Intl.DateTimeFormat("es-ES", { dateStyle: "full", timeZone: "UTC" }).format(new Date(`${value}T00:00:00Z`));
}

/**
 * Localidad y canal de captación (29/12/2026). La hoja Leads aún no tiene
 * columnas propias: se añaden a «Comentarios» para que se vean en la hoja y
 * en el aviso por correo. También van en answersJson.
 */
function withOrigin(message?: string, town?: string, source?: string): string | undefined {
  const lines = [message?.trim(), town && `Localidad: ${town}`, source && `Nos ha conocido por: ${source}`].filter(Boolean);
  return lines.length ? lines.join("\n") : undefined;
}

function buildLead(
  questions: FormQuestion[],
  data: z.infer<typeof submitSchema>,
  id: string,
  createdAt: string,
  commercial: boolean
): LeadPayload {
  const pick = (questionId: string) => readableAnswer(questions, data.answers, questionId);
  const intent = data.tracking.ctaSource;
  return {
    id,
    createdAt,
    formSlug: data.formSlug,
    formTitle: data.formTitle,
    experience: isCodeFormSlug(data.formSlug) ? EXPERIENCE_LABELS[data.formSlug] : data.formTitle || data.formSlug,
    intent: commercial ? INTENT_LABELS[normalizeIntent(intent)] : data.formSlug === "consulta" ? "Consulta general" : intent || "Contacto",
    name: findAnswerByAliases(data.answers, FIELD_ALIASES.name),
    company: findAnswerByAliases(data.answers, FIELD_ALIASES.company),
    email: findAnswerByAliases(data.answers, FIELD_ALIASES.email),
    phone: findAnswerByAliases(data.answers, FIELD_ALIASES.phone),
    meetingType: pick("tipo_encuentro") ?? pick("motivo"),
    approxDate: data.tracking.eventDate || readableDate(findAnswerByAliases(data.answers, FIELD_ALIASES.eventDate)),
    people: pick("num_personas") ?? findAnswerByAliases(data.answers, FIELD_ALIASES.peopleCount),
    duration: pick("duracion") ?? pick("horario_duracion"),
    modality: pick("preferencia"),
    budget: pick("presupuesto"),
    services: pick("servicios"),
    visitPreference: pick("fecha_visita"),
    message: withOrigin(findAnswerByAliases(data.answers, FIELD_ALIASES.message), pick("localidad"), pick("como_conocido")),
    answersJson: JSON.stringify(data.answers),
    pageSource: data.pageSource,
    sourceUrl: data.tracking.sourceUrl,
    utmSource: data.tracking.utmSource,
    utmMedium: data.tracking.utmMedium,
    utmCampaign: data.tracking.utmCampaign,
    privacyAccepted: data.privacyAccepted,
    marketingAccepted: data.marketingAccepted,
  };
}
