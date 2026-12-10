import type { Metadata } from "next";
import ProfileForm from "@/components/account/ProfileForm";
import ProfileSection from "@/components/account/ProfileSection";
import { Card } from "@/components/ui/form";

export const metadata: Metadata = { title: "Datos personales" };

export default function PersonalDataPage() {
  return (
    <ProfileSection title="Datos personales" description="Con estos datos coordinamos tus visitas.">
      <Card>
        <ProfileForm />
      </Card>
    </ProfileSection>
  );
}
