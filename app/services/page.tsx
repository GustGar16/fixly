import type { Metadata } from "next";
import { MessageCircle } from "lucide-react";
import SectionHeader from "@/components/shared/SectionHeader";
import ServiceList from "@/components/services/ServiceList";
import Button from "@/components/ui/Button";
import { getSiteServices } from "@/lib/api/site";
import { whatsappLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "Servicios",
  description:
    "Servicios a domicilio que puedes agendar en línea con Fixly en Ciudad de México, con precios claros.",
};

// El catálogo se vuelve a pedir a la API cada minuto.
export const revalidate = 60;

export default async function ServiciosPage() {
  const services = await getSiteServices();
  return (
    <>
      <section className="pt-14 md:pt-20 pb-10 bg-brand-bg">
        <div className="container text-center">
          <SectionHeader
            eyebrow="Catálogo"
            title="Servicios Fixly"
            description="Los servicios que puedes agendar hoy en línea. Vamos sumando más poco a poco."
          />
        </div>
      </section>

      <section className="section-padding bg-white pt-14 md:pt-20">
        <div className="container">
          <ServiceList services={services} />

          {services && services.length > 0 && (
            <div className="mt-14 text-center">
              <p className="text-brand-dark/70 mb-5">
                ¿Buscas otro servicio? Cuéntanos y te avisamos cuando lo tengamos.
              </p>
              <Button href={whatsappLink()} variant="secondary">
                <MessageCircle className="h-4 w-4" /> Consulta por WhatsApp
              </Button>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
