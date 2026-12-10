import type { Metadata } from "next";
import AddressesSection from "@/components/account/AddressesSection";
import ProfileSection from "@/components/account/ProfileSection";

export const metadata: Metadata = { title: "Mis direcciones" };

export default function AddressesPage() {
  return (
    <ProfileSection
      title="Mis direcciones"
      description="Donde hacemos el trabajo. La predeterminada aparece primero al agendar."
    >
      <AddressesSection />
    </ProfileSection>
  );
}
