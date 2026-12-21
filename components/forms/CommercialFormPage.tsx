import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import FormRenderer from "@/components/forms/FormRenderer";
import BackLink from "@/components/forms/BackLink";
import { getSiteSettings } from "@/lib/content";
import { PHASE1_IMAGES } from "@/lib/phase1Images";
import { buildCommercialForm, type CodeFormSlug } from "@/lib/forms/commercialForm";
import { cn } from "@/lib/utils";

const PHOTO: Record<CodeFormSlug | "idea", { url: string; alt: string }> = {
  empresas: { url: "/images/fase1/jor-sala.jpg", alt: "Sala de reuniones con mesa de madera, sillas mostaza, pantalla y ventanal" },
  eventos: { url: "/images/fase1/eve-banquete.jpg", alt: "Mesa larga de banquete junto a la piscina" },
  consulta: { url: "/images/fase1/terraza-pausa.jpg", alt: "Terraza con mesas altas de madera, sillas verdes y vistas a los pinos" },
  idea: { url: "/images/fase1/terraza-pausa.jpg", alt: "Terraza con mesas altas de madera, sillas verdes y vistas a los pinos" },
};

const NEXT_STEPS = [
  "Leemos tu idea y te contactamos personalmente.",
  "Si quieres ver la finca, acordamos el día y la hora de la visita.",
  "Si prefieres saber antes el precio, te enviamos una orientación.",
];

const CHOICES: { slug: CodeFormSlug; label: string; hint: string }[] = [
  { slug: "empresas", label: "Jornada profesional", hint: "Reunión, formación, taller o jornada de equipo" },
  { slug: "eventos", label: "Evento o celebración", hint: "Cumpleaños, comida familiar, aniversario, boda…" },
  { slug: "consulta", label: "Otra consulta", hint: "Información general, accesibilidad o colaboraciones" },
];

/**
 * «Cuéntanos tu idea» (D-21): la entrada única de contacto de la web, en
 * /contacto. Primero se elige qué se organiza (viene preseleccionado desde
 * /empresas y /eventos y se puede cambiar); después, el formulario de esa
 * opción, que pregunta si se prefiere visitar la finca o recibir primero
 * una orientación de precio. Las solicitudes llegan a la hoja Leads con
 * los mismos campos de siempre.
 */
export default function ContactIdeaPage({ experience, intent }: { experience: CodeFormSlug | null; intent?: string }) {
  const form = experience ? buildCommercialForm(experience) : null;
  const intentParam = intent === "visita" || intent === "presupuesto" ? `&intencion=${intent}` : "";

  return (
    <FormShell photoKey={experience ?? "idea"} backHref={experience && experience !== "consulta" ? `/${experience}` : "/"}>
      <div className="flex flex-col gap-3 pb-8 sm:pb-10">
        <span className="font-sans text-xs uppercase tracking-[0.3em] text-olive">Contacto</span>
        <h1 className="font-serif text-[2.4rem] leading-[1.05] text-text sm:text-6xl">Cuéntanos tu idea</h1>
        <p className="max-w-xl font-sans text-[15px] leading-relaxed text-muted sm:text-base">
          Podemos enseñarte la finca o darte primero una orientación de precio. Enviar la solicitud no reserva ninguna fecha.
        </p>
      </div>

      <fieldset className="mb-10">
        <legend className="mb-4 font-serif text-2xl text-text">¿Qué te gustaría organizar?</legend>
        <ul className="grid gap-3 sm:grid-cols-3">
          {CHOICES.map((choice) => {
            const selected = choice.slug === experience;
            return (
              <li key={choice.slug}>
                <Link
                  href={`/contacto?experiencia=${choice.slug}${choice.slug === "consulta" ? "" : intentParam}`}
                  scroll={false}
                  replace
                  aria-current={selected ? "true" : undefined}
                  className={cn(
                    "flex h-full min-h-[5.5rem] flex-col justify-center gap-1 border px-4 py-3 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-olive",
                    selected ? "border-olive bg-olive text-white" : "border-border bg-background text-text hover:border-olive"
                  )}
                >
                  <span className="font-serif text-xl leading-tight">{choice.label}</span>
                  <span className={cn("font-sans text-[13px] leading-snug", selected ? "text-white/85" : "text-muted")}>{choice.hint}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </fieldset>

      {form && experience ? (
        <FormRenderer
          key={experience}
          form={form}
          pageSource="/contacto"
          successHref={experience === "consulta" ? undefined : `/solicitud/${experience}/gracias?tipo={intencion}`}
          analytics={{ experience, intent: "idea" }}
        />
      ) : (
        <p className="border-t border-border pt-6 font-sans text-[15px] leading-relaxed text-muted">Elige una opción para continuar.</p>
      )}
    </FormShell>
  );
}

/** Marco común del formulario y de su confirmación: foto editorial en escritorio, formulario protagonista. */
export async function FormShell({ photoKey, backHref, children }: { photoKey: CodeFormSlug | "idea"; backHref: string; children: ReactNode }) {
  const settings = await getSiteSettings();
  const photo = PHOTO[photoKey];
  const meta = PHASE1_IMAGES[photo.url];

  return (
    <div className="min-h-[100dvh] bg-background lg:grid lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
      {/* Fotografía editorial, solo en escritorio. */}
      <aside className="relative hidden lg:sticky lg:top-0 lg:block lg:h-[100dvh]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={photo.url} srcSet={meta?.srcSet} sizes="42vw" alt={photo.alt} className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/25 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 p-10 xl:p-14">
          <p className="font-sans text-xs uppercase tracking-[0.25em] text-white/70">Qué pasará después</p>
          <ol className="mt-4 flex flex-col gap-3">
            {NEXT_STEPS.map((step, index) => (
              <li key={step} className="grid grid-cols-[1.75rem_1fr] gap-2 font-sans text-[15px] leading-relaxed text-white/90">
                <span className="font-serif text-lg text-white/70">{index + 1}</span>
                {step}
              </li>
            ))}
          </ol>
        </div>
      </aside>

      <div className="flex min-h-[100dvh] flex-col">
        <header className="flex items-center justify-between gap-6 px-5 py-4 sm:px-10 lg:px-14 xl:px-20">
          <Link href="/" className="flex items-center gap-3" aria-label="Bellaterra Conecta — inicio">
            {settings.logo ? <Image src={settings.logo.url} alt={settings.logo.alt || settings.siteTitle} width={400} height={289} className="h-10 w-auto sm:h-12" priority /> : null}
            <span className="hidden font-serif text-lg tracking-wide text-text sm:inline">{settings.siteTitle}</span>
          </Link>
          <BackLink href={backHref} />
        </header>
        <main className="flex-1 px-5 pb-[max(4rem,env(safe-area-inset-bottom))] pt-6 sm:px-10 sm:pt-10 lg:px-14 xl:px-20">
          <div className="mx-auto w-full max-w-2xl lg:mx-0">{children}</div>
        </main>
      </div>
    </div>
  );
}

