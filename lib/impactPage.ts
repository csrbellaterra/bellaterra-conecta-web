/**
 * Página Impacto PLASTY según el documento de Toni (11/12/2026).
 * Aprobada por dirección el 27/12/2026.
 *
 * Las cifras de aquí son la base registrada de mayo a octubre (30 encuentros
 * × 70 kg). Se sustituyen solas al activar la cifra en Sanity → Impacto (kilos,
 * contribuciones, periodo y fecha). No se presentan como kilos ya reciclados.
 */
export const IMPACT_PAGE = {
  hero: {
    eyebrow: "Impacto PLASTY",
    title: "Encuentros\nque suman.",
    body: "Cada jornada y celebración en Bellaterra Conecta contribuye a financiar la recogida y el reciclaje de plástico. Con PLASTY, sumamos las aportaciones de quienes comparten la finca y mostramos cómo se transforman en una acción conjunta.",
    cta: "Descubre cómo funciona",
  },
  how: {
    eyebrow: "Cómo funciona",
    title: ["Cada encuentro", "suma 70 kg."],
    body: "Cada jornada o celebración incorpora una aportación destinada a financiar el servicio de recogida y reciclaje de 70 kg de plástico a través de Corsair Group International.",
    steps: [
      { title: "Registramos", body: "Anotamos la aportación vinculada a cada encuentro." },
      { title: "Agrupamos", body: "Al cierre del año juntamos las aportaciones y adquirimos los CSR: los créditos de plástico correspondientes." },
      { title: "Publicamos", body: "Compartimos en esta página el certificado con los kilos acreditados." },
    ],
  },
  totals: {
    period: "Mayo – octubre de 2026",
    title: ["Lo que estamos", "sumando juntos."],
    kg: 2100,
    kgLabel: "asociados a las aportaciones registradas",
    encounters: 30,
    encountersLabel: "encuentros con aportación PLASTY registrada",
    note: "Estas cifras corresponden a los encuentros registrados en el periodo indicado. Con las aportaciones reunidas durante el año adquirimos los CSR al cierre.",
    updatedAt: "2026-11-12",
  },
  closing: {
    title: ["Tu próximo encuentro", "también puede sumar."],
    body: "Reúne a tu equipo o celebra con los tuyos en Bellaterra Conecta.",
    cta: "Cuéntanos tu idea",
  },
} as const;
