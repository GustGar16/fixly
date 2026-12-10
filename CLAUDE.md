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

1. Navegación mínima: logo, Servicios, Nosotros y Contacto (secciones del inicio, sin
   Trabajos por ahora) y, destacado, el botón de la cuenta: "Mi cuenta" con sesión o
   "Iniciar sesión" sin ella (decisión del 2026-12-09, ver "Sitio público").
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
  número real). Las URL van en inglés (`/account`, `/book`); el contenido,
  en español.
- `SITE_URL` (variable del front) define `metadataBase` cuando haya dominio; sin ella se
  usa `http://localhost:3000`.

### Sitio público (rediseño Zelanto, 2026-12-08)

- **Decisión (2026-12-08): el sitio es una landing de una sola página.** Servicios,
  Nosotros y Contacto son secciones del inicio y el menú baja a ellas (`/#servicios`,
  `/#nosotros`, `/#contacto`, en `navLinks` de `lib/site.ts`). Cuando el negocio crezca se
  arma el menú completo con páginas.
- **Decisión (2026-12-09):** el botón azul de la barra es la cuenta ("Mi cuenta" →
  `/account` o "Iniciar sesión" → `/login`); Contacto pasó al menú y a la landing, y
  `/contact` ya no existe. "Agendar servicio" vive solo en Mis visitas; en el sitio
  público se agenda con "Solicitar servicio" de cada rama.
- **Inicio** (`app/page.tsx`): Hero (foto a pantalla completa; queda debajo de la
  navegación) → Manifiesto → Servicios (`#servicios`: ramas activas de la base, cada una
  con su galería) → Nosotros (`#nosotros`: quiénes somos, foto y tres principios) → Cómo
  trabajamos (`#como-trabajamos`) → CTA de WhatsApp → Contacto (`#contacto`: formulario
  que arma un WhatsApp y datos directos). Sin testimonios hasta que haya reales. Las
  secciones con ancla llevan `scroll-mt-24` para no quedar bajo la barra fija.
  **Decisión (2026-12-08):** no hay sección de trabajos destacados ni página de Trabajos
  (`/work`) mientras no haya trabajos reales con fotos. Al tenerlos, se puede volver a
  agregar (tarjetas con foto, título, descripción y etiquetas).
- **CTA de WhatsApp** (`CtaWhatsApp`, casi al final del inicio):
  "¿Necesitas un servicio que no está en nuestra lista?". Es la puerta para los servicios
  que todavía no están en el sistema; el mensaje de WhatsApp ya va escrito.
- **Páginas:** `/` (landing), más las de la cuenta (`/login`, `/register`, `/account`,
  `/account/profile/*`, `/book`).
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
  Las respuestas de `/auth/me` (ver o editar el perfil) reescriben `fixly_user`, así el
  saludo cambia sin volver a entrar (`router.refresh()` después de guardar).
- Un error de validación del usuario no debe responder 401 (con 401 el proxy borra la
  sesión): por eso una contraseña actual incorrecta al cambiarla responde 400.
- **Decisión (2026-12-09): el panel de colaboradores y administración es otra app**
  (repo `fixly-panel`, carpeta `../panel`), con su propia sesión (`/auth/panel/login`,
  cookies `fixly_panel_*`). Este sitio es solo para clientes: su sesión no abre `/staff`
  ni `/admin` en la API, y su proxy tampoco deja pasar esas rutas (`BLOCKED` en
  `app/api/fixly/[...path]/route.ts`). No agregues pantallas de colaborador ni de admin aquí.
- `middleware.ts` protege `/account` y `/book` (redirige a `/login?next=...`).
- Solo correo y contraseña por ahora. El celular es obligatorio (será la base de la doble
  autenticación). Recuperar contraseña y correos quedan para la siguiente fase.

