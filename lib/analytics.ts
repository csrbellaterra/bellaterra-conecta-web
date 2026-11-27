/**
 * Eventos de conversión del formulario comercial, sin plataforma de analítica:
 * se añaden a `window.dataLayer` (compatible con Google Tag Manager si algún
 * día se instala) y se emiten como evento `bc:analytics` del navegador.
 * Nunca incluyen datos personales: solo experiencia, intención y paso.
 */
export type FormEventName = "form_start" | "form_step" | "form_submit_success" | "form_submit_error" | "form_confirmation_view";

export type FormEventProps = { experience: string; intent: string; step?: number; toStep?: number; reason?: string };

declare global {
  interface Window {
    dataLayer?: Record<string, unknown>[];
  }
}

export function trackFormEvent(event: FormEventName, props: FormEventProps) {
  if (typeof window === "undefined") return;
  const payload = { event, ...props };
  (window.dataLayer = window.dataLayer ?? []).push(payload);
  window.dispatchEvent(new CustomEvent("bc:analytics", { detail: payload }));
  if (process.env.NODE_ENV === "development") console.debug("[analytics]", payload);
}
