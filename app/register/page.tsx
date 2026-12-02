import type { Metadata } from "next";
import Link from "next/link";
import AuthShell from "@/components/auth/AuthShell";
import RegisterForm from "@/components/auth/RegisterForm";
import { safeNext } from "@/lib/navigation";

export const metadata: Metadata = { title: "Crear cuenta" };

export default function RegisterPage({
  searchParams,
}: {
  searchParams: { next?: string; ref?: string };
}) {
  const next = safeNext(searchParams.next);
  return (
    <AuthShell
      title="Crea tu cuenta"
      subtitle="Agenda en minutos y guarda tus autos y direcciones para la próxima."
      footer={
        <>
          ¿Ya tienes cuenta?{" "}
          <Link
            href={`/login?next=${encodeURIComponent(next)}`}
            className="font-medium text-brand-primary hover:underline"
          >
            Inicia sesión
          </Link>
        </>
      }
    >
      <RegisterForm next={next} referralCode={searchParams.ref?.slice(0, 20)} />
    </AuthShell>
  );
}
