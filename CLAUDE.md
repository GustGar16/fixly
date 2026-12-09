# CLAUDE.md — Zelanto (sitio web)

Zelanto (antes **Fixly**) es una empresa de servicios para el cuidado del patrimonio en
Ciudad de México. El nombre vigente es **Zelanto**: en el sitio no debe quedar ninguna
mención visible de "Fixly". No se menciona origen familiar ni años de experiencia.

Los nombres técnicos siguen con "fixly" y **no se renombran sin preguntar**: repos
(`fixly-front`, `fixly-back`), cookies (`fixly_at`, `fixly_rt`, `fixly_user`), variables
(`FIXLY_API_URL`, `FIXLY_SITE_TOKEN`, `FIXLY_SECURE_COOKIES`), el proxy `/api/fixly` y la
base de datos. Las ramas de servicio en la base (`service_categories`) se identifican por
su `slug` (`car`, `clean`).

---

## Marca

- **Nombre:** Zelanto
- **Lema:** Cuidamos tu patrimonio

### Por qué se llama Zelanto

Viene de "celo" en el sentido de esmero: cuidado, diligencia y dedicación extrema al hacer
algo. Debe transmitir además confianza y seguridad.

**Esto se demuestra, no se explica.** No escribas la etimología ni una sección de "por qué
nos llamamos así". Plásmalo así:

- Detalle visual: alineaciones exactas, espaciado consistente, microinteracciones suaves y precisas.
- Contenido: mostrar cómo trabajamos (revisamos, cuidamos, ejecutamos, verificamos y entregamos).
- Imágenes: acercamientos a acabados, manos trabajando, antes y después.
- Tono: sereno, seguro y concreto. Frases cortas, sin exageraciones ni signos de admiración.

### Logotipo

Archivos en `public/brand/` e iconos en `app/` (favicon, icon, apple-icon, manifest,
opengraph-image), copiados del paquete "Zelanto web".

- `public/brand/logo-color.svg` y `logo-blanco.svg`: encabezado y pie.
- `public/brand/logo-lema-*.svg`: con lema.
- El detalle distintivo es la **A abierta en azul claro con un rombo dorado**: representa el
  patrimonio resguardado. Puede inspirar acentos gráficos discretos (viñetas, separadores),
  sin abusar.
- No redibujes, deformes ni recolorees el logo.

### Colores

| Token | Hex | Uso |
|---|---|---|
| zelanto-navy | `#1F3A5F` | Base: texto, fondos |
| zelanto-blue | `#4DA3FF` | Acentos y botones (con texto azul marino) |
| zelanto-gold | `#B8924A` | Muy poco: solo detalles |
| blanco | `#FFFFFF` | Fondo principal |
| gris texto | `#2B2B2B` | Texto de cuerpo |

Ni el dorado ni el azul claro van en texto pequeño sobre blanco.

### Tipografía

**Manrope** con `next/font/google`. Es la del logotipo. Titulares grandes en 500 a 700,
cuerpo en 400, etiquetas pequeñas en mayúsculas con espaciado amplio.

---

## Negocio

- Público: zonas de nivel medio-alto y alto. A futuro, también empresas, así que el
  lenguaje no debe limitarse a "casas".
- Servicios propios: lavado y detallado automotriz, jardinería, limpieza de exteriores y pintura.
- Con especialistas de confianza: albañilería, plomería, cerrajería, mudanzas, vidrio y aluminio.
- Diferenciador: un solo contacto de confianza que resuelve de forma integral.
- **Decisión (2026-12-08):** Zelanto se presenta como empresa de servicios para el hogar,
  pero el sitio **solo muestra las ramas activas en la base** (`GET /site/services`; hoy
  Zelanto Garden y Zelanto Car). No hay catálogo fijo de servicios en el front.
  - Todas las ramas llevan el botón **"Solicitar servicio"** (`/book?category=<slug>`).
  - En el sitio **no** se distingue entre servicios propios y con especialistas.
  - Las ramas sin precio fijo (p. ej. jardinería) se agendan como **visita de
    cotización**: el cliente da dirección y horario, sin elegir servicio ni ver precio, y la
    visita queda registrada en el sistema (`booking_mode = QUOTE_VISIT` en la base). La
    visita de cotización **no tiene costo** (confirmado el 2026-12-08) y se puede decir así
    en el sitio.
  - Las submarcas se llaman "Zelanto Car", "Zelanto Garden", "Zelanto Clean", etc.
    (`service_categories.brand_name`).
---

## Diseño

Referencia de estilo: https://wearebou.com/ (inspiración de composición y ritmo, sin copiar
sus textos, imágenes, logos ni código).

Estructura adaptada de la referencia:

1. Navegación mínima: logo, Servicios, Nosotros y Contacto destacado (sin Trabajos por
   ahora; Servicios y Nosotros son secciones del inicio, ver "Sitio público").
