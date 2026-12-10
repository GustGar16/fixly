"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { CalendarCheck, LayoutDashboard, LogOut, UserRound } from "lucide-react";
import { authRequest } from "@/lib/api/client";
import Button from "@/components/ui/Button";
import { accountLinks } from "@/lib/site";
import { cn } from "@/lib/utils";

const ICONS = {
  "/account": LayoutDashboard,
  "/account/bookings": CalendarCheck,
  "/account/profile": UserRound,
} as const;
const TABS = accountLinks.map((link) => ({ ...link, icon: ICONS[link.href as keyof typeof ICONS] }));

export default function AccountNav({ firstName }: { firstName?: string }) {
  const pathname = usePathname();
  const [leaving, setLeaving] = useState(false);

  const logout = async () => {
    setLeaving(true);
    await authRequest("logout").catch(() => null);
    window.location.assign("/");
  };

  // Inicio solo en /account; las demás también en sus páginas internas (p. ej. una visita).
  const isActive = (href: string) => (href === "/account" ? pathname === href : pathname.startsWith(href));

  return (
    <div className="border-b border-zelanto-navy/10 bg-white">
      <div className="container max-w-5xl py-6 md:py-8">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="eyebrow text-zelanto-navy">Mi cuenta</p>
            <h1 className="mt-2 text-3xl font-semibold">{firstName ? `Hola, ${firstName}` : "Hola"}</h1>
          </div>
          <div className="flex gap-2">
            <Button type="button" variant="ghost" onClick={logout} disabled={leaving} className="px-4">
              <LogOut className="h-4 w-4" /> Salir
            </Button>
          </div>
        </div>
        <nav aria-label="Mi cuenta" className="mt-6 -mb-6 md:-mb-8 flex gap-1 overflow-x-auto">
          {TABS.map(({ href, label, icon: Icon }) => (
            <Link
              key={href}
              href={href}
              aria-current={isActive(href) ? "page" : undefined}
              className={cn(
                "inline-flex shrink-0 items-center gap-2 border-b-2 px-3 pb-3 text-sm font-medium transition-colors",
                isActive(href)
                  ? "border-zelanto-navy text-zelanto-navy"
                  : "border-transparent text-zelanto-ink/60 hover:text-zelanto-navy",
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
