"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { authRequest } from "@/lib/api/client";
import { ApiError } from "@/lib/api/errors";
import { Alert, Field, Spinner, inputClass } from "@/components/ui/form";
import PasswordInput from "@/components/auth/PasswordInput";
import Button from "@/components/ui/Button";

type Values = {
  name: string;
  email: string;
  phone: string;
  password: string;
  referral_code_used: string;
};

export default function RegisterForm({ next, referralCode }: { next: string; referralCode?: string }) {
  const [error, setError] = useState<string | null>(null);
  const {
    register,
    handleSubmit,
    setError: setFieldError,
    formState: { errors, isSubmitting },
  } = useForm<Values>({ defaultValues: { referral_code_used: referralCode ?? "" } });

  const onSubmit = async (values: Values) => {
    setError(null);
    try {
      await authRequest("register", values);
      window.location.assign(next);
    } catch (err) {
      if (err instanceof ApiError) {
        const fields = Object.entries(err.fieldErrors) as [keyof Values, string][];
        fields.forEach(([field, message]) => setFieldError(field, { message }));
        if (!fields.length) setError(err.message);
      } else {
        setError("No se pudo crear la cuenta");
      }
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
      {error && <Alert tone="error">{error}</Alert>}
      <Field label="Nombre completo" htmlFor="name" error={errors.name?.message}>
        <input
          id="name"
          autoComplete="name"
          className={inputClass}
          placeholder="Tu nombre"
          {...register("name", {
            required: "Escribe tu nombre",
            minLength: { value: 2, message: "Nombre muy corto" },
          })}
        />
      </Field>
      <Field label="Correo" htmlFor="email" error={errors.email?.message}>
        <input
          id="email"
          type="email"
          autoComplete="email"
          className={inputClass}
          placeholder="tu@correo.com"
          {...register("email", {
            required: "Escribe tu correo",
            pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: "Correo inválido" },
          })}
        />
      </Field>
      <Field
        label="Celular"
        htmlFor="phone"
        error={errors.phone?.message}
        hint="10 dígitos. Lo usamos para coordinar tu servicio y, más adelante, para proteger tu cuenta."
      >
        <input
          id="phone"
          type="tel"
          autoComplete="tel"
          inputMode="tel"
          className={inputClass}
          placeholder="55 1234 5678"
          {...register("phone", {
            required: "Escribe tu celular",
            validate: (value) => {
              const digits = value.replace(/\D/g, "").replace(/^52(1)?/, "");
              return digits.length === 10 || "Escribe un celular de 10 dígitos";
            },
          })}
        />
      </Field>
      <Field label="Contraseña" htmlFor="password" error={errors.password?.message} hint="Mínimo 8 caracteres.">
        <PasswordInput
          id="password"
          autoComplete="new-password"
          {...register("password", {
            required: "Crea una contraseña",
            minLength: { value: 8, message: "Mínimo 8 caracteres" },
            maxLength: { value: 128, message: "Máximo 128 caracteres" },
          })}
        />
      </Field>
      <Field label="Código de invitación" htmlFor="referral" optional error={errors.referral_code_used?.message}>
        <input
          id="referral"
          className={`${inputClass} uppercase`}
          placeholder="Si alguien te recomendó"
          {...register("referral_code_used")}
        />
      </Field>
      <Button type="submit" className="w-full" disabled={isSubmitting}>
        {isSubmitting ? <Spinner className="h-4 w-4 text-white" /> : "Crear cuenta"}
      </Button>
    </form>
  );
}
