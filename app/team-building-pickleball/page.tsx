import LandingPageTemplate from "@/components/LandingPageTemplate";
import { LANDING_PAGES } from "@/lib/landingPages";
import { OG_IMAGES, pageMetadata } from "@/lib/seo";

const page = LANDING_PAGES.pickleball;

export const metadata = pageMetadata({ path: page.path, ...page.seo, image: OG_IMAGES[page.seo.image] });

export default function Page() {
  return <LandingPageTemplate page={page} />;
}
