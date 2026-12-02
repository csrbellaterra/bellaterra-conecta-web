import type { Metadata } from "next";
import { PAGE_SEO, pageMetadata } from "@/lib/seo";
import { PHASE1_GALLERY } from "@/lib/galleryPhase1";
import GalleryPageTemplate from "@/components/GalleryPageTemplate";

export const metadata: Metadata = pageMetadata(PAGE_SEO.galeria);

export default function GaleriaPage() {
  return <GalleryPageTemplate items={PHASE1_GALLERY} />;
}
