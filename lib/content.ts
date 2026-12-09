/**
 * Contenido fijo del sitio: fotos, pasos de trabajo y marcadores de lo que falta. Los
 * servicios salen de la base (GET /site/services, ver lib/catalog.ts).
 */

export type Photo = { src: string; alt: string };

const unsplash = (id: string) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=2000&q=80`;

/*
 * FOTOS TEMPORALES de Unsplash. Hay que reemplazarlas por fotos propias: acercamientos a
 * acabados, manos trabajando y antes y después (ver la lista de pendientes).
 */
export const heroPhoto: Photo = {
  src: unsplash("1600585154340-be6161a56a0c"),
  alt: "Casa moderna al atardecer con el jardín y el pasto bien cuidados",
};

export const aboutPhoto: Photo = {
  src: unsplash("1600210492486-724fe5c67fb0"),
  alt: "Sala luminosa y ordenada, con plantas, sillones y cuadros",
};

/** Galería de cada rama, por slug de la base. Una rama sin fotos muestra un marcador. */
export const servicePhotos: Record<string, Photo[]> = {
  garden: [
    {
      src: unsplash("1617576683096-00fc8eecb3af"),
      alt: "Manos con guantes podando un arbusto con tijeras de jardín",
    },
    {
      src: unsplash("1585320806297-9794b3e4eeae"),
      alt: "Camino de jardín entre setos recortados y arbustos con flores",
    },
    {
      src: unsplash("1558904541-efa843a96f01"),
      alt: "Pasto recién cortado, parejo y verde",
    },
    {
      src: unsplash("1416879595882-3373a0480b5b"),
      alt: "Pala de jardín sobre tierra lista para plantar",
    },
  ],
  car: [
    {
      src: unsplash("1520340356584-f9917d1eea6f"),
      alt: "Chorro de agua sobre la parte trasera de un auto durante el lavado",
    },
    {
      src: unsplash("1552930294-6b595f4c2974"),
      alt: "Persona lavando un auto con hidrolavadora",
    },
    {
      src: unsplash("1610647752706-3bb12232b3ab"),
      alt: "Interior de un auto: tablero, volante y pantalla limpios",
    },
    {
      src: unsplash("1601362840469-51e4d8d58785"),
      alt: "Auto gris recién lavado, con la pintura brillante",
    },
  ],
};

/** Cómo trabajamos: el esmero se muestra en el proceso. Texto propuesto, por validar. */
export const workSteps = [
  {
    title: "Revisamos",
    description: "Antes de empezar, revisamos contigo lo que hay que hacer y confirmamos el alcance.",
  },
  {
    title: "Cuidamos",
    description: "Protegemos lo que está alrededor y usamos el material adecuado para cada superficie.",
  },
  {
    title: "Ejecutamos",
    description: "Trabajamos por partes, con orden y sin prisas, de principio a fin.",
  },
  {
    title: "Verificamos",
    description: "Revisamos punto por punto antes de dar el trabajo por terminado.",
  },
  {
    title: "Entregamos",
    description: "Te mostramos el resultado y dejamos el lugar limpio.",
  },
];
