import Hero from "@/components/home/Hero";
import QueEsFixly from "@/components/home/QueEsFixly";
import Servicios from "@/components/home/Servicios";
import ComoFunciona from "@/components/home/ComoFunciona";
import Diferenciadores from "@/components/home/Diferenciadores";
import Testimonios from "@/components/home/Testimonios";
import CtaFinal from "@/components/home/CtaFinal";

export default function Home() {
  return (
    <>
      <Hero />
      <QueEsFixly />
      <Servicios />
      <ComoFunciona />
      <Diferenciadores />
      <Testimonios />
      <CtaFinal />
    </>
  );
}
