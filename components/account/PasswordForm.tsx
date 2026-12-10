"use client";

/** Cambio de contraseña. Al cambiarla se cierran las sesiones de los demás dispositivos. */
import { useState } from "react";
import { useForm } from "react-hook-form";
import { api } from "@/lib/api/client";
import { ApiError } from "@/lib/api/errors";
import { Alert, Field, Spinner } from "@/components/ui/form";
import PasswordInput from "@/components/auth/PasswordInput";
import Button from "@/components/ui/Button";

type Values = { current_password: string; new_password: string; confirm_password: string };

export default function PasswordForm() {
  const [error, setError] = useState<string | null>(null);
  const [done, setDone] = useState(false);
  const {
    register,
    handleSubmit,
    reset,
    getValues,
    setError: setFieldError,
    formState: { errors, isSubmitting },
  } = useForm<Values>();

  const onSubmit = async (values: Values) => {
    setError(null);
    setDone(false);
    try {
      await api("/auth/change-password", {
        method: "POST",
        body: { current_password: values.current_password, new_password: values.new_password },
      });
      reset({ current_password: "", new_password: "", confirm_password: "" });
      setDone(true);
    } catch (err) {
      if (err instanceof ApiError && err.status === 400 && /actual/i.test(err.message)) {
        setFieldError("current_password", { message: err.message });
      } else if (err instanceof ApiError && err.fieldErrors.new_password) {
        setFieldError("new_password", { message: "Mínimo 8 caracteres" });
      } else {
        setError(err instanceof ApiError ? err.message : "No se pudo cambiar la contraseña");
      }
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
      {error && <Alert tone="error">{error}</Alert>}
      {done && (
        <Alert tone="success" title="Cambiamos tu contraseña">
          Cerramos tu sesión en los demás dispositivos; en este sigues dentro.
        </Alert>
      )}
      <Field label="Contraseña actual" htmlFor="current_password" error={errors.current_password?.message}>
        <PasswordInput
          id="current_password"
          autoComplete="current-password"
          maxLength={128}
          {...register("current_password", { required: "Escribe tu contraseña actual" })}
        />
      </Field>
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Contraseña nueva" htmlFor="new_password" error={errors.new_password?.message} hint="Mínimo 8 caracteres.">
          <PasswordInput
            id="new_password"
            autoComplete="new-password"
            maxLength={128}
            {...register("new_password", {
              required: "Escribe la contraseña nueva",
              minLength: { value: 8, message: "Mínimo 8 caracteres" },
              maxLength: { value: 128, message: "Máximo 128 caracteres" },
            })}
          />
        </Field>
        <Field label="Repite la contraseña nueva" htmlFor="confirm_password" error={errors.confirm_password?.message}>
          <PasswordInput
            id="confirm_password"
            autoComplete="new-password"
            maxLength={128}
            {...register("confirm_password", {
              validate: (v) => v === getValues("new_password") || "No coincide con la contraseña nueva",
            })}
          />
        </Field>
      </div>
      <div className="flex justify-end">
        <Button type="submit" variant="secondary" disabled={isSubmitting}>
          {isSubmitting ? <Spinner className="h-4 w-4" /> : "Cambiar contraseña"}
        </Button>
      </div>
    </form>
  );
}
