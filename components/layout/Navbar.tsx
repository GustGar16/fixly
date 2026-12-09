"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ArrowRight, Menu, UserRound, X } from "lucide-react";
import { contactLink, navLinks, site } from "@/lib/site";
import { useSessionUser } from "@/lib/api/client";
import Button from "@/components/ui/Button";
import { cn } from "@/lib/utils";

/**
 * Navegación mínima: logo, Servicios, Nosotros, la cuenta y Contacto destacado.
 * En el inicio va transparente sobre la foto del hero y se vuelve sólida al bajar.
 */
export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const user = useSessionUser();
  const account = user
    ? { href: "/account", label: "Mi cuenta" }
    : { href: "/login", label: "Iniciar sesión" };

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Cierra el menú al cambiar de página y con Escape.
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const overHero = pathname === "/" && !scrolled && !open;
  // Las ligas a secciones del inicio (/#...) no marcan página activa.
  const isActive = (href: string) =>
    !href.includes("#") && (pathname === href || pathname.startsWith(`${href}/`));

  return (
    <header className="sticky top-0 z-40 px-3 pt-3 md:px-5 md:pt-4">
      <div
        className={cn(
          "mx-auto max-w-[1400px] rounded-2xl border transition-[background-color,border-color,box-shadow] duration-500 ease-calm",
          overHero
            ? "border-transparent bg-transparent"
            : "border-zelanto-navy/10 bg-white/90 shadow-[0_12px_32px_-20px_rgba(31,58,95,0.35)] backdrop-blur-md",
        )}
      >
        <div className="flex h-14 items-center justify-between px-4 md:h-16 md:px-6">
          <Link
            href="/"
            aria-label={`${site.name}, ir al inicio`}
            className="rounded focus:outline-none focus-visible:ring-2 focus-visible:ring-zelanto-blue focus-visible:ring-offset-4"
          >
            <Image
              src={overHero ? "/brand/logo-blanco.svg" : "/brand/logo-color.svg"}
              alt={site.name}
              width={140}
              height={22}
              priority
              className="h-auto w-[118px] md:w-[140px]"
            />
          </Link>

          <nav aria-label="Principal" className="hidden md:flex items-center gap-9">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                aria-current={isActive(link.href) ? "page" : undefined}
                className={cn(
                  "relative py-1 text-sm font-medium transition-colors duration-300",
                  "after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:origin-left after:bg-current after:transition-transform after:duration-300 after:ease-calm",
                  isActive(link.href) ? "after:scale-x-100" : "after:scale-x-0 hover:after:scale-x-100",
                  overHero ? "text-white/90 hover:text-white" : "text-zelanto-ink/80 hover:text-zelanto-navy",
                  "focus:outline-none focus-visible:rounded focus-visible:ring-2 focus-visible:ring-zelanto-blue focus-visible:ring-offset-4",
                )}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="hidden md:flex items-center gap-2">
            <Link
              href={account.href}
              className={cn(
                "inline-flex items-center gap-2 rounded-full px-3 py-2 text-sm font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-zelanto-blue",
                overHero ? "text-white/90 hover:bg-white/10" : "text-zelanto-navy hover:bg-zelanto-navy/5",
              )}
            >
              <UserRound className="h-4 w-4" aria-hidden /> {account.label}
            </Link>
            <Button href={contactLink.href} className="px-5 py-2.5 md:text-sm">
              {contactLink.label}
              <ArrowRight className="h-4 w-4 transition-transform duration-300 ease-calm motion-safe:group-hover:translate-x-0.5" aria-hidden />
            </Button>
          </div>

          <button
            type="button"
            aria-label={open ? "Cerrar menú" : "Abrir menú"}
            aria-expanded={open}
            aria-controls="menu-movil"
            onClick={() => setOpen((v) => !v)}
            className={cn(
              "md:hidden inline-flex h-10 w-10 items-center justify-center rounded-full transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-zelanto-blue",
              overHero ? "text-white hover:bg-white/10" : "text-zelanto-navy hover:bg-zelanto-navy/5",
            )}
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {open && (
          <nav id="menu-movil" aria-label="Principal" className="md:hidden border-t border-zelanto-navy/10 px-4 pb-5 pt-3">
            <ul className="flex flex-col">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    aria-current={isActive(link.href) ? "page" : undefined}
                    onClick={() => setOpen(false)}
                    className="block py-3 text-2xl font-medium text-zelanto-navy"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
            <Link
              href={account.href}
              className="mt-2 flex items-center gap-2 py-3 text-base font-medium text-zelanto-navy"
            >
              <UserRound className="h-4 w-4" aria-hidden /> {account.label}
            </Link>
            <Button href={contactLink.href} className="mt-3 w-full">
              {contactLink.label} <ArrowRight className="h-4 w-4" aria-hidden />
            </Button>
          </nav>
        )}
      </div>
    </header>
  );
}
