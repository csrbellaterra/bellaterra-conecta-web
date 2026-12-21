import { cn } from "@/lib/utils";

/** Cinco estrellas de reseña (decorativas; el texto accesible va en aria-label). */
export default function Stars({ className }: { className?: string }) {
  return (
    <span role="img" aria-label="Valoración: 5 de 5 estrellas" className={cn("flex gap-1", className)}>
      {Array.from({ length: 5 }, (_, i) => (
        <svg key={i} aria-hidden width="20" height="20" viewBox="0 0 20 20" fill="currentColor">
          <path d="M10 1.5l2.6 5.4 5.9.8-4.3 4.1 1 5.9L10 14.9l-5.2 2.8 1-5.9L1.5 7.7l5.9-.8z" />
        </svg>
      ))}
    </span>
  );
}
