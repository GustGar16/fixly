"use client";

/**
 * Menú del perfil. En escritorio va a la izquierda; en celular, arriba como una fila que
 * se desliza. Cada opción es su propia ruta y solo se muestra ese apartado.
 */
import { useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Car, KeyRound, MapPin, UserRound } from "lucide-react";
import { cn } from "@/lib/utils";

export const PROFILE_SECTIONS = [
  { href: "/account/profile", label: "Datos personales", icon: UserRound },
  { href: "/account/profile/addresses", label: "Mis direcciones", icon: MapPin },
  { href: "/account/profile/vehicles", label: "Mis autos", icon: Car },
  { href: "/account/profile/password", label: "Contraseña", icon: KeyRound },
] as const;

export default function ProfileNav() {
  const pathname = usePathname();
  const activeRef = useRef<HTMLAnchorElement>(null);

  // En celular la fila se desliza: deja la opción actual a la vista.
  useEffect(() => {
    activeRef.current?.scrollIntoView({ block: "nearest", inline: "nearest" });
  }, [pathname]);

  return (
    // El margen va en la lista (w-max) para que la fila conserve su margen al final;
    // scroll-px-5 lo respeta al traer la opción actual a la vista.
    <nav aria-label="Secciones del perfil" className="-mx-5 overflow-x-auto scroll-px-5 md:mx-0 md:overflow-visible">
      <ul className="flex w-max gap-2 px-5 md:w-auto md:flex-col md:gap-1 md:px-0">
        {PROFILE_SECTIONS.map(({ href, label, icon: Icon }) => {
          const active = pathname === href;
          return (
            <li key={href} className="shrink-0">
              <Link
                ref={active ? activeRef : undefined}
                href={href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "flex items-center gap-3 rounded-full px-4 py-2.5 text-sm font-medium transition-colors md:rounded-xl",
                  "focus:outline-none focus-visible:ring-2 focus-visible:ring-zelanto-blue",
                  active
                    ? "bg-zelanto-navy text-white"
                    : "border border-zelanto-navy/15 bg-white text-zelanto-navy hover:border-zelanto-navy/40 md:border-transparent md:bg-transparent md:hover:bg-white",
                )}
              >
                <Icon className="h-4 w-4 shrink-0" aria-hidden />
                {label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
