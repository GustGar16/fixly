import type { Metadata } from "next";
import SectionHeader from "@/components/shared/SectionHeader";
import ServiceCard from "@/components/ui/ServiceCard";
import Button from "@/components/ui/Button";
import {
  serviciosPropios,
  serviciosEspecialistas,
} from "@/lib/services";
import { whatsappLink } from "@/lib/site";
import { MessageCircle } from "lucide-react";

export const metadata: Metadata = {
  title: "Servicios",
  description:
    "Catálogo completo de servicios Fixly: mantenimiento residencial y automotriz con equipo propio y red de especialistas.",
};

export default function ServiciosPage() {
  return (
    <>
      <section className="pt-14 md:pt-20 pb-10 bg-brand-bg">
        <div className="container text-center">
          <SectionHeader
            eyebrow="Catálogo"
            title="Servicios Fixly"
            description="Un solo punto de contacto para el cuidado completo de tu hogar y tu auto."
          />
        </div>
      </section>

      <section className="section-padding bg-white pt-14 md:pt-20">
        <div className="container">
          <div className="flex items-center justify-between flex-wrap gap-4 mb-10">
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-accent">
                Equipo propio
              </span>
              <h2 className="mt-2 text-2xl md:text-3xl font-semibold">
                Servicios propios
              </h2>
            </div>
            <p className="text-sm text-brand-dark/60 max-w-md">
              Los servicios que ejecutamos directamente con nuestro equipo de
              confianza.
            </p>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {serviciosPropios.map((service, i) => (
              <ServiceCard key={service.slug} service={service} index={i} />
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-brand-bg pt-14 md:pt-20">
        <div className="container">
          <div className="flex items-center justify-between flex-wrap gap-4 mb-10">
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-accent">
                Red de confianza
              </span>
              <h2 className="mt-2 text-2xl md:text-3xl font-semibold">
                Con especialistas de confianza
              </h2>
            </div>
            <p className="text-sm text-brand-dark/60 max-w-md">
              Profesionales verificados con los que trabajamos desde hace años.
              Tú tratas con Fixly.
            </p>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {serviciosEspecialistas.map((service, i) => (
              <ServiceCard key={service.slug} service={service} index={i} />
            ))}
          </div>

          <div className="mt-14 text-center">
            <p className="text-brand-dark/70 mb-5">
              ¿No encuentras el servicio que buscas? Cuéntanos, probablemente
              podemos ayudarte.
            </p>
            <Button href={whatsappLink()} variant="primary">
              <MessageCircle className="h-4 w-4" /> Consulta por WhatsApp
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
