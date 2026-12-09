"use client";

import Link from "next/link";
import { CalendarPlus, ChevronRight } from "lucide-react";
import { useApi } from "@/lib/api/client";
import type { Booking } from "@/lib/api/types";
import { isQuoteOnly } from "@/lib/booking";
import { ACTIVE_STATUSES, dateTime, money } from "@/lib/format";
import BookingStatusBadge from "@/components/account/BookingStatusBadge";
import { Alert, LoadingBlock } from "@/components/ui/form";
import Button from "@/components/ui/Button";

function when(booking: Booking) {
  return booking.scheduled_start ?? booking.proposed_start ?? booking.requested_start;
}

function BookingRow({ booking }: { booking: Booking }) {
  const vehicles = booking.items.map((i) => i.vehicle?.display_name ?? i.service.name).join(", ");
  return (
    <Link
      href={`/account/bookings/${booking.id}`}
      className="flex items-center gap-4 rounded-2xl border border-zelanto-navy/10 bg-white p-4 md:p-5 shadow-card transition-shadow hover:shadow-soft"
    >
      <div className="flex-1 min-w-0">
        <div className="flex flex-wrap items-center gap-2">
          <p className="font-semibold text-zelanto-navy first-letter:uppercase">{dateTime(when(booking))}</p>
          <BookingStatusBadge status={booking.status} />
        </div>
        <p className="mt-1 truncate text-sm text-zelanto-ink/70">{vehicles}</p>
        <p className="text-sm text-zelanto-ink/55">{booking.address.alias ?? booking.address.one_line}</p>
      </div>
      <span className="font-semibold">{isQuoteOnly(booking) ? "Por cotizar" : money(booking.net_price)}</span>
      <ChevronRight className="h-5 w-5 text-zelanto-ink/40" />
    </Link>
  );
}

export default function MyBookingsPage() {
  const { data, loading, error } = useApi<Booking[]>("/bookings");

  if (loading) return <LoadingBlock />;
  if (error) return <Alert tone="error">{error.message}</Alert>;

  const bookings = data ?? [];
  const needsAnswer = bookings.filter((b) => b.status === "RESCHEDULE_PROPOSED");
  const upcoming = bookings
    .filter((b) => ACTIVE_STATUSES.includes(b.status))
    .sort((a, b) => when(a).localeCompare(when(b)));
  const history = bookings.filter((b) => !ACTIVE_STATUSES.includes(b.status));

  if (!bookings.length) {
    return (
      <div className="rounded-2xl border border-dashed border-zelanto-navy/20 bg-white p-10 text-center">
        <CalendarPlus className="mx-auto h-10 w-10 text-zelanto-blue" strokeWidth={1.5} />
        <h2 className="mt-4 text-2xl font-semibold">Aún no tienes visitas</h2>
        <p className="mt-2 text-zelanto-ink/70">Agenda tu primer lavado en un par de minutos.</p>
        <Button href="/book" className="mt-6">
          Agendar servicio
        </Button>
      </div>
    );
  }

  return (
    <div className="space-y-10">
      {needsAnswer.length > 0 && (
        <Alert tone="warning" title="Tienes una propuesta de horario por responder">
          {needsAnswer.length === 1
            ? "Tu colaborador propuso otra hora. Ábrela para aceptarla o elegir otra."
            : `Tienes ${needsAnswer.length} visitas con una hora nueva propuesta.`}
        </Alert>
      )}
      <section>
        <h2 className="mb-4 text-xl font-semibold">Próximas</h2>
        {upcoming.length ? (
          <div className="space-y-3">
            {upcoming.map((booking) => (
              <BookingRow key={booking.id} booking={booking} />
            ))}
          </div>
        ) : (
          <p className="text-sm text-zelanto-ink/60">No tienes visitas próximas.</p>
        )}
      </section>
      {history.length > 0 && (
        <section>
          <h2 className="mb-4 text-xl font-semibold">Historial</h2>
          <div className="space-y-3">
            {history.map((booking) => (
              <BookingRow key={booking.id} booking={booking} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
