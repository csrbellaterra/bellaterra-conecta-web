"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";

const MONTHS = ["Enero", "Febrero", "Marzo", "Abril", "Mayo", "Junio", "Julio", "Agosto", "Septiembre", "Octubre", "Noviembre", "Diciembre"];
const DAYS = [
  ["L", "lunes"],
  ["M", "martes"],
  ["X", "miércoles"],
  ["J", "jueves"],
  ["V", "viernes"],
  ["S", "sábado"],
  ["D", "domingo"],
];
/** Años que se pueden elegir: el actual y los dos siguientes. */
const YEARS_AHEAD = 2;

const iso = (y: number, m: number, d: number) => `${y}-${String(m + 1).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
const parse = (value: string) => /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);

/**
 * Selector de fecha de los formularios de solicitud: mes y año con
 * desplegable o flechas, y los días a la vista. Devuelve AAAA-MM-DD.
 * No muestra disponibilidad: no hay ningún calendario de reservas conectado.
 */
export default function DateCalendar({ value, onChange, labelledBy }: { value: string; onChange: (value: string) => void; labelledBy?: string }) {
  const now = new Date();
  const today = iso(now.getFullYear(), now.getMonth(), now.getDate());
  const selected = parse(value);
  const [view, setView] = useState({ y: selected ? +selected[1] : now.getFullYear(), m: selected ? +selected[2] - 1 : now.getMonth() });

  const first = now.getFullYear() * 12 + now.getMonth();
  const last = (now.getFullYear() + YEARS_AHEAD) * 12 + 11;
  const at = view.y * 12 + view.m;
  const show = (month: number) => {
    const n = Math.max(first, Math.min(last, month));
    setView({ y: Math.floor(n / 12), m: n % 12 });
  };

  const blanks = (new Date(view.y, view.m, 1).getDay() + 6) % 7;
  const count = new Date(view.y, view.m + 1, 0).getDate();
  const select = "h-11 rounded-lg border-2 border-ink/15 bg-white px-2 font-sans text-[17px] font-bold text-ink hover:border-ink";
  const arrow = "flex h-11 w-11 shrink-0 items-center justify-center rounded-full border-2 border-ink/15 text-ink transition-colors hover:border-ink disabled:opacity-30 disabled:hover:border-ink/15";

  return (
    <div role="group" aria-labelledby={labelledBy} className="w-full max-w-[420px] rounded-2xl border-2 border-ink bg-white p-3 sm:p-4">
      <div className="flex items-center justify-between gap-2">
        <button type="button" onClick={() => show(at - 1)} disabled={at <= first} aria-label="Mes anterior" className={arrow}>
          <Chevron d="M10 3 5 8l5 5" />
        </button>
        <div className="flex gap-2">
          <select aria-label="Mes" value={view.m} onChange={(e) => show(view.y * 12 + +e.target.value)} className={select}>
            {MONTHS.map((name, m) => (
              <option key={name} value={m} disabled={view.y * 12 + m < first}>
                {name}
              </option>
            ))}
          </select>
          <select aria-label="Año" value={view.y} onChange={(e) => show(+e.target.value * 12 + view.m)} className={select}>
            {Array.from({ length: YEARS_AHEAD + 1 }, (_, i) => now.getFullYear() + i).map((y) => (
              <option key={y} value={y}>
                {y}
              </option>
            ))}
          </select>
        </div>
        <button type="button" onClick={() => show(at + 1)} disabled={at >= last} aria-label="Mes siguiente" className={arrow}>
          <Chevron d="m6 3 5 5-5 5" />
        </button>
      </div>

      <div className="mt-3 grid grid-cols-7 gap-1 text-center font-sans">
        {DAYS.map(([short, name]) => (
          <span key={name} className="py-1 text-[13px] font-bold text-muted">
            <span aria-hidden>{short}</span>
            <span className="sr-only">{name}</span>
          </span>
        ))}
        {Array.from({ length: blanks }, (_, i) => (
          <span key={`b${i}`} aria-hidden />
        ))}
        {Array.from({ length: count }, (_, i) => {
          const day = iso(view.y, view.m, i + 1);
          const active = day === value;
          return (
            <button
              key={day}
              type="button"
              disabled={day < today}
              aria-pressed={active}
              aria-label={`${i + 1} de ${MONTHS[view.m].toLowerCase()} de ${view.y}`}
              onClick={() => onChange(day)}
              className={cn(
                "h-10 rounded-lg text-[16px] font-semibold tabular-nums transition-colors disabled:font-normal disabled:text-ink/30",
                active ? "bg-ink text-white" : "text-ink enabled:hover:bg-[#dfe2cc]"
              )}
            >
              {i + 1}
            </button>
          );
        })}
      </div>
    </div>
  );
}

function Chevron({ d }: { d: string }) {
  return (
    <svg aria-hidden width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <path d={d} />
    </svg>
  );
}
