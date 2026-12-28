import Stars from "@/components/ui/Stars";
import { cn } from "@/lib/utils";

/**
 * Testimonio con formato de reseña: cinco estrellas, cita en texto grande y
 * autor con iniciales. Citas literales de testimonios autorizados
 * (lib/testimonials.ts, lib/salesCopy.ts).
 */
export default function Review({
  quote,
  author,
  role,
  experience,
  dark = false,
  className,
}: {
  /** Varias frases sueltas de la misma reseña: cada una en su línea y con sus comillas. */
  quote: string | readonly string[];
  author: string;
  role: string;
  experience?: string;
  dark?: boolean;
  className?: string;
}) {
  const initials = author
    .split(/\s+/)
    .map((w) => w[0])
    .filter((c) => c && /\p{L}/u.test(c))
    .slice(0, 2)
    .join("")
    .toUpperCase();
  return (
    <figure
      className={cn(
        "flex flex-col gap-5 rounded-[22px] p-7 sm:p-9",
        dark ? "bg-white/[0.07] text-white" : "bg-white text-ink shadow-[0_18px_40px_-28px_rgba(20,19,15,0.45)]",
        className
      )}
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Stars className={dark ? "text-[#c9cfa6]" : "text-olive"} />
        {experience ? <span className={cn("font-sans text-[12px] font-bold uppercase tracking-[0.14em]", dark ? "text-white/60" : "text-olive")}>{experience}</span> : null}
      </div>
      <blockquote className="font-sans text-[19px] font-semibold leading-[1.45] sm:text-[22px]">
        {(typeof quote === "string" ? [quote] : quote).map((q) => (
          <p key={q} className="mt-2 first:mt-0">«{q}»</p>
        ))}
      </blockquote>
      <figcaption className="flex items-center gap-3">
        <span aria-hidden className={cn("flex h-11 w-11 shrink-0 items-center justify-center rounded-full font-sans text-[15px] font-bold", dark ? "bg-[#c9cfa6] text-ink" : "bg-olive-dark text-white")}>
          {initials}
        </span>
        <span className="flex flex-col font-sans leading-snug">
          <strong className="text-[16px]">{author}</strong>
          <span className={cn("text-[14px]", dark ? "text-white/65" : "text-muted")}>{role}</span>
        </span>
      </figcaption>
    </figure>
  );
}
