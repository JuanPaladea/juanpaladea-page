# Memoria del portfolio de Juan Paladea

Este archivo es la fuente de verdad de la presentación profesional de Juan. Se carga solo en
cada sesión de Claude Code. **El repo es público**: acá van datos de carrera y decisiones, nunca
credenciales, datos de clientes ni detalles internos de proyectos privados.

## Las tres superficies

Un dato de carrera vive en tres lugares y se actualiza en los tres:

| Superficie | Dónde |
| --- | --- |
| Sitio | `src/data/` (juanpaladea.com.ar) |
| CV | `public/cv/es.html` y `en.html`, más sus PDFs regenerados |
| LinkedIn | `docs/linkedin.md` tiene el texto listo para pegar |

Cuando cambie un rol, un proyecto o una cifra: actualizar el sitio y los CVs, y dejar
`docs/linkedin.md` al día con la fecha de la última revisión. LinkedIn lo publica Juan, o Claude
solo después de que Juan apruebe ese cambio puntual.

## Perfil

- **Rol:** Desarrollador. **No decir "Full-stack" en el sitio ni en los CVs.** Lo pidió Juan
  (2026-12-28).
- **Titular:** los CVs llevan el mismo que LinkedIn, y el sitio las mismas partes con Automatizaciones e IA primero: Desarrollador | Administración y sistemas en IMIPP |
  Implementación en Chatty | Automatizaciones e IA.
- **Base:** Buenos Aires, UTC−3. Inglés C2 (EF SET).
- **Hilo de la historia:** llegó al software desde un hospital, y por eso modela flujos clínicos
  y operativos desde adentro.

### Experiencia actual

- **Especialista en Implementación en Chatty** (Implementation Specialist, oct 2025 — presente), en el
  equipo de Customer Success: CRM y automatizaciones sobre WhatsApp.
  **El trabajo es encontrar soluciones para los dolores de los clientes en su atención por WhatsApp
  y mejorar sus ventas.** Puede ser organización, CRM o automatizaciones, con agentes de IA o sin
  ellos: la IA es un medio posible, nunca el titular. Lo pidió Juan expresamente.
- **Desarrollador de software independiente** (dic 2022 — presente).
- **Administración y sistemas en el IMIPP** (feb 2021 — presente): instituto de investigación en
  patologías pediátricas, unidad ejecutora del CONICET y el Ministerio de Salud de la Ciudad de
  Buenos Aires, con sede en el Hospital de Niños Ricardo Gutiérrez. Facturación de servicios
  diagnósticos y genómicos, compras, documentación regulatoria y de bioética, inventario de
  equipamiento e infraestructura informática.

### Formación

- Radiología, UBA, Facultad de Medicina (2018 — 2021): **carrera no finalizada**. Juan no es técnico
  en Radiología: nunca presentarlo como título (corregido por Juan el 2026-12-28).
- Ciencias de la Computación, UBA, Exactas: dos años de cursada (2022 — 2023).
- CS50x (Harvard), Programación Backend (Coderhouse), EF SET C2.

## Proyectos

Orden en el sitio: Vialo, Libelulis, En una nota.

- **Vialo** (vialolab.com, demo pública en vialolab.com/demo): plataforma de gestión para
  laboratorios de investigación, con nueve módulos: Biobanco, Equipos, Insumos, Monitoreo,
  Servicios, Presupuesto, Documentos (antes Protocolos), Seguridad e Higiene y Bioterio. Con permisos por rol e historial de cada cambio.
  **Siempre aclarar que nace de la función de Juan como personal del IMIPP.** Código privado.
- **Libelulis** (libelulis.com.ar): tienda de accesorios marmolados hechos a mano. Next.js,
  Supabase y Vercel, con pedidos por WhatsApp, reserva de piezas y panel de gestión. Reemplaza a
  IMIPP en Proyectos por pedido de Juan. Código privado.
- **En una nota · Ensalada mixta** (enunanota.com.ar): juego para cantar con amigos. JavaScript
  sin framework, 16 playlists, más de 1000 canciones, cuentas con Google, ranking verificado en
  Postgres, desafío del día, duelos por link y celulares como pulsadores. Neon y Vercel. Código público.

