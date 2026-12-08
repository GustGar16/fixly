"use client";

import { motion } from "framer-motion";
import { CalendarCheck, ClipboardCheck, CheckCircle2 } from "lucide-react";
import SectionHeader from "@/components/shared/SectionHeader";

const steps = [
  {
    icon: CalendarCheck,
    number: "01",
    title: "Agenda en línea",
    description:
      "Elige el servicio, tu dirección y la hora que prefieras. Ves el precio antes de confirmar.",
  },
  {
    icon: ClipboardCheck,
    number: "02",
    title: "Confirmamos tu visita",
    description:
      "Te asignamos un profesional y confirmamos la hora. Si hay que moverla, tú decides si aceptas.",
  },
  {
    icon: CheckCircle2,
    number: "03",
    title: "Servicio en tu domicilio",
    description:
      "El profesional llega y hace el trabajo. Al terminar, calificas el servicio.",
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
