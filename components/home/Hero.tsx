"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, ShieldCheck, Sparkles, Clock } from "lucide-react";
import Button from "@/components/ui/Button";
import { site } from "@/lib/site";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-brand-bg">
      <div
        aria-hidden
        className="absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_70%_0%,rgba(77,163,255,0.22),transparent_60%),radial-gradient(ellipse_60%_50%_at_0%_100%,rgba(31,58,95,0.12),transparent_60%)]"
      />
      <div className="container relative pt-16 pb-20 md:pt-24 md:pb-28 lg:pt-32 lg:pb-36">
        <div className="grid gap-12 lg:grid-cols-[1.1fr_1fr] items-center">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center lg:text-left"
          >
            <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white border border-brand-primary/10 text-xs font-medium text-brand-primary shadow-sm">
              <Sparkles className="h-3.5 w-3.5" />
              {site.yearsOfExperience}+ años de experiencia
            </span>
            <h1 className="mt-5 text-4xl md:text-5xl lg:text-6xl font-semibold leading-[1.08] text-balance">
              Todo lo que tu hogar necesita,{" "}
              <span className="text-brand-accent">en un solo lugar.</span>
            </h1>
            <p className="mt-5 text-base md:text-lg text-brand-dark/70 max-w-xl lg:max-w-none leading-relaxed">
              {site.subtagline} Mantenimiento residencial y automotriz con
              equipo propio y especialistas de confianza.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center lg:justify-start">
              <Button href="/book?category=car" variant="primary">
                Agenda tu lavado <ArrowRight className="h-4 w-4" />
              </Button>
              <Button href="/services" variant="secondary">
                Ver servicios
              </Button>
            </div>

            <ul className="mt-10 grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-xl mx-auto lg:mx-0">
              {[
                { icon: ShieldCheck, text: "Equipo de confianza" },
                { icon: Clock, text: "Puntualidad garantizada" },
                { icon: Sparkles, text: "Resultado impecable" },
              ].map((item) => (
                <li
                  key={item.text}
                  className="flex items-center gap-2.5 text-sm text-brand-dark/75"
                >
                  <span className="h-8 w-8 rounded-full bg-white border border-brand-primary/10 flex items-center justify-center text-brand-primary">
                    <item.icon className="h-4 w-4" />
                  </span>
                  {item.text}
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="relative mx-auto w-full max-w-xl lg:max-w-none"
          >
            <div className="relative aspect-[16/10] lg:aspect-[4/5] rounded-3xl overflow-hidden shadow-soft">
              <Image
                src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80"
                alt="Casa moderna con jardín al atardecer"
                fill
                priority
                sizes="(min-width: 1024px) 560px, (min-width: 640px) 576px, 100vw"
                className="object-cover"
              />
              {/* Oscurece solo la parte de abajo para que el texto se lea sin tapar la foto. */}
              <div className="absolute inset-0 bg-gradient-to-t from-brand-primary/85 via-brand-primary/15 to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 text-white">
                <p className="text-xs uppercase tracking-[0.2em] opacity-80">
                  Servicio integral
                </p>
                <p className="mt-2 text-xl font-display leading-snug">
                  Un equipo. Una llamada. Todo resuelto.
                </p>
              </div>
            </div>

            <div className="absolute -left-6 top-10 hidden lg:block bg-white rounded-2xl shadow-card p-4 w-56 border border-brand-primary/5">
              <div className="flex -space-x-2 mb-2">
                {["A", "M", "J"].map((l) => (
                  <span
                    key={l}
                    className="h-8 w-8 rounded-full bg-brand-primary text-white text-xs font-semibold flex items-center justify-center border-2 border-white"
                  >
                    {l}
                  </span>
                ))}
              </div>
              <p className="text-xs font-medium text-brand-dark">
                Clientes satisfechos
              </p>
              <p className="text-xs text-brand-dark/60">
                25+ años de servicio continuo
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
