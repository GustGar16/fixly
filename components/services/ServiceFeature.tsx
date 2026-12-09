import Eyebrow from "@/components/ui/Eyebrow";
import Gallery from "@/components/services/Gallery";
import { ServiceActions, ServicePrice } from "@/components/services/ServiceParts";
import type { CatalogItem } from "@/lib/catalog";

/** Una rama activa (p. ej. Zelanto Car) con su galería. */
export default function ServiceFeature({ item }: { item: CatalogItem }) {
  return (
    <article
      id={item.slug}
      className="grid scroll-mt-28 gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16"
    >
      <div className="flex flex-col">
        {item.brandName && <Eyebrow>{item.brandName}</Eyebrow>}
        <h3 className="mt-5 text-3xl font-medium leading-tight md:text-4xl">{item.name}</h3>
        {item.description && (
          <p className="mt-4 text-lg leading-relaxed text-zelanto-ink/70">{item.description}</p>
        )}
        <ServicePrice item={item} />
        <div className="mt-8">
          <ServiceActions item={item} />
        </div>
      </div>
      <Gallery photos={item.photos} label={item.name} />
    </article>
  );
}
