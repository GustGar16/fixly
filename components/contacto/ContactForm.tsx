"use client";

import { useForm } from "react-hook-form";
import { useState } from "react";
import { CheckCircle2, Send } from "lucide-react";
import { site, whatsappLink } from "@/lib/site";

type FormValues = {
  nombre: string;
  telefono: string;
  email: string;
  servicio: string;
  mensaje: string;
};

/** serviceNames: ramas activas de la base (las carga la página en el servidor). */
export default function ContactForm({ serviceNames }: { serviceNames: string[] }) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>();
  const [sent, setSent] = useState(false);

  const onSubmit = (data: FormValues) => {
    const message = `Hola ${site.name}, soy ${data.nombre}.
Teléfono: ${data.telefono}
Email: ${data.email}
Servicio: ${data.servicio}

${data.mensaje}`;
    const url = whatsappLink(message);
    window.open(url, "_blank", "noopener,noreferrer");
    setSent(true);
    reset();
    setTimeout(() => setSent(false), 6000);
  };

  const inputBase =
    "w-full rounded-xl border border-zelanto-navy/15 bg-white px-4 py-3 text-sm text-zelanto-ink placeholder:text-zelanto-ink/40 focus:outline-none focus:border-zelanto-blue focus:ring-2 focus:ring-zelanto-blue/20 transition-colors";

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="rounded-2xl border border-zelanto-navy/10 bg-white p-6 md:p-8"
      noValidate
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="nombre" className="block text-sm font-medium mb-2">
            Nombre completo
          </label>
          <input
            id="nombre"
            type="text"
            autoComplete="name"
            className={inputBase}
            placeholder="Tu nombre"
            {...register("nombre", {
              required: "Por favor indícanos tu nombre",
              minLength: { value: 2, message: "Nombre muy corto" },
            })}
          />
          {errors.nombre && (
            <p className="mt-1.5 text-xs text-red-600">{errors.nombre.message}</p>
          )}
        </div>

        <div>
          <label htmlFor="telefono" className="block text-sm font-medium mb-2">
            Teléfono
          </label>
          <input
            id="telefono"
            type="tel"
            autoComplete="tel"
            className={inputBase}
            placeholder="55 0000 0000"
            {...register("telefono", {
              required: "Teléfono requerido",
              pattern: {
                value: /^[0-9\s+()-]{8,}$/,
                message: "Teléfono inválido",
              },
            })}
          />
          {errors.telefono && (
            <p className="mt-1.5 text-xs text-red-600">
              {errors.telefono.message}
            </p>
          )}
        </div>
      </div>

      <div className="mt-5 grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="email" className="block text-sm font-medium mb-2">
            Email
          </label>
          <input
            id="email"
            type="email"
            autoComplete="email"
            className={inputBase}
            placeholder="tu@correo.com"
            {...register("email", {
              required: "Email requerido",
              pattern: {
                value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                message: "Email inválido",
              },
            })}
          />
          {errors.email && (
            <p className="mt-1.5 text-xs text-red-600">{errors.email.message}</p>
          )}
        </div>

        <div>
          <label htmlFor="servicio" className="block text-sm font-medium mb-2">
            Tipo de servicio
          </label>
          <select
            id="servicio"
            className={inputBase}
            defaultValue=""
            {...register("servicio", { required: "Selecciona un servicio" })}
          >
            <option value="" disabled>
              Selecciona…
            </option>
            {serviceNames.map((name) => (
              <option key={name} value={name}>
                {name}
              </option>
            ))}
            <option value="Otro">Otro</option>
          </select>
          {errors.servicio && (
            <p className="mt-1.5 text-xs text-red-600">
              {errors.servicio.message}
            </p>
          )}
        </div>
      </div>

      <div className="mt-5">
        <label htmlFor="mensaje" className="block text-sm font-medium mb-2">
          Mensaje
        </label>
        <textarea
          id="mensaje"
          rows={5}
          className={inputBase}
          placeholder="Cuéntanos qué necesitas y cuándo te conviene."
          {...register("mensaje", {
            required: "Por favor cuéntanos brevemente",
            minLength: { value: 10, message: "Al menos 10 caracteres" },
          })}
        />
        {errors.mensaje && (
          <p className="mt-1.5 text-xs text-red-600">{errors.mensaje.message}</p>
        )}
      </div>

      <div className="mt-7 flex items-center justify-between gap-4 flex-wrap">
        <p className="text-xs text-zelanto-ink/60 max-w-sm">
          Al enviar, te redirigimos a WhatsApp con tu mensaje listo para que solo
          tengas que pulsar enviar.
        </p>
        <button
          type="submit"
          disabled={isSubmitting}
          className="inline-flex items-center justify-center gap-2 rounded-full bg-zelanto-blue px-6 py-3 text-sm font-medium text-zelanto-navy transition-colors duration-300 hover:bg-[#71b6ff] focus:outline-none focus-visible:ring-2 focus-visible:ring-zelanto-blue focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-60"
        >
          {sent ? (
            <>
              <CheckCircle2 className="h-4 w-4" /> Enviado
            </>
          ) : (
            <>
              Enviar mensaje <Send className="h-4 w-4" />
            </>
          )}
        </button>
      </div>
    </form>
  );
}
