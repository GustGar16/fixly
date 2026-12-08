import { MessageCircle } from "lucide-react";
import ServiceOffer from "@/components/services/ServiceOffer";
import Button from "@/components/ui/Button";
import type { SiteService } from "@/lib/api/types";
import { whatsappLink } from "@/lib/site";

type Props = {
  /** null: no se pudo cargar el catálogo de la API. */
  services: SiteService[] | null;
};

/** Ramas activas de la base. Si no cargan o no hay ninguna, deja el contacto por WhatsApp. */
export default function ServiceList({ services }: Props) {
  if (!services || services.length === 0) {
    return (
      <div className="mx-auto max-w-xl rounded-3xl border border-brand-primary/10 bg-white p-8 text-center shadow-card">
        <p className="text-lg font-semibold text-brand-primary">
          {services ? "Muy pronto podrás agendar en línea." : "No pudimos cargar los servicios en este momento."}
        </p>
        <p className="mt-2 text-sm text-brand-dark/70">
          Escríbenos por WhatsApp y te ayudamos a agendar.
        </p>
        <div className="mt-6 flex justify-center">
          <Button href={whatsappLink()} variant="whatsapp">
            <MessageCircle className="h-4 w-4" /> Escríbenos por WhatsApp
          </Button>
        </div>
      </div>
    );
  }
  return (
    // Columnas de ancho fijo y centradas: se ve bien con uno o con varios servicios.
    <div className="grid justify-center gap-6 [grid-template-columns:repeat(auto-fit,minmax(min(100%,18rem),22rem))]">
      {services.map((service, i) => (
        <ServiceOffer key={service.slug} service={service} index={i} />
      ))}
    </div>
  );
}
