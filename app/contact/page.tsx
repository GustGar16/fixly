import type { Metadata } from "next";
import Image from "next/image";
import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import SectionHeader from "@/components/shared/SectionHeader";
import Button from "@/components/ui/Button";
import ContactForm from "@/components/contacto/ContactForm";
import { getSiteServices } from "@/lib/api/site";
import { site, whatsappLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contacto",
  description:
    "Escríbenos por WhatsApp o llena el formulario y te respondemos el mismo día. Servicio en Ciudad de México.",
};

// El catálogo se vuelve a pedir a la API cada minuto.
export const revalidate = 60;

export default async function ContactoPage() {
  const services = await getSiteServices();
  return (
    <>
      <section className="pt-14 md:pt-20 pb-10 bg-brand-bg">
        <div className="container">
          <SectionHeader
            eyebrow="Contacto"
            title="Cuéntanos qué necesitas"
            description="Respondemos el mismo día. Sin compromiso."
          />
        </div>
      </section>

      <section className="section-padding bg-white pt-10 md:pt-14">
        <div className="container grid gap-12 lg:grid-cols-[1.1fr_0.9fr] items-start">
          <ContactForm serviceNames={(services ?? []).map((s) => s.name)} />

          <aside className="space-y-6">
            <div className="rounded-2xl bg-brand-primary text-white p-8">
              <h3 className="text-xl font-semibold text-white">
                Contacto directo
              </h3>
              <p className="mt-2 text-sm text-white/80">
                La forma más rápida es por WhatsApp.
              </p>
              <Button
                href={whatsappLink()}
                variant="whatsapp"
                className="mt-5 w-full"
              >
                <MessageCircle className="h-4 w-4" /> Chatear por WhatsApp
              </Button>

              <ul className="mt-7 space-y-4 text-sm">
                <li className="flex items-start gap-3">
                  <Phone className="h-4 w-4 mt-0.5 text-brand-accent" />
                  <div>
                    <div className="text-white/60 text-xs uppercase tracking-wider">
                      Teléfono
                    </div>
                    <div className="text-white">{site.phone}</div>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Mail className="h-4 w-4 mt-0.5 text-brand-accent" />
                  <div>
                    <div className="text-white/60 text-xs uppercase tracking-wider">
                      Email
                    </div>
                    <div className="text-white">{site.email}</div>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <MapPin className="h-4 w-4 mt-0.5 text-brand-accent" />
                  <div>
                    <div className="text-white/60 text-xs uppercase tracking-wider">
                      Zona
                    </div>
                    <div className="text-white">
                      Ciudad de México y zona conurbada
                    </div>
                  </div>
                </li>
              </ul>
            </div>

            <div className="rounded-2xl overflow-hidden border border-brand-primary/10 aspect-[4/3] relative bg-brand-bg">
              <Image
                src="https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&w=900&q=80"
                alt="Mapa de la zona de cobertura"
                priority
                fill
                sizes="(min-width: 1024px) 480px, 100vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-primary/80 via-transparent to-transparent" />
              <div className="absolute bottom-5 left-5 right-5 text-white">
                <div className="text-xs uppercase tracking-[0.2em] opacity-85">
                  Zona de cobertura
                </div>
                <div className="mt-1 text-lg font-display">
                  CDMX y zona conurbada
                </div>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
