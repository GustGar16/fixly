"use client";

import { useState } from "react";
import { Check, MapPin, Plus } from "lucide-react";
import { useApi } from "@/lib/api/client";
import type { Address, Category, Service, Vehicle } from "@/lib/api/types";
import { categoryIcon } from "@/lib/categories";
import { duration, money } from "@/lib/format";
import AddressForm from "@/components/account/AddressForm";
import VehicleForm from "@/components/account/VehicleForm";
import { Alert, LoadingBlock } from "@/components/ui/form";
import { cn } from "@/lib/utils";

const CATEGORY_COPY: Record<string, string> = {
  car: "Lavado de autos a domicilio, básico o premium.",
  garden: "Poda, corte de pasto y mantenimiento. Agendas una visita sin costo y te cotizamos.",
  clean: "Pisos, ventanas y más.",
};

export function StepTitle({ title, subtitle }: { title: string; subtitle?: string }) {
  return (
    <div className="mb-6">
      <h2 className="text-2xl md:text-3xl font-semibold">{title}</h2>
      {subtitle && <p className="mt-2 text-zelanto-ink/70">{subtitle}</p>}
    </div>
  );
}

/* --- 1. ¿Qué servicio necesitas? ----------------------------------------- */

export function CategoryStep({
  categories,
  selected,
  onToggle,
}: {
  categories: Category[];
  selected: string[];
  onToggle: (slug: string) => void;
}) {
  return (
    <>
      <StepTitle
        title="¿Qué necesitas?"
        subtitle="Elige uno o varios servicios para la misma visita."
      />
      <div className="grid gap-4 sm:grid-cols-2">
        {categories.map((category) => {
          const Icon = categoryIcon(category.slug);
          const active = selected.includes(category.slug);
          return (
            <button
              key={category.id}
              type="button"
              disabled={!category.is_active}
              onClick={() => onToggle(category.slug)}
              aria-pressed={active}
              className={cn(
                "relative flex items-start gap-4 rounded-2xl border p-5 text-left transition-all",
                !category.is_active && "cursor-not-allowed opacity-60",
                active
                  ? "border-zelanto-navy bg-zelanto-navy/5 ring-2 ring-zelanto-navy/20"
                  : "border-zelanto-navy/15 bg-white hover:border-zelanto-navy/40",
              )}
            >
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-zelanto-navy/8 text-zelanto-navy">
                <Icon className="h-6 w-6" strokeWidth={1.75} />
              </span>
              <span>
                <span className="block text-lg font-semibold text-zelanto-navy">
                  {category.brand_name ?? category.name}
                </span>
                <span className="block text-sm text-zelanto-ink/70">
                  {CATEGORY_COPY[category.slug] ?? category.description}
                </span>
                {!category.is_active && (
                  <span className="mt-2 inline-block rounded-full bg-zelanto-blue/15 px-2.5 py-0.5 text-[11px] font-medium uppercase tracking-wider text-zelanto-navy">
                    Próximamente
                  </span>
                )}
                {category.is_active && category.booking_mode === "QUOTE_VISIT" && (
                  <span className="mt-2 inline-block rounded-full bg-zelanto-blue/15 px-2.5 py-0.5 text-[11px] font-medium uppercase tracking-wider text-zelanto-navy">
                    Visita de cotización
                  </span>
                )}
              </span>
              {active && (
                <span className="absolute right-4 top-4 flex h-6 w-6 items-center justify-center rounded-full bg-zelanto-navy text-white">
                  <Check className="h-4 w-4" />
                </span>
              )}
            </button>
          );
        })}
      </div>
    </>
  );
}

/* --- 2. Dirección -------------------------------------------------------- */

