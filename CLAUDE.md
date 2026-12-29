# Instrucciones persistentes del proyecto — Bellaterra Conecta

Este archivo recoge decisiones de dirección/design system que deben respetarse en cualquier trabajo futuro sobre este repositorio (Claude u otra persona), aunque no se repitan en cada prompt.

## Design principle — editorial vs functional UI

Bellaterra Conecta debe evitar cards como recurso visual por defecto.

Para storytelling, experiencias, espacios, historia y contenido emocional:

- fotografía grande;
- listas editoriales;
- composición asimétrica;
- alternancia imagen/texto;
- full-width media;
- ritmo de revista/hospitality premium.

Las cards se reservan principalmente para elementos funcionales:

- portales de las cuatro experiencias (paneles fotográficos editoriales, no cards SaaS);
- Family Days;
- opciones de formularios;
- experiencias relacionadas cuando tenga sentido.

Si una colección de contenido puede mostrarse editorialmente, no convertirla automáticamente en un grid de cards.

## Content policy — PLASTY / Impacto

Las cifras y textos de aportación PLASTY (por puerta, por noche, por jornada, etc.) son contenido editable desde Sanity (`plastyContributionText`, `plastyContributionEnabled` y equivalentes), no constantes de negocio inmutables en el código. El modelo todavía se está definiendo. Si existe un campo Sanity para ese texto, es siempre la fuente principal; el fallback en código es solo texto descriptivo de referencia, nunca un cálculo automático. No implementar cálculos automáticos derivados de estas cifras salvo instrucción explícita futura.

**Estancias**: referencia actual (contenido, no regla técnica): habitación individual / Airbnb → 2 kg por noche; alquiler de la casa entera (3 habitaciones + cocina + espacios) → 30 kg por experiencia. Ambos casos conviven como texto editable, no como una única cifra fija.

**Pickleball**: desde la Web V2 (31/10/2026) ya no es una de las puertas principales; ver "Estructura V2". La escuela, la matrícula, los programas de aprendizaje y la contribución PLASTY asociada a la escuela quedan eliminados conceptualmente — ya no existen. Pickleball es: reserva de pistas, Family Days, encuentros y actividades para grupos. No mostrar ninguna cifra PLASTY específica de Pickleball hasta que se defina y valide el nuevo modelo. Ya implementado: `app/pickleball` usa `components/DoorPageTemplatePickleball.tsx` y la aportación PLASTY se desactivó en Sanity (`scripts/disable-pickleball-plasty.ts`). No reintroducir escuela, matrícula ni cifras PLASTY de Pickleball.

**Impacto**: no implementar públicamente la sección "Transparencia" por ahora. Las cifras PLASTY por puerta siguen siendo administrables desde Sanity como contenido, no como constantes.

**Hall of Fame (preparado, no visible sin contenido)**: el tipo Sanity `impactContributor` ya existe (`sanity/schemaTypes/documents/impactContributor.ts`), junto con `impactContributorsQuery`, `getImpactContributors` y `components/sections/impacto/ImpactCommunity.tsx`. La sección solo se muestra si está activada en `impact` y hay al menos un `impactContributor` con `publicationConsent == true`. No mostrarla nunca sin contenido autorizado ni rellenarla con datos de ejemplo.

## Imágenes y experiencia cinematográfica

- Trabajar siempre con imágenes reales de la finca. Las fotografías actuales (`Fotos Actual 2026`) tienen prioridad; las anteriores (`FOTOS CASA`) solo sirven si siguen representando fielmente el estado actual.
- No inventar arquitectura ni modificar la distribución, volúmenes, aberturas o materiales de la finca mediante IA. La IA solo puede añadir movimiento de cámara, luz o transiciones sobre lo que existe.
- No usar la habitación marcada como "ACTUALMENTE NO DISPONIBLE".
- No publicar fotografías con personas reconocibles sin autorización de publicación confirmada.
- No modificar, mover ni comprimir los originales. Cualquier derivado (web, vídeo) se genera aparte.
- Antes de cambiar imágenes en la web o en Sanity, presentar la selección para aprobación.
- La experiencia cinematográfica no tiene sonido.
- Mantener el stack actual: Next.js, Sanity, formularios y Airtable.
- **Excepción vigente (2/12/2026)**: `/empresas` y `/eventos` no usan scroll cinematográfico, sino portada directa (ver «Portadas comerciales»). Lo que sigue solo aplica a las demás experiencias.
- El scroll cinematográfico (controlado por scroll) es para la introducción de las páginas de experiencia, no para la Home. Su base es el prototipo aislado `/experimento-scroll`; se integrará como un único componente reutilizable configurado desde los datos de cada puerta (Sanity), no como cuatro soluciones distintas.

