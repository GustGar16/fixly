import type { Metadata } from "next";
import MyBookings from "@/components/account/MyBookings";

export const metadata: Metadata = { title: "Mis visitas" };

export default function MyBookingsPage() {
  return <MyBookings />;
}
