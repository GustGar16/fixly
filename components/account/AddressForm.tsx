"use client";

/**
 * Alta de dirección. El cliente escribe el código postal y se llenan solos el
 * estado, la alcaldía o municipio y la lista de colonias (catálogo de SEPOMEX);
 * solo captura calle y números. Si el código no está en el catálogo, puede
 * escribir los datos a mano. El backend es la fuente de verdad: con el CP vuelve a
 * tomar municipio y estado del catálogo y verifica la colonia.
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
const orNull = (value: string) => value.trim() || null;

export default function AddressForm({
  onSaved,
  onCancel,
  submitLabel = "Guardar dirección",
}: {
  onSaved: (address: Address) => void;
  onCancel?: () => void;
  submitLabel?: string;
}) {
  const [error, setError] = useState<string | null>(null);
  const [lookup, setLookup] = useState<Lookup>({ status: "idle" });
  const latestPostalCode = useRef("");
  const {
    register,
    handleSubmit,
    control,
    watch,
    setValue,
    clearErrors,
    setError: setFieldError,
    formState: { errors, isSubmitting },
  } = useForm<Values>({
    defaultValues: {
      postal_code: "",
      neighborhood: "",
      municipality: "",
      state: "",
      location_type: "",
      has_water_access: "",
      has_power_access: "",
    },
  });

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
        setValue("neighborhood", info.settlements.length === 1 ? info.settlements[0].name : "");
        clearErrors(["state", "municipality", "postal_code"]);
      })
      .catch((err) => {
        if (latestPostalCode.current !== code) return;
        setLookup(err instanceof ApiError && err.status === 404 ? { status: "not_found" } : { status: "error" });
        setValue("neighborhood", "");
        setValue("municipality", "");
        setValue("state", "");
      });
  }, [postalCode, setValue, clearErrors]);

  const found = lookup.status === "found" ? lookup.info : null;
  const manual = lookup.status === "not_found" || lookup.status === "error";
  const neighborhoodOptions: ComboOption[] = useMemo(
    () => (found?.settlements ?? []).map((s) => ({ value: s.name, label: s.name, hint: s.type })),
    [found],
  );

  const onSubmit = async (values: Values) => {
    setError(null);
    try {
      const address = await api<Address>("/addresses", {
        method: "POST",
        body: {
          alias: orNull(values.alias),
          street: values.street.trim(),
          ext_number: values.ext_number.trim(),
          int_number: orNull(values.int_number),
          postal_code: values.postal_code.trim(),
          neighborhood: values.neighborhood.trim(),
          // Con un CP del catálogo, el backend pone municipio y estado; solo se mandan a mano.
          municipality: manual ? values.municipality.trim() : null,
          state: manual ? values.state.trim() : null,
          reference_notes: orNull(values.reference_notes),
          location_type: values.location_type || null,
          has_water_access: toBool(values.has_water_access),
          has_power_access: toBool(values.has_power_access),
        },
      });
      onSaved(address);
    } catch (err) {
      if (err instanceof ApiError) {
        const fields = Object.entries(err.fieldErrors) as [keyof Values, string][];
        fields.forEach(([field, message]) => setFieldError(field, { message }));
        if (!fields.length) setError(err.message);
      } else setError("No se pudo guardar la dirección");
    }
  };

  const required = (message: string) => ({
    required: message,
    validate: (v: string) => v.trim().length > 0 || message,
  });

  const autoFilled = cn(inputClass, found && "bg-zelanto-mist text-zelanto-ink/70");

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
      {error && <Alert tone="error">{error}</Alert>}

      <div className="grid gap-5 sm:grid-cols-[1fr_2fr]">
        <Field
          label="Código postal"
          htmlFor="postal_code"
          error={errors.postal_code?.message}
          hint={lookup.status === "idle" ? "Con él llenamos colonia, alcaldía y estado." : undefined}
        >
          <div className="relative">
            <input
              id="postal_code"
              inputMode="numeric"
              autoComplete="postal-code"
              maxLength={5}
              className={cn(inputClass, "pr-10 tracking-widest")}
              placeholder="03100"
              {...register("postal_code", {
                required: "Escribe el código postal",
                pattern: { value: /^\d{5}$/, message: "Son 5 dígitos" },
              })}
            />
            <span className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-3">
              {lookup.status === "loading" && <Spinner className="h-4 w-4" />}
              {lookup.status === "found" && <CheckCircle2 className="h-4 w-4 text-emerald-600" />}
            </span>
          </div>
        </Field>

        <Field label="Colonia" htmlFor="neighborhood" error={errors.neighborhood?.message}>
          {manual ? (
            <input id="neighborhood" className={inputClass} {...register("neighborhood", required("Escribe la colonia"))} />
          ) : (
            <Controller
              name="neighborhood"
              control={control}
              rules={{ validate: (v) => (v ?? "").trim().length > 0 || "Elige tu colonia" }}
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
          )}
        </Field>
      </div>

      {manual && (
        <Alert tone="warning">
          {lookup.status === "not_found"
            ? "No encontramos ese código postal. Revísalo o escribe tu colonia, alcaldía y estado."
            : "No pudimos consultar el código postal. Escribe tu colonia, alcaldía y estado."}
        </Alert>
      )}

      <div className="grid gap-5 sm:grid-cols-[2fr_1fr_1fr]">
        <Field label="Calle" htmlFor="street" error={errors.street?.message}>
          <input id="street" autoComplete="address-line1" className={inputClass} {...register("street", required("Escribe la calle"))} />
        </Field>
        <Field label="Núm. exterior" htmlFor="ext_number" error={errors.ext_number?.message}>
          <input id="ext_number" className={inputClass} {...register("ext_number", required("Falta el número"))} />
        </Field>
        <Field label="Núm. interior" htmlFor="int_number" optional>
          <input id="int_number" className={inputClass} {...register("int_number")} />
        </Field>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Alcaldía o municipio" htmlFor="municipality" error={errors.municipality?.message}>
          <input
            id="municipality"
            readOnly={Boolean(found)}
            tabIndex={found ? -1 : undefined}
            className={autoFilled}
            placeholder={manual ? "" : "Se llena con el código postal"}
            {...register("municipality", required("Escribe la alcaldía o municipio"))}
          />
        </Field>
        <Field label="Estado" htmlFor="state" error={errors.state?.message}>
          <input
            id="state"
            readOnly={Boolean(found)}
            tabIndex={found ? -1 : undefined}
            className={autoFilled}
            placeholder={manual ? "" : "Se llena con el código postal"}
            {...register("state", required("Escribe el estado"))}
          />
        </Field>
      </div>

      <Field label="¿Cómo la llamas?" htmlFor="alias" optional hint="Por ejemplo: Casa, Oficina">
        <input id="alias" className={inputClass} placeholder="Casa" {...register("alias")} />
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
        <Field label="Referencias" htmlFor="reference_notes" optional hint="Caseta, a quién preguntar, color del portón…">
          <textarea id="reference_notes" rows={2} className={inputClass} {...register("reference_notes")} />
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
