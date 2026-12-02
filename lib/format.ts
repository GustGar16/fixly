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
  COMPLETED: { label: "Terminada", tone: "bg-brand-primary/5 text-brand-primary border-brand-primary/15" },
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
