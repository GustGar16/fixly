export type ServiceType = "propio" | "especialista";

export type ServiceIcon =
  | "car"
  | "trees"
  | "droplets"
  | "paint"
  | "albanileria"
  | "vidrio"
  | "herreria"
  | "mudanzas"
  | "plomeria";

export type Service = {
  slug: string;
  nombre: string;
  descripcion: string;
  tipo: ServiceType;
  icon: ServiceIcon;
};

export const services: Service[] = [
  {
    slug: "lavado-automotriz",
    nombre: "Lavado automotriz",
    descripcion: "Lavado exterior e interior de vehículos en tu domicilio.",
    tipo: "propio",
    icon: "car",
  },
  {
    slug: "jardineria",
    nombre: "Jardinería",
    descripcion: "Poda, mantenimiento y cuidado profesional de jardines.",
    tipo: "propio",
    icon: "trees",
  },
  {
    slug: "limpieza-exteriores",
    nombre: "Limpieza de patios y exteriores",
    descripcion: "Hidrolavado y limpieza profunda de áreas exteriores.",
    tipo: "propio",
    icon: "droplets",
  },
  {
    slug: "pintura",
    nombre: "Pintura",
    descripcion: "Pintura interior y exterior de espacios residenciales.",
    tipo: "propio",
    icon: "paint",
  },
  {
    slug: "albanileria",
    nombre: "Albañilería",
    descripcion: "Reparaciones y construcción menor con especialistas.",
    tipo: "especialista",
    icon: "albanileria",
  },
  {
    slug: "vidrio-aluminio",
    nombre: "Vidrio y aluminio",
    descripcion: "Instalación y reparación de ventanas y cancelería.",
    tipo: "especialista",
    icon: "vidrio",
  },
  {
    slug: "herreria",
    nombre: "Herrería",
    descripcion: "Rejas, portones y estructuras metálicas a medida.",
    tipo: "especialista",
    icon: "herreria",
  },
  {
    slug: "mudanzas",
    nombre: "Mudanzas",
    descripcion: "Servicio de traslado, carga y descarga seguro.",
    tipo: "especialista",
    icon: "mudanzas",
  },
  {
    slug: "plomeria",
    nombre: "Plomería",
    descripcion: "Reparación de tuberías, fugas y sanitarios.",
    tipo: "especialista",
    icon: "plomeria",
  },
];

export const serviciosPropios = services.filter((s) => s.tipo === "propio");
export const serviciosEspecialistas = services.filter(
  (s) => s.tipo === "especialista",
);
