# CLAUDE.md — Fixly Website Project

## 🏠 Proyecto: Fixly — Página Web Profesional

Fixly es una empresa de servicios a domicilio (hogar y auto), dirigida a zonas de nivel socioeconómico medio-alto y alto. Se presenta como empresa: no se menciona el origen familiar, los años de experiencia ni la división entre servicios "propios" y "de especialistas". Este documento es la guía completa para que Claude Code construya la página web desde cero.

---

## 🎯 Objetivo del sitio web (Fase 1)

Construir una página web profesional, moderna y funcional que:

- Transmita confianza, comodidad y solución integral
- Presente los servicios claramente
- Invite al cliente a contactar o agendar
- Refleje seriedad y profesionalismo para NSE medio-alto y alto

---

## 🎨 Identidad visual

### Colores oficiales
```css
--color-primary:   #1F3A5F;  /* Azul principal */
--color-accent:    #4DA3FF;  /* Azul acento */
--color-dark:      #2B2B2B;  /* Gris oscuro */
--color-white:     #FFFFFF;  /* Blanco */
--color-bg:        #F8F9FB;  /* Fondo suave (derivado) */
```

### Tipografía sugerida
- **Display / Headings**: Playfair Display o Syne — transmite solidez y confianza
- **Body**: DM Sans o Outfit — moderno, limpio, legible
- Fuentes disponibles en Google Fonts

### Tono visual
- Elegante, limpio, profesional
- Minimalismo refinado con detalles de calidad
- Sin exceso de elementos; que respire
- Fotografías o íconos de alta calidad (usar unsplash para placeholders o iconos SVG custom)

---

## 🧱 Stack tecnológico

- **Framework**: Next.js 14+ con App Router
- **Estilos**: Tailwind CSS
- **Animaciones**: Framer Motion
- **Íconos**: Lucide React
- **Fuentes**: Google Fonts (via next/font)
- **Formularios**: React Hook Form
- **Lenguaje**: TypeScript

---

## 📄 Estructura de páginas

### 1. `/` — Home (Landing page principal)
Secciones en orden:
1. **Hero** — Headline potente + CTA principal + imagen de fondo de calidad
2. **¿Qué es Fixly?** — Propuesta de valor: confianza, comodidad, solución integral
3. **Servicios** — Ramas activas de la base (`GET /site/services`), cada opción con su botón "Solicitar servicio"
4. **¿Cómo funciona?** — 3 pasos (agenda en línea → confirmamos la visita → servicio en tu domicilio)
5. **Por qué elegirnos** — Diferenciadores: profesionales verificados, precios claros, puntualidad, calidad que se califica
6. **Testimonios** — Clientes satisfechos (placeholders realistas)
7. **CTA final** — "¿Listo para resolver todo en un solo lugar?" + botón de contacto
8. **Footer** — Logo, links, redes sociales, contacto

### 2. `/services` — Catálogo de servicios
- Ramas activas de la base con su precio "desde" (sin paquetes ni etiquetas de propio o especialista)
- Cada servicio tiene su botón "Solicitar servicio"

### 3. `/about` — Acerca de Fixly
- Quiénes somos: empresa de servicios a domicilio (sin historia familiar ni años de experiencia)
- Cómo trabajamos (3 roles: logística/ventas, ejecución, supervisión)
- Valores: confianza, puntualidad, profesionalismo

### 4. `/contact` — Formulario de contacto
- Nombre, teléfono, email, tipo de servicio, mensaje
- Botón de WhatsApp directo
- Mapa de zona de cobertura (placeholder)

---

## 🛠️ Catálogo de servicios

Ya no hay lista fija en el front: los servicios salen de la base (ramas activas y sus
paquetes). Hoy solo está activa Fixly Car (lavado automotriz). En el sitio no se muestran
los paquetes de ningún servicio; se eligen al agendar. Ver
"Catálogo del sitio" en la Fase 2.

---

## 📱 Requerimientos técnicos

- **Responsive**: Mobile-first, funciona perfecto en celular, tablet y desktop
- **Performance**: Imágenes optimizadas con next/image, lazy loading
- **SEO básico**: Metadata, Open Graph, títulos descriptivos
- **WhatsApp CTA**: Botón flotante de WhatsApp en todas las páginas
- **Accesibilidad**: Alt texts, contraste adecuado, navegación por teclado

---

## 🗂️ Estructura de carpetas sugerida