**El sitio del IMIPP ya no se muestra en Proyectos.** El IMIPP sigue en Experiencia. El sitio
que armó Juan se dio de baja el 2026-12-28 y redirige a la web oficial (imipp.conicet.gov.ar), que Juan
mantiene: decir "mantengo la web", no "construí el sitio".

**Los tres proyectos están alojados en Vercel** (verificado el 2026-12-29). Libelulis y En una nota
salieron de Netlify el 2026-12-28: no nombrar Netlify como tecnología de ningún proyecto.

**Hospital Backend tampoco se muestra**, ni en el sitio, ni en los CVs, ni en LinkedIn. Lo pidió
Juan expresamente.

**Las capturas de proyectos llevan solo datos de ejemplo.** Las de Vialo salen de su demo pública.
Las del panel de Libelulis necesitan datos ficticios, porque el panel real tiene datos de clientes:
las actuales salen de una copia local con clientes y cifras inventados.

## Reglas de contenido

- **La web se orienta al perfil de desarrollador**: primero qué construye Juan y con qué, después el
  IMIPP y Chatty como los lugares donde lo aplica. Lo pidió Juan expresamente (2026-12-28), y en la
  web reemplaza la regla anterior. En LinkedIn y los CVs el protagonismo sigue siendo del trabajo en
  el IMIPP, con la solución que armó, y en Chatty.
- **Radiología no aparece en la web.** Va solo en el CV, que tiene que estar completo, y en LinkedIn,
  siempre como carrera no finalizada.
- La solución del IMIPP (Node.js y Claude) completa rendiciones, calcula la estadística mensual,
  registra servicios, mantiene el presupuesto y deja correos en borrador, y Juan revisa todo. No se
  publican nombres, cuentas, montos ni sistemas internos del instituto.
- Verificar cada dato contra el repo o el sitio en vivo antes de publicarlo. Los proyectos
  cambian rápido: "En una nota" e IMIPP quedaron mal descriptos por no releerlos.
- Las cifras que dependen del calendario se calculan (`yearsSince` en `src/data/site.ts`).
- Todo texto existe en inglés y español. El español es rioplatense, con voseo.
- Prosa clara y concreta, sin adornos. Las métricas inventadas no van.
- **No decir en ningún lado que Juan está disponible o busca trabajo.** Ni en el sitio, ni en los
  CVs, ni en LinkedIn. Lo pidió Juan expresamente.
- Los proyectos con código privado no llevan botón de código, y el sitio no promete código
  abierto en general.

## Diseño

- **Orden de la portada:** hero, Sobre mí, Proyectos, Habilidades, Experiencia, Certificaciones y
  Contacto. Primero lo que construye, después dónde trabaja.
- **La portada va corta.** Habilidades muestra solo las herramientas detrás de los proyectos (la
  lista completa está en el CV), las certificaciones van en una línea cada una, y el recorrido de un
  cambio vive en la página de Vialo. Lo pidió Juan expresamente.
- En Experiencia de la web, el orden es desarrollador independiente, IMIPP, Chatty y UTN. En los CVs,
  IMIPP, Chatty, desarrollador independiente y UTN.
- **Un solo borde izquierdo.** Nada de columnas centradas en la página ni subtítulos alineados a
  la derecha: todo arranca alineado con los títulos de sección. Lo pidió Juan expresamente.
- Colores solo con los tokens semánticos de `src/index.css`, en tema claro y oscuro.
- Tipografías autoalojadas: nada de orígenes de terceros.

## Motion graphics

- Concepto: "la señal". Las animaciones cuentan el trabajo de Juan: un cambio en Vialo que llega
  hasta el historial y portadas con la decisión real de cada proyecto.
- **El retrato es una foto fija, sin animación ni leyenda.** Lo pidió Juan expresamente.
- Sin librerías de animación: CSS, SVG, canvas y `IntersectionObserver`.
- Todo respeta `prefers-reduced-motion`, y el contenido nunca depende de una animación para verse.

## Cómo trabajar acá

- La carpeta local está en OneDrive: **no instalar `node_modules` ahí**. Compilar y probar en una
  copia fuera de OneDrive.
- Nunca commitear directo en `main`: Vercel despliega producción desde esa rama. Publicar
  requiere el OK de Juan.
- Antes de cerrar un cambio: `npm test`, `npm run lint` y `npm run build`. No hay CI que los corra.
- Los PDFs del CV se regeneran con Chrome headless (ver `README.md`) y deben seguir en dos páginas.
