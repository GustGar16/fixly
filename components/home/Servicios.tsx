import { ArrowRight } from "lucide-react";
import SectionHeader from "@/components/shared/SectionHeader";
import ServiceList from "@/components/services/ServiceList";
import Button from "@/components/ui/Button";
import type { SiteService } from "@/lib/api/types";

export default function Servicios({ services }: { services: SiteService[] | null }) {
  return (
    <section id="servicios" className="section-padding bg-brand-bg">
      <div className="container">
        <SectionHeader
          eyebrow="Servicios"
          title="Agenda en línea, en minutos"
          description="Elige el servicio, la dirección y la hora que prefieras."
        />

        <div className="mt-14">
          <ServiceList services={services} />
        </div>

        {services && services.length > 0 && (
          <div className="mt-12 flex justify-center">
            <Button href="/services" variant="secondary">
              Ver todos los servicios <ArrowRight className="h-4 w-4" />
            </Button>
          </div>
        )}
      </div>
    </section>
  );
}