## Estructura V3 — reestructuración comercial (14/11/2026)

Sustituye a la V2 en navegación y Home. Objetivo principal de la web: conseguir **visitas presenciales a la finca** (descubrir → entender → precios orientativos → solicitar propuesta o visita → visita → cierre presencial).

- Dos experiencias comerciales: **Jornadas profesionales** (`/empresas`) y **Eventos y celebraciones** (`/eventos`). Estancias, Comunidad y Reservar pista salen de la navegación y de los portales, pero no se borran páginas, código ni datos de Sanity/Airtable.
- Menú: logo · Jornadas profesionales · Eventos y celebraciones · Impacto PLASTY · Galería · CTA «Visitar la finca» (`/visitar`, conserva el contexto de la experiencia). Nuestra historia y Contacto, en el pie.
- Home: hero con el vídeo de siempre → dos portales → bloque Impacto PLASTY reutilizable → «Solicitar una visita» (elige experiencia y lleva al formulario real con `ctaSource=visita`) → footer.
- No inventar USP, servicios de upselling, tarifas, cifras PLASTY ni testimonios; los precios se gestionarán desde Sanity cuando existan. No mostrar fechas de visita como confirmadas.
- Fases: 1) Home y navegación (hecha); 2) contenido comercial de `/empresas` y `/eventos` con presupuesto/visita; 3) página Impacto PLASTY.

### Estilo V4, páginas de venta y «Cuéntanos tu idea» (20/12/2026, rama v3-portadas, sin publicar)

