"use client";

import { useCallback, useEffect, useRef } from "react";
import { motion, useMotionValueEvent, type MotionValue } from "motion/react";
import { posterUrl, type FrameSet, type Scene } from "@/lib/experimento-scroll/scenes";
import { nearestFrame, useFrameSequence } from "./useFrameSequence";

const MAX_DPR = 2;

/**
 * Dibuja en un <canvas> el fotograma que corresponde a `progress`
 * (0–1 dentro de la escena). Ajuste tipo "cover" con punto focal
 * horizontal, para que en pantallas estrechas no se pierda lo
 * importante del encuadre. Debajo queda el póster (primer fotograma)
 * hasta que la secuencia empieza a llegar.
 */
export default function FrameCanvas({
  scene,
  set,
  progress,
  opacity,
  scale,
  onLoadProgress,
}: {
  scene: Scene;
  set: FrameSet;
  progress: MotionValue<number>;
  opacity?: MotionValue<number>;
  scale?: MotionValue<number>;
  onLoadProgress?: (value: number) => void;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const lastDrawn = useRef<HTMLImageElement | null>(null);
  const { images, progress: loadProgress, tick } = useFrameSequence(scene, set);
  const focusX = scene.focusX[set];
  const frameCount = scene.frames[set];

  const draw = useCallback(
    (force = false) => {
      const canvas = canvasRef.current;
      const ctx = canvas?.getContext("2d");
      if (!canvas || !ctx) return;
      const index = Math.round(Math.min(1, Math.max(0, progress.get())) * (frameCount - 1));
      const img = nearestFrame(images.current, index);
      if (!img || (!force && img === lastDrawn.current)) return;
      lastDrawn.current = img;

      const cw = canvas.width;
      const ch = canvas.height;
      const s = Math.max(cw / img.naturalWidth, ch / img.naturalHeight);
      const dw = img.naturalWidth * s;
      const dh = img.naturalHeight * s;
      ctx.drawImage(img, (cw - dw) * focusX, (ch - dh) / 2, dw, dh);
    },
    [focusX, frameCount, images, progress],
  );

  useMotionValueEvent(progress, "change", () => draw());

  // Redibujar cuando llegan fotogramas nuevos (el actual podía faltar).
  useEffect(() => {
    draw(true);
    onLoadProgress?.(loadProgress);
  }, [tick, loadProgress, draw, onLoadProgress]);

  // Tamaño del canvas = tamaño en pantalla × DPR (limitado a 2).
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, MAX_DPR);
      canvas.width = Math.round(canvas.clientWidth * dpr);
      canvas.height = Math.round(canvas.clientHeight * dpr);
      const ctx = canvas.getContext("2d");
      if (ctx) ctx.imageSmoothingQuality = "high";
      draw(true);
    };
    const observer = new ResizeObserver(resize);
    observer.observe(canvas);
    return () => observer.disconnect();
  }, [draw]);

  return (
    <motion.div className="absolute inset-0 will-change-transform" style={{ opacity, scale }}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={posterUrl(scene, "first")}
        alt={scene.alt}
        className="absolute inset-0 h-full w-full object-cover"
        style={{ objectPosition: `${focusX * 100}% 50%` }}
        decoding="async"
      />
      <canvas ref={canvasRef} aria-hidden className="absolute inset-0 h-full w-full" />
    </motion.div>
  );
}
