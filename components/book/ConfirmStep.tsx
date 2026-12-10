"use client";

import { useCallback, useEffect, useState } from "react";
import { Gift, MapPin, Tag } from "lucide-react";
import { api } from "@/lib/api/client";
import { ApiError } from "@/lib/api/errors";
import type { Address, Booking, PaymentMethod, Quote, SchedulingRules } from "@/lib/api/types";
import { isQuoteVisit } from "@/lib/booking";
import { PAYMENT_LABELS, discountLabel, duration, longDate, money } from "@/lib/format";
import { toRequestedStart } from "@/lib/schedule";
import TimePicker, { type Slot } from "@/components/book/TimePicker";
import { StepTitle, type CarSelection } from "@/components/book/steps";
import { Alert, Card, Field, LoadingBlock, Spinner, inputClass } from "@/components/ui/form";
import Button from "@/components/ui/Button";
import { cn } from "@/lib/utils";
import { LIMITS, check, problem, toCoupon } from "@/lib/validation";

export default function ConfirmStep({
  address,
  cars,
  quoteItems,
  rules,
  onBooked,
}: {
  address: Address;
  cars: CarSelection;
  /** Visitas de cotización (Zelanto Garden): solo el servicio, sin vehículo. */
  quoteItems: { service_id: string }[];
  rules: SchedulingRules;
  onBooked: (booking: Booking) => void;
}) {
  const items = [
    ...Object.entries(cars).map(([vehicle_id, service_id]) => ({ service_id, vehicle_id })),
    ...quoteItems,
  ];
  const itemsKey = JSON.stringify(items);

  const [quote, setQuote] = useState<Quote | null>(null);
  const [quoteError, setQuoteError] = useState<string | null>(null);
  const [couponInput, setCouponInput] = useState("");
  const [coupon, setCoupon] = useState<string | null>(null);
  const [couponError, setCouponError] = useState<string | null>(null);
  // El cupón por invitar va aplicado de entrada; un descuento por visita (este o un cupón).
  const [useReward, setUseReward] = useState(true);
  const [applying, setApplying] = useState(false);
  const [slot, setSlot] = useState<Slot | null>(null);
  const [payment, setPayment] = useState<PaymentMethod>("CASH");
  const [notes, setNotes] = useState("");
  const [notesError, setNotesError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchQuote = useCallback(
    (couponCode: string | null, withReward: boolean) =>
      api<Quote>("/bookings/quote", {
        method: "POST",
        body: { items: JSON.parse(itemsKey), coupon_code: couponCode, use_reward: withReward && !couponCode },
      }),
    [itemsKey],
  );

  useEffect(() => {
    // Si no tiene cupón por invitar, la API cotiza sin él.
    fetchQuote(null, true)
      .then(setQuote)
      .catch((err) => setQuoteError(err instanceof ApiError ? err.message : "No se pudo cotizar"));
  }, [fetchQuote]);

  const applyCoupon = async () => {
    const code = couponInput.trim();
    if (!code) return;
    const invalid = problem(check.coupon, code);
    setCouponError(invalid);
    if (invalid) return;
    setApplying(true);
    try {
      setQuote(await fetchQuote(code, false));
      setCoupon(code);
      setUseReward(false);
    } catch (err) {
      setCouponError(err instanceof ApiError ? err.message : "No se pudo aplicar el cupón");
    } finally {
      setApplying(false);
    }
  };

  const removeCoupon = async () => {
    setCoupon(null);
    setCouponInput("");
    setQuote(await fetchQuote(null, false));
  };

  const toggleReward = async (next: boolean) => {
    setUseReward(next);
    setCouponError(null);
    try {
      setQuote(await fetchQuote(null, next));
    } catch (err) {
      setError(err instanceof ApiError ? err.message : "No se pudo actualizar el total");
    }
  };

  const submit = async () => {
    const quoteOnly = Boolean(quote?.items.every(isQuoteVisit));
    if (!slot?.time) {
      setError("Elige el día y la hora de inicio");
      return;
    }
    const invalidNotes = problem(check.notes, notes);
    setNotesError(invalidNotes);
    if (invalidNotes) return;
    setSubmitting(true);
    setError(null);
    try {
      const booking = await api<Booking>("/bookings", {
        method: "POST",
        body: {
          items,
          address_id: address.id,
          requested_start: toRequestedStart(slot.date, slot.time),
          coupon_code: quoteOnly ? null : coupon,
          use_reward: !quoteOnly && Boolean(quote?.reward),
          payment_method: quoteOnly ? null : payment,
          client_notes: notes.trim() || null,
        },
      });
      onBooked(booking);
    } catch (err) {
      if (err instanceof ApiError && err.fieldErrors.client_notes) setNotesError(err.fieldErrors.client_notes);
      else setError(err instanceof ApiError ? err.message : "No se pudo agendar");
      setSubmitting(false);
      // Por si el cupón por invitar venció o se usó en otra visita: el total se actualiza.
      fetchQuote(coupon, useReward)
        .then(setQuote)
        .catch(() => undefined);
    }
  };

  if (quoteError) return <Alert tone="error">{quoteError}</Alert>;
  if (!quote) return <LoadingBlock label="Calculando tu visita…" />;

  // Solo visitas de cotización: no hay precio, cupón ni forma de pago todavía.
  const quoteOnly = quote.items.every(isQuoteVisit);
  const hasQuoteItems = quote.items.some(isQuoteVisit);

  return (
    <>
      <StepTitle
        title="Confirma tu visita"
        subtitle={
          quoteOnly
            ? "Elige a qué hora quieres que vayamos a ver el trabajo para cotizarlo."
            : "Revisa los detalles y elige a qué hora quieres que lleguemos."
        }
      />
      {/* min-w-0: sin esto, la fila de días (con scroll horizontal) estira la columna al ancho
          de todas las fichas y empuja el resumen fuera de la pantalla. */}
      <div className="grid gap-8 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] items-start">
        <div className="min-w-0 space-y-8">
          <section>
            <h3 className="text-lg font-semibold mb-3">
              {quoteOnly ? "¿A qué hora te visitamos?" : "¿A qué hora empezamos?"}
            </h3>
            <TimePicker rules={rules} durationMin={quote.duration_min} value={slot} onChange={setSlot} />
            <Alert tone="info" className="mt-4">
              La hora puede cambiar según la disponibilidad de nuestros colaboradores. Si cambia, te lo
              notificaremos y tendrás que confirmar la nueva hora.
            </Alert>
          </section>

          {!quoteOnly && (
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
                        ? "border-zelanto-navy bg-zelanto-navy/5 ring-2 ring-zelanto-navy/20"
                        : "border-zelanto-navy/15 hover:border-zelanto-navy/40",
                    )}
                  >
                    {PAYMENT_LABELS[method]}
                  </button>
                ))}
              </div>
              <p className="mt-2 text-xs text-zelanto-ink/55">Pagas al terminar el servicio.</p>
            </section>
          )}

          <Field label="Indicaciones para el colaborador" htmlFor="notes" optional error={notesError ?? undefined}>
            <textarea
              id="notes"
              rows={3}
              maxLength={LIMITS.notes}
              className={inputClass}
              placeholder={
                quoteOnly
                  ? "Ej. por dónde se entra al jardín o a quién preguntar"
                  : "Ej. el auto está en el segundo nivel del estacionamiento"
              }
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
            />
          </Field>
        </div>

        <Card className="min-w-0 lg:sticky lg:top-24 space-y-5">
          <div className="flex items-start gap-3">
            <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-zelanto-navy" />
            <div>
              <p className="font-medium text-zelanto-navy">{address.alias ?? "Dirección"}</p>
              <p className="text-sm text-zelanto-ink/65">{address.one_line}</p>
            </div>
          </div>

          <ul className="divide-y divide-zelanto-navy/10 border-y border-zelanto-navy/10">
            {quote.items.map((item) => (
              <li key={item.vehicle?.id ?? item.service.id} className="flex items-start justify-between gap-3 py-3">
                <div>
                  <p className="font-medium">
                    {item.vehicle?.display_name ?? item.category.brand_name ?? item.category.name}
                  </p>
                  <p className="text-sm text-zelanto-ink/60">
                    {item.service.name}
                    {item.size_class && ` · ${item.size_class.name}`} · {duration(item.duration_min)}
                  </p>
                </div>
                <span className="shrink-0 font-medium">
                  {isQuoteVisit(item) ? "Por cotizar" : money(item.gross_price)}
                </span>
              </li>
            ))}
          </ul>

          {!quoteOnly && (
            <div className="space-y-3">
              {quote.reward ? (
                <div className="flex items-center justify-between gap-3 rounded-lg bg-emerald-50 px-3 py-2 text-sm text-emerald-800">
                  <span className="inline-flex items-start gap-2">
                    <Gift className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
                    <span>
                      Tu cupón por invitar ({discountLabel(quote.reward)})
                      {quote.reward.expires_at && (
                        <span className="block text-xs text-emerald-800/80">
                          Vence el {longDate(quote.reward.expires_at)}
                        </span>
                      )}
                    </span>
                  </span>
                  <button
                    type="button"
                    onClick={() => void toggleReward(false)}
                    aria-label="Quitar el cupón por invitar y guardarlo para otra visita"
                    className="font-medium hover:underline"
                  >
                    Quitar
                  </button>
                </div>
              ) : coupon ? (
                <div className="flex items-center justify-between rounded-lg bg-emerald-50 px-3 py-2 text-sm text-emerald-800">
                  <span className="inline-flex items-center gap-2">
                    <Tag className="h-4 w-4" /> Cupón {coupon.toUpperCase()}
                  </span>
                  <button type="button" onClick={removeCoupon} className="font-medium hover:underline">
                    Quitar
                  </button>
                </div>
              ) : (
                <>
                  {quote.available_reward && (
                    <button
                      type="button"
                      onClick={() => void toggleReward(true)}
                      className="inline-flex items-center gap-2 text-sm font-medium text-zelanto-navy underline-offset-2 hover:underline"
                    >
                      <Gift className="h-4 w-4" aria-hidden /> Usar tu cupón por invitar ({discountLabel(quote.available_reward)})
                    </button>
                  )}
                  <Field label="Cupón" htmlFor="coupon" optional error={couponError ?? undefined}>
                    <div className="flex gap-2">
                      <input
                        id="coupon"
                        autoComplete="off"
                        className={`${inputClass} uppercase`}
                        value={couponInput}
                        onChange={(e) => setCouponInput(toCoupon(e.target.value))}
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
                </>
              )}
            </div>
          )}

          {quoteOnly ? (
            <dl className="space-y-2 text-sm">
              <div className="flex justify-between text-zelanto-ink/60">
                <dt>Duración aproximada</dt>
                <dd>{duration(quote.duration_min)}</dd>
              </div>
              <p className="rounded-lg bg-zelanto-mist p-3 text-zelanto-ink/75">
                La visita no tiene costo. Vemos el trabajo contigo y después te enviamos la cotización.
              </p>
            </dl>
          ) : (
            <dl className="space-y-2 text-sm">
              <div className="flex justify-between">
                <dt className="text-zelanto-ink/65">Subtotal</dt>
                <dd>{money(quote.gross_price)}</dd>
              </div>
              {Number(quote.discount_amount) > 0 && (
                <div className="flex justify-between text-emerald-700">
                  <dt>Descuento</dt>
                  <dd>−{money(quote.discount_amount)}</dd>
                </div>
              )}
              <div className="flex justify-between border-t border-zelanto-navy/10 pt-3 text-base font-semibold text-zelanto-navy">
                <dt>Total</dt>
                <dd>{money(quote.net_price)}</dd>
              </div>
              <div className="flex justify-between text-zelanto-ink/60">
                <dt>Duración aproximada</dt>
                <dd>{duration(quote.duration_min)}</dd>
              </div>
              {hasQuoteItems && (
                <p className="text-xs text-zelanto-ink/55">Lo que es por cotizar no se suma al total.</p>
              )}
            </dl>
          )}

          {error && <Alert tone="error">{error}</Alert>}
          <Button type="button" className="w-full" onClick={submit} disabled={submitting}>
            {submitting ? (
              <Spinner className="h-4 w-4 text-white" />
            ) : quoteOnly ? (
              "Agendar visita de cotización"
            ) : (
              "Agendar visita"
            )}
          </Button>
        </Card>
      </div>
    </>
  );
}
