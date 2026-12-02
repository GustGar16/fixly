"use client";

import { useCallback, useEffect, useState } from "react";
import { MapPin, Tag } from "lucide-react";
import { api } from "@/lib/api/client";
import { ApiError } from "@/lib/api/errors";
import type { Address, Booking, PaymentMethod, Quote, SchedulingRules } from "@/lib/api/types";
import { PAYMENT_LABELS, duration, money } from "@/lib/format";
import { toRequestedStart } from "@/lib/schedule";
import TimePicker, { type Slot } from "@/components/book/TimePicker";
import { StepTitle, type CarSelection } from "@/components/book/steps";
import { Alert, Card, Field, LoadingBlock, Spinner, inputClass } from "@/components/ui/form";
import Button from "@/components/ui/Button";
import { cn } from "@/lib/utils";

export default function ConfirmStep({
  address,
  cars,
  rules,
  onBooked,
}: {
  address: Address;
  cars: CarSelection;
  rules: SchedulingRules;
  onBooked: (booking: Booking) => void;
}) {
  const items = Object.entries(cars).map(([vehicle_id, service_id]) => ({ service_id, vehicle_id }));
  const itemsKey = JSON.stringify(items);

  const [quote, setQuote] = useState<Quote | null>(null);
  const [quoteError, setQuoteError] = useState<string | null>(null);
  const [couponInput, setCouponInput] = useState("");
  const [coupon, setCoupon] = useState<string | null>(null);
  const [couponError, setCouponError] = useState<string | null>(null);
  const [applying, setApplying] = useState(false);
  const [slot, setSlot] = useState<Slot | null>(null);
  const [payment, setPayment] = useState<PaymentMethod>("CASH");
  const [notes, setNotes] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchQuote = useCallback(
    (couponCode: string | null) =>
      api<Quote>("/bookings/quote", {
        method: "POST",
        body: { items: JSON.parse(itemsKey), coupon_code: couponCode },
      }),
    [itemsKey],
  );

  useEffect(() => {
    fetchQuote(null)
      .then(setQuote)
      .catch((err) => setQuoteError(err instanceof ApiError ? err.message : "No se pudo cotizar"));
  }, [fetchQuote]);

  const applyCoupon = async () => {
    const code = couponInput.trim();
    if (!code) return;
    setApplying(true);
    setCouponError(null);
    try {
      setQuote(await fetchQuote(code));
      setCoupon(code);
    } catch (err) {
      setCouponError(err instanceof ApiError ? err.message : "No se pudo aplicar el cupón");
    } finally {
      setApplying(false);
    }
  };

  const removeCoupon = async () => {
    setCoupon(null);
    setCouponInput("");
    setQuote(await fetchQuote(null));
  };

  const submit = async () => {
    if (!slot?.time) {
      setError("Elige el día y la hora de inicio");
      return;
    }
    setSubmitting(true);
    setError(null);
    try {
      const booking = await api<Booking>("/bookings", {
        method: "POST",
        body: {
          items,
          address_id: address.id,
          requested_start: toRequestedStart(slot.date, slot.time),
          coupon_code: coupon,
          payment_method: payment,
          client_notes: notes.trim() || null,
        },
      });
      onBooked(booking);
    } catch (err) {
      setError(err instanceof ApiError ? err.message : "No se pudo agendar");
      setSubmitting(false);
    }
  };

  if (quoteError) return <Alert tone="error">{quoteError}</Alert>;
  if (!quote) return <LoadingBlock label="Calculando tu visita…" />;

  return (
    <>
      <StepTitle title="Confirma tu visita" subtitle="Revisa los detalles y elige a qué hora quieres que lleguemos." />
      {/* min-w-0: sin esto, la fila de días (con scroll horizontal) estira la columna al ancho
          de todas las fichas y empuja el resumen fuera de la pantalla. */}
      <div className="grid gap-8 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] items-start">
        <div className="min-w-0 space-y-8">
          <section>
            <h3 className="text-lg font-semibold mb-3">¿A qué hora empezamos?</h3>
            <TimePicker rules={rules} durationMin={quote.duration_min} value={slot} onChange={setSlot} />
            <Alert tone="info" className="mt-4">
              La hora puede cambiar según la disponibilidad de nuestros colaboradores. Si cambia, te lo
              notificaremos y tendrás que confirmar la nueva hora.
            </Alert>
          </section>

          <section>
            <h3 className="text-lg font-semibold mb-3">¿Cómo prefieres pagar?</h3>
            <div className="grid grid-cols-2 gap-3">
              {(Object.keys(PAYMENT_LABELS) as PaymentMethod[]).map((method) => (
                <button
                  key={method}
                  type="button"
                  onClick={() => setPayment(method)}
                  aria-pressed={payment === method}
                  className={cn(
                    "rounded-xl border p-3 text-sm font-medium transition-colors",
                    payment === method
                      ? "border-brand-primary bg-brand-primary/5 ring-2 ring-brand-primary/20"
                      : "border-brand-primary/15 hover:border-brand-primary/40",
                  )}
                >
                  {PAYMENT_LABELS[method]}
                </button>
              ))}
            </div>
            <p className="mt-2 text-xs text-brand-dark/55">Pagas al terminar el servicio.</p>
          </section>

          <Field label="Indicaciones para el colaborador" htmlFor="notes" optional>
            <textarea
              id="notes"
              rows={3}
              maxLength={1000}
              className={inputClass}
              placeholder="Ej. el auto está en el segundo nivel del estacionamiento"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
            />
          </Field>
        </div>

        <Card className="min-w-0 lg:sticky lg:top-24 space-y-5">
          <div className="flex items-start gap-3">
            <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-brand-primary" />
            <div>
              <p className="font-medium text-brand-primary">{address.alias ?? "Dirección"}</p>
              <p className="text-sm text-brand-dark/65">{address.one_line}</p>
            </div>
          </div>

          <ul className="divide-y divide-brand-primary/10 border-y border-brand-primary/10">
            {quote.items.map((item) => (
              <li key={item.vehicle.id} className="flex items-start justify-between gap-3 py-3">
                <div>
                  <p className="font-medium">{item.vehicle.display_name}</p>
                  <p className="text-sm text-brand-dark/60">
                    {item.service.name} · {item.size_class.name} · {duration(item.duration_min)}
                  </p>
                </div>
                <span className="font-medium">{money(item.gross_price)}</span>
              </li>
            ))}
          </ul>

          <div>
            {coupon ? (
              <div className="flex items-center justify-between rounded-lg bg-emerald-50 px-3 py-2 text-sm text-emerald-800">
                <span className="inline-flex items-center gap-2">
                  <Tag className="h-4 w-4" /> Cupón {coupon.toUpperCase()}
                </span>
                <button type="button" onClick={removeCoupon} className="font-medium hover:underline">
                  Quitar
                </button>
              </div>
            ) : (
              <Field label="Cupón" htmlFor="coupon" optional error={couponError ?? undefined}>
                <div className="flex gap-2">
                  <input
                    id="coupon"
                    className={`${inputClass} uppercase`}
                    value={couponInput}
                    onChange={(e) => setCouponInput(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") {
                        e.preventDefault();
                        void applyCoupon();
                      }
                    }}
                  />
                  <Button type="button" variant="secondary" onClick={applyCoupon} disabled={applying || !couponInput.trim()}>
                    {applying ? <Spinner className="h-4 w-4" /> : "Aplicar"}
                  </Button>
                </div>
              </Field>
            )}
          </div>

          <dl className="space-y-2 text-sm">
            <div className="flex justify-between">
              <dt className="text-brand-dark/65">Subtotal</dt>
              <dd>{money(quote.gross_price)}</dd>
            </div>
            {Number(quote.discount_amount) > 0 && (
              <div className="flex justify-between text-emerald-700">
                <dt>Descuento</dt>
                <dd>−{money(quote.discount_amount)}</dd>
              </div>
            )}
            <div className="flex justify-between border-t border-brand-primary/10 pt-3 text-base font-semibold text-brand-primary">
              <dt>Total</dt>
              <dd>{money(quote.net_price)}</dd>
            </div>
            <div className="flex justify-between text-brand-dark/60">
              <dt>Duración aproximada</dt>
              <dd>{duration(quote.duration_min)}</dd>
            </div>
          </dl>

          {error && <Alert tone="error">{error}</Alert>}
          <Button type="button" className="w-full" onClick={submit} disabled={submitting}>
            {submitting ? <Spinner className="h-4 w-4 text-white" /> : "Agendar visita"}
          </Button>
        </Card>
      </div>
    </>
  );
}
