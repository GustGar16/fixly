"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, MapPin } from "lucide-react";
import Button from "@/components/ui/Button";
import Eyebrow from "@/components/ui/Eyebrow";
import { heroPhoto } from "@/lib/content";
import { site, whatsappLink } from "@/lib/site";

const ease = [0.22, 1, 0.36, 1] as const;

/** Foto a pantalla completa y un titular que dice qué hacemos. Queda debajo de la navegación. */
export default function Hero() {
  return (
    <section className="relative -mt-[68px] flex min-h-[100svh] items-center overflow-hidden bg-zelanto-navy md:-mt-20">
      <Image src={heroPhoto.src} alt={heroPhoto.alt} fill priority sizes="100vw" className="object-cover" />
      {/* Velo azul marino: el texto blanco se lee sin tapar la foto. */}
      <div aria-hidden className="absolute inset-0 bg-gradient-to-b from-zelanto-navy/80 via-zelanto-navy/55 to-zelanto-navy/85" />

      <div className="relative mx-auto w-full max-w-[1400px] px-5 pb-16 pt-32 text-center md:px-10 md:pt-40">
        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, ease }}>
          <Eyebrow light className="justify-center">
            {site.tagline}
          </Eyebrow>
          <h1 className="mx-auto mt-6 max-w-4xl text-[2.6rem] font-medium leading-[1.04] text-white text-balance sm:text-6xl lg:text-7xl">
            El cuidado de tu hogar, en un solo lugar.
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-white/85 md:text-lg">
            Agenda en línea con la dirección y la hora que prefieras. Un solo contacto coordina
            cada trabajo, de la primera visita a la entrega.
          </p>
          <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
            <Button href="/book">
              Solicitar servicio
              <ArrowRight
                className="h-4 w-4 transition-transform duration-300 ease-calm motion-safe:group-hover:translate-x-0.5"
                aria-hidden
              />
            </Button>
            <Button href={whatsappLink()} variant="light">
              Cotizar por WhatsApp
            </Button>
          </div>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.9, delay: 0.4, ease }}
          className="mx-auto mt-14 inline-flex items-center gap-2 rounded-full border border-white/25 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-white/85"
        >
          <MapPin className="h-3.5 w-3.5" aria-hidden /> {site.city}
        </motion.p>
      </div>
    </section>
  );
}