- **Tipografía**: Londrina Solid (titulares; h1/h2 en mayúsculas) y Hanken Grotesk (texto, menú, botones), ambas de Google Fonts, en `lib/fonts.ts` con las variables de siempre. Reglas de titulares en `.brand-v4` (`app/globals.css`).
- **Botones**: pocos CTA, visibles, y todos a la misma acción («Cuéntanos tu idea»). `btn-primary` (oliva, fondo claro) y `btn-cta` (salvia `#c9cfa6`, sobre foto u oscuro) para los importantes; `btn-secondary` / `btn-secondary-light` para los secundarios, discretos pero siempre con borde. Sin amarillo: se respeta nuestra paleta.
- **Portadas**: `components/sections/V3Cover.tsx` (variante «bold» por defecto, `lib/v3Cover.ts`) en Inicio, `/empresas` y `/eventos`. Sin botón de pausa por decisión de dirección: el vídeo se detiene fuera de pantalla y no se carga con «reducir movimiento» ni ahorro de datos. Vídeos fuera de Git (`public/media-v3/`, excluido; en despliegue, `NEXT_PUBLIC_V3_MEDIA_BASE_URL`).
- **Páginas de venta por pasos** (estructura inspirada en bananaultras.com): `components/SalesPageTemplate.tsx` con textos en `lib/salesCopy.ts` y `lib/commercialCopy.ts`. Sin sección de urgencia ni escasez inventadas. `CommercialDoorTemplate` se conserva sin usar.
- **Solicitud en ventana**: `components/forms/ApplyDialog.tsx` (montado en `app/layout.tsx`) abre cualquier enlace a `/contacto`: una pregunta por pantalla, mismas preguntas (`buildCommercialForm`) y mismos campos en Leads. `/contacto` sigue como página para enlaces directos; `/visitar` y `/solicitud/<slug>` redirigen allí.
- Testimonios autorizados en `lib/testimonials.ts` (Levi's, Alexandra, Antonio). No presentar Levi's como dos empresas ni como declaración oficial; sin logotipo.
- En desarrollo, `/api/forms/submit` es un simulador: no escribe en Leads salvo `FORMS_REAL_SUBMIT=1`.
- Lo que sigue sobre «Portadas comerciales» y CTA dobles queda sustituido cuando esta rama se publique.

### Sobre nosotros, PLASTY y reseñas (27/12/2026, rama v3-portadas)

- Menú: «Sobre nosotros» (`/sobre-nosotros`) sustituye a Galería y a Nuestra historia (`/galeria`, `/nuestra-historia` y `/la-finca` redirigen). Textos en `lib/aboutPage.ts`; la galería va al final, con las fotos de `lib/galleryPhotos.ts`.
- `/impacto` usa `ImpactPageV4`. Las cifras salen de Sanity solo si están completas (kilos, contribuciones, periodo y fecha); si no, de `lib/impactPage.ts`. «Resultados y certificados» y el Hall of Fame no aparecen sin contenido real. No decir que los kilos ya están reciclados sin certificado.
- La casa es de 1964 y los hermanos son Luis, Toni y Rosa Riba (confirmado el 27/12/2026).
- SEO/AEO: títulos, descripciones y datos estructurados en `lib/seo.ts`. Sin marcado de valoraciones propias. Capacidades y horarios se repiten en `lib/aboutPage.ts` y `lib/commercialCopy.ts`: cambiarlos a la vez.
- Páginas de búsqueda (29/12/2026): `/team-building-pickleball`, `/cumpleanos-con-piscina` y `/reuniones-cerca-de-sant-cugat`. Textos en `lib/landingPages.ts`, plantilla `LandingPageTemplate`; se enlazan desde su experiencia y el pie, no en el menú. Lenguaje natural, sin expresiones que suenen a IA.
- No decir que la casa es solo para el grupo (no siempre es así). Piscina: exterior y sin climatizar. Logo PLASTY sin fondo: `-claro.svg` sobre oscuro, `-transparente.svg` sobre claro.
- Formulario (29/12/2026): fecha con calendario (`DateCalendar`, sin disponibilidad), localidad y canal de captación; estos dos llegan a Leads dentro de «Comentarios» hasta que la hoja tenga columnas propias.
- Sin páginas ocultas para IA: incumplen las normas de Google. Las páginas de búsqueda son visibles y están enlazadas.
- Inicio: franja con la nota de Google (`lib/googleReviews.ts`, actualizar a mano nota, número y fecha).

### Portadas comerciales (2/12/2026)

`/empresas` y `/eventos` abren con una portada de una sola imagen, scroll natural y los dos CTA visibles en la primera pantalla: «Visitar la finca» (`/visitar?experiencia=<slug>`) y «Solicitar presupuesto orientativo» (`/solicitud/<slug>?ctaSource=presupuesto`). No volver a poner un recorrido obligatorio por scroll antes del contenido comercial.

- Componente: `components/sections/commercial/CommercialCover.tsx`, con la misma composición que la Home (teléfonos: ventana de imagen y textos sobre crema, con los botones antes de la descripción; desde tablet: imagen a sangre).
- Imagen y vídeo se gestionan en Sanity: `door.coverMedia` (foto, o vídeo subido/externo con póster y versión móvil). Vacío, o vídeo sin póster: foto aprobada en `lib/commercialCover.ts`. El vídeo usa el reproductor de la Home (`HeroBackgroundVideo`): sin sonido, pausa desde el pie, movimiento reducido y ahorro de datos.
- Los vídeos definitivos (Runway) están pendientes; solo a partir de fotografías reales de la finca.
- Las introducciones por scroll (`components/cinematic`, escenas de `lib/doorExperience.ts`) se conservan; se recuperan con `COMMERCIAL_INTRO` en `lib/commercialCover.ts`, solo por decisión expresa.

## Estructura V2 (31/10/2026; navegación y Home sustituidas por la V3)

- Cuatro experiencias principales: **Empresas, Eventos, Estancias y Comunidad**. Titular de marca: "Una finca. Cuatro formas de vivirla."
- **Pickleball deja de ser puerta**: no aparece en el selector, en los portales de la Home ni en el desplegable Experiencias. No borrar `app/pickleball`, sus componentes ni sus documentos de Sanity.
- **Reservar pista** es una entrada propia del menú principal (`/reservar-pista`). Mientras no exista el sistema de reservas, es una página provisional honesta: sin calendarios simulados, precios ni reservas confirmadas.
- Menú: Experiencias (4) · Reservar pista · Nuestra historia · Impacto · Galería · Contacto.
- **Home** corta: hero con vídeo de fondo (autoplay, muted, loop, playsInline, sin audio, con póster, pausa discreta, respeta `prefers-reduced-motion` y ahorro de datos) → cuatro portales visuales → cierre de identidad + PLASTY → CTA de contacto → footer. Las secciones largas por puerta no van en la Home; pertenecen a cada página de experiencia.
- **Vídeo de la Home**: se monta a partir de las 13 fotografías numeradas de `Fotos Casa\Fotos Video Landing General` (storyboard en `docs/fase-cinematica/STORYBOARD_VIDEO_HOME.md`). Fidelidad a la finca real por encima de la continuidad: no inventar espacios para encadenar planos. Se sube a Sanity (`homePage.hero.media`), no al repositorio.
- **Páginas de experiencia** (en `/empresas` y `/eventos` manda «Portadas comerciales»): bloque A (introducción cinematográfica por scroll, 3–4 escenas, con opción de saltar) → bloque B (información comercial editorial) → bloque C (conversión hacia los formularios existentes que envían a Airtable). CTAs: Empresas → "Solicitar una propuesta"; Eventos → "Organizar mi evento"; Estancias → "Consultar disponibilidad"; Comunidad → "Participar en la comunidad". Mantener las rutas de formulario existentes.
- **Impacto**: conservar la arquitectura existente (contador, PLASTY, Hall of Fame con consentimiento). El rediseño visual llegará más adelante, solo con cifras reales y verificadas.

## Protocolo de ejecución eficiente

1. **Alcance limitado**: antes de actuar, identificar los archivos directamente relacionados con la solicitud. Sin auditorías generales salvo que el problema lo requiera.
2. **Reutilización**: aprovechar componentes, scripts, pruebas y documentación existentes; no reconstruir herramientas que ya existen.
3. **Diagnóstico breve**: investigar la causa antes de modificar; una vez identificada, implementar directamente, sin explorar alternativas que no aporten una mejora necesaria.
4. **Pruebas proporcionales**:
   - cambios visuales localizados → comprobar las páginas afectadas en escritorio y móvil;
   - cambios de lógica → typecheck y comprobaciones funcionales relacionadas;
   - cambios de arquitectura o despliegue → build y pruebas de integración apropiadas;
   - antes de un commit importante → typecheck y build, una sola vez, salvo errores.
   No repetir pruebas completas que ya pasaron y que el cambio no puede afectar.
5. **Navegador**: usar preferentemente el servidor existente; no abrir varios servidores de Next ni nuevas carpetas de compilación salvo necesidad concreta.
6. **Capturas**: solo las necesarias para demostrar el cambio. Sin hojas de contacto, montajes ni comparativas extensas si no se piden.
7. **Documentación**: documentar decisiones importantes y cambios estructurales, no cada ajuste visual; evitar archivos redundantes.
8. **Resolución de problemas**: si una comprobación falla, investigar ese fallo concreto sin ampliar el alcance a problemas ajenos a la solicitud.
9. **Calidad**: nunca omitir una comprobación necesaria para ahorrar tiempo; se elimina trabajo redundante, no fiabilidad.
10. **Comunicación**: al terminar, informar brevemente de qué se ha cambiado, qué se ha comprobado, dónde revisarlo y qué decisión se necesita. Sin narraciones largas del proceso.
