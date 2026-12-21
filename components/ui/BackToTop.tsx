"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

/**
 * Volver arriba flotante (V4, 20/12/2026): un círculo con una flecha, fijo
 * abajo a la derecha, que aparece al bajar más de media pantalla y se oculta
 * cerca del inicio. Así, en cualquier punto (sobre todo en el teléfono) se
 * vuelve arriba con un toque, donde están la cabecera y el CTA.
 * Es un ancla nativa («#top» lleva al inicio del documento); el
 * desplazamiento suave y su desactivación con «reducir movimiento» están en
 * globals.css.
 */
export default function BackToTop() {
  const [visible, setVisible] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > window.innerHeight * 0.6);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (pathname?.startsWith("/studio")) return null;

  return (
    <a
      href="#top"
      aria-label="Volver arriba"
      title="Volver arriba"
      tabIndex={visible ? 0 : -1}
      aria-hidden={!visible}
      className={cn(
        "fixed bottom-[max(18px,calc(env(safe-area-inset-bottom)+12px))] right-4 z-40 flex h-[52px] w-[52px] items-center justify-center rounded-full border-2 border-ink bg-[#c9cfa6] text-ink shadow-[3px_4px_0_#14130f] hover:bg-[#dfe2cc] transition-[opacity,transform] duration-300 hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink sm:right-6 sm:bottom-6",
        visible ? "opacity-100" : "pointer-events-none translate-y-3 opacity-0"
      )}
    >
      <svg aria-hidden width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
        <path d="M6 15l6-6 6 6" />
      </svg>
    </a>
  );
}
