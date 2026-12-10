"use client";

/**
 * Filtros de Mis visitas. Cada filtro aparece solo si tiene más de una opción (las
 * opciones salen de las visitas del cliente). En celular se abren con un botón; en
 * escritorio están siempre a la vista.
 */
import { useState } from "react";
import { SlidersHorizontal, X } from "lucide-react";
import type { BookingFilterOptions, BookingStatus } from "@/lib/api/types";
import { STATUS_INFO, todayInCdmx } from "@/lib/format";
import { inputClass } from "@/components/ui/form";
import { cn } from "@/lib/utils";

export type View = "proximas" | "historial";

export type FilterValues = {
  desde: string;
  hasta: string;
  servicio: string;
  estado: string;
  direccion: string;
  auto: string;
  sin_calificar: boolean;
};

export const STATUSES_BY_VIEW: Record<View, BookingStatus[]> = {
  proximas: ["REQUESTED", "RESCHEDULE_PROPOSED", "CONFIRMED", "IN_PROGRESS"],
  historial: ["COMPLETED", "CANCELLED"],
};

const FIELD = "block text-xs font-medium text-zelanto-ink/70 mb-1.5";

function presets(view: View) {
  const year = todayInCdmx().slice(0, 4);
  if (view === "proximas") {
    return [
      { label: "Próximos 7 días", desde: todayInCdmx(), hasta: todayInCdmx(7) },
      { label: "Próximos 30 días", desde: todayInCdmx(), hasta: todayInCdmx(30) },
    ];
  }
  return [
    { label: "Últimos 30 días", desde: todayInCdmx(-30), hasta: "" },
    { label: "Últimos 3 meses", desde: todayInCdmx(-91), hasta: "" },
    { label: "Este año", desde: `${year}-01-01`, hasta: `${year}-12-31` },
  ];
}

export function activeFilters(values: FilterValues) {
  return [values.desde || values.hasta, values.servicio, values.estado, values.direccion, values.auto, values.sin_calificar]
    .filter(Boolean).length;
}

export default function BookingFilters({
  view,
  values,
  options,
  onChange,
  onClear,
}: {
  view: View;
  values: FilterValues;
  options?: BookingFilterOptions;
  onChange: (patch: Partial<FilterValues>) => void;
  onClear: () => void;
}) {
  const [open, setOpen] = useState(false);
  const count = activeFilters(values);
  const select = (
    id: keyof FilterValues,
    label: string,
    items: { value: string; label: string }[],
    all: string,
  ) => (
    <div className="col-span-2 sm:col-span-1">
      <label htmlFor={`filtro-${id}`} className={FIELD}>
        {label}
      </label>
      <select
        id={`filtro-${id}`}
        className={cn(inputClass, "py-2.5")}
        value={values[id] as string}
        onChange={(e) => onChange({ [id]: e.target.value })}
      >
        <option value="">{all}</option>
        {items.map((item) => (
          <option key={item.value} value={item.value}>
            {item.label}
          </option>
        ))}
      </select>
    </div>
  );

  return (
    <div className="rounded-2xl border border-zelanto-navy/10 bg-white p-4 shadow-card md:p-5">
      <div className="flex items-center justify-between gap-3 md:hidden">
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="filtros-visitas"
          className="inline-flex items-center gap-2 text-sm font-medium text-zelanto-navy"
        >
          <SlidersHorizontal className="h-4 w-4" aria-hidden />
          Filtros{count > 0 && ` (${count})`}
        </button>
        {count > 0 && (
          <button type="button" onClick={onClear} className="text-sm text-zelanto-ink/60 hover:underline">
            Limpiar
          </button>
        )}
      </div>

      <div id="filtros-visitas" className={cn("space-y-4", open ? "mt-4 block" : "hidden", "md:mt-0 md:block")}>
        <div className="flex flex-wrap gap-2" role="group" aria-label="Rangos rápidos">
          {presets(view).map((p) => {
            const active = values.desde === p.desde && values.hasta === p.hasta;
            return (
              <button
                key={p.label}
                type="button"
                aria-pressed={active}
                onClick={() => onChange(active ? { desde: "", hasta: "" } : { desde: p.desde, hasta: p.hasta })}
                className={cn(
                  "rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors",
                  active
                    ? "border-zelanto-navy bg-zelanto-navy text-white"
                    : "border-zelanto-navy/15 text-zelanto-navy hover:border-zelanto-navy/40",
                )}
              >
                {p.label}
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          <div>
            <label htmlFor="filtro-desde" className={FIELD}>
              Desde
            </label>
            <input
              id="filtro-desde"
              type="date"
              className={cn(inputClass, "py-2.5")}
              value={values.desde}
              max={values.hasta || undefined}
              onChange={(e) => onChange({ desde: e.target.value })}
            />
          </div>
          <div>
            <label htmlFor="filtro-hasta" className={FIELD}>
              Hasta
            </label>
            <input
              id="filtro-hasta"
              type="date"
              className={cn(inputClass, "py-2.5")}
              value={values.hasta}
              min={values.desde || undefined}
              onChange={(e) => onChange({ hasta: e.target.value })}
            />
          </div>
          {select(
            "estado",
            "Estado",
            STATUSES_BY_VIEW[view].map((s) => ({ value: s, label: STATUS_INFO[s].label })),
            "Todos",
          )}
          {options && options.categories.length > 1 && select("servicio", "Servicio", options.categories, "Todos")}
          {options && options.addresses.length > 1 && select("direccion", "Dirección", options.addresses, "Todas")}
          {options && options.vehicles.length > 1 && select("auto", "Auto", options.vehicles, "Todos")}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3">
          {view === "historial" ? (
            <label className="inline-flex cursor-pointer items-center gap-2 text-sm text-zelanto-ink">
              <input
                type="checkbox"
                className="h-4 w-4 rounded border-zelanto-navy/30 text-zelanto-navy focus:ring-zelanto-blue"
                checked={values.sin_calificar}
                onChange={(e) => onChange({ sin_calificar: e.target.checked })}
              />
              Solo las que me faltan calificar
            </label>
          ) : (
            <span />
          )}
          {count > 0 && (
            <button
              type="button"
              onClick={onClear}
              className="hidden items-center gap-1.5 text-sm font-medium text-zelanto-navy hover:underline md:inline-flex"
            >
              <X className="h-4 w-4" aria-hidden /> Limpiar filtros
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
