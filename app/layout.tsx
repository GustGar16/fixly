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
    "Más de 25 años de experiencia en mantenimiento residencial y automotriz en Ciudad de México. Lavado automotriz, jardinería, pintura, plomería y más.",
  keywords: [
    "mantenimiento residencial",
    "servicios para el hogar",
    "jardinería CDMX",
    "lavado automotriz a domicilio",
    "Fixly",
  ],
  openGraph: {
    title: "Fixly — Todo lo que tu hogar necesita, en un solo lugar",
    description:
      "Servicios integrales de mantenimiento residencial y automotriz. Confianza, comodidad y profesionalismo.",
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
