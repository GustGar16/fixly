import type { Metadata } from "next";
import PasswordForm from "@/components/account/PasswordForm";
import ProfileSection from "@/components/account/ProfileSection";
import { Card } from "@/components/ui/form";

export const metadata: Metadata = { title: "Contraseña" };

export default function PasswordPage() {
  return (
    <ProfileSection title="Contraseña" description="Al cambiarla cerramos tu sesión en los demás dispositivos.">
      <Card>
        <PasswordForm />
      </Card>
    </ProfileSection>
  );
}
