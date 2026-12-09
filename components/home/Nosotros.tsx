import Image from "next/image";
import SectionHeader from "@/components/shared/SectionHeader";
import Reveal from "@/components/ui/Reveal";
import Rhombus from "@/components/ui/Rhombus";
import { aboutPhoto } from "@/lib/content";
import { site } from "@/lib/site";

const principios = [
  {
    title: "Esmero",
    description: "Revisamos cada detalle antes de dar un trabajo por terminado.",
  },
  {
    title: "Claridad",
    description: "Antes de empezar sabes qué se va a hacer y cuánto cuesta.",
  },
  {
    title: "Un solo contacto",
    description: "Una persona da seguimiento a tu trabajo, de principio a fin.",
  },
];

/** Quiénes somos, dentro del inicio (el sitio es una sola página por ahora). */
export default function Nosotros() {
  return (
    <section id="nosotros" aria-labelledby="nosotros-titulo" className="section-padding scroll-mt-24 bg-white">
      <div className="mx-auto max-w-[1400px] px-5 md:px-10">
        <SectionHeader
          id="nosotros-titulo"
          eyebrow="Nosotros"
          title={`${site.tagline}.`}
          description={`${site.name} es una empresa de servicios para el hogar en ${site.city}. Trabajamos con orden, cuidamos lo que nos confías y entregamos cada trabajo revisado.`}
        />
      </div>

      <div className="mt-12 px-3 md:mt-16 md:px-5">
        <Reveal className="relative mx-auto aspect-[4/3] max-w-[1400px] overflow-hidden rounded-3xl md:aspect-[21/9]">
          <Image src={aboutPhoto.src} alt={aboutPhoto.alt} fill sizes="100vw" className="object-cover" />
        </Reveal>
      </div>

      <div className="mx-auto mt-14 grid max-w-[1400px] gap-10 px-5 md:mt-20 md:grid-cols-3 md:px-10">
        {principios.map((p, i) => (
          <Reveal key={p.title} delay={i * 0.08} className="border-t border-zelanto-navy/15 pt-8">
            <h3 className="flex items-center gap-3 text-2xl font-medium">
              <Rhombus />
              {p.title}
            </h3>
            <p className="mt-3 leading-relaxed text-zelanto-ink/70">{p.description}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
