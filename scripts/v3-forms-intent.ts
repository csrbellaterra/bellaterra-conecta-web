/**
 * V3 · Formularios definitivos de Empresas y Eventos, con dos intenciones
 * comerciales: `visita` y `presupuesto`.
 *
 * PENDIENTE DE APROBACIÓN. Por defecto es un SIMULACRO: lee los formularios
 * publicados y muestra cada cambio sin escribir nada.
 *
 *   Simulacro:  pnpm tsx scripts/v3-forms-intent.ts
 *   Aplicar:    pnpm tsx scripts/v3-forms-intent.ts --apply
 *
 * Reglas:
 *   - Cada pregunta se identifica por (formulario, _key), nunca por posición.
 *   - Cambia solo los campos y preguntas listados; no reescribe `questions`.
 *   - Idempotente: lo ya aplicado se omite.
 *   - Una transacción por formulario, ligada a la revisión leída: si alguien
 *     edita el formulario entretanto, falla sin cambiar nada.
 *   - Las preguntas retiradas siguen en el historial de Sanity, y las respuestas
 *     antiguas en Airtable (answersJson).
 *
 * Compatibilidad: el dataset es compartido. El simulacro avisa de borradores
 * abiertos y comprueba cómo vería el formulario migrado el código ya subido a
 * v2-redesign (58bd661), que aún no conoce la dependencia "ctaSource".
 *
 * Trazabilidad en Airtable: experiencia = formSlug; intención = ctaSource;
 * todas las respuestas, incluida fecha_visita, en answersJson.
 */
import path from "node:path";
import dotenv from "dotenv";
import { createClient, type Transaction } from "@sanity/client";

dotenv.config({ path: path.resolve(__dirname, "../.env.local") });

const APPLY = process.argv.includes("--apply");
const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || "production";
const token = process.env.SANITY_API_WRITE_TOKEN;
if (!projectId) throw new Error("Falta NEXT_PUBLIC_SANITY_PROJECT_ID en .env.local.");
if (APPLY && !token) throw new Error("Falta SANITY_API_WRITE_TOKEN en .env.local para --apply.");

const client = createClient({ projectId, dataset, apiVersion: "2024-10-01", token, useCdn: false });

type Option = { value: string; label: string };
type Question = Record<string, unknown> & { _key: string };
type FormDoc = { _id: string; _rev: string; questions: Question[] };

const options = (list: [string, string][]) => list.map(([value, label]) => ({ _type: "formOption", _key: value, value, label }));
const question = (id: string, type: string, label: string, step: number, extra: Record<string, unknown> = {}): Question => ({
  _type: "formQuestion",
  _key: id,
  id,
  type,
  label,
  step,
  width: "full",
  required: false,
  ...extra,
});

const SCHEDULE = question("horario_duracion", "singleChoice", "Horario o duración prevista", 2, {
  options: options([
    ["manana", "Mañana (unas 4 horas)"],
    ["tarde", "Tarde (unas 4 horas)"],
    ["dia_completo", "Día completo (unas 8 horas)"],
    ["sin_definir", "Aún no lo sé"],
  ]),
});
// Opcional a propósito: la API valida contra el formulario actual, y una página
// ya abierta o en caché sin esta pregunta no debe ver rechazado su envío.
const PREFERENCE = question("preferencia", "singleChoice", "¿Cómo te gustaría organizarlo?", 3, {
  options: options([
    ["reservar_espacio", "Reservar el espacio"],
    ["experiencia_medida", "Diseñar una experiencia a medida"],
    ["valorando", "Todavía estoy valorando opciones"],
  ]),
});
const VISIT = question("fecha_visita", "shortText", "¿Qué días u horarios te vendrían bien para conocer la finca?", 3, {
  helpText: "Es solo orientativo: te contactaremos para acordar la visita.",
  conditionalLogic: { dependsOnQuestionId: "ctaSource", condition: "equals", value: "visita" },
});

