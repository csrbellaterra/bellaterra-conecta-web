import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import FormRenderer from "@/components/forms/FormRenderer";
import BackLink from "@/components/forms/BackLink";
import { getSiteSettings } from "@/lib/content";
import { PHASE1_IMAGES } from "@/lib/phase1Images";
import { buildCommercialForm, COMMERCIAL_INTRO, type CommercialExperience, type CommercialIntent } from "@/lib/forms/commercialForm";

const PHOTO: Record<CommercialExperience, { url: string; alt: string }> = {
  empresas: { url: "/images/fase1/jor-sala.jpg", alt: "Sala de reuniones con mesa de madera, sillas mostaza, pantalla y ventanal" },
  eventos: { url: "/images/fase1/eve-banquete.jpg", alt: "Mesa larga de banquete junto a la piscina" },
};

const NEXT_STEPS: Record<CommercialIntent, string[]> = {
  presupuesto: [
    "Revisamos tu solicitud y te llamamos para conocer los detalles.",
    "Te preparamos una orientación de precio según la fecha, el grupo y los servicios.",
    "Si te encaja, te enseñamos la finca antes de decidir.",
  ],
  visita: [
    "Te llamamos para acordar el día y la hora de la visita.",
    "Te recibimos en la finca para ver los espacios y hablar del encuentro.",
    "Después, si quieres, te preparamos una propuesta.",
  ],
};

/**
 * Experiencia de formulario a pantalla completa (/solicitud/empresas|eventos):
 * sin navegación general ni pie, cabecera mínima con «Volver». En escritorio,
 * fotografía editorial a la izquierda y formulario protagonista; en móvil,
 * solo el formulario. La experiencia viaja en el slug y la intención en
 * ?ctaSource=.
 */
export default async function CommercialFormPage({ experience, intent }: { experience: CommercialExperience; intent: CommercialIntent }) {
  const form = buildCommercialForm(experience);
  const intro = COMMERCIAL_INTRO[intent][experience];
  const otherIntent: CommercialIntent = intent === "visita" ? "presupuesto" : "visita";

  return (
    <FormShell experience={experience} intent={intent}>
      <div className="flex flex-col gap-3 pb-8 sm:pb-10">
        <span className="font-sans text-xs uppercase tracking-[0.3em] text-olive">{intro.eyebrow}</span>
        <h1 className="font-serif text-[2.1rem] leading-[1.08] text-text sm:text-5xl">{intro.title}</h1>
        <p className="max-w-xl font-sans text-[15px] leading-relaxed text-muted sm:text-base">{intro.text}</p>
      </div>
      <FormRenderer
        form={form}
        pageSource={`/solicitud/${experience}`}
        ctaSource={intent}
        successHref={`/solicitud/${experience}/gracias?tipo=${intent}`}
        analytics={{ experience, intent }}
      />
      <p className="mt-10 border-t border-border pt-6 font-sans text-sm text-muted">
        {intent === "visita" ? "¿Prefieres recibir antes una orientación de precio? " : "¿Prefieres ver antes la finca? "}
        <Link href={`/solicitud/${experience}?ctaSource=${otherIntent}`} className="text-olive-dark underline underline-offset-4">
          {otherIntent === "visita" ? "Solicitar una visita" : "Solicitar presupuesto orientativo"}
        </Link>
      </p>
    </FormShell>
  );
}

/** Marco común del formulario y de su confirmación. */
export async function FormShell({ experience, intent, children }: { experience: CommercialExperience; intent: CommercialIntent; children: ReactNode }) {
  const settings = await getSiteSettings();
  const photo = PHOTO[experience];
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
            {NEXT_STEPS[intent].map((step, index) => (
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
          <BackLink href={`/${experience}`} />
        </header>
        <main className="flex-1 px-5 pb-[max(4rem,env(safe-area-inset-bottom))] pt-6 sm:px-10 sm:pt-10 lg:px-14 xl:px-20">
          <div className="mx-auto w-full max-w-2xl lg:mx-0">{children}</div>
        </main>
      </div>
    </div>
  );
}
