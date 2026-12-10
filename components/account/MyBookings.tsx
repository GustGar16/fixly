"use client";

/**
 * Mis visitas: Próximas e Historial, con filtros y paginado de 10. La vista, los filtros
 * y la página van en la URL (?vista=historial&desde=2026-01-01&pagina=2...) para que se
 * conserven al abrir una visita y regresar.
 */
import { Suspense, useCallback, useEffect, useRef } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useApi } from "@/lib/api/client";
import type { Booking, BookingFilterOptions, Page } from "@/lib/api/types";
import BookingRow from "@/components/account/BookingRow";
import BookingFilters, { STATUSES_BY_VIEW, activeFilters, type FilterValues, type View } from "@/components/account/BookingFilters";
import Pagination from "@/components/ui/Pagination";
import { Alert, LoadingBlock } from "@/components/ui/form";
import { cn } from "@/lib/utils";

const PAGE_SIZE = 10;
const FILTER_KEYS = ["desde", "hasta", "servicio", "estado", "direccion", "auto", "sin_calificar"] as const;
const VIEWS: { value: View; label: string }[] = [
  { value: "proximas", label: "Próximas" },
  { value: "historial", label: "Historial" },
];

function readFilters(params: URLSearchParams, view: View): FilterValues {
  const estado = params.get("estado") ?? "";
  return {
    desde: params.get("desde") ?? "",
    hasta: params.get("hasta") ?? "",
    servicio: params.get("servicio") ?? "",
    // Un estado que no es de esta vista se ignora (p. ej. "Terminada" en Próximas).
    estado: (STATUSES_BY_VIEW[view] as string[]).includes(estado) ? estado : "",
    direccion: params.get("direccion") ?? "",
    auto: params.get("auto") ?? "",
    sin_calificar: view === "historial" && params.get("sin_calificar") === "1",
  };
}

function apiPath(view: View, filters: FilterValues, page: number) {
  const q = new URLSearchParams({
    scope: view === "historial" ? "history" : "upcoming",
    page: String(page),
    page_size: String(PAGE_SIZE),
  });
  if (filters.desde) q.set("date_from", filters.desde);
  if (filters.hasta) q.set("date_to", filters.hasta);
  if (filters.servicio) q.set("category", filters.servicio);
  if (filters.estado) q.set("status", filters.estado);
  if (filters.direccion) q.set("address_id", filters.direccion);
  if (filters.auto) q.set("vehicle_id", filters.auto);
  if (filters.sin_calificar) q.set("unrated", "true");
  return `/bookings?${q.toString()}`;
}

function Bookings() {
  const router = useRouter();
  const pathname = usePathname();
  const params = useSearchParams();
  const listRef = useRef<HTMLDivElement>(null);

  const view: View = params.get("vista") === "historial" ? "historial" : "proximas";
  const filters = readFilters(params, view);
  const page = Math.max(1, Number.parseInt(params.get("pagina") ?? "1", 10) || 1);

  const options = useApi<BookingFilterOptions>("/bookings/filters");
  const { data, loading, error } = useApi<Page<Booking>>(apiPath(view, filters, page));

  const navigate = useCallback(
    (patch: Record<string, string | null>) => {
      const next = new URLSearchParams(params.toString());
      for (const [key, value] of Object.entries(patch)) {
        if (value) next.set(key, value);
        else next.delete(key);
      }
      const query = next.toString();
      router.replace(query ? `${pathname}?${query}` : pathname, { scroll: false });
    },
    [params, pathname, router],
  );

  const changeFilters = (patch: Partial<FilterValues>) => {
    const values: Record<string, string | null> = { pagina: null };
    for (const [key, value] of Object.entries(patch)) {
      values[key] = typeof value === "boolean" ? (value ? "1" : null) : value || null;
    }
    navigate(values);
  };
  const clearFilters = () => navigate(Object.fromEntries([...FILTER_KEYS, "pagina"].map((k) => [k, null])));
  const changeView = (next: View) =>
    navigate({ vista: next === "historial" ? "historial" : null, estado: null, sin_calificar: null, pagina: null });
  const goTo = (next: number) => {
    navigate({ pagina: next > 1 ? String(next) : null });
    listRef.current?.scrollIntoView({ block: "start" });
  };

  // Si la página ya no existe (p. ej. con menos resultados), regresa a la última.
  useEffect(() => {
    if (!data || data.items.length || !data.total || page === 1) return;
    navigate({ pagina: String(Math.max(1, Math.ceil(data.total / PAGE_SIZE))) });
  }, [data, page, navigate]);

  const filtered = activeFilters(filters) > 0;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h2 className="text-2xl font-semibold">Mis visitas</h2>
        <div className="inline-flex rounded-full border border-zelanto-navy/15 bg-white p-1" role="group" aria-label="Vista">
          {VIEWS.map((v) => (
            <button
              key={v.value}
              type="button"
              aria-pressed={view === v.value}
              onClick={() => changeView(v.value)}
              className={cn(
                "rounded-full px-5 py-2 text-sm font-medium transition-colors",
                view === v.value ? "bg-zelanto-navy text-white" : "text-zelanto-navy hover:bg-zelanto-mist",
              )}
            >
              {v.label}
            </button>
          ))}
        </div>
      </div>

      <BookingFilters view={view} values={filters} options={options.data} onChange={changeFilters} onClear={clearFilters} />

      <div ref={listRef} className="scroll-mt-28">
        {error ? (
          <Alert tone="error">{error.message}</Alert>
        ) : !data ? (
          <LoadingBlock />
        ) : (
          <>
            <p className="mb-3 text-sm text-zelanto-ink/60" aria-live="polite">
              {data.total === 1 ? "1 visita" : `${data.total} visitas`}
              {filtered && " con estos filtros"}
            </p>
            {data.items.length ? (
              <>
                <div aria-busy={loading} className={cn("space-y-3 transition-opacity", loading && "opacity-60")}>
                  {data.items.map((booking) => (
                    <BookingRow key={booking.id} booking={booking} />
                  ))}
                </div>
                <Pagination
                  page={page}
                  pageSize={PAGE_SIZE}
                  total={data.total}
                  onChange={goTo}
                  disabled={loading}
                  label="Páginas de visitas"
                />
              </>
            ) : (
              <div className="rounded-2xl border border-dashed border-zelanto-navy/20 bg-white p-8 text-center text-sm text-zelanto-ink/70">
                {filtered ? (
                  <>
                    No hay visitas con estos filtros.{" "}
                    <button type="button" onClick={clearFilters} className="font-medium text-zelanto-navy underline">
                      Limpiar filtros
                    </button>
                  </>
                ) : view === "proximas" ? (
                  "No tienes visitas próximas."
                ) : (
                  "Aquí aparecerán tus visitas terminadas o canceladas."
                )}
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}

export default function MyBookings() {
  // useSearchParams necesita un Suspense para que la página se pueda prerenderizar.
  return (
    <Suspense fallback={<LoadingBlock />}>
      <Bookings />
    </Suspense>
  );
}
