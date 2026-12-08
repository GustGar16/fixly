export const site = {
  name: "Fixly",
  tagline: "Todo lo que tu hogar necesita, en un solo lugar.",
  subtagline:
    "Servicios a domicilio con profesionales verificados, precios claros y agenda en línea.",
  phone: "+52 55 0000 0000",
  whatsappNumber: "525500000000",
  whatsappMessage:
    "Hola Fixly, me gustaría solicitar información sobre sus servicios.",
  email: "contacto@fixly.mx",
  city: "Ciudad de México",
};

export const whatsappLink = (message?: string) =>
  `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(
    message ?? site.whatsappMessage,
  )}`;

export const navLinks = [
  { href: "/", label: "Inicio" },
  { href: "/services", label: "Servicios" },
  { href: "/about", label: "Nosotros" },
  { href: "/contact", label: "Contacto" },
];
