"use client";

import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import Link from "next/link";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "motion/react";
import { COPY, SCENES, TIMELINE, posterUrl, type FrameSet } from "@/lib/experimento-scroll/scenes";
import FrameCanvas from "./FrameCanvas";
import StaticFilm from "./StaticFilm";

type Mode = FrameSet | "static";

/**
 * Película controlada por scroll: un contenedor alto con un escenario
 * `sticky` de 100svh. El progreso de scroll (0–1) se suaviza con un
 * muelle y se reparte entre la escena de la terraza (IA-1), un velo
 * editorial que marca el cambio de mirada, y la escena de las vistas
 * (IA-7). Todo es reversible: subir el scroll rebobina.
 */
export default function ScrollFilm() {
  const reduceMotion = useReducedMotion();
  const [mode, setMode] = useState<Mode | null>(null);

  useEffect(() => {
    const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    if (reduceMotion || connection?.saveData) setMode("static");
    else setMode(window.matchMedia("(max-width: 767px)").matches ? "mobile" : "desktop");
  }, [reduceMotion]);

  if (mode === "static") return <StaticFilm />;
  return (
    <>
      <Film set={mode} />
      <Outro />
    </>
  );
}

function Film({ set }: { set: FrameSet | null }) {
  const trackRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: trackRef, offset: ["start start", "end end"] });
  // Muelle corto: absorbe los saltos de la rueda sin sensación de retraso.
  const p = useSpring(scrollYProgress, { stiffness: 220, damping: 40, mass: 0.4, restDelta: 0.0002 });

  const terraceProgress = useTransform(p, [...TIMELINE.terrace], [0, 1]);
  const viewsProgress = useTransform(p, [...TIMELINE.views], [0, 1]);

  // Terraza: ligero avance óptico al final y salida bajo el velo.
  const terraceScale = useTransform(p, [0.3, 0.52], [1, 1.05]);
  const terraceOpacity = useTransform(p, [0.48, 0.52], [1, 0]);
  // Vistas: entran bajo el velo y se asientan de 1.06 a 1.
  const viewsOpacity = useTransform(p, [0.5, 0.54], [0, 1]);
  const viewsScale = useTransform(p, [0.5, 0.72], [1.06, 1]);
  const veil = useTransform(p, [...TIMELINE.veil], [0, 0.94, 0]);

  const [loaded, setLoaded] = useState({ ia1: 0, ia7: 0 });
  const onIa1 = useCallback((v: number) => setLoaded((s) => ({ ...s, ia1: v })), []);
  const onIa7 = useCallback((v: number) => setLoaded((s) => ({ ...s, ia7: v })), []);
  const loadTotal = (loaded.ia1 + loaded.ia7) / 2;

  return (
    <div ref={trackRef} className="relative h-[460svh] md:h-[600svh]">
      <div className="sticky top-0 h-[100svh] w-full overflow-hidden bg-ink">
        {set ? (
          <>
            <FrameCanvas scene={SCENES.ia7} set={set} progress={viewsProgress} opacity={viewsOpacity} scale={viewsScale} onLoadProgress={onIa7} />
            <FrameCanvas scene={SCENES.ia1} set={set} progress={terraceProgress} opacity={terraceOpacity} scale={terraceScale} onLoadProgress={onIa1} />
          </>
        ) : (
          // HTML inicial (antes de hidratar o sin JavaScript): póster de la terraza.
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={posterUrl(SCENES.ia1, "first")}
            alt={SCENES.ia1.alt}
            className="absolute inset-0 h-full w-full object-cover"
            style={{ objectPosition: `${SCENES.ia1.focusX.desktop * 100}% 50%` }}
          />
        )}

        {/* Degradados suaves para legibilidad del texto, sin oscurecer la foto. */}
        <div className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-black/35 to-transparent" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[45%] bg-gradient-to-t from-black/50 via-black/15 to-transparent" />

        {/* Velo crema: cambio de mirada entre el espacio y el paisaje. */}
        <motion.div className="pointer-events-none absolute inset-0 bg-background" style={{ opacity: veil }} />

        <Link
          href="/"
          className="absolute left-5 top-5 font-serif text-xl tracking-wide text-white/90 sm:left-8 sm:top-7 lg:left-12"
        >
          Bellaterra Conecta
        </Link>

        <Caption p={p} range={[-1, 0, 0.06, 0.1]} className="bottom-[14svh]">
          <p className="mb-4 font-sans text-xs uppercase tracking-[0.28em] text-white/75">{COPY.kicker}</p>
          <h1 className="max-w-3xl font-serif text-5xl leading-[1.02] text-white sm:text-6xl lg:text-7xl">
            {COPY.opening}
          </h1>
        </Caption>

        <Caption p={p} range={[0.16, 0.21, 0.34, 0.4]} className="bottom-[12svh]">
          <p className="max-w-xl font-serif text-3xl italic leading-tight text-white sm:text-4xl lg:text-5xl">
            {COPY.terrace}
          </p>
        </Caption>

        <Caption p={p} range={[0.455, 0.49, 0.525, 0.548]} className="inset-y-0 flex items-center justify-center text-center">
          <p className="mx-auto max-w-2xl font-serif text-4xl leading-tight text-text sm:text-5xl lg:text-6xl">
            {COPY.bridge}
          </p>
        </Caption>

        <Caption p={p} range={[0.62, 0.68, 2, 3]} className="bottom-[10svh]">
          <p className="font-sans text-xs uppercase tracking-[0.28em] text-white/85">{COPY.viewsLabel}</p>
        </Caption>

        <ScrollCue p={p} />

        {set && loadTotal < 1 && (
          <div className="absolute inset-x-0 bottom-0 h-px bg-white/10" aria-hidden>
            <div className="h-full bg-white/60 transition-[width] duration-300" style={{ width: `${loadTotal * 100}%` }} />
          </div>
        )}
      </div>
    </div>
  );
}

