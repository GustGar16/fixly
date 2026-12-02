"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { SchedulingRules } from "@/lib/api/types";
import { availableDays, endTime, timeSlots } from "@/lib/schedule";
import { cn } from "@/lib/utils";

export type Slot = { date: string; time: string };

/** Días hábiles en fichas y horarios disponibles para la duración de la visita. */
export default function TimePicker({
  rules,
  durationMin,
  value,
  onChange,
}: {
  rules: SchedulingRules;
  durationMin: number;
  value: Slot | null;
  onChange: (slot: Slot | null) => void;
}) {
  const days = useMemo(() => availableDays(rules, durationMin), [rules, durationMin]);
  const [pickedDate, setPickedDate] = useState<string | undefined>(value?.date);
  const selectedDate =
    pickedDate && days.some((d) => d.date === pickedDate) ? pickedDate : days[0]?.date;
  const slots = useMemo(
    () => (selectedDate ? timeSlots(rules, selectedDate, durationMin) : []),
    [rules, selectedDate, durationMin],
  );

  // Flechas de la fila de días: se activan según haya días ocultos a cada lado.
  const scrollRef = useRef<HTMLDivElement>(null);
  const [canScroll, setCanScroll] = useState({ left: false, right: false });
  const updateArrows = useCallback(() => {
    const el = scrollRef.current;
    if (!el) return;
    setCanScroll({
      left: el.scrollLeft > 4,
      right: el.scrollLeft + el.clientWidth < el.scrollWidth - 4,
    });
  }, []);
  useEffect(() => {
    updateArrows();
    const el = scrollRef.current;
    if (!el || typeof ResizeObserver === "undefined") return;
    const observer = new ResizeObserver(updateArrows);
    observer.observe(el);
    return () => observer.disconnect();
  }, [updateArrows, days.length]);
  const scrollDays = (direction: 1 | -1) => {
    const el = scrollRef.current;
    if (el) el.scrollBy({ left: direction * Math.max(el.clientWidth * 0.8, 160), behavior: "smooth" });
  };

  // Si cambia la duración y la hora elegida ya no cabe, se borra la selección.
  useEffect(() => {
    if (value && !timeSlots(rules, value.date, durationMin).includes(value.time)) onChange(null);
  }, [rules, durationMin, value, onChange]);

  if (!days.length) {
    return <p className="text-sm text-brand-dark/70">No hay horarios disponibles por ahora.</p>;
  }

  return (
    <div className="min-w-0 space-y-4">
      <div className="flex items-center gap-2">
        <ArrowButton direction="left" disabled={!canScroll.left} onClick={() => scrollDays(-1)} />
        <div
          ref={scrollRef}
          onScroll={updateArrows}
          className="flex min-w-0 flex-1 snap-x snap-mandatory gap-2 overflow-x-auto py-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          role="listbox"
          aria-label="Día"
        >
        {days.map((day) => {
          const active = day.date === selectedDate;
          return (
            <button
              key={day.date}
              type="button"
              role="option"
              aria-selected={active}
              onClick={() => {
                setPickedDate(day.date);
                if (value && value.date !== day.date) onChange(null);
              }}
              className={cn(
                "flex min-w-[4.25rem] shrink-0 snap-start flex-col items-center rounded-xl border px-3 py-2 transition-colors",
                active
                  ? "border-brand-primary bg-brand-primary text-white"
                  : "border-brand-primary/15 bg-white hover:border-brand-primary/40",
              )}
            >
              <span className={cn("text-[11px] uppercase tracking-wider", active ? "text-white/80" : "text-brand-dark/55")}>
                {day.weekday}
              </span>
              <span className="text-lg font-semibold leading-tight">{day.day}</span>
              <span className={cn("text-[11px]", active ? "text-white/80" : "text-brand-dark/55")}>{day.month}</span>
            </button>
          );
        })}
        </div>
        <ArrowButton direction="right" disabled={!canScroll.right} onClick={() => scrollDays(1)} />
      </div>
      <div className="grid grid-cols-3 sm:grid-cols-5 gap-2" role="listbox" aria-label="Hora de inicio">
        {slots.map((time) => {
          const active = value?.date === selectedDate && value?.time === time;
          return (
            <button
              key={time}
              type="button"
              role="option"
              aria-selected={active}
              onClick={() => onChange({ date: selectedDate!, time })}
              className={cn(
                "rounded-lg border px-2 py-2 text-sm font-medium transition-colors",
                active
                  ? "border-brand-primary bg-brand-primary text-white"
                  : "border-brand-primary/15 bg-white hover:border-brand-primary/40",
              )}
            >
              {time}
            </button>
          );
        })}
      </div>
      {value?.time && (
        <p className="text-sm text-brand-dark/70">
          De {value.time} a {endTime(value.time, durationMin)} aproximadamente.
        </p>
      )}
    </div>
  );
}

function ArrowButton({
  direction,
  disabled,
  onClick,
}: {
  direction: "left" | "right";
  disabled: boolean;
  onClick: () => void;
}) {
  const Icon = direction === "left" ? ChevronLeft : ChevronRight;
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label={direction === "left" ? "Ver días anteriores" : "Ver más días"}
      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-brand-primary/15 bg-white text-brand-primary shadow-sm transition hover:border-brand-primary/40 disabled:cursor-default disabled:opacity-30 disabled:shadow-none"
    >
      <Icon className="h-5 w-5" />
    </button>
  );
}
