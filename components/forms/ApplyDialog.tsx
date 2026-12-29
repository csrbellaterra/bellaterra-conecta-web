"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import type { FormQuestion } from "@/types/content";
import DateCalendar from "@/components/forms/DateCalendar";
import { buildCommercialForm, EXPERIENCE_LABELS, GROUP_TITLES, isCodeFormSlug, type CodeFormSlug } from "@/lib/forms/commercialForm";
import { cn } from "@/lib/utils";

/**
 * Formulario de solicitud en ventana (V4, aprobado el 20/12/2026).
 *
 * Una pregunta por pantalla (los datos de contacto, agrupados, y los
 * comentarios con la privacidad, para que el recorrido sea corto), barra de progreso y un panel lateral con el
 * resumen de la experiencia. Usa las mismas preguntas que el formulario
 * único (buildCommercialForm) y envía al mismo endpoint, así que Leads
 * recibe exactamente los mismos campos. En desarrollo el endpoint es el
 * simulador: no se escribe en la hoja.
 *
 * Cualquier enlace a /contacto abre esta ventana en lugar de navegar
 * (delegación de clics en ApplyProvider, montado en app/layout.tsx). La
 * experiencia se toma del enlace o, si no la lleva, de la página en la que
 * se está (/empresas, /eventos). La página /contacto sigue existiendo para
 * enlaces directos y sin JavaScript, y en ella no se intercepta nada.
 */

type Answers = Record<string, string>;
type Screen = { kind: "experience" } | { kind: "question"; question: FormQuestion } | { kind: "group"; title: string; questions: FormQuestion[] } | { kind: "privacy"; message?: FormQuestion };

const PANEL: Record<CodeFormSlug | "idea", { photo: string; alt: string; lines: string[] }> = {
  empresas: {
    photo: "/images/fase1/jor-reunion.jpg",
    alt: "Equipo trabajando alrededor de una mesa larga en la sala de doble altura",
    lines: ["Reunión, formación o jornada de equipo", "Modalidades de 4 y 8 horas", "Hasta 45 personas en sala, 70 en exteriores", "Uso privado para vuestro grupo"],
  },
  eventos: {
    photo: "/images/fase1/eve-banquete.jpg",
    alt: "Mesa larga de banquete junto a la piscina",
    lines: ["Cumpleaños, comidas familiares, aniversarios, bodas", "Modalidades de 4 y 8 horas", "Comida sentada hasta 40 personas en el salón", "Hasta 70 personas en el jardín"],
  },
  consulta: {
    photo: "/images/fase1/terraza-pausa.jpg",
    alt: "Terraza con mesas altas de madera y vistas a los pinos",
    lines: ["Información general", "Accesibilidad", "Colaboraciones"],
  },
  idea: {
    photo: "/images/fase1/terraza-pausa.jpg",
    alt: "Terraza con mesas altas de madera y vistas a los pinos",
    lines: ["Jornadas profesionales", "Eventos y celebraciones", "Otras consultas"],
  },
};

const ApplyContext = createContext<(experience?: CodeFormSlug | null) => void>(() => undefined);
export const useApply = () => useContext(ApplyContext);

