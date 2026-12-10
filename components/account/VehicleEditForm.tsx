"use client";

/**
 * Edición de un auto registrado. Marca, modelo y tamaño no se cambian porque definen el
 * precio (el backend tampoco lo permite); para eso se elimina y se registra de nuevo.
 */
import { useState } from "react";
import { api } from "@/lib/api/client";
import { ApiError } from "@/lib/api/errors";
import type { Vehicle } from "@/lib/api/types";
import { Alert, Field, Spinner, inputClass } from "@/components/ui/form";
import Button from "@/components/ui/Button";
import { LIMITS, check, oneLine, problem, toPlate } from "@/lib/validation";

const THIS_YEAR = new Date().getFullYear();
const YEARS = Array.from({ length: THIS_YEAR + 2 - 1980 }, (_, i) => THIS_YEAR + 1 - i);

export default function VehicleEditForm({
  vehicle,
  onSaved,
  onCancel,
}: {
  vehicle: Vehicle;
  onSaved: (vehicle: Vehicle) => void;
  onCancel: () => void;
}) {
  const [year, setYear] = useState(vehicle.year ? String(vehicle.year) : "");
  const [color, setColor] = useState(vehicle.color ?? "");
  const [plate, setPlate] = useState(vehicle.plate ?? "");
  const [nickname, setNickname] = useState(vehicle.nickname ?? "");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  const onSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setError(null);
    const next: Record<string, string> = {};
    if (!year) next.year = "Elige el año";
    const fields = { color: check.color, plate: check.plate, nickname: check.nickname };
    const values = { color, plate, nickname };
    for (const key of Object.keys(fields) as (keyof typeof fields)[]) {
      const message = problem(fields[key], values[key]);
      if (message) next[key] = message;
    }
    setErrors(next);
    if (Object.keys(next).length) return;
    setSaving(true);
    try {
      const updated = await api<Vehicle>(`/vehicles/${vehicle.id}`, {
        method: "PATCH",
        body: {
          year: Number(year),
          color: oneLine(color) || null,
          plate: plate.trim() || null,
          nickname: oneLine(nickname) || null,
        },
      });
      onSaved(updated);
    } catch (err) {
      if (err instanceof ApiError && Object.keys(err.fieldErrors).length) setErrors(err.fieldErrors);
      setError(err instanceof ApiError ? err.message : "No se pudo guardar el auto");
    } finally {
      setSaving(false);
    }
  };

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-5">
      {error && <Alert tone="error">{error}</Alert>}
      <div>
        <p className="font-semibold text-zelanto-navy">
          {vehicle.make_name} {vehicle.model_name}
        </p>
        <p className="mt-1 text-sm text-zelanto-ink/60">
          Tamaño para el precio: {vehicle.size_class.name}. La marca y el modelo no se cambian; si no son
          correctos, elimina el auto y regístralo de nuevo.
        </p>
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Año" htmlFor={`year-${vehicle.id}`} error={errors.year}>
          <select id={`year-${vehicle.id}`} className={inputClass} value={year} onChange={(e) => setYear(e.target.value)}>
            <option value="">Elige el año</option>
            {YEARS.map((y) => (
              <option key={y} value={y}>
                {y}
              </option>
            ))}
          </select>
        </Field>
        <Field label="Color" htmlFor={`color-${vehicle.id}`} optional error={errors.color}>
          <input id={`color-${vehicle.id}`} maxLength={LIMITS.color} className={inputClass} value={color} onChange={(e) => setColor(e.target.value)} />
        </Field>
        <Field label="Placas" htmlFor={`plate-${vehicle.id}`} optional error={errors.plate}>
          <input
            id={`plate-${vehicle.id}`}
            autoComplete="off"
            className={`${inputClass} uppercase`}
            value={plate}
            onChange={(e) => setPlate(toPlate(e.target.value))}
          />
        </Field>
        <Field label="Apodo" htmlFor={`nickname-${vehicle.id}`} optional hint="Ej. “El de Juan”" error={errors.nickname}>
          <input id={`nickname-${vehicle.id}`} maxLength={LIMITS.nickname} className={inputClass} value={nickname} onChange={(e) => setNickname(e.target.value)} />
        </Field>
      </div>
      <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
        <Button type="button" variant="ghost" onClick={onCancel}>
          Cancelar
        </Button>
        <Button type="submit" disabled={saving}>
          {saving ? <Spinner className="h-4 w-4" /> : "Guardar cambios"}
        </Button>
      </div>
    </form>
  );
}
