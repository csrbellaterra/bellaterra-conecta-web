import type { Metadata } from "next";
import { fontSans, fontSerif } from "@/lib/fonts";
import { ApplyProvider } from "@/components/forms/ApplyDialog";
import BackToTop from "@/components/ui/BackToTop";
import "./globals.css";

/**
 * Layout raíz. Deliberadamente NO incluye Header/Footer: cada
 * page.tsx los monta explícitamente (el Header necesita variar entre
 * "transparent" en la home y "solid" en el resto de páginas), y así
 * /studio (Sanity Studio) tampoco hereda ninguna cabecera del sitio.
 */
/**
 * ISR: las páginas (y las consultas a Sanity, que heredan este valor)
 * se regeneran como mucho cada 60 s, así que lo que el equipo publica en
 * Sanity aparece sin redeploy y la web sigue sirviéndose estática.
 */
export const revalidate = 60;

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"),
  title: {
    default: "Bellaterra Conecta",
    template: "%s — Bellaterra Conecta",
  },
  description:
    "Finca en Bellaterra, Barcelona, para jornadas profesionales, eventos y celebraciones.",
  // Verificación de Google Search Console y Bing Webmaster Tools (códigos públicos; vacíos = sin etiqueta).
  verification: {
    google: process.env.GOOGLE_SITE_VERIFICATION || undefined,
    other: process.env.BING_SITE_VERIFICATION ? { "msvalidate.01": process.env.BING_SITE_VERIFICATION } : undefined,
  },
  openGraph: {
    type: "website",
    locale: "es_ES",
    siteName: "Bellaterra Conecta",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className={`${fontSerif.variable} ${fontSans.variable}`}>
      <body className="brand-v4 bg-background font-sans text-text antialiased">
        <ApplyProvider>{children}</ApplyProvider>
        <BackToTop />
      </body>
    </html>
  );
}
