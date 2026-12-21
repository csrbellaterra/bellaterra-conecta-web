"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

import { cn } from "@/lib/utils";
import { CONTACT_CTA_LABEL, VISIBLE_NAV_LINKS, visitHref } from "@/lib/navigation";
import MobileNav from "@/components/ui/MobileNav";
import type { SanityImage } from "@/types/content";

/**
 * Parte interactiva del Header: controla el cambio de fondo al hacer
 * scroll (transparente → crema ligeramente opaco, fino y silencioso, nunca
 * un navbar pesado). Header.tsx (Server Component) sigue siendo quien
 * resuelve el logo/título desde Sanity.
 *
 * V3: logo al doble de tamaño y CTA «Visitar la finca» (con el contexto de
 * la experiencia en la que se está). Enlaces completos desde xl (1280 px);
 * en tablet, CTA visible + menú; en móvil, el CTA va dentro del menú.
 */
export default function HeaderChrome({
  variant,
  logo,
  siteTitle,
  mobileSolid = false,
}: {
  variant: "solid" | "transparent";
  logo?: SanityImage;
  siteTitle: string;
  /** Home V3: en teléfonos (< 640 px) la cabecera es crema desde el inicio (el hero móvil empieza bajo ella). */
  mobileSolid?: boolean;
}) {
  const [scrolled, setScrolled] = useState(false);
  const visit = visitHref(usePathname());
  const isTransparent = variant === "transparent";

  useEffect(() => {
    if (!isTransparent) return;
    // Sobre una introducción cinematográfica ([data-header-overlay]) sigue transparente hasta que termina.
    const onScroll = () => {
      const overlay = document.querySelector("[data-header-overlay]");
      setScrolled(window.scrollY > 40 && !(overlay && overlay.getBoundingClientRect().bottom > 80));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [isTransparent]);

  const showSolidChrome = !isTransparent || scrolled;

  return (
    <header
      className={cn(
        // z-40 (no z-30): debe quedar siempre por encima de cualquier
        // contenido de página (heroes, media a pantalla completa,
        // etc.) — el acceso al menú móvil debe estar disponible
        // durante TODA la navegación, no solo sobre el hero inicial
        // (Fase 7A, corrección de navegación #2).
        "inset-x-0 top-0 z-40 w-full transition-[background-color,box-shadow,color] duration-300",
        // Solo el hero a pantalla completa (variant="transparent") usa
        // posición fija con fondo que aparece al hacer scroll — fino y
        // silencioso: una sombra casi imperceptible, nunca un borde
        // duro. El resto de páginas (variant="solid") mantiene el
        // comportamiento original (sticky, siempre opaco).
        isTransparent
          ? cn(
              "fixed",
              showSolidChrome
                ? "bg-background/95 text-text shadow-[0_1px_0_0_rgba(32,29,23,0.08)] backdrop-blur-sm"
                : cn("bg-transparent text-white shadow-none", mobileSolid && "max-sm:bg-background/95 max-sm:text-text max-sm:shadow-[0_1px_0_0_rgba(32,29,23,0.08)]")
            )
          : "sticky bg-background text-text shadow-[0_1px_0_0_rgba(32,29,23,0.08)]"
      )}
    >
      {/* Velo superior: el logo blanco y el menú se leen también sobre fotos claras. */}
      {isTransparent ? (
        <div
          aria-hidden
          className={cn(
            "pointer-events-none absolute inset-x-0 top-0 -z-10 h-36 bg-gradient-to-b from-ink/70 via-ink/40 to-transparent transition-opacity duration-300",
            showSolidChrome ? "opacity-0" : mobileSolid && "max-sm:opacity-0"
          )}
        />
      ) : null}
      <div className="mx-auto flex w-full max-w-content items-center justify-between gap-6 px-5 py-3 sm:px-8 sm:py-4 lg:px-12">
        <Link href="/" className="flex shrink-0 items-center gap-3" aria-label="Bellaterra Conecta — inicio">
          {logo ? (
            <Image
              src={logo.url}
              alt={logo.alt || siteTitle}
              width={400}
              height={289}
              className={cn("h-14 w-auto transition-[filter] duration-300 sm:h-16 xl:h-[76px]", !showSolidChrome ? (mobileSolid ? "sm:brightness-0 sm:invert" : "brightness-0 invert") : "")}
              priority
            />
          ) : (
            // Solo si no hay logo: el logotipo ya contiene el nombre.
            <span className={cn("whitespace-nowrap font-serif text-base tracking-wide sm:text-lg xl:text-xl", !showSolidChrome && (mobileSolid ? "sm:[text-shadow:0_1px_12px_rgba(20,19,15,0.5)]" : "[text-shadow:0_1px_12px_rgba(20,19,15,0.5)]"))}>{siteTitle}</span>
          )}
        </Link>

        <div className="flex items-center gap-4 xl:gap-8">
          <nav aria-label="Navegación principal" className="hidden xl:block">
            <ul className="flex items-center gap-9">
              {VISIBLE_NAV_LINKS.map((link) => (
                <li key={link.url}>
                  <Link
                    href={link.url}
                    className={cn(
                      "whitespace-nowrap font-sans text-[18px] font-semibold transition-colors",
                      showSolidChrome ? "text-muted hover:text-text" : "text-white/90 hover:text-white [text-shadow:0_1px_12px_rgba(20,19,15,0.5)]"
                    )}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <Link
            href={visit}
            className={cn(
              "hidden h-[52px] items-center whitespace-nowrap rounded-full px-7 font-sans text-[17px] font-bold transition-colors sm:inline-flex",
              // Sobre la portada, salvia (como el CTA de la portada); con la cabecera sólida, oliva.
              showSolidChrome ? "bg-olive text-white hover:bg-olive-dark" : "bg-[#c9cfa6] text-ink hover:bg-[#dfe2cc]"
            )}
          >
            {CONTACT_CTA_LABEL}
          </Link>

          <MobileNav dark={!showSolidChrome} darkFromSm={mobileSolid} visitHref={visit} />
        </div>
      </div>
    </header>
  );
}
