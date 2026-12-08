"use client";

import { motion } from "framer-motion";
import { BadgeCheck, ReceiptText, Clock, Star } from "lucide-react";

const items = [
  {
    icon: BadgeCheck,
    title: "Profesionales verificados",
    description:
      "Cada profesional pasa por un proceso de revisión antes de atender su primer servicio.",
  },
  {
    icon: ReceiptText,
    title: "Precios claros",
    description:
      "Conoces el precio antes de agendar. Sin sorpresas.",
  },
  {
    icon: Clock,
    title: "Puntualidad",
    description:
      "Confirmamos la hora de tu visita y, si tiene que cambiar, tú decides si la aceptas.",
  },
  {
    icon: Star,
    title: "Calidad que se mide",
    description:
      "Calificas cada servicio. Así cuidamos el mismo estándar en cada visita.",
  },
];

export default function Diferenciadores() {
  return (
    <section className="section-padding bg-brand-primary text-white relative overflow-hidden">
      <div
        aria-hidden
        className="absolute inset-0 bg-[radial-gradient(ellipse_50%_40%_at_100%_0%,rgba(77,163,255,0.25),transparent_60%)]"
      />
      <div className="container relative">
        <div className="max-w-2xl">
          <span className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-accent">
            Por qué elegirnos
          </span>
          <h2 className="mt-4 text-3xl md:text-4xl font-semibold leading-tight text-white text-balance">
            La diferencia está en el detalle, la puntualidad y la palabra dada.
          </h2>
        </div>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="rounded-2xl p-6 bg-white/5 border border-white/10 backdrop-blur-sm hover:bg-white/10 transition-colors"
            >
              <item.icon className="h-7 w-7 text-brand-accent" strokeWidth={1.75} />
              <h3 className="mt-4 text-lg font-semibold text-white">
                {item.title}
              </h3>
              <p className="mt-2 text-sm text-white/75 leading-relaxed">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
