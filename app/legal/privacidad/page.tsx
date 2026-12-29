import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import LegalDocument, { LEGAL_OWNER, MailLink } from "@/components/legal/LegalDocument";

export const metadata: Metadata = pageMetadata({ path: "/legal/privacidad", title: "Política de privacidad" });

export default function PrivacidadPage() {
  return (
    <LegalDocument
      title="Política de privacidad"
      updated="29 de diciembre de 2026"
      sections={[
        {
          heading: "1. Responsable",
          body: [
            `${LEGAL_OWNER.name}, NIF ${LEGAL_OWNER.taxId}, con domicilio en Carrer Enric Losantos, 4, 08193 Cerdanyola del Vallès, Barcelona.`,
            <>
              Contacto para protección de datos: <MailLink />.
            </>,
          ],
        },
        {
          heading: "2. Datos que tratamos",
          body: [
            "Cuando una persona completa nuestros formularios, podemos recoger nombre, empresa, dirección de correo electrónico, teléfono, localidad, tipo de encuentro, fecha, número de asistentes, presupuesto orientativo, servicios de interés, preferencias de visita, cómo nos ha conocido y comentarios que facilite voluntariamente.",
            "También podemos registrar información técnica necesaria para el funcionamiento y la seguridad del formulario, así como el origen de la solicitud y los parámetros de campaña cuando estén disponibles.",
          ],
        },
        {
          heading: "3. Finalidades",
          body: [
            "Utilizamos los datos para atender las solicitudes recibidas, contactar con las personas interesadas, preparar propuestas y presupuestos, concertar visitas a la finca y gestionar las comunicaciones relacionadas con estas gestiones.",
            "Si una persona acepta expresamente recibir novedades comerciales, también podremos enviarle comunicaciones sobre Bellaterra Conecta. Esta suscripción es opcional.",
            "Asimismo, tratamos los datos técnicos estrictamente necesarios para prevenir abusos, proteger los formularios y resolver incidencias.",
          ],
        },
        {
          heading: "4. Base jurídica",
          body: [
            "El tratamiento de las solicitudes comerciales se fundamenta en la aplicación de medidas precontractuales solicitadas por la persona interesada.",
            "Las comunicaciones comerciales no necesarias para atender la solicitud se basarán en el consentimiento cuando sea exigible, que podrá retirarse en cualquier momento.",
            "Los tratamientos necesarios para proteger la seguridad del servicio podrán basarse en el interés legítimo del responsable, previa valoración de su procedencia.",
          ],
        },
        {
          heading: "5. Destinatarios y proveedores",
          body: [
            "Los datos serán accesibles únicamente por las personas autorizadas de Bellaterra Conecta y por los proveedores tecnológicos necesarios para prestar el servicio.",
            "Actualmente utilizamos herramientas de Google para el registro de solicitudes y las comunicaciones por correo electrónico, y Vercel para el alojamiento y funcionamiento de la web.",
            "Cuando corresponda, el uso de estos servicios deberá contar con las condiciones y garantías de protección de datos exigidas por la normativa aplicable. Algunos proveedores pueden realizar tratamientos internacionales sujetos a las garantías previstas por el RGPD.",
            "No vendemos los datos personales a anunciantes ni a terceros.",
          ],
        },
        {
          heading: "6. Conservación",
          body: [
            "Las solicitudes que no den lugar a contratación se conservarán, como criterio operativo, durante un máximo de 12 meses desde la última interacción relevante, salvo que deban conservarse durante otro plazo por una obligación legal o una necesidad legítima debidamente justificada.",
            "Cuando exista una relación contractual, los datos necesarios se conservarán durante los plazos legales aplicables.",
            "Los datos utilizados para comunicaciones comerciales basadas en consentimiento se tratarán hasta su retirada, sin perjuicio de los registros mínimos necesarios para acreditar su gestión.",
          ],
        },
        {
          heading: "7. Derechos",
          body: [
            "Las personas interesadas pueden solicitar el acceso, rectificación, supresión, oposición, limitación y portabilidad de sus datos, en los supuestos legalmente previstos.",
            "También pueden retirar el consentimiento prestado sin que ello afecte a la licitud del tratamiento anterior.",
            <>
              Las solicitudes pueden dirigirse a <MailLink />.
            </>,
            <>
              Si consideran que sus derechos no han sido atendidos, pueden presentar una reclamación ante la Agencia Española de Protección de Datos,{" "}
              <a href="https://www.aepd.es" target="_blank" rel="noopener noreferrer" className="text-olive-dark underline underline-offset-4">
                www.aepd.es
              </a>
              .
            </>,
          ],
        },
        {
          heading: "8. Seguridad",
          body: ["Aplicamos medidas organizativas y técnicas destinadas a proteger la información y limitar su acceso a las personas autorizadas."],
        },
        {
          heading: "9. Actualizaciones",
          body: ["Esta política podrá modificarse para reflejar cambios en los servicios o tratamientos de datos."],
        },
      ]}
    />
  );
}
