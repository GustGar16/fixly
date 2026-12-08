"use client";

import { motion } from "framer-motion";
import { HeartHandshake, HomeIcon, Users } from "lucide-react";

const pillars = [
  {
    icon: HeartHandshake,
    title: "Confianza",
    description:
      "Profesionales verificados que entran a tu casa con la misma seriedad con la que tú la cuidas.",
  },
  {
    icon: HomeIcon,
    title: "Comodidad",
    description:
      "Agendas en minutos desde tu celular. Tú descansas, nosotros coordinamos.",
  },
  {
    icon: Users,
    title: "Solución integral",
    description:
      "Agenda, seguimiento y calificación de cada servicio en un solo lugar.",
  },
];

export default function QueEsFixly() {
  return (
    <section className="section-padding bg-white">
      <div className="container">
        <div className="grid gap-14 lg:grid-cols-[1fr_1.2fr] items-start">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5 }}
          >
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-accent">
              ¿Qué es Fixly?
            </span>
            <h2 className="mt-4 text-3xl md:text-4xl font-semibold leading-tight text-balance">
              Un solo contacto para el cuidado de tu hogar y tu auto.
            </h2>
            <p className="mt-5 text-base md:text-lg text-brand-dark/70 leading-relaxed">
              Fixly es una empresa de servicios a domicilio en Ciudad de México.
              Agendas en línea, te confirmamos la hora y un profesional verificado
              llega a resolverlo, con precios claros desde el principio.
            </p>
          </motion.div>

          <div className="grid gap-5 sm:grid-cols-3">
            {pillars.map((pillar, i) => (
              <motion.div
                key={pillar.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="rounded-2xl p-6 bg-brand-bg border border-brand-primary/5 hover:shadow-card transition-shadow"
              >
                <pillar.icon
                  className="h-7 w-7 text-brand-primary"
                  strokeWidth={1.75}
                />
                <h3 className="mt-4 text-lg font-semibold">{pillar.title}</h3>
                <p className="mt-2 text-sm text-brand-dark/70 leading-relaxed">
                  {pillar.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
