"use client";

/**
 * Flujo para agendar una visita:
 *   1. Servicio: qué ramas quiere (hoy solo autos; las demás aparecen como "Próximamente").
 *   2. Dirección: elige una o registra la primera.
 *   3. Un paso por cada rama con precio. Autos: elige o registra vehículos y el paquete de cada uno.
 *      Las ramas de cotización (Zelanto Garden) no tienen este paso: solo piden dirección y hora.
 *   4. Confirmar: resumen, hora de inicio y, si hay algo con precio, cupón y forma de pago.
 * Cuando haya más ramas en línea, cada una agrega su paso sin cambiar los demás.
 */
import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import { useApi } from "@/lib/api/client";
import type { Address, Booking, Category, SchedulingRules, Service } from "@/lib/api/types";
import {
  AddressStep,
  CarItemsStep,
  CategoryStep,
  ComingSoonStep,
  type CarSelection,
} from "@/components/book/steps";
import ConfirmStep from "@/components/book/ConfirmStep";
import { Alert, LoadingBlock } from "@/components/ui/form";
import Button from "@/components/ui/Button";
import { cn } from "@/lib/utils";

type Step = { key: string; label: string };

export default function BookingWizard({ initialCategory }: { initialCategory?: string }) {
  const router = useRouter();
  const categories = useApi<Category[]>("/services/categories");
  const rules = useApi<SchedulingRules>("/meta/scheduling");
  const services = useApi<Service[]>("/services");

  const [selected, setSelected] = useState<string[]>([]);
  const [stepIndex, setStepIndex] = useState(0);
  const [address, setAddress] = useState<Address | null>(null);
  const [cars, setCars] = useState<CarSelection>({});

  // Si llega con ?category=car (p. ej. desde el sitio), esa rama ya viene elegida.
  useEffect(() => {
    if (!categories.data || selected.length) return;
    const preset = categories.data.find((c) => c.slug === initialCategory && c.is_active);
    if (preset) {
      setSelected([preset.slug]);
      setStepIndex(1);
    }
  }, [categories.data, initialCategory, selected.length]);

  // Ramas de cotización: la visita es el único servicio de la rama y no tienen paso propio.
  const quoteBranches = useMemo(
    () => new Set((categories.data ?? []).filter((c) => c.booking_mode === "QUOTE_VISIT").map((c) => c.slug)),
    [categories.data],
  );
  const quoteItems = useMemo(
    () =>
      selected
        .filter((slug) => quoteBranches.has(slug))
        .map((slug) => services.data?.find((s) => s.category_slug === slug))
        .filter((s): s is Service => Boolean(s))
        .map((s) => ({ service_id: s.id })),
    [selected, services.data, quoteBranches],
  );

  const steps: Step[] = useMemo(() => {
    const byCategory = selected
      .filter((slug) => !quoteBranches.has(slug))
      .map((slug) => {
        const category = categories.data?.find((c) => c.slug === slug);
        return { key: `items:${slug}`, label: slug === "car" ? "Autos" : category?.brand_name ?? slug };
      });
    return [
      { key: "category", label: "Servicio" },
      { key: "address", label: "Dirección" },
      ...byCategory,
      { key: "confirm", label: "Confirmar" },
    ];
  }, [selected, categories.data, quoteBranches]);

  const current = steps[Math.min(stepIndex, steps.length - 1)];

  const goTo = (index: number) => {
    setStepIndex(index);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const canContinue = (() => {
    if (current.key === "category") return selected.length > 0;
    if (current.key === "address") return Boolean(address);
    if (current.key === "items:car") return Object.keys(cars).length > 0;
    return false;
  })();

  const onBooked = (booking: Booking) => {
    router.push(`/account/bookings/${booking.id}?created=1`);
  };

  if (categories.loading || rules.loading || services.loading) return <LoadingBlock />;
  if (categories.error || rules.error || services.error || !rules.data) {
    return (
      <Alert tone="error">
        {(categories.error ?? rules.error ?? services.error)?.message ?? "No se pudo cargar"}
      </Alert>
    );
  }

  return (
    <div>
      <ol className="mb-10 flex flex-wrap items-center gap-x-2 gap-y-3 text-sm">
        {steps.map((step, index) => {
          const done = index < stepIndex;
          const active = index === stepIndex;
          return (
            <li key={step.key} className="flex items-center gap-2">
              <button
                type="button"
                disabled={!done}
                onClick={() => goTo(index)}
                className={cn(
                  "flex items-center gap-2 rounded-full py-1 pl-1 pr-3 transition-colors",
                  active && "bg-zelanto-navy text-white",
                  done && "text-zelanto-navy hover:bg-zelanto-navy/5",
                  !active && !done && "text-zelanto-ink/45",
                )}
              >
                <span
                  className={cn(
                    "flex h-6 w-6 items-center justify-center rounded-full text-xs font-semibold",
                    active ? "bg-white text-zelanto-navy" : done ? "bg-zelanto-navy text-white" : "bg-zelanto-navy/10",
                  )}
                >
                  {done ? <Check className="h-3.5 w-3.5" /> : index + 1}
                </span>
                {step.label}
              </button>
              {index < steps.length - 1 && <span className="h-px w-4 bg-zelanto-navy/20" aria-hidden />}
            </li>
          );
        })}
      </ol>

      {current.key === "category" && (
        <CategoryStep
          categories={categories.data ?? []}
          selected={selected}
          onToggle={(slug) =>
            setSelected((prev) => (prev.includes(slug) ? prev.filter((s) => s !== slug) : [...prev, slug]))
          }
        />
      )}
      {current.key === "address" && <AddressStep selectedId={address?.id ?? null} onSelect={setAddress} />}
      {current.key === "items:car" && (
        <CarItemsStep selection={cars} onChange={setCars} maxItems={rules.data.max_items_per_visit} />
      )}
      {current.key.startsWith("items:") && current.key !== "items:car" && (
        <ComingSoonStep category={categories.data?.find((c) => `items:${c.slug}` === current.key)} />
      )}
      {current.key === "confirm" && address && (
        <ConfirmStep
          address={address}
          cars={cars}
          quoteItems={quoteItems}
          rules={rules.data}
          onBooked={onBooked}
        />
      )}

      <div className="mt-10 flex items-center justify-between gap-3 border-t border-zelanto-navy/10 pt-6">
        {stepIndex > 0 ? (
          <Button type="button" variant="ghost" onClick={() => goTo(stepIndex - 1)}>
            <ArrowLeft className="h-4 w-4" /> Atrás
          </Button>
        ) : (
          <span />
        )}
        {current.key !== "confirm" && (
          <Button type="button" onClick={() => goTo(stepIndex + 1)} disabled={!canContinue}>
            Continuar <ArrowRight className="h-4 w-4" />
          </Button>
        )}
      </div>
    </div>
  );
}
