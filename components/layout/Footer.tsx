import Link from "next/link";
import { Facebook, Instagram, Mail, MapPin, Phone } from "lucide-react";
import { navLinks, site, whatsappLink } from "@/lib/site";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="bg-brand-primary text-white mt-20">
      <div className="container py-14 md:py-16 grid gap-10 md:grid-cols-4">
        <div className="md:col-span-2">
          <span className="font-display text-2xl font-bold tracking-tight">
            Fixly
          </span>
          <p className="mt-3 text-sm text-white/75 leading-relaxed max-w-sm">
            Servicios integrales de mantenimiento residencial y automotriz en{" "}
            {site.city}. Más de {site.yearsOfExperience} años resolviendo lo que
            más valoras.
          </p>
          <div className="flex items-center gap-3 mt-5">
            <a
              href="#"
              aria-label="Instagram"
              className="h-9 w-9 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors"
            >
              <Instagram className="h-4 w-4" />
            </a>
            <a
              href="#"
              aria-label="Facebook"
              className="h-9 w-9 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors"
            >
              <Facebook className="h-4 w-4" />
            </a>
          </div>
        </div>

        <div>
          <h4 className="text-white text-sm font-semibold uppercase tracking-wider mb-4">
            Navegación
          </h4>
          <ul className="space-y-2.5 text-sm text-white/75">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="hover:text-white transition-colors"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-white text-sm font-semibold uppercase tracking-wider mb-4">
            Contacto
          </h4>
          <ul className="space-y-3 text-sm text-white/75">
            <li className="flex items-start gap-2.5">
              <Phone className="h-4 w-4 mt-0.5 shrink-0" />
              <a
                href={whatsappLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white"
              >
                {site.phone}
              </a>
            </li>
            <li className="flex items-start gap-2.5">
              <Mail className="h-4 w-4 mt-0.5 shrink-0" />
              <a
                href={`mailto:${site.email}`}
                className="hover:text-white"
              >
                {site.email}
              </a>
            </li>
            <li className="flex items-start gap-2.5">
              <MapPin className="h-4 w-4 mt-0.5 shrink-0" />
              <span>{site.city}</span>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container py-5 text-xs text-white/60 flex flex-col md:flex-row gap-2 items-center justify-between">
          <span>© {year} Fixly. Todos los derechos reservados.</span>
          <span>Hecho con cuidado en {site.city}.</span>
        </div>
      </div>
    </footer>
  );
}
