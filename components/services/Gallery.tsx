import Image from "next/image";
import { PendingMedia } from "@/components/ui/Pending";
import type { Photo } from "@/lib/content";

/**
 * Galería horizontal con scroll por fotos (en celular se desliza con el dedo; con teclado,
 * la galería recibe foco y se mueve con las flechas).
 */
export default function Gallery({ photos, label }: { photos: Photo[]; label: string }) {
  if (photos.length === 0) {
    return <PendingMedia label={`Fotos de ${label}`} className="aspect-[16/9] w-full" />;
  }
  return (
    <ul
      tabIndex={0}
      aria-label={`Galería: ${label}`}
      className="-mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-2 [scrollbar-width:thin] focus:outline-none focus-visible:ring-2 focus-visible:ring-zelanto-blue md:mx-0 md:px-0"
    >
      {photos.map((photo) => (
        <li
          key={photo.src}
          className="relative aspect-[4/5] w-[78%] shrink-0 snap-start overflow-hidden rounded-2xl sm:w-[46%] lg:w-[31%]"
        >
          <Image
            src={photo.src}
            alt={photo.alt}
            fill
            sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 78vw"
            className="object-cover transition-transform duration-700 ease-calm motion-safe:hover:scale-[1.03]"
          />
        </li>
      ))}
    </ul>
  );
}
