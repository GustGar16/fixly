import type { Metadata } from "next";
import { cookies } from "next/headers";
import type { ReactNode } from "react";
import AccountNav from "@/components/account/AccountNav";
import { USER_COOKIE } from "@/lib/api/config";
import type { SessionUser } from "@/lib/api/types";
import { site } from "@/lib/site";

// La plantilla se repite aquí: un título de texto en este layout cortaría la de la raíz
// para las páginas de la cuenta ("Mis autos" en vez de "Mis autos | Zelanto").
export const metadata: Metadata = {
  title: { default: "Mi cuenta", template: `%s | ${site.name}` },
};

function sessionUser(): SessionUser | null {
  const raw = cookies().get(USER_COOKIE)?.value;
  if (!raw) return null;
  try {
    return JSON.parse(raw) as SessionUser;
  } catch {
    return null;
  }
}

export default function AccountLayout({ children }: { children: ReactNode }) {
  const user = sessionUser();
  return (
    <>
      <AccountNav firstName={user?.name} />
      <section className="bg-zelanto-mist min-h-[60vh]">
        <div className="container py-8 md:py-10 max-w-5xl">{children}</div>
      </section>
    </>
  );
}