export function ApplyProvider({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const page = pathname?.split("/")[1] ?? "";
  const experience: CodeFormSlug | null = page === "empresas" || page === "eventos" ? page : null;
  const [open, setOpen] = useState<{ experience: CodeFormSlug | null; intent?: string } | null>(null);

  const openWith = useCallback((exp?: CodeFormSlug | null, intent?: string) => setOpen({ experience: exp ?? experience, intent }), [experience]);

  // Enlaces a /contacto dentro de la demo → ventana.
  useEffect(() => {
    function onClick(event: MouseEvent) {
      if (pathname === "/contacto" || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey) return;
      const anchor = (event.target as HTMLElement).closest("a");
      if (!anchor) return;
      const url = new URL(anchor.href, window.location.href);
      if (url.origin !== window.location.origin || url.pathname !== "/contacto") return;
      // Fase de captura: marca el clic antes que el <Link> de Next, que no
      // navega si el evento ya viene cancelado. Sin stopPropagation, para que
      // otros onClick (p. ej. cerrar el menú móvil) sigan funcionando.
      event.preventDefault();
      const exp = url.searchParams.get("experiencia");
      openWith(exp && isCodeFormSlug(exp) ? exp : experience, url.searchParams.get("intencion") ?? undefined);
    }
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, [experience, openWith, pathname]);

  return (
    <ApplyContext.Provider value={openWith}>
      {children}
      {open ? <ApplyDialog key={`${open.experience}-${open.intent}`} initialExperience={open.experience} intent={open.intent} onClose={() => setOpen(null)} /> : null}
    </ApplyContext.Provider>
  );
}

function visible(q: FormQuestion, answers: Answers) {
  const c = q.conditionalLogic;
  if (!c?.dependsOnQuestionId) return true;
  const match = (answers[c.dependsOnQuestionId] ?? "") === (c.value ?? "");
  return c.condition === "notEquals" ? !match : match;
}

function ApplyDialog({ initialExperience, intent, onClose }: { initialExperience: CodeFormSlug | null; intent?: string; onClose: () => void }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const inputRef = useRef<HTMLInputElement & HTMLTextAreaElement>(null);
  const opened = useRef(Date.now());
  const submissionId = useRef(typeof crypto !== "undefined" && "randomUUID" in crypto ? crypto.randomUUID() : String(Date.now()));
  const [experience, setExperience] = useState<CodeFormSlug | null>(initialExperience);
  const [answers, setAnswers] = useState<Answers>(intent ? { intencion: intent } : {});
  const [index, setIndex] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const [privacy, setPrivacy] = useState(false);
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "failed">("idle");

  const form = useMemo(() => (experience ? buildCommercialForm(experience) : null), [experience]);
  const screens = useMemo<Screen[]>(() => {
    const list: Screen[] = [];
    if (!initialExperience) list.push({ kind: "experience" });
    if (form) {
      for (const question of form.questions) {
        // La intención llega del botón pulsado: no se vuelve a preguntar.
        if (question.id === "intencion" && intent) continue;
        if (!visible(question, answers)) continue;
        const last = list[list.length - 1];
        if (question.id === "mensaje" && form.slug !== "consulta") continue; // va en la última pantalla
        if (question.group && last?.kind === "group" && last.title === GROUP_TITLES[question.group]) last.questions.push(question);
        else if (question.group) list.push({ kind: "group", title: GROUP_TITLES[question.group], questions: [question] });
        else list.push({ kind: "question", question });
      }
      list.push({ kind: "privacy", message: form.slug === "consulta" ? undefined : form.questions.find((q) => q.id === "mensaje") });
    }
    return list;
  }, [form, answers, initialExperience, intent]);

  const total = form ? screens.length : 6;
  const screen = screens[Math.min(index, screens.length - 1)];

  useEffect(() => {
    const dialog = dialogRef.current;
    if (dialog && !dialog.open) dialog.showModal();
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, []);

  useEffect(() => {
    setError(null);
    inputRef.current?.focus();
  }, [index]);

  const go = (delta: number) => setIndex((i) => Math.max(0, Math.min(i + delta, screens.length - 1)));

  function validate(q: FormQuestion, value = answers[q.id] ?? "") {
    const v = value.trim();
    if (q.required && !v) return q.type === "singleChoice" ? "Elige una opción." : q.type === "date" ? "Elige un día o «Todavía no lo sé»." : "Este dato es necesario.";
    if (v && q.type === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) return "Revisa el email.";
    if (v && q.type === "phone" && v.replace(/\D/g, "").length < 9) return "Revisa el teléfono.";
    return null;
  }

  function next() {
    if (screen?.kind === "question") {
      const problem = validate(screen.question);
      if (problem) return setError(problem);
    }
    if (screen?.kind === "group") {
      const wrong = screen.questions.find((q) => validate(q));
      if (wrong) {
        document.getElementById(`apply-${wrong.id}`)?.focus();
        return setError(`${wrong.label}: ${validate(wrong)!.toLowerCase()}`);
      }
    }
    go(1);
  }

  function choose(q: FormQuestion, value: string) {
    setAnswers((a) => ({ ...a, [q.id]: value }));
    setError(null);
    window.setTimeout(() => setIndex((i) => i + 1), 220);
  }

  async function submit() {
    if (!form) return;
    if (!privacy) return setError("Confirma que has leído la Política de privacidad.");
    setStatus("sending");
    const questions = form.questions.filter((q) => visible(q, answers));
    try {
      const res = await fetch("/api/forms/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          formSlug: form.slug,
          formTitle: form.title,
          pageSource: window.location.pathname,
          answers: questions.map((q) => ({ questionId: q.id, questionLabel: q.label, answer: answers[q.id] ?? "" })),
          tracking: { ctaSource: answers.intencion, sourceUrl: window.location.href },
          privacyAccepted: true,
          marketingAccepted: false,
          website: "",
          submissionId: submissionId.current,
          elapsedMs: Date.now() - opened.current,
        }),
      });
      const body = await res.json().catch(() => ({ ok: false }));
      if (!res.ok || !body.ok) throw new Error();
      setStatus("done");
    } catch {
      setStatus("failed");
    }
  }

  const panel = PANEL[experience ?? "idea"];
  const progress = status === "done" ? 1 : (Math.min(index, total - 1) + 1) / total;

  return (
    <dialog
      ref={dialogRef}
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClick={(e) => e.target === dialogRef.current && onClose()}
      aria-labelledby="apply-q"
      className="m-0 h-[100dvh] max-h-none w-full max-w-none bg-transparent p-0 backdrop:bg-ink/60 backdrop:backdrop-blur-[2px] sm:m-auto sm:h-auto sm:max-h-[min(820px,94dvh)] sm:max-w-[1180px] sm:p-4"
    >
      <div className="flex h-full flex-col overflow-hidden bg-surface text-ink sm:h-[min(760px,90dvh)] sm:flex-row sm:rounded-[22px]">
        {/* Panel de resumen (escritorio) / franja de título (móvil). */}
        <aside className="hidden w-[40%] shrink-0 flex-col overflow-y-auto bg-olive-dark text-background sm:flex">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={panel.photo} alt={panel.alt} className="h-48 w-full object-cover" />
          <div className="flex flex-col gap-5 p-9">
            <p className="font-serif text-[46px] font-black uppercase leading-[0.95]">{experience ? EXPERIENCE_LABELS[experience] : "Cuéntanos tu idea"}</p>
            <ul className="flex flex-col gap-2 border-t border-background/25 pt-5 font-sans text-[18px] font-medium leading-snug text-background/90">
              {panel.lines.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
            <p className="mt-2 font-sans text-[16px] leading-snug text-background/75">Enviar la solicitud no reserva ninguna fecha. Te llamamos para concretar.</p>
          </div>
        </aside>

        <div className="flex min-h-0 flex-1 flex-col">
          <div className="flex items-center justify-between gap-4 bg-olive-dark px-5 py-4 text-background sm:bg-transparent sm:px-11 sm:pt-8 sm:text-ink">
            <p className="font-sans text-sm font-bold sm:hidden">{experience ? EXPERIENCE_LABELS[experience] : "Cuéntanos tu idea"}</p>
            <p className="hidden font-sans text-[18px] font-bold sm:block">
              <span className="border-b-2 border-olive pb-1">1. Tu idea</span>
              <span className="ml-4 font-medium text-muted">2. Te llamamos</span>
            </p>
            <button type="button" onClick={onClose} className="h-12 rounded-full border-2 border-current px-6 font-sans text-[17px] font-bold">
              Cerrar
            </button>
          </div>

          <div className="flex min-h-0 flex-1 flex-col overflow-y-auto px-5 pb-8 pt-6 sm:px-11">
            <div className="flex items-center justify-between font-sans text-[14px] font-bold uppercase tracking-[0.12em] text-muted">
              <span>{status === "done" ? "Listo" : `${Math.min(index, total - 1) + 1} de ${total}`}</span>
              <span>{experience ? EXPERIENCE_LABELS[experience] : ""}</span>
            </div>
            <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-ink/10" aria-hidden>
              <div className="h-full rounded-full bg-olive transition-[width] duration-300" style={{ width: `${progress * 100}%` }} />
            </div>

            <div className={cn("flex flex-col", screen?.kind === "question" && screen.question.type === "date" && status !== "done" ? "mt-5 gap-4" : "mt-8 gap-6 sm:mt-12")}>
              {status === "done" ? (
                <>
                  <h2 id="apply-q" className="font-serif text-[clamp(34px,5vw,48px)] font-black uppercase leading-[0.95]">
                    ¡Recibido!
                  </h2>
                  <p className="max-w-md font-sans text-lg leading-relaxed text-muted">
                    {answers.intencion === "visita"
                      ? "Te llamaremos para acordar el día y la hora de la visita. Todavía no hay ninguna fecha reservada."
                      : "Te llamaremos para entender tu idea y enviarte una orientación de precio. Todavía no hay ninguna fecha reservada."}
                  </p>
                  <button type="button" onClick={onClose} className="btn-cta-dark w-fit">
                    Volver a la página
                  </button>
                </>
              ) : screen?.kind === "experience" ? (
                <>
                  <h2 id="apply-q" className="font-serif text-[clamp(32px,4.4vw,52px)] font-normal !normal-case leading-[1.02]">
                    ¿Qué te gustaría organizar?
                  </h2>
                  <div className="flex flex-col gap-3">
                    {(["empresas", "eventos", "consulta"] as const).map((slug) => (
                      <button
                        key={slug}
                        type="button"
                        onClick={() => {
                          setExperience(slug);
                          window.setTimeout(() => setIndex(1), 180);
                        }}
                        className={cn(
                          "min-h-[56px] rounded-xl border-2 px-5 text-left font-sans text-[17px] font-semibold transition-colors",
                          experience === slug ? "border-ink bg-ink text-white" : "border-ink/15 hover:border-ink",
                        )}
                      >
                        {slug === "empresas" ? "Una jornada profesional" : slug === "eventos" ? "Un evento o celebración" : "Otra consulta"}
                      </button>
                    ))}
                  </div>
                </>
              ) : screen?.kind === "question" ? (
                <QuestionScreen
                  question={screen.question}
                  value={answers[screen.question.id] ?? ""}
                  inputRef={inputRef}
                  onChange={(v) => {
                    setAnswers((a) => ({ ...a, [screen.question.id]: v }));
                    setError(null);
                  }}
                  onChoose={(v) => choose(screen.question, v)}
                  onEnter={next}
                />
              ) : screen?.kind === "group" ? (
                <>
                  <h2 id="apply-q" className="font-serif text-[clamp(32px,4.4vw,52px)] font-normal !normal-case leading-[1.02]">
                    {screen.title}
                  </h2>
                  <div className="flex flex-col gap-4">
                    {screen.questions.map((q, i) => (
                      <label key={q.id} className="flex flex-col gap-1.5 font-sans text-[16px] font-bold text-ink">
                        <span>
                          {q.label}
                          {q.required ? null : <span className="ml-2 text-sm font-medium text-muted">(opcional)</span>}
                        </span>
                        <TextInput
                          question={q}
                          value={answers[q.id] ?? ""}
                          inputRef={i === 0 ? inputRef : undefined}
                          onChange={(v) => {
                            setAnswers((a) => ({ ...a, [q.id]: v }));
                            setError(null);
                          }}
                          onEnter={next}
                          className="h-[58px] font-normal"
                        />
                      </label>
                    ))}
                  </div>
                </>
              ) : screen?.kind === "privacy" ? (
                <>
                  <h2 id="apply-q" className="font-serif text-[clamp(32px,4.4vw,52px)] font-normal !normal-case leading-[1.02]">
                    Último paso.
                  </h2>
                  {screen.message ? (
                    <label className="flex flex-col gap-1.5 font-sans text-[16px] font-bold text-ink">
                      <span>
                        ¿Quieres contarnos algo más?<span className="ml-2 text-sm font-medium text-muted">(opcional)</span>
                      </span>
                      <textarea
                        rows={3}
                        value={answers.mensaje ?? ""}
                        placeholder={screen.message.placeholder}
                        onChange={(e) => {
                          const v = e.target.value;
                          setAnswers((a) => ({ ...a, mensaje: v }));
                        }}
                        className={cn(FIELD, "py-3 text-[18px] font-normal")}
                      />
                    </label>
                  ) : null}
                  <label className="flex max-w-lg items-start gap-3 font-sans text-[17px] leading-snug">
                    <input type="checkbox" checked={privacy} onChange={(e) => setPrivacy(e.target.checked)} className="mt-0.5 h-5 w-5 accent-[#5c6142]" />
                    <span>
                      He leído la{" "}
                      <a href="/legal/privacidad" target="_blank" className="underline">
                        Política de privacidad
                      </a>
                      .
                    </span>
                  </label>
                  <p className="max-w-lg font-sans text-[14px] leading-relaxed text-muted">
                    Responsable: CAN FELIU-PEPITA CB. Finalidad: atender tu solicitud, preparar propuestas y concertar visitas. Derechos: acceso, rectificación, supresión y demás derechos, según la Política de privacidad.
                  </p>
                  {status === "failed" ? (
                    <p role="alert" className="font-sans text-sm text-red-800">
                      No hemos podido enviar tu solicitud. Tus respuestas siguen aquí: inténtalo de nuevo en unos segundos.
                    </p>
                  ) : null}
                </>
              ) : null}

              {error ? (
                <p role="alert" className="font-sans text-sm font-semibold text-red-800">
                  {error}
                </p>
              ) : null}

              {status !== "done" && screen?.kind !== "experience" ? (
                <div className="mt-2 flex flex-col items-start gap-5">
                  {screen?.kind === "privacy" ? (
                    <button type="button" onClick={submit} disabled={status === "sending"} className="btn-cta-dark disabled:opacity-60">
                      {status === "sending" ? "Enviando…" : "Enviar solicitud"}
                    </button>
                  ) : screen?.kind === "group" || (screen?.kind === "question" && (screen.question.type !== "singleChoice" || !!answers[screen.question.id])) ? (
                    <button type="button" onClick={next} className="btn-cta-dark">
                      Siguiente
                    </button>
                  ) : null}
                  {index > 0 ? (
                    <button type="button" onClick={() => go(-1)} className="font-sans text-[16px] font-semibold underline underline-offset-4">
                      Atrás
                    </button>
                  ) : null}
                </div>
              ) : null}
            </div>
          </div>
        </div>
      </div>
    </dialog>
  );
}

const FIELD =
  "w-full rounded-2xl border-2 border-ink bg-white px-6 font-sans text-[20px] text-ink outline-none placeholder:text-ink/40 focus:outline focus:outline-2 focus:outline-offset-[3px] focus:outline-ink";
const AUTOCOMPLETE: Record<string, string> = { nombre: "name", empresa: "organization", localidad: "address-level2", email: "email", telefono: "tel" };

function TextInput({
  question: q,
  value,
  inputRef,
  onChange,
  onEnter,
  className,
}: {
  question: FormQuestion;
  value: string;
  inputRef?: React.RefObject<HTMLInputElement>;
  onChange: (v: string) => void;
  onEnter: () => void;
  className?: string;
}) {
  return (
    <input
      id={`apply-${q.id}`}
      ref={inputRef}
      type={q.type === "email" ? "email" : q.type === "phone" ? "tel" : "text"}
      autoComplete={AUTOCOMPLETE[q.id] ?? "off"}
      value={value}
      placeholder={q.placeholder}
      onChange={(e) => onChange(e.target.value)}
      onKeyDown={(e) => {
        if (e.key === "Enter") {
          e.preventDefault();
          onEnter();
        }
      }}
      className={cn(FIELD, "h-[68px]", className)}
    />
  );
}

function QuestionScreen({
  question: q,
  value,
  inputRef,
  onChange,
  onChoose,
  onEnter,
}: {
  question: FormQuestion;
  value: string;
  inputRef: React.RefObject<HTMLInputElement & HTMLTextAreaElement>;
  onChange: (v: string) => void;
  onChoose: (v: string) => void;
  onEnter: () => void;
}) {
  return (
    <>
      <div className="flex flex-col gap-2">
        <h2 id="apply-q" className="font-serif text-[clamp(32px,4.4vw,52px)] font-normal !normal-case leading-[1.02]">
          {q.label}
          {q.required ? null : <span className="ml-2 font-sans text-sm font-medium text-muted">(opcional)</span>}
        </h2>
        {q.helpText && q.helpText !== "Opcional." ? <p className="font-sans text-[17px] text-muted">{q.helpText}</p> : null}
      </div>
      {q.type === "singleChoice" ? (
        <div className="flex flex-wrap gap-2.5">
          {(q.options ?? []).map((o) => (
            <button
              key={o.value}
              type="button"
              onClick={() => onChoose(o.value)}
              aria-pressed={value === o.value}
              className={cn(
                "min-h-[54px] rounded-full border-2 px-6 font-sans text-[18px] font-semibold transition-colors",
                value === o.value ? "border-ink bg-ink text-white" : "border-ink/15 bg-white hover:border-ink",
              )}
            >
              {o.label}
            </button>
          ))}
        </div>
      ) : q.type === "longText" ? (
        <textarea ref={inputRef} rows={4} value={value} placeholder={q.placeholder} onChange={(e) => onChange(e.target.value)} className={cn(FIELD, "py-3")} />
      ) : (
        <div className={cn("flex flex-col items-start gap-3", q.type === "date" && "lg:flex-row lg:items-end")}>
          {q.type === "date" ? (
            <DateCalendar value={value === q.unknownLabel ? "" : value} onChange={onChange} labelledBy="apply-q" />
          ) : (
            <TextInput question={q} value={value} inputRef={inputRef} onChange={onChange} onEnter={onEnter} />
          )}
          {q.unknownLabel ? (
            <button type="button" onClick={() => onChoose(q.unknownLabel!)} className="min-h-[50px] shrink-0 whitespace-nowrap rounded-full border-2 border-ink/15 bg-white px-5 font-sans text-[17px] font-semibold hover:border-ink">
              {q.unknownLabel}
            </button>
          ) : null}
        </div>
      )}
    </>
  );
}