### Páginas
- `/login`, `/register` (acepta `?next=` y `?ref=CODIGO` de referido).
- La cuenta tiene tres pestañas (`accountLinks` en `lib/site.ts`); "Mi cuenta" lleva a Inicio:
  - `/account`, **Inicio** (`components/account/AccountHome.tsx`, todo de
    `GET /bookings/summary`): "Agendar servicio" (el único del área del cliente), avisos
    (hora propuesta por responder, visita por calificar), la próxima visita destacada y
    hasta 3 pendientes más, **sin historial**. Luego "Tu historial": visitas terminadas,
    pagado en el año y ahorro con cupones; la gráfica de visitas terminadas por mes
    (`VisitsChart`, barras apiladas por rama hechas con divs, sin librería, con tabla
    oculta para lectores de pantalla); el último servicio de cada rama con "Agendar"; y
    el código de referido con "Compartir por WhatsApp" (`ReferralCard`). No se promete un
    porcentaje: el cupón de la recompensa se puede ajustar desde el admin.
    **Decisión (2026-12-09):** la misma tarjeta muestra "Tus invitados" (`GET /referrals`):
    nombre con la inicial del apellido, fecha de registro y estado ("Sin servicios aún",
    "Hizo su primer servicio", "Ganaste un cupón"); 5 a la vista y "Ver todos". Nada de
    datos personales; el registro avisa al invitado qué verá quien lo invitó.
    **Decisión (2026-12-09), reglas de invitar:** el código solo se muestra y se puede compartir
    cuando el cliente ya terminó un servicio con precio (antes, la tarjeta lo explica sin
    código). Solo gana quien invita: un cupón de 10 % vigente 30 días
    (`reward_validity_days` de la API; no fijar el número en el front), que se avisa en la
    tarjeta con su fecha de vencimiento. En Confirmar (`ConfirmStep`) va aplicado de
    entrada (`use_reward`) y se puede quitar para guardarlo; un descuento por visita:
    cupón por invitar o cupón, no los dos.
  - `/account/bookings`, **Mis visitas** (`MyBookings` y `BookingFilters`): Próximas o
    Historial, por páginas de 10, con filtros de fechas (y rangos rápidos), estado,
    servicio, dirección, auto y "solo las que me faltan calificar". Cada filtro sale solo
    si tiene más de una opción (`GET /bookings/filters`, según las visitas del cliente).
    La vista, los filtros y la página van en la URL (`?vista=historial&servicio=car&pagina=2`)
    para no perderlos al volver de una visita. En celular los filtros se abren con un botón.
  - **Perfil**, con menú a la izquierda (arriba, en una fila deslizable, en celular) y
    solo el apartado elegido a la derecha; cada apartado es su ruta
    (`app/account/profile/layout.tsx`, `components/account/ProfileNav.tsx`):
    - `/account/profile`: datos personales (nombre y celular; el correo solo se muestra).
    - `/account/profile/addresses`: mis direcciones (agregar, editar, eliminar y elegir la
      predeterminada; un formulario abierto a la vez).
    - `/account/profile/vehicles`: mis autos (agregar, editar y eliminar). De un auto solo
      se editan año, color, placas y apodo: marca y modelo definen el precio.
    - `/account/profile/password`: cambio de contraseña (cierra las sesiones de los demás
      dispositivos).
  - `/account/bookings/[id]`: aceptar o rechazar la nueva hora, cancelar, calificar.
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
- `/` es página de servidor y llama a `GET /site/services`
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
  alcaldía, estado y la lista de colonias. **Alcaldía y estado son siempre de solo
  lectura** (decisión del 2026-12-09) y no se mandan: el backend los toma del catálogo.
  Si el CP no existe, no se puede guardar y se ofrece escribir por WhatsApp.
- **Validación (decisión del 2026-12-09):** las reglas de cada campo están en
  `lib/validation.ts` y son las mismas de `app/validation.py` del backend (si cambias
  una, cambia las dos). Celular y CP solo aceptan dígitos al escribir o pegar
  (`filtered()` con React Hook Form; `toPhone`, `toPlate`, `toCoupon` en formularios
  controlados); los textos libres no aceptan HTML ni código. El backend además rechaza
  con 400 cualquier campo con HTML, scripts o SQL (`app/input_guard.py`) y manda el
  error con la forma de Pydantic (`detail: [{loc, msg}]`), así que `toApiError` lo pone
  debajo del campo. El celular se captura como 10 dígitos (`phoneDigits` para mostrar el
  guardado). El nombre queda con mayúscula inicial al salir del campo
  (`capitalizedOnBlur`, `capitalizeName`) y el backend lo guarda igual.

---

*Generado como punto de partida para Claude Code. Ajustar según avance el proyecto.*