2. Hero con imagen a pantalla completa y un titular grande que diga qué hacemos.
3. Manifiesto: una frase grande con una o dos palabras resaltadas.
4. Trabajos destacados: tarjetas con imagen, título, descripción corta y etiquetas
   (pospuesto hasta tener trabajos reales con fotos).
5. Servicios: por categoría, con galería.
6. Cómo trabajamos: pasos que reflejen el esmero.
7. Testimonios (solo si hay reales).
8. Llamada a la acción grande para cotizar por WhatsApp.
9. Pie de página amplio y con carácter.

Mucho espacio en blanco, tipografía protagonista y fotografía grande.

---

## Reglas

- Mantén el stack: Next.js con JavaScript (no TypeScript), Tailwind CSS, Framer Motion y Lucide React.
  - **Decisión (2026-12-08):** el proyecto se queda en **TypeScript**, como ya estaba.
- No rompas lo que ya funciona (formularios, WhatsApp, rutas, despliegue).
- No inventes testimonios, clientes, cifras ni certificaciones. Donde falte contenido o
  fotos, deja un marcador visible y dame la lista al final.
- Diseño primero para celular, accesible (contraste, teclado, textos alternativos) y
  respetando `prefers-reduced-motion`.
- No renombres el repositorio ni recursos de infraestructura sin preguntarme.
- Al terminar, corre el build y busca que no quede ninguna mención visible de "Fixly".

---

## Stack actual

- Next.js 14 con App Router, TypeScript, Tailwind CSS 3, Framer Motion, Lucide React,
  React Hook Form, Headless UI y fuentes con `next/font/google`.
- Responsive y primero para celular; imágenes con `next/image`; metadatos y Open Graph;
  botón flotante de WhatsApp en todas las páginas (soporte).
- Opera en **Ciudad de México**. WhatsApp: placeholder `+52 55 0000 0000` (pendiente del
  número real). Las URL van en inglés (`/contact`, `/account`, `/book`); el
  contenido, en español.
- `SITE_URL` (variable del front) define `metadataBase` cuando haya dominio; sin ella se
  usa `http://localhost:3000`.

### Sitio público (rediseño Zelanto, 2026-12-08)

- **Decisión (2026-12-08): el sitio es una landing de una sola página.** Servicios y
  Nosotros son secciones del inicio y el menú baja a ellas (`/#servicios`, `/#nosotros`,
  en `navLinks` de `lib/site.ts`). Contacto sigue como página propia por el formulario.
  Cuando el negocio crezca se arma el menú completo con páginas.
- **Inicio** (`app/page.tsx`): Hero (foto a pantalla completa; queda debajo de la
  navegación) → Manifiesto → Servicios (`#servicios`: ramas activas de la base, cada una
  con su galería) → Nosotros (`#nosotros`: quiénes somos, foto y tres principios) → Cómo
  trabajamos (`#como-trabajamos`) → CTA de WhatsApp. Sin testimonios hasta que haya
  reales. Las secciones con ancla llevan `scroll-mt-24` para no quedar bajo la barra fija.
  **Decisión (2026-12-08):** no hay sección de trabajos destacados ni página de Trabajos
  (`/work`) mientras no haya trabajos reales con fotos. Al tenerlos, se puede volver a
  agregar (tarjetas con foto, título, descripción y etiquetas).
- **CTA de WhatsApp** (`CtaWhatsApp`, al final del inicio y de las páginas internas):
  "¿Necesitas un servicio que no está en nuestra lista?". Es la puerta para los servicios
  que todavía no están en el sistema; el mensaje de WhatsApp ya va escrito.
- **Páginas:** `/` (landing) y `/contact`, más las de la cuenta (`/login`, `/register`,
  `/account`, `/book`).
- **Componentes:** `components/home/*` (secciones), `components/services/`
  (`ServiceList` → `ServiceFeature` con `Gallery`; `ServiceParts`: precio "desde" o
  "Precio por cotización" y los botones), y en
  `components/ui/`: `Button` (primary =
  azul claro con texto azul marino; dark; light sobre fondo oscuro), `ArrowLink`,
  `Eyebrow`, `Rhombus` (el rombo dorado como viñeta), `Reveal` (aparición suave) y
  `Pending` (marcadores visibles).
- **Catálogo:** `lib/catalog.ts` convierte las ramas activas de la base en lo que pinta el
  sitio y les pone sus fotos. Para mostrar una rama nueva basta con activarla en la base
  (y agregar sus fotos en `servicePhotos`; sin fotos sale un marcador).
- **Contenido fijo** en `lib/content.ts`: fotos (temporales de Unsplash, por
  reemplazar), galería de cada rama por slug (`servicePhotos`), y pasos de "Cómo
  trabajamos".
