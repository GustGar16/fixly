"use client";

/**
 * Inicio de la cuenta: agendar, lo que está pendiente (horas propuestas y visitas por
 * calificar), la próxima visita y el resumen del historial. El historial completo vive
 * en Mis visitas. Todo sale de GET /bookings/summary.
 */
import Link from "next/link";
import { ArrowRight, CalendarClock, MapPin, Plus, Star, UserRound } from "lucide-react";
import { useApi } from "@/lib/api/client";
import type { Booking, BookingSummary } from "@/lib/api/types";
import { isQuoteOnly } from "@/lib/booking";
import { bookHref, categoryIcon } from "@/lib/categories";
import { dateOnly, dateTime, daysSince, longDate, money, timeOnly } from "@/lib/format";
import BookingRow, { bookingDetail, bookingWhen } from "@/components/account/BookingRow";
import BookingStatusBadge from "@/components/account/BookingStatusBadge";
import ReferralCard from "@/components/account/ReferralCard";
import VisitsChart from "@/components/account/VisitsChart";
import ArrowLink from "@/components/ui/ArrowLink";
import Button from "@/components/ui/Button";
import { Alert, Card, LoadingBlock } from "@/components/ui/form";

function SectionTitle({ children, action }: { children: React.ReactNode; action?: React.ReactNode }) {
  return (
    <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
      <h2 className="text-xl font-semibold">{children}</h2>
      {action}
    </div>
  );
}

function NextVisit({ booking }: { booking: Booking }) {
  const when = bookingWhen(booking);
  const rows = [
    { icon: CalendarClock, label: "Servicios", value: `${booking.categories.map((c) => c.brand_name ?? c.name).join(" + ")} · ${bookingDetail(booking)}` },
    { icon: MapPin, label: "Dirección", value: booking.address.alias ? `${booking.address.alias} · ${booking.address.one_line}` : booking.address.one_line },
    { icon: UserRound, label: "Colaborador", value: booking.provider?.name ?? "Por asignar" },
  ];
  return (
    <Card className="md:p-8">
      <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
        <div>
          <p className="eyebrow text-zelanto-navy/70">Tu próxima visita</p>
          <p className="mt-3 text-2xl font-semibold text-zelanto-navy first-letter:uppercase md:text-3xl">{dateOnly(when)}</p>
          <div className="mt-2 flex flex-wrap items-center gap-3">
            <span className="text-lg text-zelanto-ink/80">{timeOnly(when)}</span>
            <BookingStatusBadge status={booking.status} />
          </div>
        </div>
        <div className="text-left md:text-right">
          <p className="text-sm text-zelanto-ink/60">Total</p>
          <p className="text-xl font-semibold">{isQuoteOnly(booking) ? "Por cotizar" : money(booking.net_price)}</p>
        </div>
      </div>
      <dl className="mt-6 grid gap-4 border-t border-zelanto-navy/10 pt-6 sm:grid-cols-3">
        {rows.map(({ icon: Icon, label, value }) => (
          <div key={label} className="flex gap-3">
            <Icon className="mt-0.5 h-4 w-4 shrink-0 text-zelanto-navy/60" aria-hidden />
            <div className="min-w-0">
              <dt className="text-xs text-zelanto-ink/55">{label}</dt>
              <dd className="mt-0.5 text-sm text-zelanto-ink">{value}</dd>
            </div>
          </div>
        ))}
      </dl>
      <div className="mt-6">
        <ArrowLink href={`/account/bookings/${booking.id}`}>Ver detalle</ArrowLink>
      </div>
    </Card>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl border border-zelanto-navy/10 bg-white p-5 shadow-card">
      <p className="text-sm text-zelanto-ink/60">{label}</p>
      <p className="mt-2 text-3xl font-semibold text-zelanto-navy">{value}</p>
    </div>
  );
}

function lastVisitText(iso: string) {
  const days = daysSince(iso);
  if (days === 0) return "Hoy";
  if (days === 1) return "Ayer";
  return `Hace ${days} días`;
}

