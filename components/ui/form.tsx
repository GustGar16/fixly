import type { ReactNode } from "react";
import { AlertCircle, CheckCircle2, Info, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

export const inputClass =
  "w-full rounded-xl border border-zelanto-navy/15 bg-white px-4 py-3 text-sm text-zelanto-ink placeholder:text-zelanto-ink/40 focus:outline-none focus:border-zelanto-blue focus:ring-2 focus:ring-zelanto-blue/20 transition-colors disabled:bg-zelanto-mist disabled:text-zelanto-ink/50";

type FieldProps = {
  label: string;
  htmlFor?: string;
  error?: string;
  hint?: string;
  optional?: boolean;
  className?: string;
  children: ReactNode;
};

export function Field({ label, htmlFor, error, hint, optional, className, children }: FieldProps) {
  return (
    <div className={className}>
      <label htmlFor={htmlFor} className="block text-sm font-medium mb-2 text-zelanto-ink">
        {label}
        {optional && <span className="ml-1 font-normal text-zelanto-ink/50">(opcional)</span>}
      </label>
      {children}
      {error ? (
        <p className="mt-1.5 text-xs text-red-600">{error}</p>
      ) : (
        hint && <p className="mt-1.5 text-xs text-zelanto-ink/55">{hint}</p>
      )}
    </div>
  );
}

type AlertTone = "error" | "info" | "success" | "warning";

const alertStyles: Record<AlertTone, string> = {
  error: "bg-red-50 border-red-200 text-red-800",
  info: "bg-zelanto-blue/10 border-zelanto-blue/30 text-zelanto-navy",
  success: "bg-emerald-50 border-emerald-200 text-emerald-800",
  warning: "bg-amber-50 border-amber-200 text-amber-900",
};

const alertIcons = { error: AlertCircle, info: Info, success: CheckCircle2, warning: AlertCircle };

export function Alert({
  tone = "info",
  title,
  children,
  className,
}: {
  tone?: AlertTone;
  title?: string;
  children?: ReactNode;
  className?: string;
}) {
  const Icon = alertIcons[tone];
  return (
    <div className={cn("flex gap-3 rounded-xl border px-4 py-3 text-sm", alertStyles[tone], className)} role={tone === "error" ? "alert" : "status"}>
      <Icon className="h-4 w-4 mt-0.5 shrink-0" />
      <div className="space-y-1">
        {title && <p className="font-semibold">{title}</p>}
        {children && <div className="leading-relaxed">{children}</div>}
      </div>
    </div>
  );
}

export function Spinner({ className }: { className?: string }) {
  return <Loader2 className={cn("h-5 w-5 animate-spin text-zelanto-navy", className)} aria-label="Cargando" />;
}

export function LoadingBlock({ label = "Cargando…" }: { label?: string }) {
  return (
    <div className="flex items-center justify-center gap-3 py-16 text-sm text-zelanto-ink/60">
      <Spinner /> {label}
    </div>
  );
}

export function Card({ className, children }: { className?: string; children: ReactNode }) {
  return (
    <div className={cn("rounded-2xl border border-zelanto-navy/10 bg-white p-5 md:p-6 shadow-card", className)}>
      {children}
    </div>
  );
}
