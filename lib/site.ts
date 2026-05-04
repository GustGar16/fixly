export const site = {
  name: "Fixly",
  tagline: "Todo lo que tu hogar necesita, en un solo lugar.",
  subtagline:
    "Más de 25 años de experiencia resolviendo lo que más valoras.",
  phone: "+52 55 0000 0000",
  whatsappNumber: "525500000000",
  whatsappMessage:
    "Hola Fixly, me gustaría solicitar información sobre sus servicios.",
  email: "contacto@fixly.mx",
  city: "Ciudad de México",
  yearsOfExperience: 25,
};

export const whatsappLink = (message?: string) =>
  `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(
    message ?? site.whatsappMessage,
  )}`;

export const navLinks = [
  { href: "/", label: "Inicio" },
  { href: "/servicios", label: "Servicios" },
  { href: "/nosotros", label: "Nosotros" },
  { href: "/contacto", label: "Contacto" },
];
