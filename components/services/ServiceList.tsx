import { MessageCircle } from "lucide-react";
import ServiceFeature from "@/components/services/ServiceFeature";
import Button from "@/components/ui/Button";
import Reveal from "@/components/ui/Reveal";
import type { CatalogItem } from "@/lib/catalog";
import { whatsappLink } from "@/lib/site";

/** Ramas activas, una debajo de otra. Si no cargan o no hay, deja el WhatsApp. */
export default function ServiceList({ items }: { items: CatalogItem[] | null }) {
  if (!items || items.length === 0) {
    return (
      <div className="mx-auto max-w-xl rounded-2xl border border-zelanto-navy/10 bg-white p-8 text-center">
        <p className="text-lg font-semibold text-zelanto-navy">
          {items ? "Muy pronto podrás agendar en línea." : "No pudimos cargar los servicios en este momento."}
        </p>
        <p className="mt-2 text-sm text-zelanto-ink/70">Escríbenos por WhatsApp y te ayudamos.</p>
        <div className="mt-6 flex justify-center">
          <Button href={whatsappLink()}>
            <MessageCircle className="h-4 w-4" aria-hidden /> Escríbenos por WhatsApp
          </Button>
        </div>
      </div>
    );
  }
  return (
    <div className="divide-y divide-zelanto-navy/10">
      {items.map((item) => (
        <Reveal key={item.slug} className="py-14 first:pt-0 last:pb-0 md:py-20">
          <ServiceFeature item={item} />
        </Reveal>
      ))}
    </div>
  );
}
