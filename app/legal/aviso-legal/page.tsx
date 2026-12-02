import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import LegalDocument, { LEGAL_OWNER, MailLink } from "@/components/legal/LegalDocument";

export const metadata: Metadata = pageMetadata({ path: "/legal/aviso-legal", title: "Aviso legal" });

export default function AvisoLegalPage() {
  return (
    <LegalDocument
      title="Aviso legal"
      updated={LEGAL_OWNER.updated}
      sections={[
        {
          heading: "Titularidad",
          body: [
            `En cumplimiento de la Ley 34/2002, de servicios de la sociedad de la información y de comercio electrónico, se informa de que este sitio web, que opera bajo la denominación comercial ${LEGAL_OWNER.brand}, es titularidad de ${LEGAL_OWNER.name}, con NIF ${LEGAL_OWNER.taxId} y domicilio en ${LEGAL_OWNER.address}.`,
            <>
              Contacto: <MailLink />.
            </>,
          ],
        },
        {
          heading: "Objeto",
          body: [
            "Este sitio web presenta los espacios, experiencias y servicios de Bellaterra Conecta y permite solicitar información, presupuestos orientativos y visitas a la finca.",
            "La presentación de un formulario no implica la contratación de un servicio ni la confirmación de una reserva. Las condiciones económicas y de contratación se facilitarán mediante la correspondiente propuesta.",
          ],
        },
        {
          heading: "Propiedad intelectual",
          body: [
            "Los textos, fotografías, vídeos, elementos gráficos, diseño y demás contenidos del sitio web están protegidos por los derechos de propiedad intelectual e industrial que correspondan a sus titulares.",
            "No se autoriza su reproducción o explotación comercial sin la correspondiente autorización, salvo en los supuestos permitidos por la legislación aplicable.",
          ],
        },
        {
          heading: "Uso del sitio",
          body: ["Las personas usuarias se comprometen a utilizar la web de forma lícita y a no realizar actividades que puedan afectar a su funcionamiento o seguridad."],
        },
        {
          heading: "Información y enlaces",
          body: [
            "Bellaterra Conecta procura mantener actualizada la información publicada. Los servicios, horarios y posibilidades de utilización de los espacios están sujetos a las condiciones y disponibilidad que se confirmen en cada propuesta.",
            "Los enlaces a páginas de terceros se ofrecen como información adicional y están sujetos a las condiciones de sus respectivos titulares.",
          ],
        },
        {
          heading: "Legislación aplicable",
          body: ["La actividad del sitio web se rige por la legislación española que corresponda, respetando en todo caso los derechos imperativos de las personas consumidoras y usuarias."],
        },
      ]}
    />
  );
}
