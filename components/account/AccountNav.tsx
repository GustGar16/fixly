"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { CalendarCheck, Car, LogOut, MapPin, Plus } from "lucide-react";
import { authRequest } from "@/lib/api/client";
import Button from "@/components/ui/Button";
import { cn } from "@/lib/utils";

const TABS = [
  { href: "/account", label: "Mis visitas", icon: CalendarCheck },
  { href: "/account/vehicles", label: "Mis autos", icon: Car },
  { href: "/account/addresses", label: "Mis direcciones", icon: MapPin },
];

export default function AccountNav({ firstName }: { firstName?: string }) {
  const pathname = usePathname();
  const [leaving, setLeaving] = useState(false);

  const logout = async () => {
    setLeaving(true);
    await authRequest("logout").catch(() => null);
    window.location.assign("/");
  };

  const isActive = (href: string) =>
    href === "/account" ? pathname === "/account" || pathname.startsWith("/account/bookings") : pathname.startsWith(href);

  return (
    <div className="border-b border-brand-primary/10 bg-white">
      <div className="container py-6 md:py-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-accent">Mi cuenta</p>
            <h1 className="mt-2 text-3xl font-semibold">{firstName ? `Hola, ${firstName}` : "Hola"}</h1>
          </div>
          <div className="flex gap-2">
            <Button href="/book" className="px-5">
              <Plus className="h-4 w-4" /> Agendar servicio
            </Button>
            <Button type="button" variant="ghost" onClick={logout} disabled={leaving} className="px-4">
              <LogOut className="h-4 w-4" /> Salir
            </Button>
          </div>
        </div>
        <nav className="mt-6 -mb-6 md:-mb-8 flex gap-1 overflow-x-auto">
          {TABS.map(({ href, label, icon: Icon }) => (
            <Link
              key={href}
              href={href}
              className={cn(
                "inline-flex shrink-0 items-center gap-2 border-b-2 px-3 pb-3 text-sm font-medium transition-colors",
                isActive(href)
                  ? "border-brand-primary text-brand-primary"
                  : "border-transparent text-brand-dark/60 hover:text-brand-primary",
              )}
            >
              <Icon className="h-4 w-4" /> {label}
            </Link>
          ))}
        </nav>
      </div>
    </div>
  );
}
