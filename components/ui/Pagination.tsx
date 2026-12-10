"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import Button from "@/components/ui/Button";

/**
 * Paginado sencillo: "11–20 de 34" y botones de anterior y siguiente.
 * No se muestra si todo cabe en una página.
 */
export default function Pagination({
  page,
  pageSize,
  total,
  onChange,
  label,
  disabled = false,
}: {
  page: number;
  pageSize: number;
  total: number;
  onChange: (page: number) => void;
  /** Nombre del paginado para lectores de pantalla, p. ej. "Páginas del historial". */
  label: string;
  disabled?: boolean;
}) {
  const pages = Math.max(1, Math.ceil(total / pageSize));
  if (pages <= 1) return null;
  const from = Math.min((page - 1) * pageSize + 1, total);
  const to = Math.min(page * pageSize, total);

  return (
    <nav aria-label={label} className="mt-5 flex flex-wrap items-center justify-between gap-3">
      <p className="text-sm text-zelanto-ink/60" aria-live="polite">
        {from}–{to} de {total}
      </p>
      <div className="flex gap-2">
        <Button
          type="button"
          variant="secondary"
          className="px-4 py-2 md:text-sm"
          disabled={disabled || page <= 1}
          onClick={() => onChange(page - 1)}
        >
          <ChevronLeft className="h-4 w-4" aria-hidden /> Anteriores
        </Button>
        <Button
          type="button"
          variant="secondary"
          className="px-4 py-2 md:text-sm"
          disabled={disabled || page >= pages}
          onClick={() => onChange(page + 1)}
        >
          Siguientes <ChevronRight className="h-4 w-4" aria-hidden />
        </Button>
      </div>
    </nav>
  );
}
