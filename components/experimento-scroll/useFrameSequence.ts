"use client";

import { useEffect, useRef, useState } from "react";
import { frameUrl, type FrameSet, type Scene } from "@/lib/experimento-scroll/scenes";

const CONCURRENCY = 6;

/**
 * Orden de carga "de grueso a fino": primero 1 de cada 16 fotogramas
 * (y el último), luego 1 de cada 8, 4, 2 y 1. Así el scroll tiene
 * cobertura en toda la escena desde el principio y la secuencia va
 * ganando fluidez mientras termina de cargar.
 */
function coarseToFine(n: number): number[] {
  const seen = new Set<number>();
  const order: number[] = [];
  const push = (i: number) => {
    if (!seen.has(i)) {
      seen.add(i);
      order.push(i);
    }
  };
  push(0);
  push(n - 1);
  for (const step of [16, 8, 4, 2, 1]) {
    for (let i = 0; i < n; i += step) push(i);
  }
  return order;
}

/**
 * Precarga y decodifica una secuencia de fotogramas WebP. Devuelve las
 * imágenes en un ref (para dibujar en canvas sin re-render por
 * fotograma), el porcentaje cargado y un contador que cambia cuando
 * llega un fotograma nuevo (para redibujar si faltaba el actual).
 */
export function useFrameSequence(scene: Scene, set: FrameSet | null) {
  const images = useRef<(HTMLImageElement | null)[]>([]);
  const [loaded, setLoaded] = useState(0);
  const [tick, setTick] = useState(0);
  const total = set ? scene.frames[set] : 0;

  useEffect(() => {
    if (!set) return;
    const n = scene.frames[set];
    images.current = new Array(n).fill(null);
    setLoaded(0);
    let cancelled = false;
    let cursor = 0;
    let done = 0;
    const order = coarseToFine(n);

    const next = () => {
      if (cancelled || cursor >= order.length) return;
      const index = order[cursor++];
      const img = new Image();
      img.decoding = "async";
      img.src = frameUrl(scene, set, index);
      img
        .decode()
        .then(() => {
          if (!cancelled) images.current[index] = img;
        })
        .catch(() => {
          // Fotograma ausente o corrupto: se usará el vecino más cercano.
        })
        .finally(() => {
          if (cancelled) return;
          done++;
          // Re-render solo cada pocos fotogramas para no saturar React.
          if (done % 6 === 0 || done === n) {
            setLoaded(done);
            setTick((t) => t + 1);
          }
          next();
        });
    };

    for (let k = 0; k < CONCURRENCY; k++) next();
    return () => {
      cancelled = true;
    };
  }, [scene, set]);

  return { images, progress: total ? loaded / total : 0, tick };
}

/** Fotograma cargado más cercano al índice pedido (o null si aún no hay ninguno). */
export function nearestFrame(images: (HTMLImageElement | null)[], index: number) {
  for (let d = 0; d < images.length; d++) {
    if (images[index - d]) return images[index - d];
    if (images[index + d]) return images[index + d];
  }
  return null;
}