function Caption({
  p,
  range,
  className,
  children,
}: {
  p: MotionValue<number>;
  /** Entra en [0]→[1], se mantiene hasta [2] y sale en [3] (fracciones del scroll). */
  range: [number, number, number, number];
  className?: string;
  children: ReactNode;
}) {
  const opacity = useTransform(p, range, [0, 1, 1, 0]);
  const y = useTransform(p, [range[0], range[1]], [16, 0]);
  return (
    <motion.div
      className={`pointer-events-none absolute inset-x-0 px-5 sm:px-8 lg:px-12 ${className ?? ""}`}
      style={{ opacity, y }}
    >
      {children}
    </motion.div>
  );
}

function ScrollCue({ p }: { p: MotionValue<number> }) {
  const opacity = useTransform(p, [0, 0.03], [1, 0]);
  return (
    <motion.div
      className="pointer-events-none absolute bottom-6 right-5 flex items-center gap-3 font-sans text-[11px] uppercase tracking-[0.28em] text-white/70 sm:right-8 lg:right-12"
      style={{ opacity }}
      aria-hidden
    >
      Desliza
      <span className="block h-8 w-px bg-white/50" />
    </motion.div>
  );
}

function Outro() {
  return (
    <section className="bg-background">
      <div className="mx-auto flex w-full max-w-content flex-col gap-6 px-5 py-2xl sm:px-8 lg:px-12">
        <p className="font-sans text-xs uppercase tracking-[0.28em] text-muted">Bellaterra Conecta</p>
        <p className="max-w-2xl font-serif text-4xl leading-tight text-text sm:text-5xl">
          Primero el lugar. Después, todo lo que se ve desde él.
        </p>
        <Link href="/" className="link-editorial">
          Volver a la web
        </Link>
        <p className="font-sans text-xs text-muted">Prototipo interno · no indexado</p>
      </div>
    </section>
  );
}