export function AddressStep({
  selectedId,
  onSelect,
}: {
  selectedId: string | null;
  onSelect: (address: Address) => void;
}) {
  const addresses = useApi<Address[]>("/addresses");
  const [adding, setAdding] = useState(false);

  if (addresses.loading) return <LoadingBlock />;
  if (addresses.error) return <Alert tone="error">{addresses.error.message}</Alert>;

  const list = addresses.data ?? [];
  const showForm = adding || list.length === 0;

  const handleSaved = async (address: Address) => {
    setAdding(false);
    await addresses.reload();
    onSelect(address);
  };

  return (
    <>
      <StepTitle
        title="¿Dónde hacemos el servicio?"
        subtitle={list.length ? "Elige una de tus direcciones o agrega otra." : "Registra la dirección donde estará tu auto."}
      />
      {list.length > 0 && (
        <div className="space-y-3">
          {list.map((address) => {
            const active = address.id === selectedId;
            return (
              <button
                key={address.id}
                type="button"
                onClick={() => onSelect(address)}
                aria-pressed={active}
                className={cn(
                  "flex w-full items-start gap-3 rounded-xl border p-4 text-left transition-colors",
                  active
                    ? "border-zelanto-navy bg-zelanto-navy/5 ring-2 ring-zelanto-navy/20"
                    : "border-zelanto-navy/15 bg-white hover:border-zelanto-navy/40",
                )}
              >
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-zelanto-navy" />
                <span className="flex-1">
                  <span className="block font-medium text-zelanto-navy">
                    {address.alias ?? "Dirección"}
                    {address.is_default && (
                      <span className="ml-2 text-xs font-normal text-zelanto-ink/50">Predeterminada</span>
                    )}
                  </span>
                  <span className="block text-sm text-zelanto-ink/70">{address.one_line}</span>
                </span>
                {active && <Check className="h-5 w-5 text-zelanto-navy" />}
              </button>
            );
          })}
        </div>
      )}
      {showForm ? (
        <div className={cn(list.length > 0 && "mt-6 rounded-2xl border border-zelanto-navy/10 p-5")}>
          <AddressForm
            onSaved={handleSaved}
            onCancel={list.length ? () => setAdding(false) : undefined}
            submitLabel="Guardar y usar esta dirección"
          />
        </div>
      ) : (
        <button
          type="button"
          onClick={() => setAdding(true)}
          className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-zelanto-navy hover:underline"
        >
          <Plus className="h-4 w-4" /> Agregar otra dirección
        </button>
      )}
    </>
  );
}

/* --- 3. Autos y paquete por auto ----------------------------------------- */

export type CarSelection = Record<string, string>; // vehicleId -> serviceId

function priceFor(service: Service, vehicle: Vehicle) {
  return service.prices.find((p) => p.size_class.id === vehicle.size_class.id);
}

