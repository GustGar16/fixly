import SectionHeader from "@/components/shared/SectionHeader";
import ServiceList from "@/components/services/ServiceList";
import type { CatalogItem } from "@/lib/catalog";

export default function Servicios({ items }: { items: CatalogItem[] | null }) {
  return (
    <section id="servicios" className="section-padding scroll-mt-24 bg-zelanto-mist">
      <div className="mx-auto max-w-[1400px] px-5 md:px-10">
        <SectionHeader
          eyebrow="Servicios"
          title="Lo que puedes agendar hoy"
          description="Elige el servicio, la dirección y la hora que prefieras. Cuando un trabajo no tiene precio fijo, agendas una visita sin costo y te cotizamos en sitio."
        />
        <div className="mt-14 md:mt-16">
          <ServiceList items={items} />
        </div>
      </div>
    </section>
  );
}
