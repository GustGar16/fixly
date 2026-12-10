"use client";

import { useMemo, useState } from "react";
import { Bus, Car, CarFront, Truck, type LucideIcon } from "lucide-react";
import { api, useApi } from "@/lib/api/client";
import { ApiError } from "@/lib/api/errors";
import type { BodyType, CatalogModel, Make, Vehicle } from "@/lib/api/types";
import { Alert, Field, Spinner, inputClass } from "@/components/ui/form";
import Combobox, { type ComboOption } from "@/components/ui/Combobox";
import Button from "@/components/ui/Button";
import { cn } from "@/lib/utils";
import { LIMITS, check, oneLine, problem, toPlate } from "@/lib/validation";

const BODY_ICONS: Record<string, LucideIcon> = {
  SEDAN: Car,
  HATCHBACK: Car,
  COUPE: Car,
  SUV: CarFront,
  SUV_3_ROWS: CarFront,
  MINIVAN: Bus,
  PICKUP: Truck,
};

const THIS_YEAR = new Date().getFullYear();
const YEARS = Array.from({ length: THIS_YEAR + 2 - 1980 }, (_, i) => THIS_YEAR + 1 - i);

export default function VehicleForm({
  onSaved,
  onCancel,
  submitLabel = "Guardar auto",
}: {
  onSaved: (vehicle: Vehicle) => void;
  onCancel?: () => void;
  submitLabel?: string;
}) {
  const makes = useApi<Make[]>("/catalog/makes");
  const bodyTypes = useApi<BodyType[]>("/catalog/body-types");

  const [manual, setManual] = useState(false);
  const [makeId, setMakeId] = useState("");
  const [year, setYear] = useState("");
  const [modelId, setModelId] = useState("");
  const [makeText, setMakeText] = useState("");
  const [modelText, setModelText] = useState("");
  const [bodyTypeId, setBodyTypeId] = useState("");
  const [color, setColor] = useState("");
  const [plate, setPlate] = useState("");
  const [nickname, setNickname] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  const modelsPath = makeId ? `/catalog/makes/${makeId}/models${year ? `?year=${year}` : ""}` : null;
  const models = useApi<CatalogModel[]>(modelsPath);
  const selectedModel = useMemo(
    () => models.data?.find((m) => m.id === modelId),
    [models.data, modelId],
  );
  const makeOptions: ComboOption[] = useMemo(
    () => (makes.data ?? []).map((make) => ({ value: make.id, label: make.name })),
    [makes.data],
  );
  const modelOptions: ComboOption[] = useMemo(
    () =>
      (models.data ?? []).map((model) => ({
        value: model.id,
        label: model.name,
        hint: model.size_class.name,
      })),
    [models.data],
  );

  const validate = () => {
    const next: Record<string, string> = {};
    if (manual) {
      const make = problem(check.make, makeText);
      const model = problem(check.model, modelText);
      if (make) next.make_text = make;
      if (model) next.model_text = model;
      if (!bodyTypeId) next.body_type_id = "Elige el tipo de auto";
    } else {
      if (!makeId) next.make = "Elige la marca";
      if (!modelId) next.model = "Elige el modelo";
    }
    if (!year) next.year = "Elige el año";
    const fields = { color: check.color, plate: check.plate, nickname: check.nickname };
    const values = { color, plate, nickname };
    for (const key of Object.keys(fields) as (keyof typeof fields)[]) {
      const message = problem(fields[key], values[key]);
      if (message) next[key] = message;
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const onSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setError(null);
    if (!validate()) return;
    setSaving(true);
    const details = {
      year: Number(year),
      color: oneLine(color) || null,
      plate: plate.trim() || null,
      nickname: oneLine(nickname) || null,
    };
    try {
      const vehicle = await api<Vehicle>("/vehicles", {
        method: "POST",
        body: manual
          ? { ...details, make_text: oneLine(makeText), model_text: oneLine(modelText), body_type_id: bodyTypeId }
          : { ...details, vehicle_model_id: modelId },
      });
      onSaved(vehicle);
    } catch (err) {
      if (err instanceof ApiError && Object.keys(err.fieldErrors).length) setErrors(err.fieldErrors);
      setError(err instanceof ApiError ? err.message : "No se pudo guardar el auto");
    } finally {
      setSaving(false);
    }
  };

  if (makes.loading || bodyTypes.loading) {
    return (
      <div className="flex items-center gap-3 py-8 text-sm text-zelanto-ink/60">
        <Spinner /> Cargando catálogo…
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-5">
      {error && <Alert tone="error">{error}</Alert>}

      {!manual ? (
        <>
          <div className="grid gap-5 sm:grid-cols-2">
            <Field label="Marca" htmlFor="make" error={errors.make}>
              <Combobox
                id="make"
                placeholder="Escribe para buscar"
                options={makeOptions}
                value={makeId || null}
                invalid={Boolean(errors.make)}
                emptyText="No encontramos esa marca"
                onChange={(value) => {
                  setMakeId(value ?? "");
                  setModelId("");
                }}
              />
            </Field>
            <Field label="Año" htmlFor="year" error={errors.year}>
              <select
                id="year"
                className={inputClass}
                value={year}
                onChange={(e) => {
                  setYear(e.target.value);
                  setModelId("");
                }}
              >
                <option value="">Elige el año</option>
                {YEARS.map((y) => (
                  <option key={y} value={y}>
                    {y}
                  </option>
                ))}
              </select>
            </Field>
          </div>
          <Field
            label="Modelo"
            htmlFor="model"
            error={errors.model}
            hint={
              selectedModel
                ? `Tamaño para el precio: ${selectedModel.size_class.name}`
                : makeId && !models.loading && models.data?.length === 0
                  ? "No encontramos modelos de esa marca para ese año. Puedes capturarlo a mano."
                  : undefined
            }
          >
            <Combobox
              id="model"
              placeholder={makeId ? (models.loading ? "Cargando…" : "Escribe para buscar") : "Primero elige la marca"}
              options={modelOptions}
              value={modelId || null}
              disabled={!makeId || models.loading}
              invalid={Boolean(errors.model)}
              emptyText="No encontramos ese modelo"
              onChange={(value) => setModelId(value ?? "")}
            />
          </Field>
          <button
            type="button"
            onClick={() => setManual(true)}
            className="text-sm font-medium text-zelanto-navy hover:underline"
          >
            No encuentro mi auto, lo escribo yo
          </button>
        </>
      ) : (
        <>
          <div className="grid gap-5 sm:grid-cols-3">
            <Field label="Marca" htmlFor="make_text" error={errors.make_text}>
              <input id="make_text" maxLength={LIMITS.make} className={inputClass} value={makeText} onChange={(e) => setMakeText(e.target.value)} />
            </Field>
            <Field label="Modelo" htmlFor="model_text" error={errors.model_text}>
              <input id="model_text" maxLength={LIMITS.model} className={inputClass} value={modelText} onChange={(e) => setModelText(e.target.value)} />
            </Field>
            <Field label="Año" htmlFor="year_manual" error={errors.year}>
              <select id="year_manual" className={inputClass} value={year} onChange={(e) => setYear(e.target.value)}>
                <option value="">Elige el año</option>
                {YEARS.map((y) => (
                  <option key={y} value={y}>
                    {y}
                  </option>
                ))}
              </select>
            </Field>
          </div>
          <div>
            <p className="text-sm font-medium mb-2">¿Qué tipo de auto es?</p>
            <div className="grid gap-3 grid-cols-2 sm:grid-cols-3">
              {bodyTypes.data?.map((type) => {
                const Icon = BODY_ICONS[type.code] ?? Car;
                const selected = bodyTypeId === type.id;
                return (
                  <button
                    key={type.id}
                    type="button"
                    onClick={() => setBodyTypeId(type.id)}
                    aria-pressed={selected}
                    className={cn(
                      "flex flex-col items-start gap-1 rounded-xl border p-3 text-left transition-colors",
                      selected
                        ? "border-zelanto-navy bg-zelanto-navy/5 ring-2 ring-zelanto-navy/20"
                        : "border-zelanto-navy/15 hover:border-zelanto-navy/40",
                    )}
                  >
                    <Icon className="h-5 w-5 text-zelanto-navy" strokeWidth={1.75} />
                    <span className="text-sm font-medium">{type.name}</span>
                    {type.example_models && (
                      <span className="text-xs text-zelanto-ink/55">Como {type.example_models}</span>
                    )}
                  </button>
                );
              })}
            </div>
            {errors.body_type_id && <p className="mt-1.5 text-xs text-red-600">{errors.body_type_id}</p>}
          </div>
          <button
            type="button"
            onClick={() => setManual(false)}
            className="text-sm font-medium text-zelanto-navy hover:underline"
          >
            Mejor lo busco en el catálogo
          </button>
        </>
      )}

      <div className="grid gap-5 sm:grid-cols-3">
        <Field label="Color" htmlFor="color" optional error={errors.color}>
          <input id="color" maxLength={LIMITS.color} className={inputClass} placeholder="Blanco" value={color} onChange={(e) => setColor(e.target.value)} />
        </Field>
        <Field label="Placas" htmlFor="plate" optional error={errors.plate}>
          <input
            id="plate"
            autoComplete="off"
            className={`${inputClass} uppercase`}
            placeholder="ABC-123-D"
            value={plate}
            onChange={(e) => setPlate(toPlate(e.target.value))}
          />
        </Field>
        <Field label="Apodo" htmlFor="nickname" optional hint="Ej. “El de Juan”" error={errors.nickname}>
          <input id="nickname" maxLength={LIMITS.nickname} className={inputClass} value={nickname} onChange={(e) => setNickname(e.target.value)} />
        </Field>
      </div>

      <div className="flex flex-col-reverse sm:flex-row gap-3 sm:justify-end">
        {onCancel && (
          <Button type="button" variant="ghost" onClick={onCancel}>
            Cancelar
          </Button>
        )}
        <Button type="submit" disabled={saving}>
          {saving ? <Spinner className="h-4 w-4 text-white" /> : submitLabel}
        </Button>
      </div>
    </form>
  );
}
