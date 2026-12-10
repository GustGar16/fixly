import Link from "next/link";
import { ChevronRight } from "lucide-react";
import type { Booking } from "@/lib/api/types";
import { isQuoteOnly } from "@/lib/booking";
import { dateTime, money } from "@/lib/format";
import BookingStatusBadge from "@/components/account/BookingStatusBadge";

/** Fecha que se muestra de una visita: la acordada, la propuesta o la que se pidió. */
export function bookingWhen(booking: Booking) {
  return booking.scheduled_start ?? booking.proposed_start ?? booking.requested_start;
}

/** Lo que incluye la visita: los autos o, si no hay, los servicios. */
export function bookingDetail(booking: Booking) {
  return booking.items.map((i) => i.vehicle?.display_name ?? i.service.name).join(", ");
}

/** Una visita en una lista (inicio de la cuenta y Mis visitas). */
export default function BookingRow({ booking }: { booking: Booking }) {
  return (
    <Link
      href={`/account/bookings/${booking.id}`}
      className="flex items-center gap-4 rounded-2xl border border-zelanto-navy/10 bg-white p-4 md:p-5 shadow-card transition-shadow hover:shadow-soft"
    >
      <div className="flex-1 min-w-0">
        <div className="flex flex-wrap items-center gap-2">
          <p className="font-semibold text-zelanto-navy first-letter:uppercase">{dateTime(bookingWhen(booking))}</p>
          <BookingStatusBadge status={booking.status} />
        </div>
        <p className="mt-1 truncate text-sm text-zelanto-ink/70">
          {booking.categories.map((c) => c.brand_name ?? c.name).join(" + ")} · {bookingDetail(booking)}
        </p>
        <p className="text-sm text-zelanto-ink/55">{booking.address.alias ?? booking.address.one_line}</p>
      </div>
      <span className="font-semibold">{isQuoteOnly(booking) ? "Por cotizar" : money(booking.net_price)}</span>
      <ChevronRight className="h-5 w-5 text-zelanto-ink/40" aria-hidden />
    </Link>
  );
}
