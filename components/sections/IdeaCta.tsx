import Link from "next/link";
import AnimatedIn from "@/components/ui/AnimatedIn";
import { CONTACT_CTA_LABEL, CONTACT_PATH } from "@/lib/navigation";

/** Cierre común «Cuéntanos tu idea» (D-21): un solo botón hacia el formulario único. */
export default function IdeaCta({
  title = "Cuéntanos qué te gustaría organizar",
  body = "Podemos enseñarte la finca o darte primero una orientación de precio.",
  href = CONTACT_PATH,
}: {
  title?: string;
  body?: string;
  href?: string;
}) {
  return (
    <section aria-labelledby="idea-title" className="bg-surface py-20 sm:py-28 lg:py-32">
      <AnimatedIn className="mx-auto flex w-full max-w-content flex-col items-center gap-6 px-5 text-center sm:px-8 lg:px-12">
        <h2 id="idea-title" className="max-w-3xl font-serif text-4xl leading-tight text-text sm:text-5xl lg:text-[3.25rem]">
          {title}
        </h2>
        <p className="max-w-xl font-sans text-base leading-relaxed text-muted sm:text-lg">{body}</p>
        <Link href={href} className="btn-primary mt-2">
          {CONTACT_CTA_LABEL} <span aria-hidden>↗</span>
        </Link>
      </AnimatedIn>
    </section>
  );
}
