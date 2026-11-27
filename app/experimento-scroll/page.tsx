import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ScrollFilm from "@/components/experimento-scroll/ScrollFilm";

/**
 * Prototipo aislado de scroll cinematográfico (IA-1 terraza → IA-7
 * vistas). Fuera del menú y del sitemap, con noindex. En `next dev`
 * está siempre disponible; en cualquier build (Preview incluido) solo
 * existe si ENABLE_SCROLL_EXPERIMENT=true. No sustituye a la Home.
 */
export const metadata: Metadata = {
  title: "Experimento scroll",
  robots: { index: false, follow: false, nocache: true, googleBot: { index: false, follow: false } },
};

export default function ExperimentoScrollPage() {
  const enabled =
    process.env.NODE_ENV === "development" || process.env.ENABLE_SCROLL_EXPERIMENT === "true";
  if (!enabled) notFound();

  return (
    <main className="bg-ink">
      <ScrollFilm />
    </main>
  );
}
