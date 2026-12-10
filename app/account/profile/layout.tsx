import type { ReactNode } from "react";
import ProfileNav from "@/components/account/ProfileNav";

/** Perfil: menú a la izquierda (arriba en celular) y a la derecha solo el apartado elegido. */
export default function ProfileLayout({ children }: { children: ReactNode }) {
  return (
    // grid-cols-1 (minmax(0, 1fr)) evita que la fila del menú en celular ensanche la página.
    <div className="grid grid-cols-1 gap-8 md:grid-cols-[220px_minmax(0,1fr)] md:gap-10">
      <aside className="min-w-0 md:sticky md:top-28 md:self-start">
        <ProfileNav />
      </aside>
      <div className="min-w-0">{children}</div>
    </div>
  );
}
