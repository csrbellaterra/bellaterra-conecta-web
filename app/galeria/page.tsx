import type { Metadata } from "next";
import { PHASE1_GALLERY } from "@/lib/galleryPhase1";
import GalleryPageTemplate from "@/components/GalleryPageTemplate";

export const metadata: Metadata = {
  title: "Galería — Bellaterra Conecta",
  description: "Fotografías actuales de la finca, las jornadas profesionales y las celebraciones en Bellaterra Conecta.",
};

export default function GaleriaPage() {
  return <GalleryPageTemplate items={PHASE1_GALLERY} />;
}
