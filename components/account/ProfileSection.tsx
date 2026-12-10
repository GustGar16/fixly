import type { ReactNode } from "react";

/** Encabezado y contenido de un apartado del perfil (uno por página). */
export default function ProfileSection({
  title,
  description,
  children,
}: {
  title: string;
  description?: string;
  children: ReactNode;
}) {
  return (
    <section aria-labelledby="perfil-titulo">
      <h2 id="perfil-titulo" className="text-2xl font-semibold">
        {title}
      </h2>
      {description && <p className="mt-1 text-sm text-zelanto-ink/60">{description}</p>}
      <div className="mt-6">{children}</div>
    </section>
  );
}
