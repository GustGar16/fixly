import Hero from "@/components/home/Hero";
import QueEsFixly from "@/components/home/QueEsFixly";
import Servicios from "@/components/home/Servicios";
import ComoFunciona from "@/components/home/ComoFunciona";
import Diferenciadores from "@/components/home/Diferenciadores";
import Testimonios from "@/components/home/Testimonios";
import CtaFinal from "@/components/home/CtaFinal";
import { getSiteServices } from "@/lib/api/site";

// El catálogo se vuelve a pedir a la API cada minuto.
export const revalidate = 60;

export default async function Home() {
  const services = await getSiteServices();
  return (
    <>
      <Hero />
      <QueEsFixly />
      <Servicios services={services} />
      <ComoFunciona />
      <Diferenciadores />
      <Testimonios />
      <CtaFinal />
    </>
  );
}
