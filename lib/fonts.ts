import { Hanken_Grotesk, Londrina_Solid } from "next/font/google";

// Tipografía V4 (aprobada el 20/12/2026, estilo de la demo):
// Londrina Solid para titulares (en mayúsculas en h1/h2, ver .brand-v4 en
// globals.css) y Hanken Grotesk para texto, menú y botones. Ambas de Google
// Fonts (licencia OFL). Se exponen como las mismas variables CSS de antes,
// así el resto del código no cambia.
export const fontSerif = Londrina_Solid({
  subsets: ["latin"],
  weight: ["400", "900"],
  variable: "--font-serif",
  display: "swap",
});

export const fontSans = Hanken_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});
