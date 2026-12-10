import { Mail, MapPin, MessageCircle } from "lucide-react";
import SectionHeader from "@/components/shared/SectionHeader";
import Button from "@/components/ui/Button";
import { PendingMedia, PendingTag } from "@/components/ui/Pending";
import ContactForm from "@/components/contacto/ContactForm";
import { site, whatsappLink } from "@/lib/site";

/**
 * Contacto, dentro del inicio (el sitio es una sola página por ahora): el formulario
 * arma un mensaje de WhatsApp y a un lado van los datos directos.
 */
export default function Contacto({ serviceNames }: { serviceNames: string[] }) {
  return (
    <section id="contacto" aria-labelledby="contacto-titulo" className="section-padding scroll-mt-24 bg-white">
      <div className="mx-auto max-w-[1400px] px-5 md:px-10">
        <SectionHeader
          id="contacto-titulo"
          eyebrow="Contacto"
          title="Hablemos."
          description="Escríbenos por WhatsApp o deja tus datos. Te contestamos con lo que necesitas saber."
        />

        <div className="mt-12 grid items-start gap-10 md:mt-16 lg:grid-cols-[1.15fr_0.85fr] lg:gap-14">
          <ContactForm serviceNames={serviceNames} />

          <aside className="space-y-6">
            <div className="rounded-2xl bg-zelanto-navy p-8 text-white">
              <h3 className="text-xl font-semibold text-white">Contacto directo</h3>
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
      </div>
    </section>
  );
}
