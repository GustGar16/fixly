import type { BookingStatus, LocationType, PaymentMethod } from "@/lib/api/types";

/** Todas las horas se muestran en hora de CDMX, sin importar dónde esté el navegador. */
export const TIMEZONE = "America/Mexico_City";

export function money(value: string | number): string {
  const amount = typeof value === "string" ? Number(value) : value;
  const hasCents = Math.round(amount * 100) % 100 !== 0;
  return new Intl.NumberFormat("es-MX", {
    style: "currency",
    currency: "MXN",
    minimumFractionDigits: hasCents ? 2 : 0,
    maximumFractionDigits: 2,
  }).format(amount);
}

export function dateTime(iso: string): string {
  return new Intl.DateTimeFormat("es-MX", {
    timeZone: TIMEZONE,
    weekday: "long",
    day: "numeric",
    month: "long",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).format(new Date(iso));
}

export function timeOnly(iso: string): string {
  return new Intl.DateTimeFormat("es-MX", {
    timeZone: TIMEZONE,
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).format(new Date(iso));
}

export function duration(minutes: number): string {
  const hours = Math.floor(minutes / 60);
  const rest = minutes % 60;
  if (!hours) return `${rest} min`;
  return rest ? `${hours} h ${rest} min` : `${hours} h`;
}

export const STATUS_INFO: Record<BookingStatus, { label: string; tone: string }> = {
  REQUESTED: { label: "Por confirmar", tone: "bg-amber-50 text-amber-800 border-amber-200" },
  RESCHEDULE_PROPOSED: {
    label: "Nueva hora propuesta",
    tone: "bg-orange-50 text-orange-800 border-orange-200",
  },
  CONFIRMED: { label: "Confirmada", tone: "bg-emerald-50 text-emerald-800 border-emerald-200" },
  IN_PROGRESS: { label: "En curso", tone: "bg-sky-50 text-sky-800 border-sky-200" },
  COMPLETED: { label: "Terminada", tone: "bg-zelanto-navy/5 text-zelanto-navy border-zelanto-navy/15" },
  CANCELLED: { label: "Cancelada", tone: "bg-gray-50 text-gray-600 border-gray-200" },
};

export const ACTIVE_STATUSES: BookingStatus[] = [
  "REQUESTED",
  "RESCHEDULE_PROPOSED",
  "CONFIRMED",
  "IN_PROGRESS",
];

export const EVENT_LABELS: Record<string, string> = {
  CLIENT_REQUESTED: "Solicitaste la visita",
  PROVIDER_ASSIGNED: "Se asignó un colaborador",
  STAFF_CONFIRMED: "Se confirmó la hora",
  STAFF_PROPOSED: "Se propuso otra hora",
  CLIENT_ACCEPTED: "Aceptaste la nueva hora",
  CLIENT_REJECTED: "Pediste otra hora",
  STARTED: "Inició el servicio",
  PRICE_ADJUSTED: "Se ajustó el precio",
  COMPLETED: "Servicio terminado",
  CANCELLED: "Visita cancelada",
  RATED: "Calificaste el servicio",
};

export const PAYMENT_LABELS: Record<PaymentMethod, string> = {
  CASH: "Efectivo",
  TRANSFER: "Transferencia",
};

export const LOCATION_LABELS: Record<LocationType, string> = {
  GARAGE: "Cochera",
  STREET: "En la calle",
  BUILDING_PARKING: "Estacionamiento de edificio o condominio",
  OTHER: "Otro",
};

/** "miércoles, 23 de diciembre" (sin hora), en hora de CDMX. */
export function dateOnly(iso: string): string {
  return new Intl.DateTimeFormat("es-MX", {
    timeZone: TIMEZONE,
    weekday: "long",
    day: "numeric",
    month: "long",
  }).format(new Date(iso));
}

/** "12 de noviembre de 2026". */
export function longDate(iso: string): string {
  return new Intl.DateTimeFormat("es-MX", {
    timeZone: TIMEZONE,
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date(iso));
}

/** Día de hoy en CDMX como "2026-12-09" (el formato de <input type="date">). */
export function todayInCdmx(offsetDays = 0): string {
  const date = new Date(Date.now() + offsetDays * 86_400_000);
  return new Intl.DateTimeFormat("en-CA", { timeZone: TIMEZONE }).format(date);
}

/** Días completos desde una fecha hasta hoy (0 si es de hoy o futura). */
export function daysSince(iso: string): number {
  return Math.max(0, Math.floor((Date.now() - new Date(iso).getTime()) / 86_400_000));
}

/** "2026-12" → "dic" (y el año corto si se pide: "dic 26"). */
export function monthShort(month: string, withYear = false): string {
  const [year, m] = month.split("-").map(Number);
  const label = new Intl.DateTimeFormat("es-MX", { month: "short", timeZone: "UTC" })
    .format(new Date(Date.UTC(year, m - 1, 15)))
    .replace(".", "");
  return withYear ? `${label} ${String(year).slice(2)}` : label;
}

/** "10%" o "$50.00": el valor de un cupón por invitar. */
export function discountLabel(reward: { discount_type: "PERCENT" | "FIXED"; discount_value: string }): string {
  return reward.discount_type === "PERCENT" ? `${Number(reward.discount_value)}%` : money(reward.discount_value);
}
