import type { Metadata } from "next";
import VehiclesSection from "@/components/account/VehiclesSection";
import ProfileSection from "@/components/account/ProfileSection";

export const metadata: Metadata = { title: "Mis autos" };

export default function VehiclesPage() {
  return (
    <ProfileSection title="Mis autos" description="Para el lavado: el tamaño de cada auto define su precio.">
      <VehiclesSection />
    </ProfileSection>
  );
}
