/**
 * Servicios del sitio: solo las ramas activas en la base (GET /site/services), con sus
 * fotos de lib/content.ts. Todas se piden con "Solicitar servicio" (/book). Las ramas de
 * cotización (booking_mode = QUOTE_VISIT, p. ej. Zelanto Garden) no tienen precio: se
 * agenda una visita y se cotiza en sitio.
 */
import type { SiteService } from "@/lib/api/types";
import { servicePhotos, type Photo } from "@/lib/content";

export type CatalogItem = {
  slug: string;
  name: string;
  description: string | null;
  /** Submarca ("Zelanto Car"). */
  brandName: string | null;
  /** Precio "desde" como texto ("150.00"); null en las ramas de cotización. */
  priceFrom: string | null;
  requiresVehicle: boolean;
  /** true: no hay precio en línea; se agenda una visita para cotizar. */
  quoteVisit: boolean;
  photos: Photo[];
};

/** null si no se pudo cargar el catálogo (API caída o token mal configurado). */
export function buildCatalog(siteServices: SiteService[] | null): CatalogItem[] | null {
  if (!siteServices) return null;
  return siteServices.map((s) => ({
    slug: s.slug,
    name: s.name,
    description: s.description,
    brandName: s.brand_name,
    priceFrom: s.price_from,
    requiresVehicle: s.requires_vehicle,
    quoteVisit: s.booking_mode === "QUOTE_VISIT",
    photos: servicePhotos[s.slug] ?? [],
  }));
}