type Change =
  | { kind: "set"; key: string; values: Record<string, unknown> }
  | { kind: "insert"; before: string; question: Question }
  | { kind: "moveBefore"; key: string; before: string }
  | { kind: "remove"; key: string };

const shared = (dateKey: string): Change[] => [
  { kind: "set", key: dateKey, values: { label: "Fecha orientativa", helpText: "Si aún no la sabes, déjala en blanco.", required: false } },
  { kind: "set", key: "num_personas", values: { label: "Número aproximado de asistentes", helpText: "Si aún no lo sabes, déjalo en blanco.", required: false } },
  { kind: "insert", before: "que_incluir", question: SCHEDULE },
  { kind: "insert", before: "que_incluir", question: PREFERENCE },
  { kind: "insert", before: "mensaje", question: VISIT },
  { kind: "set", key: "mensaje", values: { label: "Comentarios adicionales", required: false } },
];

const CHANGES: Record<string, Change[]> = {
  "form-empresas": [
    {
      kind: "set",
      key: "tipo_jornada",
      values: {
        label: "Tipo de jornada",
        options: options([
          ["reunion_formacion", "Reunión o formación"],
          ["manana_equipo_comida", "Mañana de equipo con comida"],
          ["jornada_completa", "Jornada completa"],
          ["otro", "Otra / aún la estamos valorando"],
        ]),
      },
    },
    { kind: "moveBefore", key: "tipo_jornada", before: "fecha_aproximada" },
    { kind: "remove", key: "objetivo_jornada" },
    ...shared("fecha_aproximada"),
    {
      kind: "set",
      key: "que_incluir",
      values: {
        label: "Servicios que te interesan (opcional)",
        required: false,
        options: options([
          ["coffee_break", "Coffee break"],
          ["comidas", "Comidas"],
          ["catering", "Catering"],
          ["pickleball", "Pickleball"],
          ["otras_actividades", "Otras actividades"],
          ["foto_video", "Fotografía y vídeo"],
        ]),
      },
    },
  ],
  "form-eventos": [
    {
      kind: "set",
      key: "que_celebras",
      values: {
        label: "Tipo de celebración",
        options: options([
          ["cumpleanos", "Cumpleaños"],
          ["aniversario", "Aniversario o jubilación"],
          ["encuentro_especial", "Comida o encuentro"],
          ["baby_shower", "Baby shower o revelación"],
          ["bautizo", "Bautizo"],
          ["comunion", "Comunión"],
          ["boda", "Boda"],
          ["otro", "Otra"],
        ]),
      },
    },
    { kind: "moveBefore", key: "que_celebras", before: "fecha" },
    { kind: "remove", key: "tipo_celebracion" },
    ...shared("fecha"),
    {
      kind: "set",
      key: "que_incluir",
      values: {
        label: "Servicios que te interesan (opcional)",
        required: false,
        options: options([
          ["catering_externo", "Catering externo"],
          ["paella_fideua", "Paella o fideuá"],
          ["comidas", "Comidas"],
          ["actividades_pickleball", "Actividades y pickleball"],
          ["carpas", "Carpas"],
          ["foto_video", "Fotografía y vídeo"],
        ]),
      },
    },
  ],
};

const comparable = (value: unknown) =>
  JSON.stringify(Array.isArray(value) ? value.map((item) => (item && typeof item === "object" ? { value: (item as Option).value, label: (item as Option).label } : item)) : value ?? null);