- **Marcadores de lo que falta:** `PendingMedia` (fotos) y `PendingTag` (datos como el
  número de WhatsApp o el correo). Al llegar el contenido real, reemplázalos.
- **Movimiento:** `MotionProvider` (`MotionConfig reducedMotion="user"`) y una regla en
  `globals.css` respetan `prefers-reduced-motion`.

---

## 🔐 Fase 2 (en curso): cuenta del cliente y agendar en línea

Backend: repo `fixly-back` (FastAPI). Local en `http://localhost:8000`; el front lo lee de
`FIXLY_API_URL` (ver `.env.example`). Por ahora todo corre local; aún no hay dominio.

### Sesión
- El navegador **nunca** ve los tokens. `/api/auth/login|register|logout` (route handlers)
  hablan con la API y guardan el access token (60 min) y el refresh token (30 días) en
  cookies `httpOnly` (`fixly_at`, `fixly_rt`). `fixly_user` (nombre y rol, sin tokens) es
  solo para la interfaz.
- Todas las llamadas desde el navegador van a `/api/fixly/<ruta>` (proxy en
  `app/api/fixly/[...path]/route.ts`): agrega el token, lo renueva si venció y borra las
  cookies si la sesión ya no sirve. Usar `api()` / `useApi()` de `lib/api/client.ts`.
- `middleware.ts` protege `/account` y `/book` (redirige a `/login?next=...`).
- Solo correo y contraseña por ahora. El celular es obligatorio (será la base de la doble
  autenticación). Recuperar contraseña y correos quedan para la siguiente fase.

### Páginas
- `/login`, `/register` (acepta `?next=` y `?ref=CODIGO` de referido).
- `/account`: mis visitas (próximas, historial y aviso si hay una hora propuesta por
  responder), `/account/bookings/[id]` (aceptar o rechazar la nueva hora, cancelar,
  calificar), `/account/vehicles`, `/account/addresses`.
- `/book` (`?category=car` salta el primer paso): servicio → dirección (registra la
  primera o elige) → un paso por rama con precio (autos: elige o registra vehículos y el
  paquete de cada uno) → confirmar (resumen, hora de inicio con aviso de que puede
  cambiar, cupón, forma de pago).
- Ramas de cotización (`booking_mode = "QUOTE_VISIT"`, hoy `garden`): no tienen paso
  propio. Se manda el servicio de la rama ("Visita de cotización") sin vehículo; la visita
  va sin precio, sin cupón ni forma de pago, y en la cuenta se ve "Por cotizar"
  (`lib/booking.ts`).
- Pensado para varias ramas en la misma visita: el primer paso permite elegir varias y cada
  rama con precio agrega su propio paso (`components/book/BookingWizard.tsx`). Hoy están
  activas `car` y `garden`; las demás aparecen como "Próximamente".

### Catálogo del sitio (servidor a servidor)
- `/` y `/contact` son páginas de servidor que llaman a `GET /site/services`
  con `getSiteServices()` (`lib/api/site.ts`), con `Authorization: Bearer FIXLY_SITE_TOKEN`.
  Es el mismo valor que `SITE_API_TOKEN` del backend y nunca llega al navegador (sin
  prefijo `NEXT_PUBLIC_`). Se vuelve a pedir cada 60 s (`revalidate`).
- Si la API no responde o falta el token, `ServiceList` muestra un aviso con WhatsApp.
- Solo se muestra la rama (nombre, descripción y precio "desde", o "Precio por
  cotización" si es de cotización); los paquetes no se muestran en el sitio.
- "Solicitar servicio" lleva a `/book?category=<slug>` (`bookHref()` en
  `lib/categories.ts`). Sin sesión, `middleware.ts` manda a `/login?next=...` y después
  regresa a `/book`.

### Convenciones
- Horas siempre en hora de CDMX (`lib/format.ts`). Las reglas de horario vienen de
  `GET /meta/scheduling` (`lib/schedule.ts`). La hora pedida se manda sin zona
  (`2026-12-05T10:00:00`) y la API la interpreta como CDMX.
- Montos: la API los manda como texto ("150.00"); formatear con `money()`.
- El botón flotante de WhatsApp se queda para soporte; agendar es en línea.
- Listas largas con búsqueda (marcas, modelos, colonias): `components/ui/Combobox.tsx`
  (Headless UI; filtra ignorando acentos; `allowCustom` deja usar un valor que no está).
- Direcciones: el cliente escribe el código postal y `GET /catalog/postal-codes/{cp}` llena
  alcaldía, estado y la lista de colonias; si el CP no existe, se capturan a mano. El
  backend vuelve a resolver todo con el CP (es la fuente de verdad); el front solo manda
  municipio y estado cuando el CP no está en el catálogo.

---

*Generado como punto de partida para Claude Code. Ajustar según avance el proyecto.*
