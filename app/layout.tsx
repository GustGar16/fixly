import type { Metadata } from "next";
import { Playfair_Display, DM_Sans } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import WhatsAppButton from "@/components/ui/WhatsAppButton";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://fixly.mx"),
  title: {
    default: "Fixly — Todo lo que tu hogar necesita, en un solo lugar",
    template: "%s | Fixly",
  },
  description:
    "Servicios a domicilio en Ciudad de México con profesionales verificados. Agenda en línea el lavado de tu auto.",
  keywords: [
    "mantenimiento residencial",
    "servicios para el hogar",
    "lavado de autos CDMX",
    "lavado automotriz a domicilio",
    "Fixly",
  ],
  openGraph: {
    title: "Fixly — Todo lo que tu hogar necesita, en un solo lugar",
    description:
      "Servicios a domicilio para tu hogar y tu auto. Agenda en línea con profesionales verificados.",
    type: "website",
    locale: "es_MX",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es-MX" className={`${playfair.variable} ${dmSans.variable}`}>
      <body className="min-h-screen flex flex-col bg-white text-brand-dark">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
        <WhatsAppButton />
      </body>
    </html>
  );
}
