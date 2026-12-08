import type { Metadata } from "next";
import Image from "next/image";
import { Phone, HardHat, ClipboardCheck, ShieldCheck, Clock, HeartHandshake } from "lucide-react";
import SectionHeader from "@/components/shared/SectionHeader";
import Button from "@/components/ui/Button";
import { site, whatsappLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "Nosotros",
  description:
    "Conoce Fixly: una empresa de servicios a domicilio para tu hogar y tu auto en Ciudad de México.",
};

const equipo = [
  {
    icon: Phone,
    role: "Logística y ventas",
    description:
      "El primer punto de contacto. Escucha, coordina y se asegura de que cada detalle quede claro antes de arrancar.",
  },
  {
    icon: HardHat,
    role: "Ejecución",
    description:
      "Los profesionales que llegan a tu domicilio. Puntuales, limpios y con manos expertas.",
  },
  {
    icon: ClipboardCheck,
    role: "Supervisión",
    description:
      "Revisa la calidad, tiempos y acabados. No cerramos un trabajo hasta que esté impecable.",
  },
];

const valores = [
  {
    icon: ShieldCheck,
    title: "Confianza",
    description:
      "Profesionales verificados y un mismo estándar en cada visita.",
  },
  {
    icon: Clock,
    title: "Puntualidad",
    description: "Si decimos 9:00, llegamos a las 9:00. Tu tiempo vale.",
  },
  {
    icon: HeartHandshake,
    title: "Profesionalismo",
    description:
      "Trato respetuoso, trabajo prolijo, precios transparentes.",
  },
];

export default function NosotrosPage() {
  return (
    <>
      <section className="pt-14 md:pt-20 pb-10 bg-brand-bg">
        <div className="container">
          <SectionHeader
            eyebrow="Nosotros"
            title="Servicios a domicilio con estándar de empresa"
            description="Fixly reúne en un solo lugar los servicios para tu hogar y tu auto: agendas en línea, sabes cuánto pagas y das seguimiento a cada visita."
          />
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container grid gap-12 lg:grid-cols-2 items-center">
          <div>
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-accent">
              Quiénes somos
            </span>
            <h2 className="mt-3 text-3xl md:text-4xl font-semibold leading-tight">
              Un solo lugar para los servicios de tu casa.
            </h2>
            <div className="mt-6 space-y-4 text-base text-brand-dark/75 leading-relaxed">
              <p>
                Fixly es una empresa de servicios a domicilio en {site.city}.
                Empezamos con el lavado de autos y vamos sumando, paso a paso,
                más servicios para el hogar.
              </p>
              <p>
                Cada servicio lo hace un profesional verificado, con un estándar
                de calidad definido y precios publicados. Tú agendas en línea,
                nosotros confirmamos la hora y sigues todo desde tu cuenta.
              </p>
              <p>
                Al terminar cada visita la calificas. Esas calificaciones nos dicen
                qué mejorar para que las cosas se hagan bien, a tiempo y sin
                sorpresas.
              </p>
            </div>
          </div>

          <div className="relative aspect-[4/5] rounded-3xl overflow-hidden shadow-soft">
            <Image
              src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=900&q=80"
              alt="Profesional de Fixly trabajando con cuidado"
              priority
              fill
              sizes="(min-width: 1024px) 584px, 100vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      <section className="section-padding bg-brand-bg">
        <div className="container">
          <SectionHeader
            eyebrow="Cómo trabajamos"
            title="Tres roles, un mismo estándar"
          />
          <div className="mt-14 grid gap-5 md:grid-cols-3">
            {equipo.map((m) => (
              <div
                key={m.role}
                className="rounded-2xl bg-white p-7 border border-brand-primary/8 shadow-card"
              >
                <div className="h-12 w-12 rounded-xl bg-brand-primary/8 text-brand-primary flex items-center justify-center">
                  <m.icon className="h-6 w-6" strokeWidth={1.75} />
                </div>
                <h3 className="mt-5 text-xl font-semibold">{m.role}</h3>
                <p className="mt-2 text-sm text-brand-dark/70 leading-relaxed">
                  {m.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container">
          <SectionHeader eyebrow="Valores" title="Lo que nos mueve" />
          <div className="mt-14 grid gap-5 sm:grid-cols-3">
            {valores.map((v) => (
              <div
                key={v.title}
                className="rounded-2xl p-7 bg-brand-bg border border-brand-primary/5 text-center"
              >
                <v.icon
                  className="mx-auto h-8 w-8 text-brand-accent"
                  strokeWidth={1.75}
                />
                <h3 className="mt-4 text-lg font-semibold">{v.title}</h3>
                <p className="mt-2 text-sm text-brand-dark/70 leading-relaxed">
                  {v.description}
                </p>
              </div>
            ))}
          </div>
          <div className="mt-14 text-center">
            <Button href={whatsappLink()} variant="primary">
              Hablemos
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
