"use client";

import { ArrowRight } from "lucide-react";
import SectionHeader from "@/components/shared/SectionHeader";
import ServiceCard from "@/components/ui/ServiceCard";
import Button from "@/components/ui/Button";
import { services } from "@/lib/services";

export default function Servicios() {
  const featured = services.slice(0, 6);
  return (
    <section id="servicios" className="section-padding bg-brand-bg">
      <div className="container">
        <SectionHeader
          eyebrow="Servicios"
          title="Todo lo que tu hogar necesita"
          description="Desde el lavado de tu auto hasta una reparación de plomería: un solo punto de contacto, resultados impecables."
        />

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((service, i) => (
            <ServiceCard key={service.slug} service={service} index={i} />
          ))}
        </div>

        <div className="mt-12 flex justify-center">
          <Button href="/servicios" variant="secondary">
            Ver todos los servicios <ArrowRight className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </section>
  );
}
