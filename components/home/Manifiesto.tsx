import ArrowLink from "@/components/ui/ArrowLink";
import Reveal from "@/components/ui/Reveal";
import Rhombus from "@/components/ui/Rhombus";

/** Una frase grande con dos palabras resaltadas. El esmero se muestra, no se explica. */
export default function Manifiesto() {
  return (
    <section className="section-padding bg-white">
      <Reveal className="mx-auto max-w-4xl px-5 text-center">
        <Rhombus className="h-2 w-2" />
        <p className="mt-8 text-3xl font-normal leading-[1.2] text-zelanto-navy text-balance md:text-5xl">
          Cada trabajo se revisa antes de empezar, se hace{" "}
          <strong className="font-bold">con esmero</strong> y se entrega{" "}
          <strong className="font-bold">verificado</strong>.
        </p>
        <div className="mt-10">
          <ArrowLink href="#como-trabajamos">Cómo trabajamos</ArrowLink>
        </div>
      </Reveal>
    </section>
  );
}
