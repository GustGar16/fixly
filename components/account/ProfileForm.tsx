"use client";

/**
 * Datos personales: nombre y celular. El correo se muestra pero no se cambia aquí
 * (es el usuario para entrar). Al guardar, el proxy actualiza la cookie del nombre y
 * router.refresh() vuelve a pintar el saludo de la cuenta.
 */
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { CheckCircle2 } from "lucide-react";
import { api, useApi } from "@/lib/api/client";
import { ApiError } from "@/lib/api/errors";
import type { User } from "@/lib/api/types";
import { LIMITS, capitalizeName, capitalizedOnBlur, check, filtered, phoneDigits, toPhone } from "@/lib/validation";
import { Alert, Field, LoadingBlock, Spinner, inputClass } from "@/components/ui/form";
import Button from "@/components/ui/Button";

type Values = { name: string; phone: string };

export default function ProfileForm() {
  const router = useRouter();
  const { data: user, loading, error: loadError, setData } = useApi<User>("/auth/me");
  const [error, setError] = useState<string | null>(null);
  const [saved, setSaved] = useState(false);
  const {
    register,
    handleSubmit,
    reset,
    setError: setFieldError,
    formState: { errors, isSubmitting, isDirty },
  } = useForm<Values>({ defaultValues: { name: "", phone: "" } });

  useEffect(() => {
    if (user) reset({ name: user.name, phone: phoneDigits(user.phone) });
  }, [user, reset]);

  if (loading && !user) return <LoadingBlock />;
  if (loadError) return <Alert tone="error">{loadError.message}</Alert>;

  const onSubmit = async (values: Values) => {
    setError(null);
    setSaved(false);
    try {
      const updated = await api<User>("/auth/me", {
        method: "PATCH",
        body: { name: capitalizeName(values.name), phone: values.phone.trim() },
      });
      setData(updated);
      setSaved(true);
      router.refresh();
    } catch (err) {
      if (err instanceof ApiError) {
        const fields = Object.entries(err.fieldErrors).filter(([f]) => f === "name" || f === "phone");
        fields.forEach(([field, message]) => setFieldError(field as keyof Values, { message }));
        if (!fields.length) setError(err.message);
      } else setError("No se pudieron guardar tus datos");
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
      {error && <Alert tone="error">{error}</Alert>}
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Nombre" htmlFor="name" error={errors.name?.message}>
          <input
            id="name"
            autoComplete="name"
            maxLength={LIMITS.name}
            className={inputClass}
            {...capitalizedOnBlur(register("name", { validate: check.personName }))}
          />
        </Field>
        <Field label="Celular" htmlFor="phone" error={errors.phone?.message} hint="10 dígitos. Lo usamos para coordinar tus visitas.">
          <input
            id="phone"
            type="tel"
            autoComplete="tel-national"
            inputMode="numeric"
            className={inputClass}
            placeholder="5512345678"
            {...filtered(register("phone", { validate: check.phone }), toPhone)}
          />
        </Field>
      </div>
      <Field label="Correo" htmlFor="email" hint="Es con el que entras. Si necesitas cambiarlo, escríbenos por WhatsApp.">
        <input id="email" type="email" readOnly value={user?.email ?? ""} className={`${inputClass} bg-zelanto-mist text-zelanto-ink/70`} />
      </Field>
      <div className="flex flex-col-reverse items-stretch gap-3 sm:flex-row sm:items-center sm:justify-end">
        {saved && !isDirty && (
          <p className="inline-flex items-center gap-2 text-sm text-emerald-700" role="status">
            <CheckCircle2 className="h-4 w-4" aria-hidden /> Guardamos tus datos.
          </p>
        )}
        <Button type="submit" disabled={isSubmitting || !isDirty}>
          {isSubmitting ? <Spinner className="h-4 w-4" /> : "Guardar cambios"}
        </Button>
      </div>
    </form>
  );
}
