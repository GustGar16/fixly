import type { BookingSummary } from "@/lib/api/types";
import { monthShort } from "@/lib/format";
import { cn } from "@/lib/utils";

// Un color por rama, en el orden de la serie; "Varios servicios" va en gris azulado.
const COLORS = ["bg-zelanto-navy", "bg-zelanto-blue", "bg-[#7C93B2]", "bg-[#B9C6D8]"];
const MIXED_COLOR = "bg-zelanto-navy/25";

/**
 * Visitas terminadas por mes (últimos 12), en barras apiladas por rama. Hecha con divs
 * para no cargar una librería de gráficas. Los lectores de pantalla leen la tabla oculta.
 */
export default function VisitsChart({ months, series }: Pick<BookingSummary, "months" | "series">) {
  const max = Math.max(1, ...months.map((m) => m.total));
  const color = (key: string, index: number) => (key === "mixed" ? MIXED_COLOR : COLORS[index % COLORS.length]);

  return (
    <figure>
      <figcaption className="flex flex-wrap items-baseline justify-between gap-3">
        <span className="font-semibold text-zelanto-navy">Visitas terminadas por mes</span>
        {series.length > 1 && (
          <span className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-zelanto-ink/70" aria-hidden>
            {series.map((s, i) => (
              <span key={s.key} className="inline-flex items-center gap-1.5">
                <span className={cn("h-2.5 w-2.5 rounded-sm", color(s.key, i))} />
                {s.label}
              </span>
            ))}
          </span>
        )}
      </figcaption>

      <div className="mt-6 flex h-44 items-end gap-1.5 sm:gap-3" aria-hidden>
        {months.map((m, index) => (
          <div key={m.month} className="flex h-full min-w-0 flex-1 flex-col items-center justify-end gap-1.5">
            {m.total > 0 && <span className="text-xs font-medium text-zelanto-navy">{m.total}</span>}
            <div
              className="flex w-full max-w-[36px] flex-col-reverse overflow-hidden rounded-md bg-zelanto-navy/5"
              style={{ height: m.total ? `${(m.total / max) * 100}%` : "4px" }}
            >
              {series.map((s, i) =>
                m.counts[s.key] ? (
                  <div key={s.key} className={color(s.key, i)} style={{ flexGrow: m.counts[s.key] }} />
                ) : null,
              )}
            </div>
            <span className="whitespace-nowrap text-[10px] text-zelanto-ink/60 sm:text-[11px]">
              {monthShort(m.month)}
              {/* El año solo en el primer mes y en enero, y no en celular (no cabe). */}
              {(index === 0 || m.month.endsWith("-01")) && (
                <span className="hidden sm:inline"> {m.month.slice(2, 4)}</span>
              )}
            </span>
          </div>
        ))}
      </div>

      {/* Una tabla no respeta el ancho de 1 px de sr-only: se oculta su contenedor. */}
      <div className="sr-only">
        <table>
          <caption>Visitas terminadas por mes en los últimos 12 meses</caption>
          <thead>
            <tr>
              <th scope="col">Mes</th>
              <th scope="col">Total</th>
              {series.length > 1 && series.map((s) => <th key={s.key} scope="col">{s.label}</th>)}
            </tr>
          </thead>
          <tbody>
            {months.map((m) => (
              <tr key={m.month}>
                <th scope="row">{monthShort(m.month, true)}</th>
                <td>{m.total}</td>
                {series.length > 1 && series.map((s) => <td key={s.key}>{m.counts[s.key] ?? 0}</td>)}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </figure>
  );
}
