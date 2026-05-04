# CLAUDE.md — Fixly Website Project

## 🏠 Proyecto: Fixly — Página Web Profesional

Fixly es un negocio de servicios integrales de mantenimiento residencial y automotriz, dirigido a zonas de nivel socioeconómico medio-alto y alto. Este documento es la guía completa para que Claude Code construya la página web desde cero.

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
3. **Servicios** — Grid de servicios propios y externos
4. **¿Cómo funciona?** — 3 pasos simples (contacto → visita → solución)
5. **Por qué elegirnos** — Diferenciadores: 25+ años de experiencia, equipo propio, red de especialistas
6. **Testimonios** — Clientes satisfechos (placeholders realistas)
7. **CTA final** — "¿Listo para resolver todo en un solo lugar?" + botón de contacto
8. **Footer** — Logo, links, redes sociales, contacto

### 2. `/servicios` — Catálogo de servicios
- Tabs o grid con servicios propios y externos
- Cada servicio: ícono, nombre, descripción corta, indicador "Propio" o "Especialista"

### 3. `/nosotros` — Acerca de Fixly
- Historia del negocio familiar (25+ años)
- El equipo (3 roles: logística/ventas, ejecución, supervisión)
- Valores: confianza, puntualidad, profesionalismo

### 4. `/contacto` — Formulario de contacto
- Nombre, teléfono, email, tipo de servicio, mensaje
- Botón de WhatsApp directo
- Mapa de zona de cobertura (placeholder)

---

## 🛠️ Catálogo de servicios

### Servicios Propios
| Servicio | Descripción |
|----------|-------------|
| Lavado automotriz | Lavado exterior e interior de vehículos en domicilio |
| Jardinería | Poda, mantenimiento y cuidado de jardines |
| Limpieza de patios y exteriores | Hidrolavado y limpieza profunda de exteriores |
| Pintura | Pintura interior y exterior de espacios residenciales |

### Servicios Externos (con especialistas de confianza)
| Servicio | Descripción |
|----------|-------------|
| Albañilería | Reparaciones y construcción menor |
| Vidrio y aluminio | Instalación y reparación de ventanas y cancelería |
| Herrería | Rejas, portones, estructuras metálicas |
| Mudanzas | Servicio de traslado y carga |
| Plomería | Reparación de tuberías, fugas y sanitarios |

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
│   ├── servicios/
│   │   └── page.tsx
│   ├── nosotros/
│   │   └── page.tsx
│   └── contacto/
│       └── page.tsx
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
│   ├── ui/
│   │   ├── Button.tsx
│   │   ├── ServiceCard.tsx
│   │   └── WhatsAppButton.tsx
│   └── shared/
│       └── SectionHeader.tsx
├── lib/
│   └── services.ts         # Data de servicios
├── public/
│   ├── logo.png
│   └── images/
└── styles/
    └── globals.css
```

---

## 💬 Tono y copy

- **Headline sugerido**: "Todo lo que tu hogar necesita, en un solo lugar."
- **Subheadline**: "Más de 25 años de experiencia resolviendo lo que más valoras."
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
- No hay backend por ahora; el formulario puede enviar por mailto o WhatsApp
- Fase 2 (futuro): plataforma con login, historial, agendamiento — NO implementar aún
- Prioridad: que se vea **premium y confiable**, no solo funcional

---

*Generado como punto de partida para Claude Code. Ajustar según avance el proyecto.*
