"use client";

/**
 * Alta o edición de una dirección (con `address`, la edita). El cliente escribe el
 * código postal y se llenan solos el estado, la alcaldía o municipio y la lista de
 * colonias (catálogo de SEPOMEX); solo captura calle y números. Alcaldía y estado son
 * siempre de solo lectura: si el código no está en el catálogo, no se puede guardar
 * (casi siempre está mal escrito; si no, se pide por WhatsApp que lo demos de alta).
 * El backend es la fuente de verdad: con el CP vuelve a tomar municipio y estado del
 * catálogo y verifica la colonia. Las reglas de cada campo están en lib/validation.ts.
 */
import { useEffect, useMemo, useRef, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { CheckCircle2 } from "lucide-react";
import { api } from "@/lib/api/client";
import { ApiError } from "@/lib/api/errors";
import type { Address, LocationType, PostalCodeInfo } from "@/lib/api/types";
import { LOCATION_LABELS } from "@/lib/format";
import { Alert, Field, Spinner, inputClass } from "@/components/ui/form";
import Combobox, { type ComboOption } from "@/components/ui/Combobox";
import Button from "@/components/ui/Button";
import { cn } from "@/lib/utils";
import { whatsappLink } from "@/lib/site";
import { LIMITS, check, filtered, oneLine, toPostalCode } from "@/lib/validation";

type YesNo = "" | "yes" | "no";

type Values = {
  alias: string;
  postal_code: string;
  neighborhood: string;
  street: string;
  ext_number: string;
  int_number: string;
  municipality: string;
  state: string;
  reference_notes: string;
  location_type: LocationType | "";
  has_water_access: YesNo;
  has_power_access: YesNo;
};

type Lookup =
  | { status: "idle" }
  | { status: "loading" }
  | { status: "found"; info: PostalCodeInfo }
  | { status: "not_found" }
  | { status: "error" };

const toBool = (value: YesNo) => (value === "" ? null : value === "yes");
const fromBool = (value: boolean | null): YesNo => (value === null ? "" : value ? "yes" : "no");

function valuesOf(address?: Address): Partial<Values> {
  if (!address) {
    return {
      postal_code: "",
      neighborhood: "",
      municipality: "",
      state: "",
      location_type: "",
      has_water_access: "",
      has_power_access: "",
    };
  }
  return {
    alias: address.alias ?? "",
    postal_code: address.postal_code,
    neighborhood: address.neighborhood,
    street: address.street,
    ext_number: address.ext_number,
    int_number: address.int_number ?? "",
    municipality: address.municipality,
    state: address.state,
    reference_notes: address.reference_notes ?? "",
    location_type: address.location_type ?? "",
    has_water_access: fromBool(address.has_water_access),
    has_power_access: fromBool(address.has_power_access),
  };
}
const orNull = (value: string) => oneLine(value) || null;
const NOT_FOUND = "No encontramos ese código postal. Revísalo; si es correcto, escríbenos por WhatsApp y lo damos de alta.";

export default function AddressForm({
  address,
  onSaved,
  onCancel,
  submitLabel = "Guardar dirección",
}: {
  /** Dirección a editar; sin ella, el formulario da de alta una nueva. */
  address?: Address;
  onSaved: (address: Address) => void;
  onCancel?: () => void;
  submitLabel?: string;
}) {
  const [error, setError] = useState<string | null>(null);
  const [lookup, setLookup] = useState<Lookup>({ status: "idle" });
  const [attempt, setAttempt] = useState(0); // "Reintentar" vuelve a consultar el CP
  const latestPostalCode = useRef("");
  const {
    register,
    handleSubmit,
    control,
    watch,
    setValue,
    getValues,
    clearErrors,
    setError: setFieldError,
    formState: { errors, isSubmitting, dirtyFields },
  } = useForm<Values>({ defaultValues: valuesOf(address) });

  const postalCode = watch("postal_code");

  // Al completar los 5 dígitos se consulta el catálogo de códigos postales.
  useEffect(() => {
    const code = (postalCode ?? "").trim();
    if (!/^\d{5}$/.test(code)) {
      latestPostalCode.current = "";
      setLookup({ status: "idle" });
      return;
    }
    latestPostalCode.current = code;
    setLookup({ status: "loading" });
    api<PostalCodeInfo>(`/catalog/postal-codes/${code}`)
      .then((info) => {
        if (latestPostalCode.current !== code) return;
        setLookup({ status: "found", info });
        setValue("state", info.state);
        setValue("municipality", info.municipality);
        // Si la colonia escrita es de este código (p. ej. al editar), se conserva.
        const current = (getValues("neighborhood") ?? "").trim();
        const keep = current && (code === address?.postal_code || info.settlements.some((s) => s.name === current));
        setValue("neighborhood", keep ? current : info.settlements.length === 1 ? info.settlements[0].name : "");
        clearErrors(["postal_code"]);
      })
      .catch((err) => {
        if (latestPostalCode.current !== code) return;
        setLookup(err instanceof ApiError && err.status === 404 ? { status: "not_found" } : { status: "error" });
        if (code === address?.postal_code) return; // al editar, se quedan los datos guardados
        setValue("neighborhood", "");
        setValue("municipality", "");
        setValue("state", "");
      });
  }, [postalCode, attempt, setValue, getValues, clearErrors, address?.postal_code]);

  const found = lookup.status === "found" ? lookup.info : null;
  // Al editar sin tocar CP ni colonia no se vuelven a mandar: así se puede cambiar la
  // calle de una dirección vieja aunque su CP ya no esté en el catálogo.
  const locationChanged = !address || Boolean(dirtyFields.postal_code || dirtyFields.neighborhood);
  const neighborhoodOptions: ComboOption[] = useMemo(
    () => (found?.settlements ?? []).map((s) => ({ value: s.name, label: s.name, hint: s.type })),
    [found],
  );

  const onSubmit = async (values: Values) => {
    setError(null);
    if (locationChanged && !found) {
      setFieldError("postal_code", {
        message: lookup.status === "not_found" ? NOT_FOUND : "Espera a que carguemos tu colonia, alcaldía y estado.",
      });
      return;
    }
    try {
      const saved = await api<Address>(address ? `/addresses/${address.id}` : "/addresses", {
        method: address ? "PATCH" : "POST",
        body: {
          alias: orNull(values.alias),
          street: oneLine(values.street),
          ext_number: oneLine(values.ext_number),
          int_number: orNull(values.int_number),
          // Alcaldía y estado no se mandan: el backend los toma del catálogo con el CP.
          ...(locationChanged && {
            postal_code: values.postal_code.trim(),
            neighborhood: oneLine(values.neighborhood),
          }),
          reference_notes: values.reference_notes.trim() || null,
          location_type: values.location_type || null,
          has_water_access: toBool(values.has_water_access),
          has_power_access: toBool(values.has_power_access),
        },
      });
      onSaved(saved);
    } catch (err) {
      if (err instanceof ApiError) {
        const fields = Object.entries(err.fieldErrors) as [keyof Values, string][];
        fields.forEach(([field, message]) => setFieldError(field, { message }));
        if (!fields.length) setError(err.message);
      } else setError("No se pudo guardar la dirección");
    }
  };

  const readOnlyClass = cn(inputClass, "bg-zelanto-mist text-zelanto-ink/70 cursor-default");

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
      {error && <Alert tone="error">{error}</Alert>}

      <div className="grid gap-5 sm:grid-cols-[1fr_2fr]">
        <Field
          label="Código postal"
          htmlFor="postal_code"
          error={errors.postal_code?.message ?? (lookup.status === "not_found" ? NOT_FOUND : undefined)}
          hint={lookup.status === "idle" ? "Con él llenamos colonia, alcaldía y estado." : undefined}
        >
          <div className="relative">
            <input
              id="postal_code"
              inputMode="numeric"
              autoComplete="postal-code"
              className={cn(inputClass, "pr-10 tracking-widest")}
              placeholder="03100"
              aria-invalid={Boolean(errors.postal_code) || lookup.status === "not_found"}
              {...filtered(register("postal_code", { validate: check.postalCode }), toPostalCode)}
            />
            <span className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-3">
              {lookup.status === "loading" && <Spinner className="h-4 w-4" />}
              {lookup.status === "found" && <CheckCircle2 className="h-4 w-4 text-emerald-600" />}
            </span>
          </div>
        </Field>

        <Field label="Colonia" htmlFor="neighborhood" error={errors.neighborhood?.message}>
          <Controller
            name="neighborhood"
            control={control}
            rules={{ validate: check.neighborhood }}
            render={({ field }) => (
              <Combobox
                id="neighborhood"
                options={neighborhoodOptions}
                value={field.value || null}
                onChange={(value) => field.onChange(value ?? "")}
                disabled={!found}
                allowCustom
                invalid={Boolean(errors.neighborhood)}
                placeholder={found ? "Escribe para buscar tu colonia" : "Primero escribe el código postal"}
                emptyText="No está en la lista; escríbela y elige “Usar…”"
              />
            )}
          />
        </Field>
      </div>

      {lookup.status === "not_found" && (
        <p className="-mt-2 text-sm">
          <a
            href={whatsappLink(`Hola, quiero registrar una dirección con el código postal ${postalCode} y no aparece.`)}
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-zelanto-navy underline underline-offset-2"
          >
            Escríbenos por WhatsApp
          </a>
        </p>
      )}
      {lookup.status === "error" && (
        <Alert tone="warning">
          No pudimos consultar el código postal.{" "}
          <button type="button" onClick={() => setAttempt((n) => n + 1)} className="font-medium underline underline-offset-2">
            Reintentar
          </button>
        </Alert>
      )}

      <div className="grid gap-5 sm:grid-cols-[3fr_2fr_2fr]">
        <Field label="Calle" htmlFor="street" error={errors.street?.message}>
          <input
            id="street"
            autoComplete="address-line1"
            maxLength={LIMITS.street}
            className={inputClass}
            {...register("street", { validate: check.street })}
          />
        </Field>
        <Field label="Núm. exterior" htmlFor="ext_number" error={errors.ext_number?.message}>
          <input
            id="ext_number"
            maxLength={LIMITS.number}
            className={inputClass}
            placeholder="12-B o S/N"
            {...register("ext_number", { validate: check.extNumber })}
          />
        </Field>
        <Field label="Núm. interior" htmlFor="int_number" optional error={errors.int_number?.message}>
          <input id="int_number" maxLength={LIMITS.number} className={inputClass} {...register("int_number", { validate: check.intNumber })} />
        </Field>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        {/* Siempre de solo lectura: salen del catálogo con el código postal. */}
        <Field label="Alcaldía o municipio" htmlFor="municipality">
          <input
            id="municipality"
            readOnly
            tabIndex={-1}
            className={readOnlyClass}
            placeholder="Se llena con el código postal"
            {...register("municipality")}
          />
        </Field>
        <Field label="Estado" htmlFor="state">
          <input
            id="state"
            readOnly
            tabIndex={-1}
            className={readOnlyClass}
            placeholder="Se llena con el código postal"
            {...register("state")}
          />
        </Field>
      </div>

      <Field label="¿Cómo la llamas?" htmlFor="alias" optional hint="Por ejemplo: Casa, Oficina" error={errors.alias?.message}>
        <input id="alias" maxLength={LIMITS.alias} className={inputClass} placeholder="Casa" {...register("alias", { validate: check.alias })} />
      </Field>

      <div className="rounded-xl bg-zelanto-mist p-4 space-y-5">
        <p className="text-sm font-medium text-zelanto-navy">Para que el colaborador llegue preparado</p>
        <Field label="¿Dónde estará el auto?" htmlFor="location_type" optional>
          <select id="location_type" className={inputClass} {...register("location_type")}>
            <option value="">Sin especificar</option>
            {(Object.keys(LOCATION_LABELS) as LocationType[]).map((key) => (
              <option key={key} value={key}>
                {LOCATION_LABELS[key]}
              </option>
            ))}
          </select>
        </Field>
        <div className="grid gap-5 sm:grid-cols-2">
          <Field label="¿Hay toma de agua?" htmlFor="water" optional>
            <select id="water" className={inputClass} {...register("has_water_access")}>
              <option value="">No sé</option>
              <option value="yes">Sí</option>
              <option value="no">No</option>
            </select>
          </Field>
          <Field label="¿Hay contacto eléctrico?" htmlFor="power" optional>
            <select id="power" className={inputClass} {...register("has_power_access")}>
              <option value="">No sé</option>
              <option value="yes">Sí</option>
              <option value="no">No</option>
            </select>
          </Field>
        </div>
        <Field
          label="Referencias"
          htmlFor="reference_notes"
          optional
          hint="Caseta, a quién preguntar, color del portón…"
          error={errors.reference_notes?.message}
        >
          <textarea
            id="reference_notes"
            rows={2}
            maxLength={LIMITS.references}
            className={inputClass}
            {...register("reference_notes", { validate: check.references })}
          />
        </Field>
      </div>

      <div className="flex flex-col-reverse sm:flex-row gap-3 sm:justify-end">
        {onCancel && (
          <Button type="button" variant="ghost" onClick={onCancel}>
            Cancelar
          </Button>
        )}
        <Button type="submit" disabled={isSubmitting}>
          {isSubmitting ? <Spinner className="h-4 w-4 text-white" /> : submitLabel}
        </Button>
      </div>
    </form>
  );
}