```
fixly/
├── app/
│   ├── layout.tsx          # Layout global con navbar y footer
│   ├── page.tsx            # Home
│   ├── services/ about/ contact/   # páginas de marketing
│   ├── login/ register/            # sesión
│   ├── account/                    # área del cliente
│   ├── book/                       # flujo para agendar
│   └── api/                        # auth (cookies) y proxy autenticado a la API
├── components/
│   ├── layout/
│   │   ├── Navbar.tsx
│   │   └── Footer.tsx
│   ├── home/
│   │   ├── Hero.tsx
│   │   ├── Servicios.tsx
│   │   ├── ComoFunciona.tsx
│   │   ├── Diferenciadores.tsx
│   │   └── Testimonios.tsx
│   ├── services/
│   │   ├── ServiceList.tsx     # ramas activas (o aviso si la API no responde)
│   │   └── ServiceOffer.tsx    # tarjeta de una rama con su botón "Solicitar servicio"
│   ├── ui/
│   │   ├── Button.tsx
│   │   └── WhatsAppButton.tsx
│   └── shared/
│       └── SectionHeader.tsx
├── lib/
│   ├── api/site.ts         # catálogo del sitio (servidor, con token de servicio)
│   └── categories.ts       # ícono por rama y liga para agendar
├── public/
│   ├── logo.png
│   └── images/
└── styles/
    └── globals.css
```

---

## 💬 Tono y copy

- **Headline sugerido**: "Todo lo que tu hogar necesita, en un solo lugar."
- **Subheadline**: "Servicios a domicilio con profesionales verificados, precios claros y agenda en línea."
- **CTA principal**: "Solicita tu servicio" o "Contáctanos ahora"
- Voz de marca: cercana pero profesional, confiable, directa
- Evitar jerga técnica; hablar como habla el cliente

---

## 🚀 Instrucciones de inicio para Claude Code

1. Crear proyecto Next.js: `npx create-next-app@latest fixly --typescript --tailwind --app`
2. Instalar dependencias: `npm install framer-motion lucide-react react-hook-form`
3. Configurar fuentes en `app/layout.tsx` con `next/font/google`
4. Configurar variables CSS en `globals.css` con los colores de marca
5. Construir componentes en el orden: Layout → Hero → Secciones Home → Páginas internas
6. El logo está disponible como imagen (usar texto "Fixly" con estilos mientras se integra)

---

## 📌 Notas importantes

- El negocio opera en **Ciudad de México** (zonas residenciales)
- Número de WhatsApp: placeholder `+52 55 0000 0000` (el cliente lo actualiza)
- Prioridad: que se vea **premium y confiable**, no solo funcional
- Las URL van en inglés (`/services`, `/about`, `/contact`, `/account`, `/book`); el contenido, en español.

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
  primera o elige) → un paso por rama (autos: elige o registra vehículos y el paquete de
  cada uno) → confirmar (resumen, hora de inicio con aviso de que puede cambiar, cupón,
  forma de pago).
- Pensado para varias ramas en la misma visita: el primer paso permite elegir varias y cada
  rama agrega su propio paso (`components/book/BookingWizard.tsx`). Hoy solo Fixly Car
  está activa; las demás aparecen como "Próximamente".

### Catálogo del sitio (servidor a servidor)
- `/`, `/services` y `/contact` son páginas de servidor que llaman a `GET /site/services`
  con `getSiteServices()` (`lib/api/site.ts`), con `Authorization: Bearer FIXLY_SITE_TOKEN`.
  Es el mismo valor que `SITE_API_TOKEN` del backend y nunca llega al navegador (sin
  prefijo `NEXT_PUBLIC_`). Se vuelve a pedir cada 60 s (`revalidate`).
- Si la API no responde o falta el token, `ServiceList` muestra un aviso con WhatsApp.
- Solo se muestra la rama (nombre, descripción y precio "desde"); los paquetes no se
  muestran en el sitio para ningún servicio.
- "Solicitar servicio" lleva a `/book?category=<slug>` (`bookHref()` en
  `lib/categories.ts`). Sin sesión, `middleware.ts` manda a `/login?next=...` y después
  regresa a `/book`.

### Convenciones
- Horas siempre en hora de CDMX (`lib/format.ts`). Las reglas de horario vienen de
  `GET /meta/scheduling` (`lib/schedule.ts`). La hora pedida se manda sin zona
  (`2026-12-05T10:00:00`) y la API la interpreta como CDMX.
- Montos: la API los manda como texto ("150.00"); formatear con `money()`.
- El botón flotante de WhatsApp se queda para soporte; agendar ya no es por WhatsApp.
- Listas largas con búsqueda (marcas, modelos, colonias): `components/ui/Combobox.tsx`
  (Headless UI; filtra ignorando acentos; `allowCustom` deja usar un valor que no está).
- Direcciones: el cliente escribe el código postal y `GET /catalog/postal-codes/{cp}` llena
  alcaldía, estado y la lista de colonias; si el CP no existe, se capturan a mano. El
  backend vuelve a resolver todo con el CP (es la fuente de verdad); el front solo manda
  municipio y estado cuando el CP no está en el catálogo.

---

*Generado como punto de partida para Claude Code. Ajustar según avance el proyecto.*