async function main() {
  console.log(APPLY ? "\n▶ APLICANDO cambios en Sanity\n" : "\n▷ SIMULACRO: no se escribe nada.\n");
  for (const [formId, changes] of Object.entries(CHANGES)) {
    const form = await client.fetch<FormDoc | null>(`*[_id == $id][0]{ _id, _rev, questions }`, { id: formId });
    if (!form) {
      console.log(`✖ ${formId}: no existe, se omite.\n`);
      continue;
    }
    console.log(`## ${formId} (rev ${form._rev})`);
    const current = [...form.questions];
    const indexOf = (key: string) => current.findIndex((item) => item._key === key);
    type Patch = ReturnType<typeof client.patch>;
    const ops: ((tx: Transaction, guard: boolean) => Transaction)[] = [];
    const patch = (spec: (p: Patch) => Patch) => ops.push((tx, guard) => tx.patch(spec(guard ? client.patch(formId).ifRevisionId(form._rev) : client.patch(formId))));

    for (const change of changes) {
      if (change.kind === "remove") {
        if (indexOf(change.key) < 0) continue;
        console.log(`  - retira la pregunta ${change.key}`);
        patch((p) => p.unset([`questions[_key=="${change.key}"]`]));
        current.splice(indexOf(change.key), 1);
      } else if (change.kind === "insert") {
        if (indexOf(change.question._key) >= 0) {
          console.log(`  = ${change.question._key}: ya existe`);
          continue;
        }
        if (indexOf(change.before) < 0) throw new Error(`${formId}: falta ${change.before}`);
        console.log(`  + añade ${change.question._key} antes de ${change.before}: «${change.question.label}»`);
        patch((p) => p.insert("before", `questions[_key=="${change.before}"]`, [change.question]));
        current.splice(indexOf(change.before), 0, change.question);
      } else if (change.kind === "moveBefore") {
        const from = indexOf(change.key);
        if (from < 0 || indexOf(change.before) < 0) throw new Error(`${formId}: falta ${change.key} o ${change.before}`);
        if (from < indexOf(change.before)) continue;
        const [item] = current.splice(from, 1);
        console.log(`  ↑ mueve ${change.key} antes de ${change.before}`);
        patch((p) => p.unset([`questions[_key=="${change.key}"]`]));
        patch((p) => p.insert("before", `questions[_key=="${change.before}"]`, [item]));
        current.splice(indexOf(change.before), 0, item);
      } else {
        const index = indexOf(change.key);
        if (index < 0) throw new Error(`${formId}: falta ${change.key}`);
        const target = { ...current[index] };
        for (const [field, value] of Object.entries(change.values)) {
          if (comparable(target[field]) === comparable(value)) continue;
          console.log(`  ~ ${change.key}.${field}: ${comparable(target[field])} → ${comparable(value)}`);
          patch((p) => p.set({ [`questions[_key=="${change.key}"].${field}`]: value }));
          target[field] = value;
        }
        current[index] = target;
      }
    }

    const draft = await client.fetch<string | null>(`*[_id == $id][0]._id`, { id: `drafts.${formId}` });
    console.log(draft ? "  ! Hay un borrador abierto en Studio: revísalo antes de aplicar." : token ? "  Sin borradores abiertos." : "  Borradores no comprobados (sin token).");
    // Código anterior: busca la dependencia entre las respuestas; "ctaSource" nunca está, así que la pregunta queda oculta.
    const answered = new Set(current.map((item) => item.id as string));
    const legacyVisible = current.filter((item) => {
      const cond = item.conditionalLogic as { dependsOnQuestionId?: string } | undefined;
      return !cond?.dependsOnQuestionId || answered.has(cond.dependsOnQuestionId);
    });
    const required = legacyVisible.filter((item) => item.required).map((item) => item._key);
    console.log(`  Código anterior (58bd661): ve ${legacyVisible.length} de ${current.length} preguntas; oculta fecha_visita; obligatorias: ${required.join(", ")}.`);
    console.log("  Orden final: " + current.map((item) => `${item.step ?? "-"}:${item._key}`).join(" · "));
    if (ops.length === 0) console.log("  (nada que cambiar)");
    else if (APPLY) {
      await ops.reduce((tx, op, index) => op(tx, index === 0), client.transaction()).commit();
      console.log(`  ✔ ${ops.length} operaciones aplicadas.`);
    }
    console.log("");
  }
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
