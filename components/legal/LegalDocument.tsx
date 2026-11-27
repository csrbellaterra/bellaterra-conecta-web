import type { ReactNode } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Container from "@/components/ui/Container";
import { LEGAL_OWNER } from "@/lib/legal";

export { LEGAL_OWNER };

export type LegalSection = { heading: string; body: ReactNode[] };

/** Maqueta común de las páginas legales: título, secciones y fecha de actualización. */
export default function LegalDocument({ title, sections, updated }: { title: string; sections: LegalSection[]; updated: string }) {
  return (
    <>
      <Header variant="solid" />
      <main className="min-h-[50vh] pb-24 pt-32 sm:pt-40">
        <Container className="mx-auto max-w-2xl">
          <h1 className="mb-10 font-serif text-3xl text-text sm:text-4xl">{title}</h1>
          <div className="flex flex-col gap-9">
            {sections.map((section) => (
              <section key={section.heading} className="flex flex-col gap-3">
                <h2 className="font-serif text-xl text-text sm:text-2xl">{section.heading}</h2>
                {section.body.map((paragraph, index) => (
                  <p key={index} className="font-sans text-base leading-relaxed text-muted">
                    {paragraph}
                  </p>
                ))}
              </section>
            ))}
          </div>
          <p className="mt-12 border-t border-border pt-6 font-sans text-sm text-muted">Última actualización: {updated}.</p>
        </Container>
      </main>
      <Footer />
    </>
  );
}

export function MailLink() {
  return (
    <a href={`mailto:${LEGAL_OWNER.email}`} className="text-olive-dark underline underline-offset-4">
      {LEGAL_OWNER.email}
    </a>
  );
}
