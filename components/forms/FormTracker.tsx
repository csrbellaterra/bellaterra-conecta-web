"use client";

import { useEffect, useRef } from "react";
import { trackFormEvent, type FormEventName } from "@/lib/analytics";

/** Emite un evento una sola vez al mostrarse (p. ej. la vista de la confirmación). */
export default function FormTracker({ event, experience, intent }: { event: FormEventName; experience: string; intent: string }) {
  const sent = useRef(false);
  useEffect(() => {
    if (sent.current) return;
    sent.current = true;
    trackFormEvent(event, { experience, intent });
  }, [event, experience, intent]);
  return null;
}
