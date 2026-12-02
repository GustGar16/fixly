"use client";

import { motion } from "framer-motion";
import { MessageCircle, ClipboardCheck, CheckCircle2 } from "lucide-react";
import SectionHeader from "@/components/shared/SectionHeader";

const steps = [
  {
    icon: MessageCircle,
    number: "01",
    title: "Agenda o contáctanos",
    description:
      "Agenda tu lavado en línea o escríbenos por WhatsApp para cualquier otro servicio.",
  },
  {
    icon: ClipboardCheck,
    number: "02",
    title: "Visita y cotización",
    description:
      "Coordinamos una visita sin costo para evaluar y darte una propuesta clara.",
  },
  {
    icon: CheckCircle2,
    number: "03",
    title: "Solución integral",
    description:
      "Ejecutamos el trabajo con equipo propio o especialistas de confianza.",
  },
];

export default function ComoFunciona() {
  return (
    <section className="section-padding bg-white">
      <div className="container">
        <SectionHeader
          eyebrow="¿Cómo funciona?"
          title="Tres pasos. Cero complicaciones."
        />

        <div className="mt-16 grid gap-6 md:grid-cols-3 relative">
          <div
            aria-hidden
            className="hidden md:block absolute top-7 left-[16%] right-[16%] h-px bg-gradient-to-r from-transparent via-brand-primary/20 to-transparent"
          />
          {steps.map((step, i) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="relative text-center"
            >
              <div className="relative mx-auto mb-5 h-14 w-14 rounded-full bg-brand-primary text-white flex items-center justify-center shadow-soft">
                <step.icon className="h-6 w-6" strokeWidth={1.75} />
              </div>
              <span className="block text-xs font-semibold tracking-[0.2em] text-brand-accent">
                PASO {step.number}
              </span>
              <h3 className="mt-2 text-xl font-semibold">{step.title}</h3>
              <p className="mt-2 text-sm text-brand-dark/70 leading-relaxed max-w-xs mx-auto">
                {step.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
