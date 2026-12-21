"use client";

import Link from "next/link";
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";

export type V3CoverMedia = {
  /** Foto fija: se ve desde el primer momento y queda si el vídeo no se reproduce. */
  poster: string;
  posterAlt: string;
  /** Montaje horizontal (escritorio y tablets en horizontal). */
  desktop: string;
  /** Montaje vertical con encuadre propio (teléfonos y tablets en vertical). */
  mobile: string;
};

/** Cada palabra del titular se mantiene 3 s (como la V3 aprobada). */
const WORD_MS = 3000;
const PORTRAIT_QUERY = "(max-aspect-ratio: 1/1)";

/**
 * Portada V3 (20/12/2026): foto o vídeo a pantalla completa, titular con
 * una palabra que cambia cada 3 s, descripción y un único CTA
 * «Cuéntanos tu idea» (D-21). Base: 01_Portadas/Bellaterra_Portadas_v3.html.
 *
 * - La foto se pinta primero; el vídeo (sin sonido, en bucle, en línea)
 *   solo se carga si el dispositivo lo permite: sin «reducir movimiento»
 *   ni ahorro de datos. Si falla, se queda la foto.
 * - Se descarga un solo montaje: horizontal o vertical según la pantalla.
 * - Un único H1 accesible con la frase completa; la palabra que cambia es
 *   decorativa (aria-hidden), así el lector de pantalla no relee cada cambio.
 * - Variante «bold» (por defecto desde el 20/12/2026, decisión de dirección):
 *   sin botón de pausa; el vídeo se detiene solo fuera de pantalla y no se
 *   carga con «reducir movimiento» ni ahorro de datos. La variante
 *   «editorial» conserva la pausa visible.
 * - El titular se ajusta para que la palabra más larga quepa en una línea:
 *   el botón no se mueve al cambiar de palabra.
 */