export function CarItemsStep({
  selection,
  onChange,
  maxItems,
}: {
  selection: CarSelection;
  onChange: (selection: CarSelection) => void;
  maxItems: number;
}) {
  const vehicles = useApi<Vehicle[]>("/vehicles");
  const services = useApi<Service[]>("/services?category_slug=car");
  const [adding, setAdding] = useState(false);

  if (vehicles.loading || services.loading) return <LoadingBlock />;
  if (vehicles.error || services.error) {
    return <Alert tone="error">{(vehicles.error ?? services.error)?.message}</Alert>;
  }

  const list = vehicles.data ?? [];
  const packages = services.data ?? [];
  const defaultService = packages[0]?.id;
  const selectedCount = Object.keys(selection).length;
  const showForm = adding || list.length === 0;

  const toggle = (vehicle: Vehicle) => {
    const next = { ...selection };
    if (next[vehicle.id]) delete next[vehicle.id];
    else if (selectedCount < maxItems && defaultService) next[vehicle.id] = defaultService;
    onChange(next);
  };

  const handleSaved = async (vehicle: Vehicle) => {
    setAdding(false);
    await vehicles.reload();
    if (defaultService && selectedCount < maxItems) onChange({ ...selection, [vehicle.id]: defaultService });
  };

  return (
    <>
      <StepTitle
        title="¿Qué autos lavamos?"
        subtitle={
          list.length
            ? "Elige uno o más autos y el paquete para cada uno. El precio depende del tamaño del auto."
            : "Registra tu auto. Lo guardamos para tus próximas visitas."
        }
      />
      {list.length > 0 && (
        <div className="space-y-3">
          {list.map((vehicle) => {
            const selectedService = selection[vehicle.id];
            const active = Boolean(selectedService);
            const disabled = !active && selectedCount >= maxItems;
            return (
              <div
                key={vehicle.id}
                className={cn(
                  "rounded-xl border transition-colors",
                  active ? "border-zelanto-navy bg-zelanto-navy/5 ring-2 ring-zelanto-navy/20" : "border-zelanto-navy/15 bg-white",
                )}
              >
                <button
                  type="button"
                  onClick={() => toggle(vehicle)}
                  disabled={disabled}
                  aria-pressed={active}
                  className="flex w-full items-center gap-3 p-4 text-left disabled:opacity-50"
                >
                  <span
                    className={cn(
                      "flex h-5 w-5 shrink-0 items-center justify-center rounded border",
                      active ? "border-zelanto-navy bg-zelanto-navy text-white" : "border-zelanto-navy/30",
                    )}
                  >
                    {active && <Check className="h-3.5 w-3.5" />}
                  </span>
                  <span className="flex-1">
                    <span className="block font-medium text-zelanto-navy">
                      {vehicle.display_name}
                      {vehicle.nickname && <span className="font-normal text-zelanto-ink/60"> · {vehicle.nickname}</span>}
                    </span>
                    <span className="block text-sm text-zelanto-ink/60">
                      {[vehicle.color, vehicle.plate, vehicle.size_class.name].filter(Boolean).join(" · ")}
                    </span>
                  </span>
                </button>
                {active && (
                  <div className="grid gap-2 px-4 pb-4 sm:grid-cols-2">
                    {packages.map((service) => {
                      const price = priceFor(service, vehicle);
                      const chosen = selectedService === service.id;
                      return (
                        <button
                          key={service.id}
                          type="button"
                          disabled={!price}
                          onClick={() => onChange({ ...selection, [vehicle.id]: service.id })}
                          aria-pressed={chosen}
                          className={cn(
                            "rounded-lg border bg-white p-3 text-left transition-colors disabled:opacity-50",
                            chosen ? "border-zelanto-navy ring-1 ring-zelanto-navy" : "border-zelanto-navy/15 hover:border-zelanto-navy/40",
                          )}
                        >
                          <span className="flex items-baseline justify-between gap-2">
                            <span className="font-medium">{service.name}</span>
                            <span className="font-semibold text-zelanto-navy">{price ? money(price.price) : "—"}</span>
                          </span>
                          {service.description && (
                            <span className="mt-1 block text-xs text-zelanto-ink/60 leading-relaxed">{service.description}</span>
                          )}
                          {price && <span className="mt-1 block text-xs text-zelanto-ink/50">{duration(price.duration_min)}</span>}
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
      {selectedCount >= maxItems && (
        <p className="mt-3 text-sm text-zelanto-ink/60">Una visita admite hasta {maxItems} autos.</p>
      )}
      {showForm ? (
        <div className={cn(list.length > 0 && "mt-6 rounded-2xl border border-zelanto-navy/10 p-5")}>
          <VehicleForm
            onSaved={handleSaved}
            onCancel={list.length ? () => setAdding(false) : undefined}
            submitLabel="Guardar y agregar a la visita"
          />
        </div>
      ) : (
        <button
          type="button"
          onClick={() => setAdding(true)}
          className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-zelanto-navy hover:underline"
        >
          <Plus className="h-4 w-4" /> Agregar otro auto
        </button>
      )}
    </>
  );
}

/** Ramas que todavía no tienen su paso (pisos, jardín…). */
export function ComingSoonStep({ category }: { category?: Category }) {
  return (
    <>
      <StepTitle title={category?.brand_name ?? "Próximamente"} />
      <Alert tone="info">Este servicio todavía no se puede agendar en línea.</Alert>
    </>
  );
}
