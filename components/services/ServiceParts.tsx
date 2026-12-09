import { ArrowRight } from "lucide-react";
import ArrowLink from "@/components/ui/ArrowLink";
import Button from "@/components/ui/Button";
import { bookHref } from "@/lib/categories";
import type { CatalogItem } from "@/lib/catalog";
import { money } from "@/lib/format";
import { whatsappLink } from "@/lib/site";

/**
 * Precio "desde" de la base. En las ramas de cotización no hay precio: se explica que se
 * agenda una visita.
 */
export function ServicePrice({ item }: { item: CatalogItem }) {
  if (item.quoteVisit) {
    return (
      <div className="mt-6">
        <p className="text-xl font-semibold text-zelanto-navy md:text-2xl">Precio por cotización</p>
        <p className="mt-1 text-sm text-zelanto-ink/60">
          Agendas una visita sin costo: revisamos el trabajo contigo y te enviamos la cotización.
        </p>
      </div>
    );
  }
  if (!item.priceFrom) return null;
  return (
    <div className="mt-6">
      <p className="text-zelanto-ink/70">
        Desde <span className="text-2xl font-semibold text-zelanto-navy md:text-3xl">{money(item.priceFrom)}</span> MXN
      </p>
      {item.requiresVehicle && (
        <p className="mt-1 text-sm text-zelanto-ink/60">El precio final depende del tamaño de tu vehículo.</p>
      )}
    </div>
  );
}

/**
 * "Solicitar servicio" lleva a /book con la rama elegida; sin sesión, middleware.ts manda
 * primero al login. En las ramas de cotización, ahí se agenda la visita.
 */
export function ServiceActions({ item }: { item: CatalogItem }) {
  return (
    <div className="flex flex-wrap items-center gap-x-6 gap-y-4">
      <Button href={bookHref(item.slug)} aria-label={`Solicitar servicio: ${item.name}`}>
        Solicitar servicio
        <ArrowRight
          className="h-4 w-4 transition-transform duration-300 ease-calm motion-safe:group-hover:translate-x-0.5"
          aria-hidden
        />
      </Button>
      <ArrowLink href={whatsappLink(`Hola Zelanto, me interesa el servicio de ${item.name.toLowerCase()}.`)}>
        Cotizar por WhatsApp
      </ArrowLink>
    </div>
  );
}
