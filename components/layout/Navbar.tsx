"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Menu, UserRound, X } from "lucide-react";
import { navLinks } from "@/lib/site";
import { useSessionUser } from "@/lib/api/client";
import Button from "@/components/ui/Button";
import { cn } from "@/lib/utils";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const user = useSessionUser();
  const account = user
    ? { href: "/account", label: "Mi cuenta" }
    : { href: "/login", label: "Iniciar sesión" };

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "sticky top-0 z-40 w-full transition-all duration-300",
        scrolled
          ? "bg-white/85 backdrop-blur-md border-b border-brand-primary/10"
          : "bg-transparent",
      )}
    >
      <div className="container flex items-center justify-between h-16 md:h-20">
        <Link
          href="/"
          className="font-display text-2xl md:text-[1.6rem] font-bold text-brand-primary tracking-tight"
          onClick={() => setOpen(false)}
        >
          Fixly
        </Link>

        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-brand-dark/80 hover:text-brand-primary transition-colors"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-2">
          <Link
            href={account.href}
            className="inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium text-brand-primary hover:bg-brand-primary/5"
          >
            <UserRound className="h-4 w-4" /> {account.label}
          </Link>
          <Button href="/book" variant="primary">
            Agendar servicio
          </Button>
        </div>

        <button
          type="button"
          aria-label="Abrir menú"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="md:hidden inline-flex h-10 w-10 items-center justify-center rounded-lg text-brand-primary hover:bg-brand-primary/5"
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {open && (
        <div className="md:hidden bg-white border-t border-brand-primary/10">
          <nav className="container flex flex-col py-4 gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="px-2 py-3 text-base font-medium text-brand-dark hover:text-brand-primary"
              >
                {link.label}
              </Link>
            ))}
            <Link
              href={account.href}
              onClick={() => setOpen(false)}
              className="flex items-center gap-2 px-2 py-3 text-base font-medium text-brand-primary"
            >
              <UserRound className="h-4 w-4" /> {account.label}
            </Link>
            <Button href="/book" variant="primary" className="mt-3 w-full">
              Agendar servicio
            </Button>
          </nav>
        </div>
      )}
    </header>
  );
}
