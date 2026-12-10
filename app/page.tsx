import Hero from "@/components/home/Hero";
import Manifiesto from "@/components/home/Manifiesto";
import Servicios from "@/components/home/Servicios";
import Nosotros from "@/components/home/Nosotros";
import ComoTrabajamos from "@/components/home/ComoTrabajamos";
import CtaWhatsApp from "@/components/home/CtaWhatsApp";
import Contacto from "@/components/home/Contacto";
import { getSiteServices } from "@/lib/api/site";
import { buildCatalog } from "@/lib/catalog";

// El catálogo se vuelve a pedir a la API cada minuto.
export const revalidate = 60;

/** El sitio es una sola página por ahora; el menú baja a #servicios, #nosotros y #contacto. */
export default async function HomePage() {
  const catalog = buildCatalog(await getSiteServices());
  return (
    <>
      <Hero />
      <Manifiesto />
      <Servicios items={catalog} />
      <Nosotros />
      <ComoTrabajamos className="bg-zelanto-mist" />
      {/* Testimonios: solo cuando haya reales (regla del proyecto). */}
      <div className="h-20 md:h-28" />
      <CtaWhatsApp />
      <Contacto serviceNames={(catalog ?? []).map((s) => s.name)} />
    </>
  );
}
