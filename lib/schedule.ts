/**
 * Días y horas que el cliente puede elegir, según las reglas de la API
 * (GET /meta/scheduling). La API vuelve a validar todo al agendar.
 *
 * Las horas se arman en hora de CDMX y se mandan sin zona ("2026-12-05T10:00:00");
 * la API las interpreta como hora de CDMX.
 */
import type { SchedulingRules } from "@/lib/api/types";

export type DayOption = { date: string; weekday: string; day: string; month: string };

type LocalNow = { date: string; minutes: number };

function localNow(timezone: string, now = new Date()): LocalNow {
  const parts = Object.fromEntries(
    new Intl.DateTimeFormat("en-CA", {
      timeZone: timezone,
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      hourCycle: "h23",
    })
      .formatToParts(now)
      .map((p) => [p.type, p.value]),
  );
  return {
    date: `${parts.year}-${parts.month}-${parts.day}`,
    minutes: Number(parts.hour) * 60 + Number(parts.minute),
  };
}

function toMinutes(hhmm: string): number {
  const [h, m] = hhmm.split(":").map(Number);
  return h * 60 + m;
}

function toHHMM(minutes: number): string {
  return `${String(Math.floor(minutes / 60)).padStart(2, "0")}:${String(minutes % 60).padStart(2, "0")}`;
}

function addDays(date: string, days: number): string {
  const [y, m, d] = date.split("-").map(Number);
  const next = new Date(Date.UTC(y, m - 1, d + days));
  return next.toISOString().slice(0, 10);
}

/** Lunes=0 ... domingo=6, como en la API. */
function weekdayIndex(date: string): number {
  const [y, m, d] = date.split("-").map(Number);
  return (new Date(Date.UTC(y, m - 1, d)).getUTCDay() + 6) % 7;
}

function dayLabel(date: string): DayOption {
  const [y, m, d] = date.split("-").map(Number);
  const value = new Date(Date.UTC(y, m - 1, d));
  const fmt = (options: Intl.DateTimeFormatOptions) =>
    new Intl.DateTimeFormat("es-MX", { timeZone: "UTC", ...options }).format(value);
  return {
    date,
    weekday: fmt({ weekday: "short" }).replace(".", ""),
    day: fmt({ day: "numeric" }),
    month: fmt({ month: "short" }).replace(".", ""),
  };
}

/** Horas posibles para un día y una duración (en minutos). */
export function timeSlots(
  rules: SchedulingRules,
  date: string,
  durationMin: number,
  now = new Date(),
): string[] {
  const open = toMinutes(rules.open_time);
  const close = toMinutes(rules.close_time);
  const today = localNow(rules.timezone, now);
  const earliest = date === today.date ? today.minutes + rules.min_lead_minutes : -1;
  const slots: string[] = [];
  for (let start = open; start + durationMin <= close; start += rules.slot_minutes) {
    if (start >= earliest) slots.push(toHHMM(start));
  }
  return slots;
}

/** Días hábiles que todavía tienen al menos un horario para esa duración. */
export function availableDays(
  rules: SchedulingRules,
  durationMin: number,
  limit = 21,
  now = new Date(),
): DayOption[] {
  const today = localNow(rules.timezone, now).date;
  const days: DayOption[] = [];
  for (let offset = 0; offset < rules.max_days_ahead && days.length < limit; offset++) {
    const date = addDays(today, offset);
    if (!rules.business_days.includes(weekdayIndex(date))) continue;
    if (timeSlots(rules, date, durationMin, now).length === 0) continue;
    days.push(dayLabel(date));
  }
  return days;
}

export function toRequestedStart(date: string, time: string): string {
  return `${date}T${time}:00`;
}

export function endTime(time: string, durationMin: number): string {
  return toHHMM(toMinutes(time) + durationMin);
}
