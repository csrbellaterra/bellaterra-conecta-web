import Stars from "@/components/ui/Stars";
import { GOOGLE_REVIEWS as G } from "@/lib/googleReviews";

function GoogleMark({ size = 24 }: { size?: number }) {
  return (
    <svg aria-hidden width={size} height={size} viewBox="0 0 48 48" className="shrink-0">
      <path fill="#EA4335" d="M24 9.5c3.5 0 6.7 1.2 9.2 3.6l6.9-6.9C35.9 2.4 30.5 0 24 0 14.6 0 6.5 5.4 2.6 13.2l8 6.2C12.4 13.7 17.7 9.5 24 9.5z" />
      <path fill="#4285F4" d="M47 24.6c0-1.6-.2-3.1-.4-4.6H24v9h12.9c-.6 3-2.2 5.5-4.8 7.2l7.7 6C44.4 38 47 31.8 47 24.6z" />
      <path fill="#FBBC05" d="M10.5 28.6a14.5 14.5 0 0 1 0-9.2l-8-6.2a24 24 0 0 0 0 21.6l8-6.2z" />
      <path fill="#34A853" d="M24 48c6.5 0 11.9-2.1 15.9-5.8l-7.7-6c-2.2 1.5-4.9 2.3-8.2 2.3-6.3 0-11.6-4.2-13.5-9.9l-8 6.2C6.5 42.6 14.6 48 24 48z" />
    </svg>
  );
}

const external = { href: G.url, target: "_blank", rel: "noopener noreferrer" } as const;

/** Franja con la nota de Google, antes de los testimonios (opción C, aprobada el 27/12/2026). */
export function GoogleReviewsBand() {
  return (
    <div className="flex flex-col gap-7 rounded-[22px] bg-olive-dark p-7 text-white sm:flex-row sm:items-center sm:justify-between sm:p-10">
      <div className="flex items-center gap-5">
        <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-white">
          <GoogleMark size={34} />
        </span>
        <div className="flex flex-col gap-2">
          <p className="font-serif text-[30px] font-black leading-none sm:text-[40px]">{G.rating} sobre 5 en Google</p>
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-sans text-[17px] text-white/85">
            <Stars className="text-[#c9cfa6]" /> {G.count} reseñas de quienes ya han venido
          </div>
        </div>
      </div>
      <a {...external} className="btn-cta w-fit whitespace-nowrap">
        Leer las reseñas <span aria-hidden>↗</span>
      </a>
    </div>
  );
}
