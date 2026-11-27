import { createHmac } from "node:crypto";

/**
 * Envío de solicitudes a Google Sheets a través de un Apps Script
 * (scripts/google-apps-script/Leads.gs). Solo servidor: nunca NEXT_PUBLIC.
 *
 *   GOOGLE_SHEETS_WEBHOOK_URL     URL /exec de la aplicación web de Apps Script
 *   GOOGLE_SHEETS_WEBHOOK_SECRET  secreto compartido (≥ 32 caracteres)
 *
 * Autenticación: Apps Script no expone las cabeceras de la petición, así que
 * el cuerpo viaja firmado: { payload, ts, sig } con
 * sig = HMAC-SHA256(secreto, `${ts}.${payload}`) en hexadecimal. El script
 * rechaza firmas incorrectas y marcas de tiempo de más de 5 minutos.
 *
 * El script responde { ok, id, row, duplicate, notified, notifyError }.
 * Solo `ok: true` significa que la fila está guardada en la hoja.
 */

export type LeadPayload = {
  id: string;
  createdAt: string;
  formSlug: string;
  formTitle?: string;
  experience: string;
  intent: string;
  name?: string;
  company?: string;
  email?: string;
  phone?: string;
  meetingType?: string;
  approxDate?: string;
  people?: string;
  duration?: string;
  modality?: string;
  budget?: string;
  services?: string;
  visitPreference?: string;
  message?: string;
  answersJson: string;
  pageSource?: string;
  sourceUrl?: string;
  utmSource?: string;
  utmMedium?: string;
  utmCampaign?: string;
  privacyAccepted: boolean;
  marketingAccepted: boolean;
};

export type SheetsResult = { ok: true; id: string; row?: number; duplicate?: boolean; notified?: boolean; notifyError?: string };

export class SheetsConfigError extends Error {}

export function isSheetsConfigured(): boolean {
  return Boolean(process.env.GOOGLE_SHEETS_WEBHOOK_URL && process.env.GOOGLE_SHEETS_WEBHOOK_SECRET);
}

export function signPayload(payload: string, ts: string, secret: string): string {
  return createHmac("sha256", secret).update(`${ts}.${payload}`).digest("hex");
}

export async function createSheetsLead(lead: LeadPayload): Promise<SheetsResult> {
  const url = process.env.GOOGLE_SHEETS_WEBHOOK_URL;
  const secret = process.env.GOOGLE_SHEETS_WEBHOOK_SECRET;
  if (!url || !secret) throw new SheetsConfigError("Faltan GOOGLE_SHEETS_WEBHOOK_URL / GOOGLE_SHEETS_WEBHOOK_SECRET.");

  const payload = JSON.stringify(lead);
  const ts = String(Date.now());
  const res = await fetch(url, {
    method: "POST",
    // text/plain evita la petición previa CORS y es lo que Apps Script lee sin problemas.
    headers: { "Content-Type": "text/plain;charset=utf-8" },
    body: JSON.stringify({ payload, ts, sig: signPayload(payload, ts, secret) }),
    redirect: "follow",
    cache: "no-store",
    signal: AbortSignal.timeout(20000),
  });

  const text = await res.text();
  let body: Partial<SheetsResult> & { ok?: boolean; error?: string };
  try {
    body = JSON.parse(text);
  } catch {
    throw new Error(`Apps Script respondió ${res.status} sin JSON: ${text.slice(0, 200)}`);
  }
  if (!res.ok || body.ok !== true || !body.id) {
    throw new Error(`Apps Script rechazó la solicitud (${res.status}): ${body.error ?? "sin detalle"}`);
  }
  return body as SheetsResult;
}
