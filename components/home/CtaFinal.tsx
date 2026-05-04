"use client";

import { motion } from "framer-motion";
import { ArrowRight, MessageCircle } from "lucide-react";
import Button from "@/components/ui/Button";
import { whatsappLink } from "@/lib/site";

export default function CtaFinal() {
  return (
    <section className="section-padding bg-white">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
          className="relative overflow-hidden rounded-3xl bg-brand-primary px-8 py-16 md:p-20 text-center"
        >
          <div
            aria-hidden
            className="absolute inset-0 bg-[radial-gradient(ellipse_60%_80%_at_50%_0%,rgba(77,163,255,0.22),transparent_60%)]"
          />
          <div className="relative">
            <h2 className="text-3xl md:text-5xl font-semibold leading-tight text-white text-balance max-w-3xl mx-auto">
              ¿Listo para resolver todo en un solo lugar?
            </h2>
            <p className="mt-5 text-base md:text-lg text-white/75 max-w-xl mx-auto">
              Escríbenos por WhatsApp y te responderemos el mismo día. Sin
              compromiso.
            </p>
            <div className="mt-9 flex flex-col sm:flex-row gap-3 justify-center">
              <Button href={whatsappLink()} variant="whatsapp">
                <MessageCircle className="h-4 w-4" /> Chatear por WhatsApp
              </Button>
              <Button
                href="/contacto"
                variant="secondary"
                className="bg-white/5 border-white/20 text-white hover:bg-white/10 hover:border-white/40"
              >
                Llenar formulario <ArrowRight className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
