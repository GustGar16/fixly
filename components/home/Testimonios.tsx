"use client";

import { motion } from "framer-motion";
import { Quote, Star } from "lucide-react";
import SectionHeader from "@/components/shared/SectionHeader";

const testimonios = [
  {
    quote:
      "Llevo tres años llamándolos para todo: jardín, pintura, incluso la mudanza. Nunca me han fallado.",
    name: "María Fernanda R.",
    role: "Lomas de Chapultepec",
  },
  {
    quote:
      "Puntualidad impecable y trato profesional. Resolvieron una fuga complicada en una sola visita.",
    name: "Arturo M.",
    role: "Polanco",
  },
  {
    quote:
      "Lo que más valoro es la honestidad. Te dicen qué se puede y qué no, sin vueltas.",
    name: "Claudia S.",
    role: "Bosques de las Lomas",
  },
];

export default function Testimonios() {
  return (
    <section className="section-padding bg-brand-bg">
      <div className="container">
        <SectionHeader
          eyebrow="Testimonios"
          title="Familias que confían en nosotros"
        />

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {testimonios.map((t, i) => (
            <motion.figure
              key={t.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="rounded-2xl bg-white p-7 border border-brand-primary/8 shadow-card flex flex-col"
            >
              <Quote className="h-7 w-7 text-brand-accent" strokeWidth={1.5} />
              <blockquote className="mt-4 text-base text-brand-dark/85 leading-relaxed flex-1">
                &ldquo;{t.quote}&rdquo;
              </blockquote>
              <div className="mt-6 flex items-center gap-0.5 text-brand-accent">
                {Array.from({ length: 5 }).map((_, idx) => (
                  <Star key={idx} className="h-3.5 w-3.5 fill-current" />
                ))}
              </div>
              <figcaption className="mt-3 text-sm">
                <div className="font-semibold text-brand-primary">{t.name}</div>
                <div className="text-brand-dark/60">{t.role}</div>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}
