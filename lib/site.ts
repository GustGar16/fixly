export const site = {
  name: "Zelanto",
  tagline: "Cuidamos tu patrimonio",
  description:
    "Servicios para el hogar en Ciudad de México, con un solo contacto. Agenda en línea con Zelanto.",
  // PENDIENTE: número real de WhatsApp. Mientras tanto se muestra marcado como pendiente.
  phone: "+52 55 0000 0000",
  phonePending: true,
  whatsappNumber: "525500000000",
  whatsappMessage: "Hola Zelanto, me gustaría cotizar un servicio.",
  // PENDIENTE: correo con el dominio propio (aún no hay dominio).
  email: null as string | null,
  city: "Ciudad de México",
};

export const whatsappLink = (message?: string) =>
  `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(
    message ?? site.whatsappMessage,
  )}`;

/**
 * Navegación mínima. Por ahora el sitio es una sola página (landing): las ligas bajan a
 * cada sección del inicio. El botón destacado de la barra es la cuenta del cliente.
 */
export const navLinks = [
  { href: "/#servicios", label: "Servicios" },
  { href: "/#nosotros", label: "Nosotros" },
  { href: "/#contacto", label: "Contacto" },
];

/** Pestañas de la cuenta del cliente. */
export const accountLinks = [
  { href: "/account", label: "Inicio" },
  { href: "/account/bookings", label: "Mis visitas" },
  { href: "/account/profile", label: "Perfil" },
];
