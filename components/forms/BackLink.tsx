"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import type { MouseEvent } from "react";

/**
 * «Volver»: regresa a la página de origen si el usuario llegó desde esta web
 * (historial), y si no, a la página de la experiencia. Nunca lo atrapa.
 */
export default function BackLink({ href, label = "Volver" }: { href: string; label?: string }) {
  const router = useRouter();

  function handleClick(event: MouseEvent<HTMLAnchorElement>) {
    try {
      const sameOrigin = document.referrer && new URL(document.referrer).origin === window.location.origin;
      if (sameOrigin && window.history.length > 1) {
        event.preventDefault();
        router.back();
      }
    } catch {
      // Referrer ilegible: se sigue el enlace normal.
    }
  }

  return (
    <Link
      href={href}
      onClick={handleClick}
      className="group inline-flex items-center gap-2 font-sans text-xs font-medium uppercase tracking-[0.2em] text-muted transition-colors hover:text-text"
    >
      <span aria-hidden className="transition-transform duration-300 group-hover:-translate-x-1">←</span>
      {label}
    </Link>
  );
}
