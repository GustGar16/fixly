import type { Metadata } from "next";
import { Mail, MapPin, MessageCircle } from "lucide-react";
import SectionHeader from "@/components/shared/SectionHeader";
import Button from "@/components/ui/Button";
import { PendingMedia, PendingTag } from "@/components/ui/Pending";
import ContactForm from "@/components/contacto/ContactForm";
import { getSiteServices } from "@/lib/api/site";
import { buildCatalog } from "@/lib/catalog";
import { site, whatsappLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contacto",
  description: "Escríbenos por WhatsApp o llena el formulario. Servicio en Ciudad de México.",
};

// El catálogo se vuelve a pedir a la API cada minuto.
export const revalidate = 60;

export default async function ContactoPage() {
  const services = await getSiteServices();
  return (
    <>
      <section className="pb-12 pt-16 md:pb-16 md:pt-24">
        <div className="mx-auto max-w-[1400px] px-5 md:px-10">
          <SectionHeader
            as="h1"
            eyebrow="Contacto"
            title="Cuéntanos qué necesitas."
            description="Escríbenos por WhatsApp o deja tus datos. Te contestamos con lo que necesitas saber."
          />
        </div>
      </section>

      <section className="pb-20 md:pb-28">
        <div className="mx-auto grid max-w-[1400px] items-start gap-10 px-5 md:px-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-14">
          <ContactForm serviceNames={(buildCatalog(services) ?? []).map((s) => s.name)} />

          <aside className="space-y-6">
            <div className="rounded-2xl bg-zelanto-navy p-8 text-white">
              <h2 className="text-xl font-semibold text-white">Contacto directo</h2>
              <p className="mt-2 text-sm text-white/75">La forma más rápida es por WhatsApp.</p>
              <Button href={whatsappLink()} className="mt-6 w-full">
                <MessageCircle className="h-4 w-4" aria-hidden /> Escribir por WhatsApp
              </Button>

              <ul className="mt-8 space-y-5 text-sm">
                <li className="flex items-start gap-3">
                  <MessageCircle className="mt-0.5 h-4 w-4 text-white/60" aria-hidden />
                  <div>
                    <div className="eyebrow text-[11px] text-white/60">WhatsApp</div>
                    <div className="mt-1 flex flex-wrap items-center gap-2 text-white">
                      {site.phone}
                      {site.phonePending && <PendingTag light>número real</PendingTag>}
                    </div>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Mail className="mt-0.5 h-4 w-4 text-white/60" aria-hidden />
                  <div>
                    <div className="eyebrow text-[11px] text-white/60">Correo</div>
                    <div className="mt-1 text-white">
                      {site.email ?? <PendingTag light>correo con dominio propio</PendingTag>}
                    </div>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 text-white/60" aria-hidden />
                  <div>
                    <div className="eyebrow text-[11px] text-white/60">Zona</div>
                    <div className="mt-1 text-white">{site.city}</div>
                  </div>
                </li>
              </ul>
            </div>

            <PendingMedia label="Mapa de la zona de cobertura" className="aspect-[4/3]" />
          </aside>
        </div>
      </section>
    </>
  );
}
