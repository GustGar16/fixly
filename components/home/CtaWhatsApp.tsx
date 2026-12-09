import { MessageCircle } from "lucide-react";
import Button from "@/components/ui/Button";
import Eyebrow from "@/components/ui/Eyebrow";
import Reveal from "@/components/ui/Reveal";
import { whatsappLink } from "@/lib/site";

/**
 * Llamada grande a WhatsApp para lo que no está en el catálogo en línea: así se atienden
 * servicios que todavía no están en el sistema.
 */
export default function CtaWhatsApp() {
  return (
    <section className="px-3 md:px-5">
      <Reveal className="relative mx-auto max-w-[1400px] overflow-hidden rounded-3xl bg-zelanto-navy px-6 py-20 text-center md:px-16 md:py-32">
        <div className="relative">
          <Eyebrow light className="justify-center">Otros servicios</Eyebrow>
          <h2 className="mx-auto mt-6 max-w-3xl text-4xl font-medium leading-[1.08] text-white text-balance md:text-6xl">
            ¿Necesitas un servicio que no está en nuestra lista?
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-white/75 md:text-lg">
            Escríbenos por WhatsApp, cuéntanos qué necesitas y te ayudamos.
          </p>
          <div className="mt-10 flex justify-center">
            <Button
              href={whatsappLink("Hola Zelanto, necesito un servicio que no está en su lista: ")}
              className="px-8 py-4 md:text-lg"
            >
              <MessageCircle className="h-5 w-5" aria-hidden /> Escríbenos por WhatsApp
            </Button>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