export default function V3Cover({
  lead,
  words,
  title,
  description,
  ctaHref,
  ctaLabel = "Cuéntanos tu idea",
  media,
  variant = "bold",
  secondary,
}: {
  lead: string;
  words: readonly string[];
  /** Texto del H1 para lectores de pantalla (y buscadores). */
  title: string;
  description: string;
  ctaHref: string;
  ctaLabel?: string;
  media: V3CoverMedia;
  /** «bold»: titular en bloque, CTA en botón píldora y sin control de pausa. */
  variant?: "editorial" | "bold";
  /** Solo «bold»: segundo botón claro (p. ej. ancla a lo que incluye). */
  secondary?: { href: string; label: string };
}) {
  const bold = variant === "bold";
  const videoRef = useRef<HTMLVideoElement>(null);
  const wordsRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const [src, setSrc] = useState<string | null>(null);
  const [visible, setVisible] = useState(false);
  const [paused, setPaused] = useState(false);
  const [reduced, setReduced] = useState(false);
  const [index, setIndex] = useState(0);

  // Elegir montaje (o ninguno) según el dispositivo.
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData === true;
    setReduced(reduce);
    if (reduce || saveData) return;
    const portrait = window.matchMedia(PORTRAIT_QUERY);
    const pick = () => setSrc(portrait.matches ? media.mobile : media.desktop);
    pick();
    portrait.addEventListener("change", pick);
    return () => portrait.removeEventListener("change", pick);
  }, [media.desktop, media.mobile]);

  // Palabras: cambian cada 3 s mientras no esté en pausa.
  const rotating = words.length > 1 && !reduced && !paused;
  useEffect(() => {
    if (!rotating) return;
    const timer = window.setInterval(() => setIndex((i) => (i + 1) % words.length), WORD_MS);
    return () => window.clearInterval(timer);
  }, [rotating, words.length]);

  // Ajuste del titular: la frase más larga cabe en el ancho disponible.
  const fit = useCallback(() => {
    const heading = headingRef.current;
    const box = wordsRef.current;
    if (!heading || !box) return;
    heading.style.fontSize = "";
    const size = parseFloat(getComputedStyle(heading).fontSize);
    const family = getComputedStyle(heading).fontFamily;
    const ctx = document.createElement("canvas").getContext("2d");
    if (!ctx) return;
    let widest = 0;
    for (const [i, text] of [lead, ...words].entries()) {
      const px = size * (i ? 1.04 : 1);
      ctx.font = `${i && !bold ? "italic " : ""}${bold ? "900 " : ""}${px}px ${family}`;
      // En «bold» el titular va en mayúsculas (CSS), que ocupan más: se mide igual.
      const shown = bold ? text.toLocaleUpperCase("es") : text;
      widest = Math.max(widest, ctx.measureText(shown).width * 1.04 + (bold && i ? px * 0.3 : 0));
    }
    const room = box.clientWidth;
    let current = size;
    if (widest > room) {
      current = (size * room) / widest;
      heading.style.fontSize = `${current}px`;
    }
    // Comprobación con el texto real: si algo aún se sale, se reduce lo justo.
    const left = box.getBoundingClientRect().left;
    const overflow = Math.max(0, ...Array.from(heading.querySelectorAll("span, i")).map((el) => el.getBoundingClientRect().right - left)) - room;
    if (overflow > 0.5) heading.style.fontSize = `${(current * room) / (room + overflow)}px`;
  }, [lead, words, bold]);

  useLayoutEffect(() => {
    fit();
    window.addEventListener("resize", fit);
    document.fonts?.ready.then(fit).catch(() => undefined);
    return () => window.removeEventListener("resize", fit);
  }, [fit]);

  // El vídeo solo se reproduce mientras la portada está en pantalla.
  useEffect(() => {
    const video = videoRef.current;
    const section = video?.closest("section");
    if (!video || !section || paused) return;
    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) video.play().catch(() => undefined);
      else video.pause();
    });
    io.observe(section);
    return () => io.disconnect();
  }, [src, paused]);

  function togglePause() {
    const video = videoRef.current;
    const next = !paused;
    setPaused(next);
    if (!video) return;
    if (next) video.pause();
    else video.play().catch(() => setPaused(true));
  }

  const showControl = !bold && !!src && !reduced;

  return (
    <section aria-labelledby="portada-titulo" className="relative isolate h-[100svh] min-h-[520px] w-full overflow-hidden bg-[#1f3025] text-[#fffaf0]">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={media.poster}
        alt={media.posterAlt}
        fetchPriority="high"
        decoding="async"
        className="absolute inset-0 h-full w-full object-cover"
      />
      {src ? (
        <video
          ref={videoRef}
          key={src}
          src={src}
          muted
          loop
          playsInline
          autoPlay
          preload="auto"
          aria-hidden="true"
          tabIndex={-1}
          onPlaying={() => setVisible(true)}
          onError={() => {
            setVisible(false);
            setSrc(null);
          }}
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-500 ease-out ${visible ? "opacity-100" : "opacity-0"}`}
        />
      ) : null}

      {/* Velos de legibilidad de la V3: arriba para la navegación, abajo a la izquierda para el texto. */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 [background:linear-gradient(to_bottom,rgba(8,18,11,.47),rgba(8,15,12,0)_28%,rgba(9,17,11,.04)_56%,rgba(6,14,9,.36)),radial-gradient(ellipse_83%_86%_at_1%_77%,rgba(5,16,10,.69),rgba(5,17,9,.39)_51%,transparent_100%)] [@media(max-aspect-ratio:1/1)]:[background:linear-gradient(180deg,rgba(5,16,10,.53),transparent_25%,rgba(5,16,10,.07)_39%,rgba(4,15,9,.68)_84%,rgba(5,16,10,.76))]"
      />

      <div
        ref={wordsRef}
        className="absolute bottom-[clamp(68px,11.1svh,148px)] left-[clamp(22px,5.9vw,144px)] right-[clamp(22px,5.9vw,144px)] flex flex-col items-start [text-shadow:0_1px_5px_rgba(5,18,11,0.22)] [@media(max-aspect-ratio:1/1)]:bottom-[clamp(106px,16.3svh,168px)]"
      >
        <h1
          id="portada-titulo"
          ref={headingRef}
          className={
            bold
              ? "m-0 mb-[0.32em] font-serif text-[clamp(48px,min(7.6vw,12.6svh),150px)] font-black uppercase leading-[0.92] tracking-[0.004em] [@media(max-aspect-ratio:1/1)]:text-[min(12.4vw,10.5svh)]"
              : "m-0 mb-[0.3em] ml-[-0.038em] font-serif text-[clamp(44px,min(7.43vw,12.3svh),172px)] font-normal leading-[0.95] tracking-[-0.043em] [@media(max-aspect-ratio:1/1)]:text-[min(11.13vw,10svh)]"
          }
        >
          <span className="sr-only">{title}</span>
          <span aria-hidden className="block whitespace-nowrap">
            {lead}
          </span>
          <i
            aria-hidden
            key={index}
            className={
              bold
                ? "mt-[0.06em] block w-fit whitespace-nowrap not-italic motion-safe:animate-[v3word_.45s_cubic-bezier(.22,.61,.36,1)_both]"
                : "block whitespace-nowrap pb-[0.04em] pr-[0.14em] text-[1.04em] leading-[1.02] tracking-[-0.041em] text-[#fff4de] motion-safe:animate-[v3word_.45s_cubic-bezier(.22,.61,.36,1)_both]"
            }
          >
            {bold ? (
              // Palabra que cambia: «rotulador» salvia, algo inclinado e irregular, para que se vea que rota.
              <span className="relative isolate inline-block px-[0.14em] text-ink [text-shadow:none]">
                <span
                  aria-hidden
                  className="absolute inset-x-0 inset-y-[0.02em] -z-10 -rotate-[1.2deg] rounded-[0.22em_0.5em_0.28em_0.45em] bg-[#c9cfa6] shadow-[0_0.06em_0.5em_rgba(8,18,11,0.25)]"
                />
                {words[index] ?? words[0]}
              </span>
            ) : (
              (words[index] ?? words[0])
            )}
          </i>
        </h1>
        <p className="m-0 w-[min(42vw,26em)] font-sans text-[clamp(16px,min(1.76vw,2.88svh),32px)] leading-[1.37] tracking-[-0.009em] text-[#fffef9] [text-wrap:pretty] [@media(max-aspect-ratio:1/1)]:w-[min(95%,25em)] [@media(max-aspect-ratio:1/1)]:text-[clamp(15px,3.98vw,22px)]">
          {description}
        </p>
        {bold ? (
          <div className="mt-[clamp(22px,4.2svh,52px)] flex flex-wrap items-center gap-3 [@media(max-aspect-ratio:1/1)]:mt-[3svh]">
            <Link href={ctaHref} className="btn-cta">
              {ctaLabel}
            </Link>
            {secondary ? (
              <Link href={secondary.href} className="btn-cta-light">
                {secondary.label}
              </Link>
            ) : null}
          </div>
        ) : (
          <Link
          href={ctaHref}
          className="group relative mt-[clamp(20px,4.35svh,66px)] flex items-center gap-[1.12em] font-sans text-[clamp(17px,1.7vw,32px)] leading-[1.8] text-[#fffaf0] after:absolute after:bottom-[2px] after:left-0 after:right-0 after:h-px after:bg-current focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[6px] focus-visible:outline-current [@media(max-aspect-ratio:1/1)]:mt-[2.8svh] [@media(max-aspect-ratio:1/1)]:text-[clamp(17px,4.8vw,22px)]"
        >
          {ctaLabel}
          <svg width="20" height="20" viewBox="0 0 22 22" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden className="h-[0.9em] w-[0.9em] transition-transform duration-300 group-hover:-translate-y-[3px] group-hover:translate-x-[2px]">
            <path d="M3 19 19 3M5 3h14v14" />
          </svg>
        </Link>
        )}
      </div>

      {showControl ? (
        <button
          type="button"
          onClick={togglePause}
          aria-label={paused ? "Reproducir vídeo y titulares" : "Pausar vídeo y titulares"}
          title={paused ? "Reproducir vídeo y titulares" : "Pausar vídeo y titulares"}
          className="absolute bottom-[clamp(42px,8.5svh,100px)] right-[clamp(22px,5.9vw,144px)] inline-flex h-11 min-w-[44px] items-center justify-center rounded-full border border-white/60 bg-[#15221855] backdrop-blur-[8px] transition-colors hover:bg-[#152218ad] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white [@media(max-aspect-ratio:1/1)]:bottom-[max(28px,calc(env(safe-area-inset-bottom)+18px))]"
        >
          <svg aria-hidden viewBox="0 0 24 24" width="21" height="21" fill="currentColor">
            <path d={paused ? "M7 4 20 12 7 20z" : "M6 5h4v14H6zm8 0h4v14h-4z"} />
          </svg>
        </button>
      ) : null}
    </section>
  );
}
