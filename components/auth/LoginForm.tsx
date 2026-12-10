"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { authRequest } from "@/lib/api/client";
import { ApiError } from "@/lib/api/errors";
import { Alert, Field, Spinner, inputClass } from "@/components/ui/form";
import PasswordInput from "@/components/auth/PasswordInput";
import Button from "@/components/ui/Button";
import { LIMITS, check } from "@/lib/validation";

type Values = { email: string; password: string };

export default function LoginForm({ next }: { next: string }) {
  const [error, setError] = useState<string | null>(null);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<Values>();

  const onSubmit = async (values: Values) => {
    setError(null);
    try {
      await authRequest("login", values);
      // Recarga completa para que toda la página tome la sesión nueva.
      window.location.assign(next);
    } catch (err) {
      setError(err instanceof ApiError ? err.message : "No se pudo iniciar sesión");
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
      {error && <Alert tone="error">{error}</Alert>}
      <Field label="Correo" htmlFor="email" error={errors.email?.message}>
        <input
          id="email"
          type="email"
          autoComplete="email"
          className={inputClass}
          placeholder="tu@correo.com"
          maxLength={LIMITS.email}
          {...register("email", { validate: check.loginEmail })}
        />
      </Field>
      <Field label="Contraseña" htmlFor="password" error={errors.password?.message}>
        <PasswordInput
          id="password"
          autoComplete="current-password"
          maxLength={LIMITS.password}
          {...register("password", { required: "Escribe tu contraseña" })}
        />
      </Field>
      <Button type="submit" className="w-full" disabled={isSubmitting}>
        {isSubmitting ? <Spinner className="h-4 w-4 text-white" /> : "Iniciar sesión"}
      </Button>
    </form>
  );
}
