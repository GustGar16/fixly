"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Button from "@/components/ui/Button";
import type { SiteService } from "@/lib/api/types";
import { bookHref, categoryIcon } from "@/lib/categories";
import { money } from "@/lib/format";

/**
 * Tarjeta de una rama activa (p. ej. Fixly Car). "Solicitar servicio" lleva a /book con
 * la rama elegida; sin sesión, middleware.ts manda primero al login y luego regresa.
 */
export default function ServiceOffer({ service, index = 0 }: { service: SiteService; index?: number }) {
  const Icon = categoryIcon(service.slug);
  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, delay: index * 0.06 }}
      className="flex h-full flex-col rounded-3xl border border-brand-primary/10 bg-white p-7 md:p-8 shadow-card transition-shadow hover:shadow-soft"
    >
      <div className="flex items-center gap-3">
        <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-primary text-white">
          <Icon className="h-6 w-6" strokeWidth={1.75} />
        </span>
        {service.brand_name && (
          <span className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-accent">
            {service.brand_name}
          </span>
        )}
      </div>
      <h3 className="mt-5 text-2xl font-semibold">{service.name}</h3>
      {service.description && (
        <p className="mt-2 text-brand-dark/70 leading-relaxed">{service.description}</p>
      )}
      <div className="mt-auto pt-6">
        {service.price_from && (
          <p className="text-sm text-brand-dark/60">
            Desde{" "}
            <span className="text-2xl font-semibold text-brand-primary">{money(service.price_from)}</span>{" "}
            MXN
          </p>
        )}
        {service.requires_vehicle && (
          <p className="mt-1 text-xs text-brand-dark/55 leading-relaxed">
            El precio final depende del tamaño de tu vehículo.
          </p>
        )}
        <Button
          href={bookHref(service.slug)}
          aria-label={`Solicitar servicio: ${service.name}`}
          className="mt-6 w-full"
        >
          Solicitar servicio <ArrowRight className="h-4 w-4" />
        </Button>
      </div>
    </motion.article>
  );
}
