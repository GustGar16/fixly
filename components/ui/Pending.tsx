import { ImageIcon } from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/*
 * Marcadores visibles para el contenido que falta (regla del proyecto: no inventar
 * fotos, trabajos ni datos). Se buscan fácil en el código por "Pending".
 */

/** Espacio de una foto que todavía no existe. */
export function PendingMedia({ label, className }: { label: string; className?: string }) {
  return (
    <div
      role="img"
      aria-label={`Foto pendiente: ${label}`}
      className={cn(
        "flex flex-col items-center justify-center gap-3 rounded-2xl border border-dashed border-zelanto-navy/25 p-6 text-center",
        "bg-[repeating-linear-gradient(135deg,#F5F7FA_0,#F5F7FA_12px,#EEF2F7_12px,#EEF2F7_24px)]",
        className,
      )}
    >
      <ImageIcon className="h-7 w-7 text-zelanto-navy/50" strokeWidth={1.5} aria-hidden />
      <span className="eyebrow text-[11px] text-zelanto-navy">Foto pendiente</span>
      <span className="max-w-xs text-sm text-zelanto-ink/70">{label}</span>
    </div>
  );
}

/** Dato que falta, dentro de un texto. */
export function PendingTag({ children, light = false }: { children: ReactNode; light?: boolean }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border border-dashed px-2.5 py-0.5 text-xs font-medium",
        light ? "border-white/40 text-white/85" : "border-zelanto-navy/30 text-zelanto-navy",
      )}
    >
      Pendiente: {children}
    </span>
  );
}
