import type { Metadata } from "next";
import Link from "next/link";
import AuthShell from "@/components/auth/AuthShell";
import LoginForm from "@/components/auth/LoginForm";
import { safeNext } from "@/lib/navigation";

export const metadata: Metadata = { title: "Iniciar sesión" };

export default function LoginPage({ searchParams }: { searchParams: { next?: string } }) {
  const next = safeNext(searchParams.next);
  return (
    <AuthShell
      title="Bienvenido de vuelta"
      subtitle="Entra para agendar y dar seguimiento a tus servicios."
      footer={
        <>
          ¿Aún no tienes cuenta?{" "}
          <Link
            href={`/register?next=${encodeURIComponent(next)}`}
            className="font-medium text-brand-primary hover:underline"
          >
            Crea una
          </Link>
        </>
      }
    >
      <LoginForm next={next} />
    </AuthShell>
  );
}
