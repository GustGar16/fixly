import Image from "next/image";
import Link from "next/link";
import { MapPin, Mail, MessageCircle } from "lucide-react";
import ArrowLink from "@/components/ui/ArrowLink";
import Rhombus from "@/components/ui/Rhombus";
import { PendingTag } from "@/components/ui/Pending";
import { navLinks, site, whatsappLink } from "@/lib/site";

const columns = [
  {
    title: "Zelanto",
    links: navLinks,
  },
  {
    title: "Tu cuenta",
    // Sin sesión, middleware.ts manda a iniciar sesión y luego regresa.
    links: [
      { href: "/account", label: "Mi cuenta" },
      { href: "/account/bookings", label: "Mis visitas" },
      { href: "/account/profile", label: "Perfil" },
    ],
  },
];

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="mt-24 bg-zelanto-navy text-white">
      <div className="mx-auto max-w-[1400px] px-5 md:px-10">
        {/* Bloque de cierre: frase grande y contacto directo. */}
        <div className="grid gap-12 border-b border-white/10 py-16 md:py-24 lg:grid-cols-[1.4fr_1fr] lg:items-end">
          <div>
            <h2 className="text-4xl font-medium leading-[1.08] text-white text-balance md:text-6xl">
              Cuéntanos qué necesitas cuidar.
            </h2>
            <div className="mt-8">
              <ArrowLink href={whatsappLink()} light>
                Escríbenos por WhatsApp
              </ArrowLink>
            </div>
          </div>
          <Image
            src="/brand/logo-lema-blanco.svg"
            alt={`${site.name}. ${site.tagline}`}
            width={320}
            height={64}
            className="h-auto w-[240px] md:w-[300px] lg:justify-self-end"
          />
        </div>

        <div className="grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4">
          {columns.map((column) => (
            <div key={column.title}>
              <h3 className="eyebrow text-white/60">{column.title}</h3>
              <ul className="mt-5 space-y-3">
                {column.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-base text-white/85 transition-colors hover:text-white focus:outline-none focus-visible:underline"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div className="sm:col-span-2">
            <h3 className="eyebrow text-white/60">Contacto</h3>
            <ul className="mt-5 space-y-4 text-base text-white/85">
              <li className="flex flex-wrap items-center gap-3">
                <MessageCircle className="h-4 w-4 shrink-0 text-white/60" aria-hidden />
                <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="hover:text-white">
                  {site.phone}
                </a>
                {site.phonePending && <PendingTag light>número real de WhatsApp</PendingTag>}
              </li>
              <li className="flex flex-wrap items-center gap-3">
                <Mail className="h-4 w-4 shrink-0 text-white/60" aria-hidden />
                {site.email ? (
                  <a href={`mailto:${site.email}`} className="hover:text-white">
                    {site.email}
                  </a>
                ) : (
                  <PendingTag light>correo con dominio propio</PendingTag>
                )}
              </li>
              <li className="flex items-center gap-3">
                <MapPin className="h-4 w-4 shrink-0 text-white/60" aria-hidden />
                {site.city}
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col gap-3 border-t border-white/10 py-6 text-sm text-white/60 md:flex-row md:items-center md:justify-between">
          <span>
            © {year} {site.name}. Todos los derechos reservados.
          </span>
          <span className="inline-flex items-center gap-3">
            <Rhombus />
            {site.tagline}
          </span>
        </div>
      </div>
    </footer>
  );
}
