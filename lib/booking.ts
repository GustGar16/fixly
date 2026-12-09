import type { Booking, CategoryRef } from "@/lib/api/types";

/** Servicio que se agenda como visita para cotizar en sitio (Zelanto Garden). */
export const isQuoteVisit = (item: { category: Pick<CategoryRef, "booking_mode"> }) =>
  item.category.booking_mode === "QUOTE_VISIT";

/** Visita en la que todo se cotiza en sitio: no hay precio ni pago todavía. */
export const isQuoteOnly = (booking: Pick<Booking, "items">) => booking.items.every(isQuoteVisit);
