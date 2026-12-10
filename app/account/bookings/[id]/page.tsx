"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowLeft, Clock, MapPin, Star, UserRound } from "lucide-react";
import { api, useApi } from "@/lib/api/client";
import { ApiError } from "@/lib/api/errors";
import type { Booking, SchedulingRules } from "@/lib/api/types";
import { isQuoteOnly, isQuoteVisit } from "@/lib/booking";
import { EVENT_LABELS, PAYMENT_LABELS, dateTime, duration, money, timeOnly } from "@/lib/format";
import { toRequestedStart } from "@/lib/schedule";
import BookingStatusBadge from "@/components/account/BookingStatusBadge";
import TimePicker, { type Slot } from "@/components/book/TimePicker";
import { Alert, Card, Field, LoadingBlock, Spinner, inputClass } from "@/components/ui/form";
import Button from "@/components/ui/Button";
import { cn } from "@/lib/utils";
import { LIMITS, check, problem, type Check } from "@/lib/validation";

type Action = "accept" | "reject" | "cancel" | "rate";

export default function BookingDetailPage({
  params,
  searchParams,
}: {
  params: { id: string };
  searchParams: { created?: string };
}) {
  const { data: booking, loading, error, setData } = useApi<Booking>(`/bookings/${params.id}`);
  const rules = useApi<SchedulingRules>("/meta/scheduling");
  const [busy, setBusy] = useState<Action | null>(null);
  const [actionError, setActionError] = useState<string | null>(null);
  const [mode, setMode] = useState<"idle" | "reschedule" | "cancel">("idle");
  const [slot, setSlot] = useState<Slot | null>(null);
  const [reason, setReason] = useState("");
  const [rating, setRating] = useState(0);
  const [review, setReview] = useState("");
  // Error del motivo o la reseña (solo hay uno de esos campos a la vista a la vez).
  const [textError, setTextError] = useState<string | null>(null);
  useEffect(() => setTextError(null), [mode]);

  if (loading) return <LoadingBlock />;
  if (error || !booking) return <Alert tone="error">{error?.message ?? "No encontramos esta visita"}</Alert>;

  const run = async (action: Action, path: string, body?: unknown, text?: { value: string; rule: Check }) => {
    const invalid = text ? problem(text.rule, text.value) : null;
    setTextError(invalid);
    if (invalid) return;
    setBusy(action);
    setActionError(null);
    try {
      setData(await api<Booking>(`/bookings/${booking.id}/${path}`, { method: "POST", body: body ?? {} }));
      setMode("idle");
      setReason("");
      setSlot(null);
    } catch (err) {
      const fieldError = err instanceof ApiError ? (err.fieldErrors.reason ?? err.fieldErrors.review_text) : undefined;
      if (fieldError) setTextError(fieldError);
      else setActionError(err instanceof ApiError ? err.message : "No se pudo completar la acción");
    } finally {
      setBusy(null);
    }
  };

  const canCancel = ["REQUESTED", "RESCHEDULE_PROPOSED", "CONFIRMED"].includes(booking.status);
  const start = booking.scheduled_start ?? booking.requested_start;

  return (
    <div className="space-y-6">
      <Link href="/account/bookings" className="inline-flex items-center gap-2 text-sm font-medium text-zelanto-navy hover:underline">
        <ArrowLeft className="h-4 w-4" /> Mis visitas
      </Link>

      {searchParams.created && booking.status === "REQUESTED" && (
        <Alert tone="success" title="Listo. Recibimos tu solicitud">
          Asignaremos un colaborador y confirmaremos la hora. Si hay un cambio te lo notificaremos para que lo
          confirmes.
        </Alert>
      )}

      <Card className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-2xl font-semibold first-letter:uppercase">{dateTime(start)}</h2>
          <BookingStatusBadge status={booking.status} />
        </div>
        <div className="grid gap-3 text-sm text-zelanto-ink/75 sm:grid-cols-2">
          <p className="flex items-start gap-2">
            <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-zelanto-navy" />
            <span>
              <span className="font-medium text-zelanto-ink">{booking.address.alias ?? "Dirección"}</span>
              <br />
              {booking.address.one_line}
            </span>
          </p>
          <p className="flex items-start gap-2">
            <Clock className="mt-0.5 h-4 w-4 shrink-0 text-zelanto-navy" />
            <span>
              {booking.scheduled_start && booking.scheduled_end
                ? `De ${timeOnly(booking.scheduled_start)} a ${timeOnly(booking.scheduled_end)}`
                : `Pediste las ${timeOnly(booking.requested_start)} · ${duration(booking.duration_min)} aprox.`}
            </span>
          </p>
          {booking.provider && (
            <p className="flex items-center gap-2">
              <UserRound className="h-4 w-4 text-zelanto-navy" /> Te atiende {booking.provider.name}
            </p>
          )}
        </div>

        {booking.status === "REQUESTED" && (
          <p className="text-sm text-zelanto-ink/65">Estamos revisando la disponibilidad para confirmar tu hora.</p>
        )}
        {booking.status === "CANCELLED" && booking.cancellation_reason && (
          <p className="text-sm text-zelanto-ink/65">Motivo: {booking.cancellation_reason}</p>
        )}
      </Card>

      {booking.status === "RESCHEDULE_PROPOSED" && booking.proposed_start && (
        <Card className="border-orange-200 space-y-4">
          <div>
            <h3 className="text-lg font-semibold">Te proponen otra hora</h3>
            <p className="mt-1 text-zelanto-ink/75 first-letter:uppercase">
              <span className="font-semibold text-zelanto-navy">{dateTime(booking.proposed_start)}</span> en lugar de
              las {timeOnly(booking.requested_start)}.
            </p>
            {booking.proposal_reason && <p className="mt-1 text-sm text-zelanto-ink/65">“{booking.proposal_reason}”</p>}
          </div>
          {mode !== "reschedule" ? (
            <div className="flex flex-col gap-3 sm:flex-row">
              <Button type="button" onClick={() => run("accept", "accept-proposal")} disabled={busy !== null}>
                {busy === "accept" ? <Spinner className="h-4 w-4 text-white" /> : "Aceptar nueva hora"}
              </Button>
              <Button type="button" variant="secondary" onClick={() => setMode("reschedule")} disabled={busy !== null}>
                Prefiero otra hora
              </Button>
            </div>
          ) : (
            rules.data && (
              <div className="space-y-4">
                <TimePicker rules={rules.data} durationMin={booking.duration_min} value={slot} onChange={setSlot} />
                <Field label="¿Algo que debamos saber?" htmlFor="reason" optional error={textError ?? undefined}>
                  <input
                    id="reason"
                    maxLength={LIMITS.reason}
                    className={inputClass}
                    value={reason}
                    onChange={(e) => setReason(e.target.value)}
                  />
                </Field>
                <div className="flex flex-col gap-3 sm:flex-row">
                  <Button
                    type="button"
                    disabled={!slot?.time || busy !== null}
                    onClick={() =>
                      slot &&
                      run(
                        "reject",
                        "reject-proposal",
                        { new_requested_start: toRequestedStart(slot.date, slot.time), reason: reason.trim() || null },
                        { value: reason, rule: check.reason },
                      )
                    }
                  >
                    {busy === "reject" ? <Spinner className="h-4 w-4 text-white" /> : "Pedir esta hora"}
                  </Button>
                  <Button type="button" variant="ghost" onClick={() => setMode("idle")}>
                    Volver
                  </Button>
                </div>
              </div>
            )
          )}
        </Card>
      )}

      {actionError && <Alert tone="error">{actionError}</Alert>}

      <Card>
        <h3 className="text-lg font-semibold mb-3">Servicios</h3>
        <ul className="divide-y divide-zelanto-navy/10">
          {booking.items.map((item) => (
            <li key={item.id} className="flex items-start justify-between gap-3 py-3">
              <div>
                <p className="font-medium">{item.vehicle?.display_name ?? item.category.brand_name}</p>
                <p className="text-sm text-zelanto-ink/60">
                  {item.service.name}
                  {item.size_class && ` · ${item.size_class.name}`} · {duration(item.duration_min)}
                </p>
                {item.price_adjusted_from && (
                  <p className="mt-1 text-xs text-amber-700">
                    Ajustado en sitio (antes {money(item.price_adjusted_from)}): {item.adjustment_reason}
                  </p>
                )}
              </div>
              <span className="shrink-0 font-medium">{isQuoteVisit(item) ? "Por cotizar" : money(item.gross_price)}</span>
            </li>
          ))}
        </ul>
        <dl className="mt-3 space-y-2 border-t border-zelanto-navy/10 pt-3 text-sm">
          {Number(booking.discount_amount) > 0 && (
            <>
              <div className="flex justify-between">
                <dt className="text-zelanto-ink/65">Subtotal</dt>
                <dd>{money(booking.gross_price)}</dd>
              </div>
              <div className="flex justify-between text-emerald-700">
                <dt>Descuento</dt>
                <dd>−{money(booking.discount_amount)}</dd>
              </div>
            </>
          )}
          {isQuoteOnly(booking) ? (
            <p className="rounded-lg bg-zelanto-mist p-3 text-zelanto-ink/75">
              La visita no tiene costo. Vemos el trabajo contigo y después te enviamos la cotización.
            </p>
          ) : (
            <>
              <div className="flex justify-between text-base font-semibold text-zelanto-navy">
                <dt>Total</dt>
                <dd>{money(booking.net_price)}</dd>
              </div>
              <div className="flex justify-between text-zelanto-ink/60">
                <dt>Pago</dt>
                <dd>
                  {booking.payment_method ? PAYMENT_LABELS[booking.payment_method] : "En sitio"} ·{" "}
                  {booking.payment_status === "PAID" ? "Pagado" : "Al terminar el servicio"}
                </dd>
              </div>
            </>
          )}
        </dl>
      </Card>

      {booking.status === "COMPLETED" && (
        <Card className="space-y-3">
          <h3 className="text-lg font-semibold">{booking.rating ? "Tu calificación" : "¿Cómo te fue?"}</h3>
          {booking.rating ? (
            <>
              <Stars value={booking.rating} />
              {booking.review_text && <p className="text-sm text-zelanto-ink/70">“{booking.review_text}”</p>}
            </>
          ) : (
            <>
              <Stars value={rating} onChange={setRating} />
              <textarea
                rows={3}
                maxLength={LIMITS.review}
                aria-label="Tu reseña (opcional)"
                aria-invalid={Boolean(textError)}
                className={inputClass}
                placeholder="Cuéntanos (opcional)"
                value={review}
                onChange={(e) => setReview(e.target.value)}
              />
              {textError && <p className="text-xs text-red-600">{textError}</p>}
              <Button
                type="button"
                disabled={!rating || busy !== null}
                onClick={() =>
                  run("rate", "rating", { rating, review_text: review.trim() || null }, { value: review, rule: check.review })
                }
              >
                {busy === "rate" ? <Spinner className="h-4 w-4 text-white" /> : "Enviar calificación"}
              </Button>
            </>
          )}
        </Card>
      )}

      {canCancel && (
        <div>
          {mode === "cancel" ? (
            <Card className="space-y-3">
              <p className="font-medium">¿Seguro que quieres cancelar esta visita?</p>
              <input
                maxLength={LIMITS.reason}
                aria-label="Motivo de la cancelación (opcional)"
                aria-invalid={Boolean(textError)}
                className={inputClass}
                placeholder="Motivo (opcional)"
                value={reason}
                onChange={(e) => setReason(e.target.value)}
              />
              {textError && <p className="text-xs text-red-600">{textError}</p>}
              <div className="flex flex-col gap-3 sm:flex-row">
                <Button
                  type="button"
                  className="bg-red-600 hover:bg-red-700"
                  disabled={busy !== null}
                  onClick={() => run("cancel", "cancel", { reason: reason.trim() || null }, { value: reason, rule: check.reason })}
                >
                  {busy === "cancel" ? <Spinner className="h-4 w-4 text-white" /> : "Sí, cancelar"}
                </Button>
                <Button type="button" variant="ghost" onClick={() => setMode("idle")}>
                  No, mantenerla
                </Button>
              </div>
            </Card>
          ) : (
            <button
              type="button"
              onClick={() => setMode("cancel")}
              className="text-sm font-medium text-red-600 hover:underline"
            >
              Cancelar visita
            </button>
          )}
        </div>
      )}

      {booking.events && booking.events.length > 0 && (
        <details className="rounded-2xl border border-zelanto-navy/10 bg-white p-5">
          <summary className="cursor-pointer text-sm font-medium text-zelanto-navy">Historial de la visita</summary>
          <ol className="mt-4 space-y-3 border-l border-zelanto-navy/15 pl-4">
            {booking.events.map((event, index) => (
              <li key={index} className="text-sm">
                <p className="font-medium">{EVENT_LABELS[event.event_type] ?? event.event_type}</p>
                <p className="text-zelanto-ink/55 first-letter:uppercase">{dateTime(event.created_at)}</p>
                {event.to_start && ["STAFF_PROPOSED", "CLIENT_REJECTED"].includes(event.event_type) && (
                  <p className="text-zelanto-ink/65">Hora: {dateTime(event.to_start)}</p>
                )}
              </li>
            ))}
          </ol>
        </details>
      )}
    </div>
  );
}

function Stars({ value, onChange }: { value: number; onChange?: (value: number) => void }) {
  return (
    <div className="flex gap-1" role={onChange ? "radiogroup" : undefined} aria-label="Calificación">
      {[1, 2, 3, 4, 5].map((n) => (
        <button
          key={n}
          type="button"
          disabled={!onChange}
          onClick={() => onChange?.(n)}
          aria-label={`${n} de 5`}
          className={cn("disabled:cursor-default", onChange && "hover:scale-110 transition-transform")}
        >
          <Star className={cn("h-7 w-7", n <= value ? "fill-amber-400 text-amber-400" : "text-zelanto-ink/25")} />
        </button>
      ))}
    </div>
  );
}
