import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import LegalDocument, { LEGAL_OWNER } from "@/components/legal/LegalDocument";

export const metadata: Metadata = pageMetadata({ path: "/legal/cookies", title: "Política de cookies" });

/**
 * Refleja el comportamiento real de la V1: sin cookies analíticas ni
 * publicitarias; solo almacenamiento local de la preferencia de pausa del
 * vídeo (lib/motionPreference.ts). Si se añade analítica o publicidad, hay
 * que actualizar esta página y habilitar el consentimiento ANTES de activarla.
 */
export default function CookiesPage() {
  return (
    <LegalDocument
      title="Política de cookies"
      updated={LEGAL_OWNER.updated}
      sections={[
        {
          heading: "1. Qué son las cookies",
          body: [
            "Las cookies son pequeños archivos que determinados sitios web pueden almacenar en el dispositivo de quien los visita. Otras tecnologías, como el almacenamiento local del navegador, permiten guardar determinadas preferencias.",
          ],
        },
        {
          heading: "2. Tecnologías utilizadas actualmente",
          body: [
            "Según la revisión técnica de la versión inicial de Bellaterra Conecta, la web no incorpora cookies propias de publicidad o seguimiento analítico.",
            "La web puede utilizar almacenamiento local para recordar la preferencia de reproducción o pausa del vídeo de presentación. Esta preferencia tiene una finalidad funcional.",
            "El alojamiento y los servicios técnicos pueden utilizar mecanismos estrictamente necesarios para garantizar el funcionamiento y la seguridad de la web.",
          ],
        },
        {
          heading: "3. Cookies de terceros",
          body: [
            "Los enlaces a servicios externos, como redes sociales o reseñas, pueden conducir a páginas que utilizan sus propias cookies y políticas de privacidad.",
            "El uso de cookies o tecnologías de terceros dentro de nuestra web se revisará cuando se incorporen nuevas funcionalidades.",
          ],
        },
        {
          heading: "4. Gestión de cookies",
          body: ["Las personas usuarias pueden administrar o eliminar las cookies y los datos almacenados localmente desde la configuración de su navegador."],
        },
        {
          heading: "5. Actualizaciones",
          body: [
            "Si se incorporan tecnologías analíticas, publicitarias o de otra naturaleza que requieran consentimiento, esta política se actualizará y se habilitará el mecanismo de consentimiento que corresponda antes de utilizarlas.",
          ],
        },
      ]}
    />
  );
}
