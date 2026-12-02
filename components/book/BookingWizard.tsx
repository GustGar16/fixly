"use client";

/**
 * Flujo para agendar una visita:
 *   1. Servicio: qué ramas quiere (hoy solo autos; las demás aparecen como "Próximamente").
 *   2. Dirección: elige una o registra la primera.
 *   3. Un paso por cada rama elegida. Autos: elige o registra vehículos y el paquete de cada uno.
 *   4. Confirmar: resumen, hora de inicio, cupón y forma de pago.
 * Cuando haya más ramas en línea, cada una agrega su paso sin cambiar los demás.
 */
import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import { useApi } from "@/lib/api/client";
import type { Address, Booking, Category, SchedulingRules } from "@/lib/api/types";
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

  const [selected, setSelected] = useState<string[]>([]);
  const [stepIndex, setStepIndex] = useState(0);
  const [address, setAddress] = useState<Address | null>(null);
  const [cars, setCars] = useState<CarSelection>({});

  // Si llega con ?category=car (p. ej. desde la página de inicio), ese servicio ya viene elegido.
  useEffect(() => {
    if (!categories.data || selected.length) return;
    const preset = categories.data.find((c) => c.slug === initialCategory && c.is_active);
    if (preset) {
      setSelected([preset.slug]);
      setStepIndex(1);
    }
  }, [categories.data, initialCategory, selected.length]);

  const steps: Step[] = useMemo(() => {
    const byCategory = selected.map((slug) => {
      const category = categories.data?.find((c) => c.slug === slug);
      return { key: `items:${slug}`, label: slug === "car" ? "Autos" : category?.brand_name ?? slug };
    });
    return [
      { key: "category", label: "Servicio" },
      { key: "address", label: "Dirección" },
      ...byCategory,
      { key: "confirm", label: "Confirmar" },
    ];
  }, [selected, categories.data]);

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

  if (categories.loading || rules.loading) return <LoadingBlock />;
  if (categories.error || rules.error || !rules.data) {
    return <Alert tone="error">{(categories.error ?? rules.error)?.message ?? "No se pudo cargar"}</Alert>;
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
                  active && "bg-brand-primary text-white",
                  done && "text-brand-primary hover:bg-brand-primary/5",
                  !active && !done && "text-brand-dark/45",
                )}
              >
                <span
                  className={cn(
                    "flex h-6 w-6 items-center justify-center rounded-full text-xs font-semibold",
                    active ? "bg-white text-brand-primary" : done ? "bg-brand-primary text-white" : "bg-brand-primary/10",
                  )}
                >
                  {done ? <Check className="h-3.5 w-3.5" /> : index + 1}
                </span>
                {step.label}
              </button>
              {index < steps.length - 1 && <span className="h-px w-4 bg-brand-primary/20" aria-hidden />}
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
        <ConfirmStep address={address} cars={cars} rules={rules.data} onBooked={onBooked} />
      )}

      <div className="mt-10 flex items-center justify-between gap-3 border-t border-brand-primary/10 pt-6">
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