export default function AccountHome() {
  const { data, loading, error } = useApi<BookingSummary>("/bookings/summary");
  if (loading && !data) return <LoadingBlock />;
  if (error) return <Alert tone="error">{error.message}</Alert>;
  if (!data) return null;

  const [next, ...others] = data.upcoming;

  return (
    <div className="space-y-12">
      <div className="flex flex-col gap-5 rounded-2xl bg-zelanto-navy p-6 md:flex-row md:items-center md:justify-between md:p-8">
        <div>
          <h2 className="text-2xl font-semibold text-white">¿Qué necesitas cuidar?</h2>
          <p className="mt-1 text-white/75">Elige el servicio, la dirección y la hora que prefieras.</p>
        </div>
        <Button href="/book" className="shrink-0">
          <Plus className="h-4 w-4" aria-hidden /> Agendar servicio
        </Button>
      </div>

      {(data.pending_proposals > 0 || data.to_rate) && (
        <div className="space-y-3">
          {data.pending_proposals > 0 && (
            <Alert tone="warning" title="Tienes una propuesta de horario por responder">
              {data.pending_proposals === 1
                ? "Tu colaborador propuso otra hora. Ábrela para aceptarla o elegir otra."
                : `Tienes ${data.pending_proposals} visitas con una hora nueva propuesta.`}{" "}
              <Link href="/account/bookings?estado=RESCHEDULE_PROPOSED" className="font-semibold underline">
                Ver {data.pending_proposals === 1 ? "la visita" : "las visitas"}
              </Link>
            </Alert>
          )}
          {data.to_rate && (
            <div className="flex flex-col gap-4 rounded-2xl border border-zelanto-navy/10 bg-white p-5 shadow-card sm:flex-row sm:items-center sm:justify-between">
              <div className="flex gap-3">
                <Star className="mt-0.5 h-5 w-5 shrink-0 text-zelanto-navy" strokeWidth={1.75} aria-hidden />
                <div>
                  <p className="font-semibold text-zelanto-navy">¿Cómo te fue?</p>
                  <p className="text-sm text-zelanto-ink/70">
                    Califica tu visita del <span className="first-letter:lowercase">{dateTime(bookingWhen(data.to_rate))}</span>.
                    {data.to_rate_count > 1 && (
                      <>
                        {" "}
                        <Link href="/account/bookings?vista=historial&sin_calificar=1" className="underline">
                          Tienes {data.to_rate_count} por calificar
                        </Link>
                        .
                      </>
                    )}
                  </p>
                </div>
              </div>
              <Button href={`/account/bookings/${data.to_rate.id}`} variant="secondary" className="shrink-0 px-5 md:text-sm">
                Calificar
              </Button>
            </div>
          )}
        </div>
      )}

      <section aria-labelledby="proximas-titulo">
        <SectionTitle
          action={
            data.upcoming_total > 1 ? (
              <ArrowLink href="/account/bookings">Ver todas ({data.upcoming_total})</ArrowLink>
            ) : undefined
          }
        >
          <span id="proximas-titulo">Próximas</span>
        </SectionTitle>
        {next ? (
          <div className="space-y-3">
            <NextVisit booking={next} />
            {others.map((booking) => (
              <BookingRow key={booking.id} booking={booking} />
            ))}
          </div>
        ) : (
          <p className="rounded-2xl border border-dashed border-zelanto-navy/20 bg-white p-6 text-sm text-zelanto-ink/70">
            No tienes visitas próximas. Cuando agendes una, aquí verás la fecha, la hora y quién te visita.
          </p>
        )}
      </section>

      <section aria-labelledby="historial-titulo">
        <SectionTitle
          action={data.completed_count > 0 ? <ArrowLink href="/account/bookings?vista=historial">Ver historial</ArrowLink> : undefined}
        >
          <span id="historial-titulo">Tu historial</span>
        </SectionTitle>
        {data.completed_count === 0 ? (
          <p className="rounded-2xl border border-dashed border-zelanto-navy/20 bg-white p-6 text-sm text-zelanto-ink/70">
            Aquí verás tus cifras y tus visitas por mes cuando termines tu primera visita.
          </p>
        ) : (
          <div className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-3">
              <Stat label="Visitas terminadas" value={String(data.completed_count)} />
              <Stat label={`Pagado en ${data.year}`} value={money(data.spent_this_year)} />
              <Stat label="Ahorro con cupones" value={money(data.saved_total)} />
            </div>
            <Card>
              <VisitsChart months={data.months} series={data.series} />
            </Card>
            {data.last_by_category.length > 0 && (
              <div className="grid gap-4 sm:grid-cols-2">
                {data.last_by_category.map((c) => {
                  const Icon = categoryIcon(c.slug);
                  return (
                    <div key={c.slug} className="flex items-center gap-4 rounded-2xl border border-zelanto-navy/10 bg-white p-5 shadow-card">
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-zelanto-navy/5 text-zelanto-navy">
                        <Icon className="h-5 w-5" strokeWidth={1.75} aria-hidden />
                      </span>
                      <div className="min-w-0 flex-1">
                        <p className="text-sm text-zelanto-ink/60">Último servicio de {c.label}</p>
                        <p className="font-semibold text-zelanto-navy">
                          {lastVisitText(c.last_completed_at)}
                          <span className="font-normal text-zelanto-ink/60"> · {longDate(c.last_completed_at)}</span>
                        </p>
                      </div>
                      {c.active && (
                        <Link
                          href={bookHref(c.slug)}
                          aria-label={`Agendar ${c.label}`}
                          className="inline-flex shrink-0 items-center gap-1.5 text-sm font-medium text-zelanto-navy hover:underline"
                        >
                          Agendar <ArrowRight className="h-4 w-4" aria-hidden />
                        </Link>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}
      </section>

      <ReferralCard code={data.referral_code} />
    </div>
  );
}
