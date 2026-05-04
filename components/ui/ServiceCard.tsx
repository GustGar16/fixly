"use client";

import { motion } from "framer-motion";
import {
  Car,
  Trees,
  Droplets,
  PaintBucket,
  Construction,
  SquareStack,
  Hammer,
  Truck,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import type { Service, ServiceIcon } from "@/lib/services";

const iconMap: Record<ServiceIcon, LucideIcon> = {
  car: Car,
  trees: Trees,
  droplets: Droplets,
  paint: PaintBucket,
  albanileria: Construction,
  vidrio: SquareStack,
  herreria: Hammer,
  mudanzas: Truck,
  plomeria: Wrench,
};

type Props = {
  service: Service;
  index?: number;
};

export default function ServiceCard({ service, index = 0 }: Props) {
  const Icon = iconMap[service.icon];
  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, delay: index * 0.05 }}
      className="group relative flex flex-col gap-4 rounded-2xl bg-white p-6 md:p-7 border border-brand-primary/10 shadow-card hover:shadow-soft hover:-translate-y-1 transition-all duration-300"
    >
      <div className="flex items-center justify-between">
        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-primary/8 text-brand-primary group-hover:bg-brand-primary group-hover:text-white transition-colors">
          <Icon className="h-6 w-6" strokeWidth={1.75} />
        </div>
        <span
          className={`text-[11px] font-medium uppercase tracking-wider px-2.5 py-1 rounded-full ${
            service.tipo === "propio"
              ? "bg-brand-primary/10 text-brand-primary"
              : "bg-brand-accent/15 text-brand-primary"
          }`}
        >
          {service.tipo === "propio" ? "Propio" : "Especialista"}
        </span>
      </div>
      <div>
        <h3 className="text-xl font-semibold mb-2">{service.nombre}</h3>
        <p className="text-sm text-brand-dark/70 leading-relaxed">
          {service.descripcion}
        </p>
      </div>
    </motion.article>
  );
}
